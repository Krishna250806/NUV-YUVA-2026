import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { CURRENT_FEST_DATA, FEST_META } from "@/data/fest";
import { usePageMeta } from "@/hooks/usePageMeta";
import { AnimatedCounter } from "@/components/effects/AnimatedCounter";
import { TicketStub } from "@/components/ui/TicketStub";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { MagneticWrap } from "@/components/effects/MagneticWrap";
import { CrosshairReticle, GlintStar, RazorWing, ThornRing } from "@/components/ornaments";
import { cn } from "@/lib/utils";

/**
 * Current Fest Page (/fest):
 * A wall of rave flyers and posters—hero theme poster, ticket-stub facts &
 * rotated stickers, huge outlined animated stat counters, and asymmetric
 * torn-edge track fragments (zero uniform card grids).
 */
export function CurrentFestPage() {
  usePageMeta({
    title: CURRENT_FEST_DATA.pageTitle,
    description: CURRENT_FEST_DATA.pageDescription,
  });

  const { poster, stubFacts, stickers, stats, tracksHeading, tracks } = CURRENT_FEST_DATA;

  return (
    <main className="bg-void text-chrome pt-24 overflow-x-clip">
      {/* 1. WALL OF POSTERS: MAIN THEME POSTER */}
      <section className="relative section-rhythm texture-haze texture-grain overflow-hidden">
        <ThornRing
          size={240}
          className="pointer-events-none absolute -left-24 top-10 text-chrome/10"
        />

        <div className="container-fest relative z-10 grid lg:grid-cols-12 gap-10 items-start">
          {/* Oversized lead rave poster */}
          <div className="lg:col-span-8 relative">
            <div className="tape-strip w-32 h-7 -rotate-2 absolute -top-3 left-8 z-20" aria-hidden="true" />
            <div className="tape-strip w-24 h-6 rotate-3 absolute -top-2 right-10 z-20" aria-hidden="true" />

            <article className="texture-xerox torn-edge-both p-6 sm:p-10 lg:p-12 -rotate-[0.8deg]">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <Badge variant="toner">{poster.kicker}</Badge>
                <span className="font-stamp text-xs font-bold tracking-[0.16em] text-toner">
                  {poster.stamp}
                </span>
              </div>

              <h1 className="font-condensed font-black uppercase leading-[0.86] tracking-tight text-[clamp(3.75rem,11vw,8.5rem)] text-toner texture-misregister">
                <span className="block">{poster.headlineTop}</span>
                <span className="block">{poster.headlineBottom}</span>
              </h1>

              <p className="font-body text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-toner/85 mt-4">
                {poster.subhead}
              </p>

              <div className="mt-6 relative border-2 border-toner bg-toner aspect-[16/9] overflow-hidden">
                <img
                  src={poster.image}
                  alt={poster.imageAlt}
                  className="w-full h-full object-cover contrast-125 grayscale-[15%]"
                />
                <span className="date-stamp absolute bottom-3 right-3 bg-void/85 px-2 py-0.5">
                  {poster.stamp}
                </span>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <p className="text-sm sm:text-base font-medium text-toner/90 max-w-xl">
                  {poster.manifesto}
                </p>
                <span className="font-marker text-base sm:text-lg text-toner bg-accent px-3 py-1 -rotate-2 shrink-0 self-start sm:self-end">
                  {poster.scribble}
                </span>
              </div>
            </article>
          </div>

          {/* Right column: ticket stubs + rotated stickers */}
          <div className="lg:col-span-4 space-y-6 lg:pt-8">
            <div className="flex flex-wrap gap-3">
              {stickers.map((stk) => (
                <span
                  key={stk.id}
                  style={{ transform: `rotate(${stk.rotation}deg)` }}
                  className={cn(
                    "inline-block px-3.5 py-2 text-xs font-bold uppercase tracking-[0.14em] border",
                    stk.style === "accent" && "bg-accent text-void border-void shadow-glow-accent",
                    stk.style === "paper" && "bg-paper text-toner border-toner shadow-flyer",
                    stk.style === "chrome" && "bg-surface text-chrome border-chrome/35",
                  )}
                >
                  {stk.text}
                </span>
              ))}
            </div>

            <div className="space-y-5 pt-2">
              {stubFacts.map((stub) => (
                <TicketStub key={stub.serial} {...stub} />
              ))}
            </div>

            <div className="pt-2">
              <MagneticWrap>
                <Button asChild variant="primary" size="lg" className="w-full sm:w-auto">
                  <Link to="/events">
                    Jump to Full Lineup <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </Button>
              </MagneticWrap>
            </div>
          </div>
        </div>
      </section>

      {/* 2. OUTLINED ANIMATED STAT COUNTERS */}
      <section className="relative py-20 lg:py-28 bg-charcoal border-y border-chrome/15 texture-halftone-dark overflow-hidden">
        <div className="container-fest">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-12">
            <span className="label-track text-accent">
              EDITION 06 // NUMBERS ON THE WALL
            </span>
            <span className="date-stamp">
              {FEST_META.universityShort} // {FEST_META.city}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {stats.map((stat, idx) => (
              <div
                key={stat.id}
                className={cn(
                  "border-l-2 border-chrome/25 pl-5 py-2",
                  idx % 2 === 1 && "lg:mt-8 border-accent/65",
                )}
              >
                <div className="font-condensed font-black uppercase leading-[0.84] text-[clamp(4.25rem,10vw,7.5rem)] outline-text-accent">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <p className="font-extended text-sm font-bold uppercase text-chrome mt-3">
                  {stat.label}
                </p>
                <p className="text-xs text-muted mt-1">{stat.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ASYMMETRIC FLYER FRAGMENTS FOR THE 5 TRACKS */}
      <section className="relative section-rhythm bg-void texture-haze overflow-hidden">
        <div className="container-fest relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <CrosshairReticle size={20} className="text-accent" />
                <span className="label-track text-accent">{tracksHeading.kicker}</span>
              </div>
              <h2 className="font-condensed text-display font-black uppercase leading-[0.88] chrome-text">
                {tracksHeading.title}
              </h2>
            </div>
            <RazorWing className="w-36 text-chrome/35 hidden md:block" />
          </div>

          {/* Varied span, rotation, and paper/dark contrast—zero uniform grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-y-10 md:gap-8 items-start">
            {tracks.map((track, idx) => {
              const spanMap = [
                "md:col-span-7 md:mt-0",
                "md:col-span-5 md:mt-12",
                "md:col-span-4 md:mt-2",
                "md:col-span-4 md:mt-14",
                "md:col-span-4 md:-mt-2",
              ];

              const isPaper = track.variant === "paper";

              return (
                <article
                  key={track.id}
                  style={{ transform: `rotate(${track.rotationDeg}deg)` }}
                  className={cn(
                    spanMap[idx] ?? "md:col-span-6",
                    "relative pt-3 transition-transform duration-base ease-snappy hover:rotate-0",
                  )}
                >
                  <div
                    aria-hidden="true"
                    className="tape-strip w-20 h-5 -rotate-3 absolute top-0 left-6 z-20"
                  />

                  <div
                    className={cn(
                      "torn-edge-top p-6 sm:p-7",
                      isPaper
                        ? "texture-xerox text-toner"
                        : "bg-surface border border-chrome/30 text-chrome shadow-edge-light texture-halftone-dark",
                    )}
                  >
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className={cn(
                          "font-stamp text-xs font-bold tracking-[0.16em]",
                          isPaper ? "text-toner" : "text-accent",
                        )}
                      >
                        TRACK // {track.index}
                      </span>
                      <GlintStar
                        size={16}
                        className={isPaper ? "text-toner" : "text-accent"}
                      />
                    </div>

                    <h3
                      className={cn(
                        "font-condensed font-black uppercase leading-[0.9] tracking-tight",
                        idx === 0 ? "text-5xl sm:text-6xl" : "text-4xl sm:text-5xl",
                        isPaper && "texture-misregister",
                      )}
                    >
                      {track.title}
                    </h3>

                    <p
                      className={cn(
                        "text-sm mt-3",
                        isPaper ? "text-toner/85 font-medium" : "text-silver",
                      )}
                    >
                      {track.tagline}
                    </p>

                    <ul className="mt-4 flex flex-wrap gap-2">
                      {track.highlights.map((h) => (
                        <li
                          key={h}
                          className={cn(
                            "text-[11px] font-bold uppercase tracking-wider px-2.5 py-1",
                            isPaper
                              ? "bg-toner text-paper"
                              : "bg-void/90 text-chrome border border-chrome/25",
                          )}
                        >
                          {h}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 pt-4 border-t border-current/15">
                      <Link
                        to={`/events?category=${track.categorySlug}`}
                        className={cn(
                          "inline-flex items-center gap-1.5 min-h-[44px] label-track transition-colors duration-fast",
                          isPaper
                            ? "text-toner hover:underline"
                            : "text-accent hover:text-chrome",
                        )}
                      >
                        <span>Filter {track.title} Events</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
