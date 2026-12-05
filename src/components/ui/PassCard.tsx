import { FaInstagram, FaLinkedinIn } from "react-icons/fa6";
import { HiOutlineMail } from "react-icons/hi";
import { cn } from "@/lib/utils";
import { Badge } from "./Badge";
import { YuvaMark } from "@/components/ornaments";

export type PassTierLabel = "ALL ACCESS" | "TEAM LEAD" | "CREW";

interface PassCardProps {
  tierLabel: PassTierLabel;
  editionTag: string;
  name: string;
  role: string;
  quote?: string;
  photo: string;
  photoAlt: string;
  serial: string;
  compact?: boolean;
  className?: string;
}

/** Laminated backstage pass card with grommet slot, holo foil sheen, and social icons. */
export function PassCard({
  tierLabel,
  editionTag,
  name,
  role,
  quote,
  photo,
  photoAlt,
  serial,
  compact = false,
  className,
}: PassCardProps) {
  return (
    <article
      className={cn(
        "group relative bg-charcoal border border-chrome/30 rounded-card overflow-hidden shadow-edge-light",
        "transition-[border-color,box-shadow,transform] duration-base ease-snappy",
        "hover:border-accent/80 hover:shadow-glow-accent",
        compact ? "p-3.5" : "p-5",
        className,
      )}
    >
      {/* Holographic foil sheen */}
      <div
        aria-hidden="true"
        className="holo-foil pointer-events-none absolute inset-0 opacity-45 group-hover:opacity-75 transition-opacity duration-base"
      />

      {/* Lanyard slot */}
      <div aria-hidden="true" className="relative z-10 flex justify-center mb-3">
        <span className="h-2.5 w-14 rounded-band bg-void border border-chrome/35 shadow-inner" />
      </div>

      {/* Header bar */}
      <div className="relative z-10 flex items-center justify-between gap-2 mb-3">
        <Badge variant={tierLabel === "ALL ACCESS" ? "accent" : "chrome"}>{tierLabel}</Badge>
        <span className="font-stamp text-[11px] tracking-[0.14em] text-muted">{editionTag}</span>
      </div>

      {/* Portrait frame */}
      <div
        className={cn(
          "relative z-10 overflow-hidden bg-surface border border-chrome/20 mb-4",
          compact ? "aspect-[4/4]" : "aspect-[3/4]",
        )}
      >
        <img
          src={photo}
          alt={photoAlt}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-slow ease-glide group-hover:scale-[1.03]"
        />
        <span className="date-stamp absolute top-2 left-2 bg-void/80 px-1.5 py-0.5">
          {serial}
        </span>
      </div>

      {/* Identity */}
      <div className="relative z-10">
        <h3
          className={cn(
            "font-condensed font-black uppercase text-chrome tracking-tight",
            compact ? "text-2xl" : "text-3xl sm:text-4xl",
          )}
        >
          {name}
        </h3>
        <p className="label-track text-accent mt-1">{role}</p>
        {quote && !compact && (
          <p className="text-sm text-silver mt-2.5 border-l-2 border-accent/60 pl-3 italic">
            "{quote}"
          </p>
        )}
      </div>

      {/* Bottom strip */}
      <div className="relative z-10 mt-4 pt-3 border-t border-chrome/15 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <a
            href="#instagram-placeholder"
            onClick={(e) => e.preventDefault()}
            aria-label={`${name} Instagram`}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-sharp border border-chrome/15 text-silver hover:border-accent hover:text-accent transition-colors duration-fast"
          >
            <FaInstagram className="w-4 h-4" />
          </a>
          <a
            href="#linkedin-placeholder"
            onClick={(e) => e.preventDefault()}
            aria-label={`${name} LinkedIn`}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-sharp border border-chrome/15 text-silver hover:border-accent hover:text-accent transition-colors duration-fast"
          >
            <FaLinkedinIn className="w-4 h-4" />
          </a>
          <a
            href="#email-placeholder"
            onClick={(e) => e.preventDefault()}
            aria-label={`Email ${name}`}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-sharp border border-chrome/15 text-silver hover:border-accent hover:text-accent transition-colors duration-fast"
          >
            <HiOutlineMail className="w-4 h-4" />
          </a>
        </div>
        <YuvaMark size={24} className="text-chrome/65" />
      </div>
    </article>
  );
}
