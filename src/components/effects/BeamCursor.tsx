import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Desktop-only Target + Light-Beam Cursor (adapted from React Bits TargetCursor).
 * Casts a subtle spotlight around the pointer and snaps reticle corners to
 * interactive controls. Disabled on touch devices and prefers-reduced-motion.
 */
export function BeamCursor() {
  const reducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [lockedTarget, setLockedTarget] = useState(false);

  const beamRef = useRef<HTMLDivElement>(null);
  const reticleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined" || reducedMotion) {
      setEnabled(false);
      return;
    }
    const finePointer = window.matchMedia("(pointer: fine) and (hover: hover)");
    const update = () => setEnabled(finePointer.matches);
    update();
    finePointer.addEventListener("change", update);
    return () => finePointer.removeEventListener("change", update);
  }, [reducedMotion]);

  useEffect(() => {
    if (!enabled || !beamRef.current || !reticleRef.current) return;

    const beamX = gsap.quickTo(beamRef.current, "x", { duration: 0.28, ease: "power3.out" });
    const beamY = gsap.quickTo(beamRef.current, "y", { duration: 0.28, ease: "power3.out" });
    const retX = gsap.quickTo(reticleRef.current, "x", { duration: 0.14, ease: "power3.out" });
    const retY = gsap.quickTo(reticleRef.current, "y", { duration: 0.14, ease: "power3.out" });

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      beamX(e.clientX);
      beamY(e.clientY);
      retX(e.clientX);
      retY(e.clientY);

      const el = e.target as HTMLElement | null;
      const interactive = Boolean(
        el?.closest("a, button, input, select, textarea, [role='button'], [data-cursor='target']"),
      );
      setLockedTarget(interactive);
    };

    const onLeave = () => {
      if (beamRef.current) beamRef.current.style.opacity = "0";
      if (reticleRef.current) reticleRef.current.style.opacity = "0";
    };

    const onEnter = () => {
      if (beamRef.current) beamRef.current.style.opacity = "1";
      if (reticleRef.current) reticleRef.current.style.opacity = "1";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[80] overflow-hidden">
      {/* Soft spotlight beam */}
      <div
        ref={beamRef}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full opacity-90 transition-opacity duration-base"
        style={{
          background:
            "radial-gradient(circle, rgba(200,255,26,0.09) 0%, rgba(230,233,242,0.04) 36%, transparent 72%)",
        }}
      />

      {/* Precision target reticle */}
      <div
        ref={reticleRef}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 transition-[width,height,border-color] duration-fast ease-snappy"
        style={{
          width: lockedTarget ? "38px" : "22px",
          height: lockedTarget ? "38px" : "22px",
        }}
      >
        <span
          className={`absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 transition-colors duration-fast ${
            lockedTarget ? "border-accent" : "border-chrome/70"
          }`}
        />
        <span
          className={`absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 transition-colors duration-fast ${
            lockedTarget ? "border-accent" : "border-chrome/70"
          }`}
        />
        <span
          className={`absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 transition-colors duration-fast ${
            lockedTarget ? "border-accent" : "border-chrome/70"
          }`}
        />
        <span
          className={`absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 transition-colors duration-fast ${
            lockedTarget ? "border-accent" : "border-chrome/70"
          }`}
        />
        <span
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-1 rounded-full ${
            lockedTarget ? "bg-accent shadow-glow-accent" : "bg-chrome/80"
          }`}
        />
      </div>
    </div>
  );
}
