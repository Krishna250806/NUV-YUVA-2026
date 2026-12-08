import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { Bloom, ChromaticAberration, EffectComposer, Noise } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";

interface MirrorBallSceneProps {
  isMobile: boolean;
  scrollProgressRef: React.MutableRefObject<number>;
  pointerVelocityRef: React.MutableRefObject<{ x: number; y: number; boost: number }>;
}

interface TileData {
  position: THREE.Vector3;
  quaternion: THREE.Quaternion;
}

function buildMirrorTiles(latSteps: number, baseLonSteps: number, radius: number): TileData[] {
  const tiles: TileData[] = [];
  const up = new THREE.Vector3(0, 0, 1);
  const dummyQuat = new THREE.Quaternion();
  const jitterEuler = new THREE.Euler();
  const jitterQuat = new THREE.Quaternion();

  for (let i = 1; i < latSteps; i++) {
    const phi = (i / latSteps) * Math.PI;
    const sinPhi = Math.sin(phi);
    const cosPhi = Math.cos(phi);
    const lonSteps = Math.max(8, Math.round(baseLonSteps * sinPhi));

    for (let j = 0; j < lonSteps; j++) {
      const theta = (j / lonSteps) * Math.PI * 2;
      const nx = sinPhi * Math.cos(theta);
      const ny = cosPhi;
      const nz = sinPhi * Math.sin(theta);

      const normal = new THREE.Vector3(nx, ny, nz).normalize();
      const position = normal.clone().multiplyScalar(radius);

      dummyQuat.setFromUnitVectors(up, normal);

      // Deterministic per-tile normal jitter so individual facets flicker realistically
      const seed = Math.sin(i * 19.31 + j * 91.73) * 43758.5453;
      const fracA = seed - Math.floor(seed);
      const fracB = Math.sin(seed) * 0.5 + 0.5;
      jitterEuler.set((fracA - 0.5) * 0.12, (fracB - 0.5) * 0.12, 0);
      jitterQuat.setFromEuler(jitterEuler);

      const quaternion = dummyQuat.clone().multiply(jitterQuat);
      tiles.push({ position, quaternion });
    }
  }
  return tiles;
}

/** Soft radial glow texture so reflected wall spots never look like hard circles. */
function createSoftSpotTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0, "rgba(255, 255, 255, 1)");
    grad.addColorStop(0.28, "rgba(255, 255, 255, 0.55)");
    grad.addColorStop(0.65, "rgba(255, 255, 255, 0.1)");
    grad.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function InstancedMirrorBall({
  isMobile,
  scrollProgressRef,
  pointerVelocityRef,
}: MirrorBallSceneProps) {
  const ceilingRigRef = useRef<THREE.Group>(null);
  const dropGroupRef = useRef<THREE.Group>(null);
  const ballSpinRef = useRef<THREE.Group>(null);
  const tilesMeshRef = useRef<THREE.InstancedMesh>(null);
  const spotsRef = useRef<THREE.Group>(null);
  const { viewport } = useThree();

  const radius = isMobile ? 0.88 : 1.16;
  const latSteps = isMobile ? 20 : 28;
  const baseLonSteps = isMobile ? 36 : 52;
  const tileSize = ((2 * Math.PI * radius) / baseLonSteps) * 0.93;
  // Clamp sphere width to <= 54% of narrow portrait mobile viewports so it never swallows the screen
  const viewportFitScale = Math.min(1, (viewport.width * 0.54) / (radius * 2));

  const tiles = useMemo(
    () => buildMirrorTiles(latSteps, baseLonSteps, radius),
    [latSteps, baseLonSteps, radius],
  );

  const spotTexture = useMemo(() => createSoftSpotTexture(), []);
  useEffect(() => () => spotTexture.dispose(), [spotTexture]);

  useEffect(() => {
    const mesh = tilesMeshRef.current;
    if (!mesh) return;
    const matrix = new THREE.Matrix4();
    const scale = new THREE.Vector3(1, 1, 1);

    tiles.forEach((tile, idx) => {
      matrix.compose(tile.position, tile.quaternion, scale);
      mesh.setMatrixAt(idx, matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  }, [tiles]);

  // Precomputed soft reflected wall light spots orbiting the dark backdrop
  const wallSpots = useMemo(() => {
    const items: Array<{ angle: number; y: number; dist: number; scale: number; accent: boolean }> =
      [];
    const count = isMobile ? 16 : 26;
    for (let i = 0; i < count; i++) {
      const s = Math.sin(i * 42.17) * 43758.5453;
      const f = s - Math.floor(s);
      items.push({
        angle: (i / count) * Math.PI * 2,
        y: (f - 0.5) * 3.8,
        dist: 4.5 + (i % 3) * 1.15,
        scale: 0.24 + (i % 4) * 0.11,
        accent: i % 4 === 0,
      });
    }
    return items;
  }, [isMobile]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const scrollP = scrollProgressRef.current;
    const pointer = pointerVelocityRef.current;

    pointer.boost = THREE.MathUtils.lerp(pointer.boost, 0, Math.min(1, delta * 3.5));

    // Pivot gentle sway & pointer tilt from the ceiling mount so the cable stays anchored
    if (ceilingRigRef.current) {
      const targetTiltX = pointer.y * 0.085;
      const targetTiltZ = -pointer.x * 0.095 + Math.sin(t * 0.65) * 0.018;
      ceilingRigRef.current.rotation.x = THREE.MathUtils.lerp(
        ceilingRigRef.current.rotation.x,
        targetTiltX,
        0.06,
      );
      ceilingRigRef.current.rotation.z = THREE.MathUtils.lerp(
        ceilingRigRef.current.rotation.z,
        targetTiltZ,
        0.06,
      );
    }

    // Ball-drop descent and subtle scale growth on scroll, clamped to mobile viewport width
    if (dropGroupRef.current) {
      const restY = isMobile ? -3.45 : -3.75;
      const targetY = restY - scrollP * 0.6;
      const targetScale = viewportFitScale * (1 + scrollP * 0.1);
      dropGroupRef.current.position.y = THREE.MathUtils.lerp(
        dropGroupRef.current.position.y,
        targetY,
        0.08,
      );
      dropGroupRef.current.scale.setScalar(
        THREE.MathUtils.lerp(dropGroupRef.current.scale.x, targetScale, 0.08),
      );
    }

    if (ballSpinRef.current) {
      ballSpinRef.current.rotation.y += delta * (0.24 + pointer.boost * 1.3);
    }

    if (spotsRef.current) {
      spotsRef.current.rotation.y += delta * (0.3 + pointer.boost * 0.75);
    }
  });

  return (
    <>
      {/* Ceiling-anchored pendulum rig (mount at y = 3.95) */}
      <group ref={ceilingRigRef} position={[0, 3.95, 0]}>
        {/* Top suspension cable terminates inside the ball core so it never pokes out below */}
        <mesh position={[0, isMobile ? -1.72 : -1.87, 0]}>
          <cylinderGeometry args={[0.01, 0.01, isMobile ? 3.44 : 3.74, 8]} />
          <meshStandardMaterial color="#d8deee" metalness={0.95} roughness={0.18} />
        </mesh>

        <group ref={dropGroupRef} position={[0, isMobile ? -3.45 : -3.75, 0]}>
          {/* Top collar cap */}
          <mesh position={[0, radius + 0.02, 0]}>
            <cylinderGeometry args={[0.11, 0.15, 0.09, 16]} />
            <meshStandardMaterial color="#e6e9f2" metalness={0.95} roughness={0.15} />
          </mesh>

          <group ref={ballSpinRef}>
            {/* Dark matte grout core */}
            <mesh>
              <sphereGeometry args={[radius * 0.985, 28, 28]} />
              <meshStandardMaterial color="#090712" roughness={0.85} metalness={0.15} />
            </mesh>

            {/* Tightly packed instanced mirror tiles */}
            <instancedMesh ref={tilesMeshRef} args={[undefined, undefined, tiles.length]}>
              <boxGeometry args={[tileSize, tileSize, tileSize * 0.24]} />
              <meshStandardMaterial
                color="#eef2fc"
                metalness={1}
                roughness={0.045}
                envMapIntensity={2.6}
              />
            </instancedMesh>
          </group>
        </group>
      </group>

      {/* Soft radial reflected light spots rotating across the dark club walls */}
      <group ref={spotsRef} position={[0, 0.1, -2.8]}>
        {wallSpots.map((spot, idx) => (
          <sprite
            key={idx}
            position={[
              Math.cos(spot.angle) * spot.dist,
              spot.y,
              Math.sin(spot.angle) * spot.dist - 1.5,
            ]}
            scale={[spot.scale, spot.scale, 1]}
          >
            <spriteMaterial
              map={spotTexture}
              color={spot.accent ? "#c8ff1a" : "#e6e9f2"}
              transparent
              opacity={spot.accent ? 0.36 : 0.26}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </sprite>
        ))}
      </group>
    </>
  );
}

function SweepingLasers() {
  const laser1Ref = useRef<THREE.Mesh>(null);
  const laser2Ref = useRef<THREE.Mesh>(null);
  const laser3Ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (laser1Ref.current) {
      laser1Ref.current.rotation.z = -0.34 + Math.sin(t * 0.45) * 0.16;
    }
    if (laser2Ref.current) {
      laser2Ref.current.rotation.z = 0.38 + Math.cos(t * 0.38) * 0.2;
    }
    if (laser3Ref.current) {
      laser3Ref.current.rotation.z = 0.06 + Math.sin(t * 0.62 + 1.2) * 0.12;
    }
  });

  return (
    <group position={[0, 0.25, -1.7]}>
      <mesh ref={laser1Ref}>
        <planeGeometry args={[20, 0.028]} />
        <meshBasicMaterial
          color="#c8ff1a"
          transparent
          opacity={0.72}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      <mesh ref={laser2Ref}>
        <planeGeometry args={[20, 0.022]} />
        <meshBasicMaterial
          color="#c8ff1a"
          transparent
          opacity={0.48}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      <mesh ref={laser3Ref} position={[0, -0.3, -0.25]}>
        <planeGeometry args={[20, 0.014]} />
        <meshBasicMaterial
          color="#ff4d1a"
          transparent
          opacity={0.32}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

/**
 * Full WebGL Three.js scene for the Hero Mirror Ball, procedural chrome/acid
 * reflections, sweeping additive lasers, soft wall spots, and Bloom/Noise.
 */
export default function MirrorBallScene({
  isMobile,
  scrollProgressRef,
  pointerVelocityRef,
}: MirrorBallSceneProps) {
  const chromaticOffset = useMemo(() => new THREE.Vector2(0.00065, 0.00065), []);

  return (
    <Canvas
      dpr={isMobile ? [1, 1.4] : [1, 2]}
      camera={{ position: [0, 0.1, 5.65], fov: 40 }}
      gl={{
        antialias: !isMobile,
        alpha: true,
        powerPreference: "high-performance",
      }}
      className="w-full h-full"
    >
      <ambientLight intensity={0.28} color="#cfd6ec" />
      <directionalLight position={[-4, 5, 4.5]} intensity={2.4} color="#ffffff" />
      <directionalLight position={[4, -2, 3]} intensity={1.1} color="#b4c0e8" />
      <pointLight position={[3.6, 0.8, 2.5]} intensity={10} color="#c8ff1a" distance={13} />
      <pointLight position={[-3.5, -2.0, 2.2]} intensity={4} color="#9aa6ff" distance={11} />

      {/* Cold mirror-chrome & acid-green studio reflection environment */}
      <Environment resolution={128} frames={1}>
        <Lightformer
          form="rect"
          intensity={3.6}
          position={[0, 4.2, 2]}
          rotation={[Math.PI / 2.2, 0, 0]}
          scale={[9, 1.8, 1]}
          color="#ffffff"
        />
        <Lightformer
          form="rect"
          intensity={3.4}
          position={[4.2, 0.5, 2]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[1.4, 7.5, 1]}
          color="#c8ff1a"
        />
        <Lightformer
          form="rect"
          intensity={3.0}
          position={[-4.2, 1.2, 1.5]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[2.2, 7, 1]}
          color="#e6ebff"
        />
        <Lightformer
          form="rect"
          intensity={2.2}
          position={[0, -3.8, 2]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={[7, 1.8, 1]}
          color="#8f98c9"
        />
        {/* Front fill lightformers so center-facing mirror tiles catch cold chrome & acid glints */}
        <Lightformer
          form="rect"
          intensity={1.65}
          position={[0, 1.4, 5]}
          rotation={[0, Math.PI, 0]}
          scale={[6.5, 2.4, 1]}
          color="#e2e7f7"
        />
        <Lightformer
          form="ring"
          intensity={1.4}
          position={[-2.1, -0.8, 4.6]}
          rotation={[0, Math.PI, 0]}
          scale={[2.4, 2.4, 1]}
          color="#c8ff1a"
        />
      </Environment>

      <SweepingLasers />
      <InstancedMirrorBall
        isMobile={isMobile}
        scrollProgressRef={scrollProgressRef}
        pointerVelocityRef={pointerVelocityRef}
      />

      {!isMobile && (
        <EffectComposer multisampling={0}>
          <Bloom
            intensity={0.78}
            luminanceThreshold={0.8}
            luminanceSmoothing={0.3}
            mipmapBlur
          />
          <ChromaticAberration
            offset={chromaticOffset}
            radialModulation={false}
            modulationOffset={0.15}
          />
          <Noise opacity={0.025} blendFunction={BlendFunction.OVERLAY} />
        </EffectComposer>
      )}
    </Canvas>
  );
}
