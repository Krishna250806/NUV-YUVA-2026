import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import gsap from "gsap";
import { ArrowUpRight, Sparkles } from "lucide-react";
import {
  EVENT_CATEGORIES,
  EVENTS_LIST,
  EVENTS_PAGE_COPY,
  type EventCategory,
  type FestEvent,
} from "@/data/events";
import { usePageMeta } from "@/hooks/usePageMeta";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { GlitchText } from "@/components/effects/GlitchText";
import { EventDetailPanel } from "@/components/sections/EventDetailPanel";
import { Badge } from "@/components/ui/Badge";
import { GlintStar } from "@/components/ornaments";
import { cn } from "@/lib/utils";

const IMPORTANCE_ORDER = {
  headliner: 0,
  "co-headliner": 1,
  undercard: 2,
} as const;

/**
 * Events Page (/events):
 * - Glow-stick category filter toggles (Cultural, Technical, Sports, Gaming, Music Night)
 * - Stacked festival-lineup composition ordered by importance (headliners largest)
 * - Desktop hover spotlight, GlitchText RGB split, and floating flash preview trail
 * - Dark glass takeover panel for event specifications and rules
 */
export function EventsPage() {
  usePageMeta({
    title: EVENTS_PAGE_COPY.pageTitle,
    description: EVENTS_PAGE_COPY.pageDescription,
  });

  const reducedMotion = useReducedMotion();
  const [searchParams, setSearchParams] = useSearchParams();
  const urlCategory = searchParams.get("category");

  const initialCategory: "all" | EventCategory = EVENT_CATEGORIES.some(
    (c) => c.slug === urlCategory,
  )
    ? (urlCategory as "all" | EventCategory)
    : "all";

  const [activeCategory, setActiveCategory] = useState<"all" | EventCategory>(initialCategory);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<FestEvent | null>(null);

  const previewRef = useRef<HTMLDivElement>(null);
  const [pointerDesktop, setPointerDesktop] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || reducedMotion) {
      setPointerDesktop(false);
      return;
    }
    const mq = window.matchMedia("(pointer: fine) and (hover: hover)");
    const update = () => setPointerDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [reducedMotion]);

  useEffect(() => {
    if (urlCategory && EVENT_CATEGORIES.some((c) => c.slug === urlCategory)) {
      setActiveCategory(urlCategory as "all" | EventCategory);
    }
  }, [urlCategory]);

  const handleCategoryChange = (slug: "all" | EventCategory) => {
    setActiveCategory(slug);
    if (slug === "all") {
      setSearchParams({});
    } else {
      setSearchParams({ category: slug });
    }
  };

  const filteredEvents = useMemo(() => {
    const list =
      activeCategory === "all"
        ? EVENTS_LIST
        : EVENTS_LIST.filter((ev) => ev.category === activeCategory);
    return [...list].sort(
      (a, b) => IMPORTANCE_ORDER[a.importance] - IMPORTANCE_ORDER[b.importance],
    );
  }, [activeCategory]);

  const hoveredEvent = useMemo(
    () => filteredEvents.find((ev) => ev.id === hoveredId) ?? null,
    [filteredEvents, hoveredId],
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!pointerDesktop || !previewRef.current) return;
    gsap.to(previewRef.current, {
      x: e.clientX + 26,
      y: e.clientY - 70,
      duration: 0.24,
      ease: "power3.out",
    });
  };

  return (
    <main
      onMouseMove={handleMouseMove}
      className="min-h-[100dvh] bg-void text-chrome pt-28 pb-24 texture-haze texture-grain relative overflow-x-clip"
    >
      {/* Floating flash-photo preview trail on desktop hover */}
      {pointerDesktop && (
        <div
          ref={previewRef}
          aria-hidden="true"
          className={cn(
            "pointer-events-none fixed top-0 left-0 z-40 w-56 border-2 border-accent bg-void p-1.5 shadow-glow-accent transition-opacity duration-fast",
            hoveredEvent ? "opacity-100" : "opacity-0",
          )}
        >
          {hoveredEvent && (
            <div className="relative aspect-[16/10] overflow-hidden bg-charcoal">
              <img
                src={hoveredEvent.image}
                alt=""
                className="w-full h-full object-cover contrast-125"
              />
              <span className="date-stamp absolute bottom-1.5 right-1.5 bg-void/85 px-1.5 py-0.5 text-[10px]">
                {hoveredEvent.day}
              </span>
            </div>
          )}
        </div>
      )}

      <div className="container-fest relative z-10">
        {/* Header */}
        <header className="pb-10 border-b border-chrome/15">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <span className="label-track text-accent">{EVENTS_PAGE_COPY.kicker}</span>
            <span className="date-stamp">{filteredEvents.length} SETS QUEUED</span>
          </div>

          <h1 className="font-condensed text-[clamp(3.75rem,12vw,9rem)] font-black uppercase leading-[0.86] chrome-text">
            {EVENTS_PAGE_COPY.headline}
          </h1>

          <p className="text-body text-silver mt-4">{EVENTS_PAGE_COPY.subcopy}</p>

          {/* Glow-stick category filter toggles */}
          <div
            role="group"
            aria-label="Filter events by category"
            className="mt-8 flex flex-wrap gap-2.5"
          >
            {EVENT_CATEGORIES.map((cat) => {
              const isSelected = activeCategory === cat.slug;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleCategoryChange(cat.slug)}
                  className={cn(
                    "inline-flex items-center gap-2 min-h-[44px] px-5 py-2 rounded-band border",
                    "label-track transition-[background-color,color,border-color,box-shadow] duration-fast ease-snappy",
                    isSelected
                      ? "bg-accent text-void border-accent shadow-glow-accent-strong"
                      : "bg-charcoal/80 text-silver border-chrome/25 hover:border-accent/70 hover:text-accent",
                  )}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </header>

        {/* Stacked Festival Lineup */}
        <section aria-label="Festival lineup list" className="divide-y divide-chrome/15">
          {filteredEvents.length === 0 ? (
            <p className="py-16 text-silver">{EVENTS_PAGE_COPY.emptyMessage}</p>
          ) : (
            filteredEvents.map((ev) => {
              const isHovered = hoveredId === ev.id;
              const sizeClass =
                ev.importance === "headliner"
                  ? "text-[clamp(2.5rem,7vw,5.75rem)] py-7 sm:py-9"
                  : ev.importance === "co-headliner"
                    ? "text-[clamp(1.85rem,4.5vw,3.65rem)] py-5 sm:py-6"
                    : "text-[clamp(1.45rem,3vw,2.35rem)] py-4 sm:py-5";

              return (
                <button
                  key={ev.id}
                  type="button"
                  onMouseEnter={() => setHoveredId(ev.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onFocus={() => setHoveredId(ev.id)}
                  onBlur={() => setHoveredId(null)}
                  onClick={() => setSelectedEvent(ev)}
                  className={cn(
                    "w-full text-left flex flex-col lg:flex-row lg:items-center justify-between gap-4 px-2 sm:px-4",
                    "transition-colors duration-fast ease-snappy group relative",
                    isHovered ? "bg-surface/45" : "bg-transparent",
                  )}
                >
                  <div className={cn("flex-1 min-w-0", sizeClass)}>
                    <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                      <Badge variant={ev.importance === "headliner" ? "accent" : "chrome"}>
                        {ev.categoryLabel}
                      </Badge>
                      {ev.importance === "headliner" && (
                        <span className="font-stamp text-[11px] tracking-[0.16em] text-accent">
                          HEADLINER
                        </span>
                      )}
                      <span className="font-stamp text-[11px] tracking-[0.14em] text-muted">
                        {ev.day} // {ev.venue}
                      </span>
                    </div>

                    <h2
                      className={cn(
                        "font-condensed font-black uppercase leading-[0.9] tracking-tight break-words",
                        ev.importance === "headliner"
                          ? "text-chrome group-hover:text-accent"
                          : "text-silver group-hover:text-chrome",
                      )}
                    >
                      <GlitchText text={ev.title} active={isHovered} />
                    </h2>
                  </div>

                  <div className="flex items-center gap-4 pb-4 lg:pb-0 shrink-0">
                    <span className="hidden sm:inline-block text-xs text-muted max-w-[22ch] text-right">
                      {ev.tagline}
                    </span>
                    <span
                      className={cn(
                        "inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-sharp border transition-colors duration-fast",
                        isHovered
                          ? "border-accent bg-accent text-void"
                          : "border-chrome/25 text-chrome",
                      )}
                    >
                      {ev.importance === "headliner" ? (
                        <GlintStar size={18} />
                      ) : (
                        <ArrowUpRight className="w-4 h-4" />
                      )}
                    </span>
                  </div>
                </button>
              );
            })
          )}
        </section>
      </div>

      {/* Dark glass slide-over details */}
      <EventDetailPanel
        event={selectedEvent}
        onClose={() => setSelectedEvent(null)}
      />
    </main>
  );
}
