import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { HiOutlineMail } from "react-icons/hi";
import { ChevronRight, Users } from "lucide-react";
import {
  COMMITTEE_COPY,
  core,
  faculty,
  teams,
  type Team,
} from "@/data/committee";
import { usePageMeta } from "@/hooks/usePageMeta";
import { PassPhoto } from "@/components/ui/PassPhoto";
import { LanyardPassCard } from "@/components/ui/LanyardPassCard";
import { Badge } from "@/components/ui/Badge";
import { BarbedDivider, CrosshairReticle, GlintStar, ThornRing } from "@/components/ornaments";
import { cn } from "@/lib/utils";

function TeamPanelContent({ team, indexNumber }: { team: Team; indexNumber: string }) {
  const totalCount = 1 + team.members.length;

  return (
    <div className="space-y-6">
      <div className="border-b border-chrome/15 pb-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-2">
            <Badge variant="accent">TEAM {indexNumber}</Badge>
            <Badge variant="chrome">
              <Users className="w-3 h-3" /> {totalCount} MEMBERS
            </Badge>
          </div>
          <span className="font-stamp text-[11px] tracking-[0.14em] text-muted uppercase">
            ?team={team.slug}
          </span>
        </div>

        <h3 className="font-condensed text-5xl sm:text-6xl font-black uppercase leading-[0.88] chrome-text">
          {team.name}
        </h3>
        <p className="text-sm sm:text-base text-silver mt-2">{team.tagline}</p>
      </div>

      {/* Team Lead pass first */}
      <div>
        <p className="label-track text-accent mb-3">01 // TEAM LEAD</p>
        <LanyardPassCard
          tierLabel="TEAM LEAD"
          variant="lead"
          member={team.lead}
          serial={`${team.slug.slice(0, 3).toUpperCase()}-01`}
        />
      </div>

      {/* Crew passes */}
      <div>
        <p className="label-track text-muted mb-3">
          02 // CREW PASSES ({team.members.length})
        </p>
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {team.members.map((member, mIdx) => (
            <LanyardPassCard
              key={member.id}
              tierLabel="CREW"
              variant="crew"
              member={member}
              serial={`${team.slug.slice(0, 3).toUpperCase()}-0${mIdx + 2}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Committee Page (/committee):
 * - Tier 1: Calm, formal Faculty Coordinators authority band (zero tilt/effects)
 * - Tier 2: 3 Core ALL ACCESS passes on hanging lanyards with staggered heights
 * - Tier 3: Lineup-style 10-team index with sticky right panel on desktop,
 *   horizontal swipe/accordion on mobile, ?team=<slug> URL sync, Arrow+Enter
 *   keyboard navigation, and screen-reader announcements.
 */
export function CommitteePage() {
  usePageMeta({
    title: COMMITTEE_COPY.pageTitle,
    description: COMMITTEE_COPY.pageDescription,
  });

  const [searchParams, setSearchParams] = useSearchParams();
  const querySlug = searchParams.get("team");

  const resolvedSlug = useMemo(() => {
    if (querySlug && teams.some((t) => t.slug === querySlug)) return querySlug;
    return teams[0].slug;
  }, [querySlug]);

  const [activeSlug, setActiveSlug] = useState<string>(resolvedSlug);
  const desktopButtonsRef = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    setActiveSlug(resolvedSlug);
  }, [resolvedSlug]);

  const activeIndex = Math.max(
    0,
    teams.findIndex((t) => t.slug === activeSlug),
  );
  const activeTeam = teams[activeIndex] ?? teams[0];

  const selectTeam = (slug: string) => {
    setActiveSlug(slug);
    setSearchParams({ team: slug }, { replace: true });
  };

  const handleIndexKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      nextIdx = (idx + 1) % teams.length;
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      nextIdx = (idx - 1 + teams.length) % teams.length;
    } else if (e.key === "Home") {
      nextIdx = 0;
    } else if (e.key === "End") {
      nextIdx = teams.length - 1;
    }

    if (nextIdx !== null) {
      e.preventDefault();
      const targetBtn = desktopButtonsRef.current[nextIdx];
      targetBtn?.focus();
      selectTeam(teams[nextIdx].slug);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      selectTeam(teams[idx].slug);
    }
  };

  const coreStagger = ["lg:mt-0", "lg:mt-10", "lg:mt-3"];

  return (
    <main className="min-h-[100dvh] bg-void text-chrome pt-28 pb-24 overflow-x-clip">
      {/* Page Title */}
      <header className="container-fest pb-12 border-b border-chrome/15">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="label-track text-accent">{COMMITTEE_COPY.headerKicker}</span>
          <span className="date-stamp">FACULTY // 3 CORE // 10 TEAMS</span>
        </div>

        <h1 className="font-condensed text-[clamp(3.75rem,12vw,9rem)] font-black uppercase leading-[0.86] chrome-text">
          {COMMITTEE_COPY.headerTitle}
        </h1>
        <p className="text-body text-silver mt-4">{COMMITTEE_COPY.headerSubcopy}</p>
      </header>

      {/* TIER 1: FACULTY COORDINATORS (Calm, formal, zero tilt/heavy effects) */}
      <section
        aria-labelledby="faculty-heading"
        className="py-16 lg:py-20 bg-charcoal/65 border-b border-chrome/15"
      >
        <div className="container-fest">
          <div className="mb-10">
            <p className="label-track text-muted mb-2">
              TIER 01 // {COMMITTEE_COPY.facultyBandLabel}
            </p>
            <h2
              id="faculty-heading"
              className="font-extended text-h2 font-bold uppercase text-chrome"
            >
              {COMMITTEE_COPY.facultyBandTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {faculty.map((fac) => (
              <article
                key={fac.id}
                className="bg-void/90 border border-chrome/25 rounded-card p-5 sm:p-6 grid sm:grid-cols-[160px_1fr] gap-5 items-center"
              >
                <PassPhoto
                  src={fac.photo}
                  alt={`${fac.name} — ${fac.designation}`}
                  className="aspect-[4/5] w-full max-w-[180px] mx-auto sm:mx-0"
                />
                <div className="space-y-2">
                  <span className="label-track text-silver text-[11px]">{fac.role}</span>
                  <h3 className="font-extended text-xl sm:text-2xl font-bold text-chrome leading-snug">
                    {fac.name}
                  </h3>
                  <p className="text-sm font-medium text-accent">{fac.designation}</p>
                  <p className="text-sm text-muted">{fac.department}</p>
                  {fac.socials?.email && (
                    <a
                      href={`mailto:${fac.socials.email}`}
                      className="inline-flex items-center gap-2 min-h-[44px] text-xs text-silver hover:text-accent transition-colors duration-fast pt-1"
                    >
                      <HiOutlineMail className="w-4 h-4" />
                      <span>{fac.socials.email}</span>
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TIER 2: CORE COMMITTEE (3 BIGGEST CARDS ON LANYARDS, STAGGERED HEIGHTS) */}
      <section
        aria-labelledby="core-heading"
        className="relative section-rhythm bg-void texture-haze overflow-hidden border-b border-chrome/15"
      >
        <ThornRing
          size={240}
          className="pointer-events-none absolute -left-24 top-16 text-accent/10"
        />

        <div className="container-fest relative z-10">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
            <div>
              <p className="label-track text-accent mb-2">{COMMITTEE_COPY.coreKicker}</p>
              <h2
                id="core-heading"
                className="font-condensed text-display font-black uppercase leading-[0.88] chrome-text"
              >
                {COMMITTEE_COPY.coreTitle}
              </h2>
            </div>
            <Badge variant="wristband">ALL ACCESS // 03 LEADS</Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            {core.map((member, idx) => (
              <LanyardPassCard
                key={member.id}
                tierLabel="ALL ACCESS"
                variant="core"
                member={member}
                subtitle={`${member.role} — ${member.portfolio}`}
                quote={member.quote}
                serial={`CORE-0${idx + 1}`}
                showLanyard
                className={coreStagger[idx] ?? ""}
              />
            ))}
          </div>
        </div>
      </section>

      {/* TIER 3: 10 TEAMS LINEUP INDEX + STICKY DETAIL PANEL */}
      <section
        aria-labelledby="teams-heading"
        className="relative section-rhythm bg-charcoal texture-halftone-dark"
      >
        <div className="container-fest">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <div className="flex items-center gap-2.5 mb-2">
                <CrosshairReticle size={18} className="text-accent" />
                <span className="label-track text-accent">{COMMITTEE_COPY.teamsKicker}</span>
              </div>
              <h2
                id="teams-heading"
                className="font-condensed text-display font-black uppercase leading-[0.88] chrome-text"
              >
                {COMMITTEE_COPY.teamsTitle}
              </h2>
            </div>

            <p className="text-xs text-muted font-stamp uppercase tracking-[0.12em]">
              {COMMITTEE_COPY.teamsHint}
            </p>
          </div>

          {/* Polite screen-reader live announcement when active team changes */}
          <p className="sr-only" aria-live="polite" aria-atomic="true">
            Active team: {activeTeam.name}, {1 + activeTeam.members.length} members, led by{" "}
            {activeTeam.lead.name}.
          </p>

          {/* MOBILE: Horizontal swipeable selector (01-10) */}
          <div className="lg:hidden mb-6">
            <div
              role="tablist"
              aria-label="Select one of the 10 organizing teams"
              className="flex gap-2.5 overflow-x-auto pb-3"
            >
              {teams.map((team, idx) => {
                const isSelected = team.slug === activeTeam.slug;
                const num = String(idx + 1).padStart(2, "0");
                return (
                  <button
                    key={team.slug}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    onClick={() => selectTeam(team.slug)}
                    className={cn(
                      "shrink-0 min-h-[48px] px-4 py-2.5 rounded-sharp border text-left transition-colors duration-fast",
                      isSelected
                        ? "bg-accent text-void border-accent shadow-glow-accent"
                        : "bg-void/90 text-chrome border-chrome/25",
                    )}
                  >
                    <span className="block font-stamp text-[10px] tracking-widest opacity-80">
                      {num} // {1 + team.members.length} PAX
                    </span>
                    <span className="block font-condensed text-2xl font-black uppercase leading-none mt-0.5">
                      {team.name}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="edge-lit bg-void/90 p-5 rounded-card mt-4">
              <TeamPanelContent
                team={activeTeam}
                indexNumber={String(activeIndex + 1).padStart(2, "0")}
              />
            </div>
          </div>

          {/* DESKTOP: Left festival lineup index (01-10) + Right sticky detail panel */}
          <div className="hidden lg:grid lg:grid-cols-12 gap-10 items-start">
            <div
              role="tablist"
              aria-label="Organizing teams lineup index"
              aria-orientation="vertical"
              className="lg:col-span-6 divide-y divide-chrome/15 border-y border-chrome/15"
            >
              {teams.map((team, idx) => {
                const isSelected = team.slug === activeTeam.slug;
                const num = String(idx + 1).padStart(2, "0");
                const count = 1 + team.members.length;

                return (
                  <button
                    key={team.slug}
                    ref={(el) => {
                      desktopButtonsRef.current[idx] = el;
                    }}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    aria-controls="active-team-panel"
                    onClick={() => selectTeam(team.slug)}
                    onKeyDown={(e) => handleIndexKeyDown(e, idx)}
                    className={cn(
                      "w-full text-left py-4 px-4 flex items-center justify-between gap-4",
                      "transition-colors duration-fast ease-snappy group relative",
                      isSelected
                        ? "bg-void/95 border-l-4 border-accent"
                        : "hover:bg-surface/45 border-l-4 border-transparent",
                    )}
                  >
                    <div className="flex items-baseline gap-4 min-w-0">
                      <span
                        className={cn(
                          "font-stamp text-xs tracking-[0.16em] shrink-0",
                          isSelected ? "text-accent" : "text-muted group-hover:text-chrome",
                        )}
                      >
                        {num}
                      </span>
                      <div className="min-w-0">
                        <span
                          className={cn(
                            "block font-condensed text-5xl xl:text-6xl font-black uppercase leading-[0.88] tracking-tight truncate",
                            isSelected
                              ? "text-accent"
                              : "text-chrome group-hover:text-accent/90",
                          )}
                        >
                          {team.name}
                        </span>
                        <span className="block text-xs text-muted mt-1 truncate">
                          {team.tagline}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className="font-stamp text-[11px] tracking-widest text-silver">
                        {count} PAX
                      </span>
                      {isSelected ? (
                        <GlintStar size={18} className="text-accent" />
                      ) : (
                        <ChevronRight className="w-4 h-4 text-chrome/45 group-hover:text-accent" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Sticky right active-team panel */}
            <aside
              id="active-team-panel"
              role="tabpanel"
              aria-label={`${activeTeam.name} team details`}
              className="lg:col-span-6 lg:sticky lg:top-24 edge-lit bg-void/95 p-7 rounded-card shadow-edge-light"
            >
              <TeamPanelContent
                team={activeTeam}
                indexNumber={String(activeIndex + 1).padStart(2, "0")}
              />
            </aside>
          </div>

          <BarbedDivider className="w-full h-5 text-accent/45 mt-16" />
        </div>
      </section>
    </main>
  );
}
