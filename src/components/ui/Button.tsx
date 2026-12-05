import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  [
    "relative inline-flex items-center justify-center gap-2 whitespace-nowrap",
    "font-body text-label uppercase tracking-[0.14em] font-semibold",
    "min-h-[44px] px-6 py-3 rounded-sharp",
    "transition-[transform,background-color,color,border-color,box-shadow] duration-fast ease-snappy",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-void",
    "active:translate-y-[1px] active:scale-[0.985]",
    "disabled:pointer-events-none disabled:opacity-40",
    "select-none cursor-pointer",
  ].join(" "),
  {
    variants: {
      variant: {
        primary: [
          "bg-accent text-void border border-accent",
          "shadow-glow-accent",
          "hover:bg-[#d8ff52] hover:shadow-glow-accent-strong",
        ].join(" "),
        chrome: [
          "bg-surface text-chrome border border-chrome/35 shadow-edge-light",
          "hover:border-accent hover:text-accent hover:shadow-glow-accent",
        ].join(" "),
        ghost: [
          "bg-transparent text-chrome border border-chrome/20",
          "hover:border-accent/80 hover:bg-accent/10 hover:text-accent",
        ].join(" "),
        glowstick: [
          "rounded-band bg-void text-accent border border-accent/70",
          "shadow-glow-accent",
          "hover:bg-accent hover:text-void hover:shadow-glow-accent-strong",
        ].join(" "),
        xerox: [
          "bg-paper text-toner border-2 border-toner",
          "hover:bg-accent hover:text-void hover:border-accent",
        ].join(" "),
      },
      size: {
        default: "min-h-[44px] px-6 py-3",
        sm: "min-h-[44px] px-4 py-2 text-[11px]",
        lg: "min-h-[52px] px-8 py-4 text-sm",
        icon: "min-h-[44px] min-w-[44px] p-0",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

/** Heavily restyled Y2K dark-club button primitive with 44px+ touch target. */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { buttonVariants };
