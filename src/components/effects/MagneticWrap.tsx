import { useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface MagneticWrapProps {
  children: ReactNode;
  strength?: number;
  className?: string;
}

/**
 * Subtle magnetic cursor pull strictly for primary CTAs on desktop pointer devices.
 * Automatically disabled on touch devices and when prefers-reduced-motion is active.
 */
export function MagneticWrap({ children, strength = 0.22, className }: MagneticWrapProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    setOffset({
      x: (e.clientX - cx) * strength,
      y: (e.clientY - cy) * strength,
    });
  };

  const reset = () => setOffset({ x: 0, y: 0 });

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      className={className}
      style={{
        display: "inline-block",
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition:
          offset.x === 0 && offset.y === 0
            ? "transform var(--duration-base) var(--ease-snappy)"
            : "transform 80ms linear",
      }}
    >
      {children}
    </div>
  );
}
