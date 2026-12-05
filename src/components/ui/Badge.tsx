import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 font-semibold uppercase tracking-[0.14em] text-[11px] leading-none px-2.5 py-1.5 transition-colors duration-fast ease-snappy",
  {
    variants: {
      variant: {
        accent: "bg-accent text-void rounded-sharp",
        chrome: "bg-surface-elevated text-chrome border border-chrome/30 rounded-sharp",
        wristband: "bg-void text-accent border border-accent/65 rounded-band shadow-glow-accent",
        toner: "bg-toner text-paper rounded-none",
        stamp: "bg-void/85 text-laser-alt border border-laser-alt/50 font-stamp rounded-sharp",
      },
    },
    defaultVariants: {
      variant: "chrome",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

/** Sharp club label, wristband pill, or xerox tag badge. */
export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
