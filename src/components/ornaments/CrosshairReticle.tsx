import type { SVGProps } from "react";

interface CrosshairReticleProps extends SVGProps<SVGSVGElement> {
  size?: number;
}

/** Precision club viewfinder / xerox registration reticle. */
export function CrosshairReticle({ size = 40, className, ...props }: CrosshairReticleProps) {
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
      <circle cx="24" cy="24" r="14" stroke="currentColor" strokeWidth="1.25" />
      <circle cx="24" cy="24" r="2.5" fill="currentColor" />
      <path
        d="M24 2 V14 M24 34 V46 M2 24 H14 M34 24 H46"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      <path
        d="M8 12 V8 H12 M36 8 H40 V12 M8 36 V40 H12 M36 40 H40 V36"
        stroke="currentColor"
        strokeWidth="1.25"
      />
    </svg>
  );
}
