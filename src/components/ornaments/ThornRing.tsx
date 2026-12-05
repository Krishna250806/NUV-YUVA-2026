import type { SVGProps } from "react";

interface OrnamentProps extends SVGProps<SVGSVGElement> {
  size?: number;
}

/** Cyber-goth barbed thorn ring crafted with sharp radial spikes. */
export function ThornRing({ size = 88, className, ...props }: OrnamentProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <circle cx="60" cy="60" r="34" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="60" cy="60" r="24" stroke="currentColor" strokeWidth="0.75" strokeDasharray="3 5" />
      <path
        d="M60 4 L64 25 L60 22 L56 25 Z
           M60 116 L64 95 L60 98 L56 95 Z
           M4 60 L25 56 L22 60 L25 64 Z
           M116 60 L95 56 L98 60 L95 64 Z
           M20 20 L38 33 L33 35 L33 38 Z
           M100 20 L82 33 L87 35 L87 38 Z
           M20 100 L38 87 L33 85 L33 82 Z
           M100 100 L82 87 L87 85 L87 82 Z"
        fill="currentColor"
      />
      <path
        d="M42 29 L35 12 L47 26 M78 29 L85 12 L73 26 M42 91 L35 108 L47 94 M78 91 L85 108 L73 94"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="miter"
      />
    </svg>
  );
}
