import type { SVGProps } from "react";

/** Horizontal razor-barbed divider with central specular diamond. */
export function BarbedDivider({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 600 24"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <line x1="0" y1="12" x2="274" y2="12" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1" />
      <line x1="326" y1="12" x2="600" y2="12" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1" />
      <path
        d="M274 12 L292 6 L300 2 L308 6 L326 12 L308 18 L300 22 L292 18 Z"
        stroke="currentColor"
        strokeWidth="1.2"
        fill="none"
      />
      <path d="M300 5 L303 12 L300 19 L297 12 Z" fill="currentColor" />
      <path d="M90 12 L98 6 M90 12 L98 18 M510 12 L502 6 M510 12 L502 18" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}
