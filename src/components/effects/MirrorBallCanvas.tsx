import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface MirrorBallCanvasProps {
  size?: number;
  className?: string;
}

interface FacetSeed {
  lat: number;
  lon: number;
  jitter: number;
  sparklePhase: number;
}

/**
 * Lightweight 2D Canvas faceted mirror ball for instant frame-0 loader display
 * without waiting on heavy WebGL bundle hydration. Draws rotating square facets
 * with specular chrome & acid-green rim reflections.
 */
export function MirrorBallCanvas({ size = 196, className }: MirrorBallCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    // Precompute spherical square tile seeds with deterministic normal jitter
    const facets: FacetSeed[] = [];
    const latSteps = 16;
    for (let i = 1; i < latSteps; i++) {
      const lat = (i / latSteps - 0.5) * Math.PI;
      const ringCircumference = Math.cos(lat);
      const lonSteps = Math.max(8, Math.round(30 * ringCircumference));
      for (let j = 0; j < lonSteps; j++) {
        const lon = (j / lonSteps) * Math.PI * 2;
        const hash = Math.sin(i * 12.9898 + j * 78.233) * 43758.5453;
        const frac = hash - Math.floor(hash);
        facets.push({
          lat,
          lon,
          jitter: (frac - 0.5) * 0.22,
          sparklePhase: frac * Math.PI * 2,
        });
      }
    }

    const radius = size * 0.43;
    const cx = size / 2;
    const cy = size / 2;
    let rafId = 0;

    const renderFrame = (timeMs: number) => {
      ctx.clearRect(0, 0, size, size);

      // Subtle atmospheric aura around sphere
      const aura = ctx.createRadialGradient(cx, cy, radius * 0.65, cx, cy, size * 0.5);
      aura.addColorStop(0, "rgba(230, 233, 242, 0.14)");
      aura.addColorStop(0.6, "rgba(200, 255, 26, 0.05)");
      aura.addColorStop(1, "rgba(7, 6, 12, 0)");
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(cx, cy, size * 0.5, 0, Math.PI * 2);
      ctx.fill();

      // Dark sphere core
      ctx.fillStyle = "#0b0914";
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();

      const rot = reducedMotion ? 0.45 : timeMs * 0.00055;
      const tileW = radius * 0.145;

      // Key light direction (upper-left chrome) + rim light (lower-right acid green)
      const lx = -0.52;
      const ly = -0.62;
      const lz = 0.58;

      for (const f of facets) {
        const lon = f.lon + rot;
        const cosLat = Math.cos(f.lat);
        const x = cosLat * Math.sin(lon);
        const y = Math.sin(f.lat);
        const z = cosLat * Math.cos(lon);

        if (z <= -0.05) continue;

        const px = cx + x * radius;
        const py = cy + y * radius;

        // Per-facet normal lighting with jitter
        const nx = x + f.jitter;
        const ny = y - f.jitter * 0.6;
        const nz = Math.max(0.05, z);
        const dot = Math.max(0, nx * lx + ny * ly + nz * lz);
        const glint = Math.pow(dot, 3.2);
        const rimAcid = Math.max(0, x * 0.65 + y * 0.45) * (1 - z) * 0.9;
        const sparkle =
          !reducedMotion && Math.sin(timeMs * 0.004 + f.sparklePhase) > 0.94 ? 0.35 : 0;

        const lum = Math.min(1, 0.14 + dot * 0.58 + glint * 0.55 + sparkle);
        const r = Math.round(lum * 228 + rimAcid * 145);
        const g = Math.round(lum * 234 + rimAcid * 255);
        const b = Math.round(lum * 246 + rimAcid * 26);

        const w = tileW * (0.45 + 0.55 * z);
        const h = tileW * Math.max(0.35, cosLat);

        ctx.fillStyle = `rgb(${Math.min(255, r)}, ${Math.min(255, g)}, ${Math.min(255, b)})`;
        ctx.fillRect(px - w / 2, py - h / 2, w, h);
      }

      // Crisp specular rim
      ctx.strokeStyle = "rgba(230, 233, 242, 0.25)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();

      if (!reducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame(performance.now());
    return () => cancelAnimationFrame(rafId);
  }, [size, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      style={{ width: size, height: size }}
      aria-hidden="true"
      className={className}
    />
  );
}
