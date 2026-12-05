import { useState } from "react";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface BlurImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: "lazy" | "eager";
}

/**
 * Responsive image with dark blur-placeholder transition on load.
 * Instant crisp reveal when prefers-reduced-motion is active.
 */
export function BlurImage({
  src,
  alt,
  className,
  imgClassName,
  loading = "lazy",
}: BlurImageProps) {
  const [loaded, setLoaded] = useState(false);
  const reducedMotion = useReducedMotion();

  return (
    <div className={cn("relative overflow-hidden bg-surface", className)}>
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-surface via-charcoal to-surface-elevated animate-pulse"
        />
      )}
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={cn(
          "w-full h-full object-cover",
          !reducedMotion && "transition-[filter,transform,opacity] duration-base ease-glide",
          loaded ? "opacity-100 blur-0 scale-100" : "opacity-80 blur-md scale-105",
          imgClassName,
        )}
      />
    </div>
  );
}
