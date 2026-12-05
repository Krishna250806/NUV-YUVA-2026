import { cn } from "@/lib/utils";
import { Badge } from "./Badge";

interface FlyerScrapProps {
  badge: string;
  headline: string;
  subhead: string;
  scribble: string;
  dateStamp: string;
  image: string;
  imageAlt: string;
  rotationDeg?: number;
  className?: string;
}

/** Photocopied xerox rave flyer scrap with masking tape, torn edge, and flash photo. */
export function FlyerScrap({
  badge,
  headline,
  subhead,
  scribble,
  dateStamp,
  image,
  imageAlt,
  rotationDeg = -1.5,
  className,
}: FlyerScrapProps) {
  return (
    <article
      className={cn("relative max-w-md pt-3", className)}
      style={{ transform: `rotate(${rotationDeg}deg)` }}
    >
      {/* Masking tape strip */}
      <div
        aria-hidden="true"
        className="tape-strip absolute top-0 left-1/2 -translate-x-1/2 w-24 h-6 -rotate-2 z-20"
      />

      <div className="texture-xerox torn-edge-both p-5 sm:p-6 relative">
        <div className="flex items-center justify-between gap-2 mb-3">
          <Badge variant="toner">{badge}</Badge>
          <span className="font-stamp text-xs font-bold tracking-[0.16em] text-toner/80">
            {dateStamp}
          </span>
        </div>

        <div className="relative overflow-hidden border-2 border-toner bg-toner mb-4 aspect-[16/10]">
          <img
            src={image}
            alt={imageAlt}
            loading="lazy"
            className="w-full h-full object-cover contrast-125 grayscale-[18%]"
          />
          <span className="date-stamp absolute bottom-2 right-2 bg-void/80 px-1.5 py-0.5">
            {dateStamp}
          </span>
        </div>

        <h3 className="font-condensed text-4xl sm:text-5xl font-black uppercase leading-[0.92] text-toner tracking-tight texture-misregister">
          {headline}
        </h3>
        <p className="font-body text-xs font-bold uppercase tracking-[0.14em] text-toner/80 mt-2">
          {subhead}
        </p>

        <p className="font-marker text-base text-toner mt-4 -rotate-1 inline-block bg-accent px-2 py-0.5">
          {scribble}
        </p>
      </div>
    </article>
  );
}
