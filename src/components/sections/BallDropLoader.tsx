import { useEffect, useState } from "react";
import { LOADER_COPY } from "@/data/fest";
import { useAssetLoader } from "@/hooks/useAssetLoader";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { MirrorBallCanvas } from "@/components/effects/MirrorBallCanvas";
import { GlintStar, YuvaMark } from "@/components/ornaments";
import { cn } from "@/lib/utils";

interface BallDropLoaderProps {
  active: boolean;
  onFinished: () => void;
}

/**
 * Phase 3 Ball-Drop Loading Screen:
 * - Mirror ball descends on a steel cable in a dark room as real asset-load % rises
 * - Huge condensed stadium-scoreboard numerals (not mono, not LCD)
 * - At 100%, a safe single-beat flash + twin laser burst reveals the hero
 * - Minimum ~1.85s, once per session, reduced-motion safe (static ball + calm fade)
 */
export function BallDropLoader({ active, onFinished }: BallDropLoaderProps) {
  const reducedMotion = useReducedMotion();
  const { progress, isComplete } = useAssetLoader({
    enabled: active,
    reducedMotion,
  });

  const [revealPhase, setRevealPhase] = useState<"loading" | "burst" | "exiting" | "done">(
    active ? "loading" : "done",
  );

  useEffect(() => {
    if (!active) {
      setRevealPhase("done");
      return;
    }
    setRevealPhase("loading");
  }, [active]);

  // Step 1: Move out of "loading" once assets & minimum ball-drop window finish
  useEffect(() => {
    if (!active || !isComplete || revealPhase !== "loading") return;
    setRevealPhase(reducedMotion ? "exiting" : "burst");
  }, [active, isComplete, revealPhase, reducedMotion]);

  // Step 2: Hold safe single-beat flash + laser burst briefly, then fade out
  useEffect(() => {
    if (!active || revealPhase !== "burst") return;
    const t = window.setTimeout(() => setRevealPhase("exiting"), 340);
    return () => window.clearTimeout(t);
  }, [active, revealPhase]);

  // Step 3: Finish fade and unmount loader overlay
  useEffect(() => {
    if (!active || revealPhase !== "exiting") return;
    const delay = reducedMotion ? 280 : 420;
    const t = window.setTimeout(() => {
      setRevealPhase("done");
      onFinished();
    }, delay);
    return () => window.clearTimeout(t);
  }, [active, revealPhase, reducedMotion, onFinished]);

  if (!active || revealPhase === "done") return null;

  // Ball descends from ceiling as load % progresses (static centered under reducedMotion)
  const cableHeightPx = reducedMotion ? 110 : 36 + (progress / 100) * 140;
  const formattedPct = String(progress).padStart(2, "0");

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`Loading ${LOADER_COPY.venue} fest experience: ${progress} percent`}
      className={cn(
        "fixed inset-0 z-[95] bg-void text-chrome overflow-hidden select-none",
        "flex flex-col justify-between transition-opacity duration-base ease-glide",
        revealPhase === "exiting" ? "opacity-0 pointer-events-none" : "opacity-100",
      )}
    >
      {/* Volumetric club haze + scattered mirror wall spots */}
      <div aria-hidden="true" className="absolute inset-0 texture-haze texture-grain pointer-events-none" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            "radial-gradient(circle at 18% 28%, rgba(230,233,242,0.16) 0 3px, transparent 5px), radial-gradient(circle at 82% 24%, rgba(200,255,26,0.22) 0 2.5px, transparent 5px), radial-gradient(circle at 74% 72%, rgba(230,233,242,0.14) 0 3px, transparent 5px), radial-gradient(circle at 26% 78%, rgba(200,255,26,0.16) 0 2px, transparent 4px)",
        }}
      />

      {/* Safe 100% strobe flash (single controlled pulse, disabled under reducedMotion) */}
      {!reducedMotion && (
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 bg-chrome transition-opacity duration-base ease-snappy z-30",
            revealPhase === "burst" ? "opacity-45" : "opacity-0",
          )}
        />
      )}

      {/* Laser burst crossing the room at 100% */}
      {!reducedMotion && (
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 flex items-center justify-center z-20 transition-all duration-base ease-snappy",
            revealPhase === "burst" || revealPhase === "exiting"
              ? "opacity-100 scale-x-100"
              : "opacity-0 scale-x-0",
          )}
        >
          <div className="laser-beam w-full h-[2px] -rotate-6" />
          <div className="laser-beam absolute w-full h-[2px] rotate-6" />
        </div>
      )}

      {/* Top suspension cable + descending mirror ball */}
      <div className="relative z-10 flex flex-col items-center">
        <div
          aria-hidden="true"
          className="w-[1.5px] bg-gradient-to-b from-chrome/25 via-chrome/80 to-accent transition-[height] duration-75 ease-linear"
          style={{ height: `${cableHeightPx}px` }}
        />

        <div className="relative -mt-2 flex items-center justify-center">
          <MirrorBallCanvas size={196} />
          <GlintStar
            size={24}
            points={4}
            className={cn(
              "absolute -top-1 right-3 text-accent transition-opacity duration-fast",
              progress > 65 ? "opacity-90" : "opacity-30",
            )}
          />
        </div>
      </div>

      {/* Stadium-scoreboard condensed numerals (NOT mono, NOT LCD) */}
      <div className="container-fest relative z-10 pb-8 sm:pb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-t border-chrome/15 pt-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5">
              <YuvaMark size={24} className="text-accent" />
              <span className="label-track text-accent">{LOADER_COPY.kicker}</span>
            </div>
            <p className="text-sm text-silver">{LOADER_COPY.venue}</p>

            {/* Thin laser progress rail */}
            <div className="w-56 sm:w-72 h-[2px] bg-chrome/15 overflow-hidden mt-3">
              <div
                className="h-full bg-accent shadow-glow-accent transition-[width] duration-75 ease-linear"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div className="flex items-baseline gap-2 md:justify-end">
            <span
              className="font-condensed font-black uppercase leading-[0.82] tracking-tight tabular-nums chrome-text"
              style={{ fontSize: "clamp(5.25rem, 20vw, 13.5rem)" }}
            >
              {formattedPct}
            </span>
            <span className="font-condensed text-4xl sm:text-6xl font-black text-accent leading-none">
              %
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
