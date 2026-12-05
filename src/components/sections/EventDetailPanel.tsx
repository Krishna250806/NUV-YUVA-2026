import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Calendar, Clock, MapPin, Trophy, Users, X } from "lucide-react";
import { EVENTS_PAGE_COPY, type FestEvent } from "@/data/events";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { MagneticWrap } from "@/components/effects/MagneticWrap";
import { GlintStar } from "@/components/ornaments";

interface EventDetailPanelProps {
  event: FestEvent | null;
  onClose: () => void;
}

/**
 * Dark glass slide-over detail panel for selected Events lineup entries.
 */
export function EventDetailPanel({ event, onClose }: EventDetailPanelProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!event) return;
    closeBtnRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [event, onClose]);

  if (!event) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="event-detail-title"
      className="fixed inset-0 z-[72] flex justify-end"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className="absolute inset-0 bg-void/80 backdrop-blur-sm"
      />

      {/* Dark glass panel */}
      <aside className="relative z-10 w-full max-w-2xl h-full bg-charcoal/95 backdrop-blur-xl border-l border-accent/40 overflow-y-auto shadow-edge-light flex flex-col">
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-6 py-4 bg-void/90 backdrop-blur-md border-b border-chrome/15">
          <div className="flex items-center gap-2.5">
            <Badge variant="accent">{event.categoryLabel}</Badge>
            <Badge variant="chrome">{event.importance.toUpperCase()}</Badge>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label={EVENTS_PAGE_COPY.closePanelLabel}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-sharp border border-chrome/25 text-chrome hover:border-accent hover:text-accent transition-colors duration-fast"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6 flex-1">
          {/* 35mm visual header */}
          <div className="relative aspect-[16/9] border border-chrome/25 overflow-hidden bg-void">
            <img
              src={event.image}
              alt={event.imageAlt}
              className="w-full h-full object-cover contrast-115"
            />
            <span className="date-stamp absolute bottom-3 right-3 bg-void/85 px-2 py-0.5">
              {event.day}
            </span>
          </div>

          <div>
            <h2
              id="event-detail-title"
              className="font-condensed text-5xl sm:text-6xl font-black uppercase leading-[0.88] chrome-text"
            >
              {event.title}
            </h2>
            <p className="font-extended text-sm sm:text-base text-accent mt-2">
              {event.tagline}
            </p>
          </div>

          <p className="text-body text-silver">{event.description}</p>

          {/* Spec grid */}
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <div className="edge-lit bg-void/80 p-4 rounded-sharp">
              <dt className="flex items-center gap-2 label-track text-muted mb-1">
                <Calendar className="w-3.5 h-3.5 text-accent" /> DAY
              </dt>
              <dd className="text-sm font-semibold text-chrome">{event.day}</dd>
            </div>
            <div className="edge-lit bg-void/80 p-4 rounded-sharp">
              <dt className="flex items-center gap-2 label-track text-muted mb-1">
                <Clock className="w-3.5 h-3.5 text-accent" /> SET TIME
              </dt>
              <dd className="text-sm font-semibold text-chrome">{event.time}</dd>
            </div>
            <div className="edge-lit bg-void/80 p-4 rounded-sharp">
              <dt className="flex items-center gap-2 label-track text-muted mb-1">
                <MapPin className="w-3.5 h-3.5 text-accent" /> ARENA
              </dt>
              <dd className="text-sm font-semibold text-chrome">{event.venue}</dd>
            </div>
            <div className="edge-lit bg-void/80 p-4 rounded-sharp">
              <dt className="flex items-center gap-2 label-track text-muted mb-1">
                <Users className="w-3.5 h-3.5 text-accent" /> SQUAD SIZE
              </dt>
              <dd className="text-sm font-semibold text-chrome">{event.teamSize}</dd>
            </div>
          </dl>

          <div className="edge-lit bg-surface/70 p-4 rounded-sharp flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <Trophy className="w-5 h-5 text-accent shrink-0" />
              <div>
                <span className="block label-track text-muted">PRIZES &amp; HONOURS</span>
                <span className="text-sm font-semibold text-chrome">{event.prizePlaceholder}</span>
              </div>
            </div>
            <GlintStar size={18} className="text-accent shrink-0" />
          </div>

          <div className="space-y-3">
            <h3 className="label-track text-accent">FLOOR RULES (SUMMARY)</h3>
            <ul className="space-y-2">
              {event.rules.map((rule, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-silver">
                  <span className="font-stamp text-xs text-accent mt-0.5">0{idx + 1}</span>
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="p-6 border-t border-chrome/15 bg-void/90 flex flex-wrap items-center justify-between gap-4">
          <MagneticWrap>
            <Button asChild variant="primary" size="lg">
              <Link to="/register" onClick={onClose}>
                {EVENTS_PAGE_COPY.registerCta}
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </Button>
          </MagneticWrap>
          <Button variant="ghost" onClick={onClose}>
            Back to Lineup
          </Button>
        </div>
      </aside>
    </div>
  );
}
