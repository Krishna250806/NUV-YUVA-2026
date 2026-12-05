import { Component, Suspense, lazy, useEffect, useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { MirrorBallCanvas } from "@/components/effects/MirrorBallCanvas";

const LazyMirrorBallScene = lazy(() => import("./MirrorBallScene"));

interface ErrorBoundaryState {
  hasError: boolean;
}

class ThreeErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function checkWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl")),
    );
  } catch {
    return false;
  }
}

interface MirrorBallHeroProps {
  scrollProgressRef: React.MutableRefObject<number>;
}

/**
 * Lazy-loaded Hero Mirror Ball container with pointer/touch tilt+spin tracking,
 * scroll drop bridge, and static/canvas fallback when WebGL is absent or
 * prefers-reduced-motion is active.
 */
export function MirrorBallHero({ scrollProgressRef }: MirrorBallHeroProps) {
  const reducedMotion = useReducedMotion();
  const [webglReady, setWebglReady] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const pointerVelocityRef = useRef({ x: 0, y: 0, boost: 0 });
  const lastPointerX = useRef<number | null>(null);

  useEffect(() => {
    setWebglReady(checkWebGLSupport());
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;

    const dx = lastPointerX.current === null ? 0 : Math.abs(nx - lastPointerX.current);
    lastPointerX.current = nx;

    pointerVelocityRef.current.x = nx;
    pointerVelocityRef.current.y = ny;
    pointerVelocityRef.current.boost = Math.min(1.4, pointerVelocityRef.current.boost + dx * 2.2);
  };

  const fallbackVisual = (
    <div className="w-full h-full flex flex-col items-center justify-center relative">
      <div
        aria-hidden="true"
        className="w-[1.5px] h-28 bg-gradient-to-b from-chrome/25 via-chrome/80 to-accent -mb-2"
      />
      <MirrorBallCanvas size={isMobile ? 220 : 300} />
    </div>
  );

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        lastPointerX.current = null;
        pointerVelocityRef.current.x = 0;
        pointerVelocityRef.current.y = 0;
      }}
      className="w-full h-full relative"
    >
      {webglReady && !reducedMotion ? (
        <ThreeErrorBoundary fallback={fallbackVisual}>
          <Suspense fallback={fallbackVisual}>
            <LazyMirrorBallScene
              isMobile={isMobile}
              scrollProgressRef={scrollProgressRef}
              pointerVelocityRef={pointerVelocityRef}
            />
          </Suspense>
        </ThreeErrorBoundary>
      ) : (
        fallbackVisual
      )}
    </div>
  );
}
