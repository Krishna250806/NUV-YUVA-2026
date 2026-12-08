import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { HOME_COPY } from "@/data/home";
import { FEST_META } from "@/data/fest";
import { usePageMeta } from "@/hooks/usePageMeta";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { MirrorBallHero } from "@/components/three/MirrorBallHero";
import { MidnightCountdown } from "@/components/sections/MidnightCountdown";
import { ScrollVelocityMarquee } from "@/components/sections/ScrollVelocityMarquee";
import { FlyerTeasersSection } from "@/components/sections/FlyerTeasersSection";
import { CommitteeTeaserSection } from "@/components/sections/CommitteeTeaserSection";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { MagneticWrap } from "@/components/effects/MagneticWrap";
import { GlintStar } from "@/components/ornaments";

/**
 * Home Page (/):
 * 1. Hero 3D Mirror Ball depth-layered behind & in front of colossal NUV YUVA 6.0 type
 * 2. Midnight Countdown to 19 Feb 2027
 * 3. Diagonal Scroll-Velocity Keyword Marquee
 * 4. Torn Flyer-Scrap Teasers
 * 5. Committee Teaser (3 Core passes on lanyards + Meet all 10 teams)
 */
export function HomePage() {
  usePageMeta({
    title: HOME_COPY.pageTitle,
    description: HOME_COPY.pageDescription,
  });

  const reducedMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const backTypeRef = useRef<HTMLDivElement>(null);
  const frontTypeRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef(0);

  useEffect(() => {
    if (reducedMotion) return;
    let rafId = 0;

    const updateOnScroll = () => {
      rafId = 0;
      if (!heroRef.current) return;
      const height = heroRef.current.offsetHeight || window.innerHeight;
      const progress = Math.max(0, Math.min(1, window.scrollY / (height * 0.85)));
      scrollProgressRef.current = progress;

      if (backTypeRef.current) {
        backTypeRef.current.style.transform = `translate3d(0, ${progress * -36}px, 0)`;
      }
      if (frontTypeRef.current) {
        frontTypeRef.current.style.transform = `translate3d(0, ${progress * 20}px, 0)`;
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateOnScroll);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  return (
    <main className="bg-void text-chrome overflow-x-clip">
      {/* 1. HERO STAGE WITH DEPTH-LAYERED MIRROR BALL */}
      <section
        ref={heroRef}
        aria-label="NUV Yuva 6.0 Hero"
        className="relative min-h-[100dvh] pt-24 pb-8 sm:pb-10 flex flex-col justify-between bg-void texture-haze texture-grain overflow-hidden"
      >
        {/* Back display layer (behind the 3D mirror ball, clear of top eyebrow bar on mobile) */}
        <div
          ref={backTypeRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[25dvh] sm:top-[20dvh] z-10 flex flex-col items-center justify-center text-center select-none will-change-transform px-3"
        >
          <h1 className="font-condensed font-black uppercase leading-[0.82] tracking-tight text-[clamp(4.75rem,24vw,14.5rem)] sm:text-[clamp(4.5rem,17vw,14.5rem)] chrome-text opacity-95 whitespace-nowrap select-none">
            <span className="block sm:inline">NUV</span>{" "}
            <span className="block sm:inline">YUVA</span>
          </h1>
        </div>

        {/* Mid layer: Interactive 3D Mirror Ball + sweeping additive lasers */}
        <div className="absolute inset-0 z-20">
          <MirrorBallHero scrollProgressRef={scrollProgressRef} />
        </div>

        {/* Top eyebrow strip */}
        <div className="container-fest relative z-30 flex flex-wrap items-center justify-between gap-2 sm:gap-3 pointer-events-none">
          <Badge variant="wristband" className="pointer-events-auto">
            {FEST_META.eventDatesLabel}
          </Badge>
          <span className="label-track text-[9px] sm:text-label text-silver/90 sm:bg-void/75 sm:px-3 sm:py-1 sm:border sm:border-chrome/20 sm:backdrop-blur-sm">
            {HOME_COPY.hero.eyebrow}
          </span>
        </div>

        {/* Front display layer (cleanly anchored inside 100dvh fold without clipping) */}
        <div
          ref={frontTypeRef}
          className="container-fest relative z-30 mt-auto will-change-transform"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6">
            <div className="pointer-events-none select-none space-y-2">
              <div className="flex items-baseline gap-3">
                <span className="font-condensed font-black uppercase leading-[0.86] tracking-tight text-[clamp(3.75rem,13.5vw,11.5rem)] outline-text-accent select-none drop-shadow-[0_0_24px_rgba(200,255,26,0.28)]">
                  {HOME_COPY.hero.wordBottom}
                </span>
                <GlintStar size={30} points={8} className="text-chrome hidden sm:block mb-3" />
              </div>

              <p className="label-track text-[10px] sm:text-label text-chrome bg-void/85 inline-block px-2.5 sm:px-3 py-1.5 border-l-2 border-accent backdrop-blur-sm">
                {HOME_COPY.hero.subline}
              </p>
            </div>

            <div className="flex flex-col items-stretch sm:items-start lg:items-end gap-3 sm:gap-4">
              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
                <MagneticWrap className="w-full sm:w-auto">
                  <Button asChild variant="primary" size="lg" className="w-full sm:w-auto">
                    <Link to="/register">
                      {HOME_COPY.hero.primaryCta}
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </Button>
                </MagneticWrap>
                <Button asChild variant="chrome" size="lg" className="w-full sm:w-auto">
                  <Link to="/events">{HOME_COPY.hero.secondaryCta}</Link>
                </Button>
              </div>

              <a
                href="#midnight-countdown"
                className="inline-flex items-center gap-2 min-h-[44px] label-track text-muted hover:text-accent transition-colors duration-fast"
              >
                <ArrowDown className="w-4 h-4 text-accent" />
                <span>{HOME_COPY.hero.scrollCue}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. MIDNIGHT COUNTDOWN */}
      <div id="midnight-countdown">
        <MidnightCountdown />
      </div>

      {/* 3. DIAGONAL SCROLL-VELOCITY MARQUEE */}
      <ScrollVelocityMarquee />

      {/* 4. TORN FLYER-SCRAP TEASERS */}
      <FlyerTeasersSection />

      {/* 5. COMMITTEE TEASER (3 CORE PASSES + MEET ALL 10 TEAMS) */}
      <CommitteeTeaserSection />
    </main>
  );
}
