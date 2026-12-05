import { useEffect, useRef } from "react";
import { HOME_COPY } from "@/data/home";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { GlintStar } from "@/components/ornaments";

/**
 * Diagonal Scroll-Velocity Marquee (inspired by React Bits ScrollVelocity).
 * Accelerates and reverses direction proportionally to scroll delta/velocity,
 * falling back to a calm static strip under prefers-reduced-motion.
 */
export function ScrollVelocityMarquee() {
  const reducedMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !trackRef.current) return;

    let offset = 0;
    let direction = -1;
    let velocityBoost = 0;
    let lastScrollY = window.scrollY;
    let rafId = 0;

    const onScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY;
      lastScrollY = currentY;
      if (delta !== 0) {
        direction = delta > 0 ? -1 : 1;
        velocityBoost = Math.min(3.5, Math.abs(delta) * 0.08);
      }
    };

    const tick = () => {
      const baseSpeed = 0.045;
      offset += direction * (baseSpeed + velocityBoost * 0.06);
      velocityBoost *= 0.92;

      if (offset <= -50) offset += 50;
      if (offset >= 0) offset -= 50;

      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(${offset}%, 0, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  return (
    <div
      aria-label="Festival highlights ticker"
      className="relative py-8 overflow-x-clip bg-void"
    >
      <div className="-mx-6 -rotate-[1.8deg] bg-accent text-void border-y-2 border-void shadow-glow-accent py-3.5 overflow-hidden">
        <div
          ref={trackRef}
          className="flex items-center whitespace-nowrap will-change-transform"
        >
          {[0, 1, 2, 3].map((dup) => (
            <div key={dup} className="flex items-center shrink-0">
              {HOME_COPY.marqueeKeywords.map((kw, idx) => (
                <span
                  key={`${dup}-${idx}`}
                  className="inline-flex items-center gap-5 px-4 font-condensed text-3xl sm:text-4xl font-black uppercase tracking-tight"
                >
                  <span>{kw}</span>
                  <GlintStar size={16} className="text-void shrink-0" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
