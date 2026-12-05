import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import gsap from "gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Route-change diagonal light-sweep & shutter cut.
 * Single clean sweep (< 420ms, zero high-contrast full-screen strobing).
 * Collapses to an instant/gentle fade when prefers-reduced-motion is enabled.
 */
export function PageTransition() {
  const { pathname } = useLocation();
  const reducedMotion = useReducedMotion();
  const isInitialMount = useRef(true);
  const shutterRef = useRef<HTMLDivElement>(null);
  const beamRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }

    const shutter = shutterRef.current;
    const beam = beamRef.current;
    if (!shutter || !beam) return;

    if (reducedMotion) {
      gsap.fromTo(
        shutter,
        { opacity: 0.35, clipPath: "none" },
        { opacity: 0, duration: 0.2, ease: "power1.out" },
      );
      return;
    }

    const tl = gsap.timeline();
    tl.set(shutter, { opacity: 1, xPercent: -105, skewX: -12 })
      .set(beam, { opacity: 0.9, xPercent: -115, skewX: -12 })
      .to(shutter, { xPercent: 105, duration: 0.42, ease: "power3.inOut" }, 0)
      .to(beam, { xPercent: 120, duration: 0.42, ease: "power3.inOut" }, 0.03)
      .set([shutter, beam], { opacity: 0 });

    return () => {
      tl.kill();
    };
  }, [pathname, reducedMotion]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[75] overflow-hidden">
      <div
        ref={shutterRef}
        className="absolute inset-y-0 -left-12 -right-12 bg-void/95 border-r-2 border-accent/80 opacity-0"
      />
      <div
        ref={beamRef}
        className="absolute inset-y-0 left-0 w-24 opacity-0"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(200,255,26,0.35), rgba(230,233,242,0.45), transparent)",
        }}
      />
    </div>
  );
}
