import type { SVGProps } from "react";

interface GlintStarProps extends Omit<SVGProps<SVGSVGElement>, "points"> {
  size?: number;
  points?: 4 | 8;
}

/** Sharp 4-point or 8-point specular Y2K lens glint. */
export function GlintStar({ size = 32, points = 4, className, ...props }: GlintStarProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M32 2 L36 28 L62 32 L36 36 L32 62 L28 36 L2 32 L28 28 Z"
        fill="currentColor"
      />
      {points === 8 && (
        <path
          d="M13 13 L30 29 L51 13 L35 30 L51 51 L34 35 L13 51 L29 34 Z"
          fill="currentColor"
          fillOpacity="0.65"
        />
      )}
    </svg>
  );
}
