import { cn } from "@/lib/utils";
import { Badge } from "./Badge";
import { GlintStar } from "@/components/ornaments";

interface TicketStubProps {
  serial: string;
  gate: string;
  label: string;
  title: string;
  subtitle: string;
  dateStamp: string;
  note: string;
  className?: string;
}

/** Perforated Y2K rave/venue admission ticket stub with barcode strip. */
export function TicketStub({
  serial,
  gate,
  label,
  title,
  subtitle,
  dateStamp,
  note,
  className,
}: TicketStubProps) {
  return (
    <article
      className={cn(
        "relative flex flex-col sm:flex-row items-stretch bg-charcoal border border-chrome/30 rounded-stub overflow-hidden shadow-edge-light",
        className,
      )}
    >
      {/* Left main stub */}
      <div className="relative flex-1 p-5 sm:p-6 texture-halftone-dark">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <Badge variant="accent">{label}</Badge>
          <span className="date-stamp" aria-label={`Date stamp ${dateStamp}`}>
            {dateStamp}
          </span>
        </div>

        <p className="label-track text-muted mb-1">{gate}</p>
        <h3 className="font-condensed text-4xl sm:text-5xl font-black uppercase text-chrome tracking-tight">
          {title}
        </h3>
        <p className="text-sm text-silver mt-1.5">{subtitle}</p>

        <div className="mt-5 pt-3 border-t border-chrome/15 flex items-center justify-between gap-3">
          <span className="font-stamp text-[11px] tracking-[0.16em] text-muted uppercase">
            {note}
          </span>
          <GlintStar size={18} className="text-accent shrink-0" />
        </div>
      </div>

      {/* Perforated tear divider */}
      <div
        aria-hidden="true"
        className="relative flex sm:flex-col items-center justify-between px-4 sm:px-0 py-0 sm:py-3 border-t sm:border-t-0 sm:border-l border-dashed border-chrome/35 bg-surface/60"
      >
        <span className="hidden sm:block -ml-2.5 -mt-5 w-5 h-5 rounded-full bg-void border border-chrome/25" />
        <span className="hidden sm:block -ml-2.5 -mb-5 w-5 h-5 rounded-full bg-void border border-chrome/25" />
      </div>

      {/* Right tear-off counterfoil */}
      <div className="sm:w-40 bg-surface p-4 sm:p-5 flex sm:flex-col items-center justify-between gap-3">
        <div className="text-left sm:text-center">
          <span className="block label-track text-[10px] text-muted">SERIAL</span>
          <span className="font-stamp text-xs font-bold tracking-widest text-accent">{serial}</span>
        </div>

        {/* Crisp geometric barcode bars */}
        <div
          aria-hidden="true"
          className="flex items-stretch gap-[2px] h-9 sm:h-12 sm:w-full justify-center opacity-85"
        >
          {[3, 1, 2, 4, 1, 2, 1, 3, 2, 1, 4, 2, 1, 3, 1, 2, 3].map((w, idx) => (
            <span
              key={idx}
              className="bg-chrome block"
              style={{ width: `${w}px` }}
            />
          ))}
        </div>

        <span className="font-condensed text-lg font-extrabold tracking-wider text-chrome/80 uppercase">
          ADMIT ONE
        </span>
      </div>
    </article>
  );
}
