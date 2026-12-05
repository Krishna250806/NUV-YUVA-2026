import * as React from "react";
import { cn } from "@/lib/utils";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

/** Restyled Y2K dark-mode input with hairline chrome border and laser focus ring. */
export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = "text", ...props }, ref) => {
    return (
      <input
        ref={ref}
        type={type}
        className={cn(
          "flex min-h-[44px] w-full rounded-sharp border border-chrome/25 bg-void/90 px-4 py-2.5",
          "font-sans text-body text-chrome placeholder:text-muted/75",
          "transition-[border-color,box-shadow,background-color] duration-fast ease-snappy",
          "hover:border-chrome/50",
          "focus-visible:outline-none focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:bg-charcoal",
          "disabled:cursor-not-allowed disabled:opacity-45",
          className,
        )}
        {...props}
      />
    );
  },
);
Input.displayName = "Input";
