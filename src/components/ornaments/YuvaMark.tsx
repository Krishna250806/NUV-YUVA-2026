import type { SVGProps } from "react";

interface YuvaMarkProps extends SVGProps<SVGSVGElement> {
  size?: number;
}

/** Custom Y2K faceted diamond-star emblem for NUV Yuva 6.0. */
export function YuvaMark({ size = 36, className, ...props }: YuvaMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <polygon
        points="24,2 33,15 46,24 33,33 24,46 15,33 2,24 15,15"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <polygon
        points="24,9 29,19 39,24 29,29 24,39 19,29 9,24 19,19"
        fill="currentColor"
      />
      <circle cx="24" cy="24" r="3" fill="#07060C" />
    </svg>
  );
}
