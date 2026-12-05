import type { SVGProps } from "react";

interface RazorWingProps extends SVGProps<SVGSVGElement> {
  mirrored?: boolean;
}

/** Asymmetric cyber-tribal chrome wing ornament for section edges & flyers. */
export function RazorWing({ mirrored = false, className, ...props }: RazorWingProps) {
  return (
    <svg
      viewBox="0 0 180 64"
      fill="none"
      aria-hidden="true"
      className={className}
      style={mirrored ? { transform: "scaleX(-1)" } : undefined}
      {...props}
    >
      <path
        d="M4 54 C40 46 66 24 94 10 C118 -2 152 6 176 4 C146 18 118 22 92 32 C122 28 148 28 166 24 C132 38 104 42 74 44 C102 44 128 45 142 42 C108 52 72 54 4 54 Z"
        fill="currentColor"
      />
      <path
        d="M14 58 L82 58 L112 50"
        stroke="currentColor"
        strokeWidth="1.2"
      />
    </svg>
  );
}
