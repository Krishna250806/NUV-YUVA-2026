import { useEffect, useMemo, useRef, useState } from "react";
import { Clock, MapPin, Radio } from "lucide-react";
import {
  TIMELINE_COPY,
  TIMELINE_DAYS,
  type AtmospherePhase,
} from "@/data/timeline";
import { usePageMeta } from "@/hooks/usePageMeta";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Badge } from "@/components/ui/Badge";
import { CrosshairReticle, GlintStar } from "@/components/ornaments";
import { cn } from "@/lib/utils";

const ATMOSPHERE_BACKDROP: Record<AtmospherePhase, string> = {
  dusk: "radial-gradient(ellipse 80% 55% at 80% 15%, rgba(255, 77, 26, 0.11), transparent 65%), radial-gradient(ellipse 70% 50% at 15% 40%, rgba(124, 92, 255, 0.08), transparent 65%)",
  peak: "radial-gradient(ellipse 75% 55% at 70% 25%, rgba(200, 255, 26, 0.11), transparent 65%), radial-gradient(ellipse 65% 45% at 20% 70%, rgba(230, 233, 242, 0.06), transparent 65%)",
  blackout:
    "radial-gradient(ellipse 60% 45% at 50% 50%, rgba(200, 255, 26, 0.05), transparent 65%)",
  dawn: "radial-gradient(ellipse 85% 55% at 50% 90%, rgba(196, 214, 255, 0.13), transparent 70%), radial-gradient(ellipse 50% 35% at 20% 20%, rgba(255, 77, 26, 0.06), transparent 60%)",
};

/**
 * Timeline Page (/timeline):
 * - Shifts room atmosphere on scroll (Dusk -> Peak Night -> Blackout -> Dawn Light)
 * - Laser line vertical progress rail filling as you scroll down the run sheet
 * - Day 1 / Day 2 / Day 3 segmented toggle
 * - Mobile vertical layout with sticky time markers; live/next slot glows in accent green
 */
export function TimelinePage() {
  usePageMeta({
    title: TIMELINE_COPY.pageTitle,
    description: TIMELINE_COPY.pageDescription,
  });

  const reducedMotion = useReducedMotion();
  const [selectedSlug, setSelectedSlug] = useState<"day-1" | "day-2" | "day-3">("day-1");
  const [activeAtmosphere, setActiveAtmosphere] = useState<AtmospherePhase>("dusk");
  const [railProgress, setRailProgress] = useState<number>(reducedMotion ? 100 : 12);

  const scheduleRef = useRef<HTMLDivElement>(null);
  const slotRefs = useRef<Record<string, HTMLElement | null>>({});

  const activeDay = useMemo(
    () => TIMELINE_DAYS.find((d) => d.slug === selectedSlug) ?? TIMELINE_DAYS[0],
    [selectedSlug],
  );

  // Scroll-driven laser rail progress
  useEffect(() => {
    if (reducedMotion) {
      setRailProgress(100);
      return;
    }

    let rafId = 0;
    const updateRail = () => {
      rafId = 0;
      const el = scheduleRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewportAnchor = window.innerHeight * 0.45;
      const traveled = viewportAnchor - rect.top;
      const pct = Math.max(4, Math.min(100, (traveled / Math.max(1, rect.height)) * 100));
      setRailProgress(pct);
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateRail);
    };

    updateRail();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [activeDay.slug, reducedMotion]);

  // Observe visible schedule slots to shift room atmosphere cleanly
  useEffect(() => {
    setActiveAtmosphere(activeDay.slots[0]?.atmosphere ?? "dusk");

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const top = visible[0];
        if (!top) return;
        const phase = top.target.getAttribute("data-atmosphere") as AtmospherePhase | null;
        if (phase) setActiveAtmosphere(phase);
      },
      { rootMargin: "-30% 0px -45% 0px", threshold: [0.15, 0.45, 0.75] },
    );

    activeDay.slots.forEach((slot) => {
      const node = slotRefs.current[slot.id];
      if (node) observer.observe(node);
    });

    return () => observer.disconnect();
  }, [activeDay]);

  const atmosphereInfo = TIMELINE_COPY.atmosphereLabels[activeAtmosphere];

  return (
    <main
      className={cn(
        "min-h-[100dvh] pt-28 pb-24 text-chrome relative overflow-x-clip transition-colors duration-slow ease-glide",
        activeAtmosphere === "blackout" ? "bg-[#040308]" : "bg-void",
      )}
    >
      {/* Dynamic atmosphere radial wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-slow ease-glide"
        style={{ backgroundImage: ATMOSPHERE_BACKDROP[activeAtmosphere] }}
      />
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 texture-grain opacity-75" />

      <div className="container-fest relative z-10">
        {/* Header & Day Switch */}
        <header className="pb-10 border-b border-chrome/15">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <span className="label-track text-accent">{TIMELINE_COPY.kicker}</span>
            <Badge variant="chrome">{atmosphereInfo.code}</Badge>
          </div>

          <h1 className="font-condensed text-[clamp(3.75rem,12vw,9rem)] font-black uppercase leading-[0.86] chrome-text">
            {TIMELINE_COPY.headline}
          </h1>

          <p className="text-body text-silver mt-4">{TIMELINE_COPY.subcopy}</p>

          {/* Sticky Day Toggle + Current Atmosphere HUD */}
          <div className="mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Select fest day"
              className="inline-flex flex-wrap gap-2 bg-charcoal/85 p-1.5 border border-chrome/25 rounded-sharp"
            >
              {TIMELINE_DAYS.map((day) => {
                const selected = day.slug === activeDay.slug;
                return (
                  <button
                    key={day.slug}
                    role="tab"
                    type="button"
                    aria-selected={selected}
                    onClick={() => setSelectedSlug(day.slug)}
                    className={cn(
                      "min-h-[44px] px-5 py-2 rounded-sharp text-left transition-[background-color,color,box-shadow] duration-fast ease-snappy",
                      selected
                        ? "bg-accent text-void shadow-glow-accent"
                        : "text-silver hover:text-chrome hover:bg-surface/60",
                    )}
                  >
                    <span className="block font-condensed text-2xl font-black uppercase leading-none">
                      {day.label}
                    </span>
                    <span className="block font-stamp text-[10px] tracking-[0.14em] opacity-80">
                      {day.dateLabel}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="edge-lit bg-charcoal/80 px-4 py-3 rounded-sharp flex items-center gap-3">
              <CrosshairReticle size={20} className="text-accent shrink-0" />
              <div>
                <span className="block label-track text-[10px] text-muted">
                  SCROLL ATMOSPHERE
                </span>
                <span className="text-xs font-semibold text-chrome">
                  {atmosphereInfo.code} — {atmosphereInfo.label}
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Active Day Banner */}
        <div className="py-6 flex flex-wrap items-center justify-between gap-3 border-b border-chrome/10">
          <p className="font-extended text-sm sm:text-base font-bold uppercase text-silver">
            {activeDay.label} // {activeDay.subtitle}
          </p>
          <span className="date-stamp">{activeDay.dateLabel}</span>
        </div>

        {/* Schedule with Vertical Laser Progress Rail */}
        <div ref={scheduleRef} className="relative mt-10 pl-7 sm:pl-12">
          {/* Background track rail */}
          <div
            aria-hidden="true"
            className="absolute left-2 sm:left-4 top-0 bottom-0 w-[2px] bg-chrome/15"
          />

          {/* Filling glowing laser rail */}
          <div
            aria-hidden="true"
            className="absolute left-2 sm:left-4 top-0 w-[2px] bg-accent shadow-glow-accent transition-[height] duration-150 ease-linear"
            style={{ height: `${railProgress}%` }}
          >
            <span className="absolute bottom-0 -left-[4px] w-2.5 h-2.5 rounded-full bg-chrome shadow-glow-accent-strong" />
          </div>

          <div className="space-y-10 sm:space-y-12">
            {activeDay.slots.map((slot) => {
              const isLive = slot.status === "live-next";
              const atm = TIMELINE_COPY.atmosphereLabels[slot.atmosphere];

              return (
                <article
                  key={slot.id}
                  ref={(el) => {
                    slotRefs.current[slot.id] = el;
                  }}
                  data-atmosphere={slot.atmosphere}
                  className="relative grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
                >
                  {/* Node marker on laser rail */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute -left-[25px] sm:-left-[37px] top-3 w-3.5 h-3.5 rotate-45 border transition-colors duration-fast",
                      isLive
                        ? "bg-accent border-void shadow-glow-accent-strong"
                        : "bg-void border-chrome/55",
                    )}
                  />

                  {/* Time Marker: sticky on mobile scroll, left column on desktop */}
                  <div className="md:col-span-4 sticky top-20 z-20 md:static bg-void/90 md:bg-transparent backdrop-blur-sm md:backdrop-blur-none py-2 md:py-0 border-b border-chrome/10 md:border-b-0">
                    <div className="flex items-baseline gap-3 md:block">
                      <time
                        className={cn(
                          "font-condensed font-black tabular-nums leading-[0.85] tracking-tight block",
                          "text-[clamp(2.75rem,7vw,5rem)]",
                          isLive ? "text-accent" : "chrome-text",
                        )}
                      >
                        {slot.time}
                      </time>
                      <span className="font-stamp text-xs tracking-[0.14em] text-muted">
                        UNTIL {slot.endTime} IST
                      </span>
                    </div>

                    <span className="inline-block mt-1.5 font-stamp text-[10px] tracking-[0.16em] text-silver/80 uppercase">
                      {atm.code}
                    </span>
                  </div>

                  {/* Slot Card */}
                  <div
                    className={cn(
                      "md:col-span-8 p-6 sm:p-7 rounded-card border transition-[border-color,box-shadow] duration-base",
                      isLive
                        ? "bg-charcoal border-accent shadow-glow-accent"
                        : "bg-charcoal/75 border-chrome/20 shadow-edge-light",
                    )}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <div className="flex flex-wrap items-center gap-2">
                        {isLive && (
                          <Badge variant="accent" className="animate-safe-beacon">
                            <Radio className="w-3 h-3" />
                            {TIMELINE_COPY.liveBadge}
                          </Badge>
                        )}
                        <Badge variant="chrome">{slot.category}</Badge>
                      </div>
                      <GlintStar
                        size={16}
                        className={isLive ? "text-accent" : "text-chrome/40"}
                      />
                    </div>

                    <h2 className="font-condensed text-3xl sm:text-5xl font-black uppercase leading-[0.9] text-chrome">
                      {slot.title}
                    </h2>

                    <p className="text-sm sm:text-base text-silver mt-3">
                      {slot.description}
                    </p>

                    <div className="mt-5 pt-3 border-t border-chrome/15 flex flex-wrap items-center gap-5 text-xs text-muted">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-accent" />
                        {slot.venue}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-silver" />
                        {slot.time} — {slot.endTime}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </main>
  );
}
