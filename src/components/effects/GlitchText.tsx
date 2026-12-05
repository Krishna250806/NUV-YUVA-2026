import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface GlitchTextProps {
  text: string;
  active?: boolean;
  className?: string;
}

/**
 * React Bits GlitchText-inspired chromatic split layer triggered on hover/focus.
 * Remains static when prefers-reduced-motion is active.
 */
export function GlitchText({ text, active = false, className }: GlitchTextProps) {
  const reducedMotion = useReducedMotion();

  return (
    <span className={cn("relative inline-block", className)}>
      <span className="relative z-10">{text}</span>
      {!reducedMotion && (
        <>
          <span
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-0 text-accent transition-transform duration-fast ease-snappy",
              active ? "translate-x-[2px] -translate-y-[1px] opacity-75" : "opacity-0",
            )}
          >
            {text}
          </span>
          <span
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-0 text-laser-alt transition-transform duration-fast ease-snappy",
              active ? "-translate-x-[2px] translate-y-[1px] opacity-65" : "opacity-0",
            )}
          >
            {text}
          </span>
        </>
      )}
    </span>
  );
}
