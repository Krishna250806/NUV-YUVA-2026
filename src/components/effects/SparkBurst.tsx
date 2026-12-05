import { useEffect, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface SparkBurstProps {
  triggerKey: number;
  className?: string;
}

const SPARK_ANGLES = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];

/**
 * Radial acid-green & chrome spark burst (inspired by React Bits ClickSpark)
 * plus a controlled safe flash cue when triggerKey increments.
 */
export function SparkBurst({ triggerKey, className }: SparkBurstProps) {
  const reducedMotion = useReducedMotion();
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (triggerKey === 0 || reducedMotion) return;
    setActive(true);
    const t = window.setTimeout(() => setActive(false), 520);
    return () => window.clearTimeout(t);
  }, [triggerKey, reducedMotion]);

  if (!active || reducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden z-30", className)}
    >
      {/* Safe flash pulse */}
      <div className="absolute inset-0 bg-accent/15 animate-pulse" />

      {/* Center radial sparks */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        {SPARK_ANGLES.map((deg, idx) => (
          <span
            key={deg}
            className="absolute left-0 top-0 w-7 h-[2px] origin-left bg-accent shadow-glow-accent"
            style={{
              transform: `rotate(${deg}deg) translateX(${idx % 2 === 0 ? 28 : 18}px)`,
              opacity: 0.9,
            }}
          />
        ))}
      </div>
    </div>
  );
}
