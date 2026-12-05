import { useEffect, useMemo, useRef, useState } from "react";
import { FEST_META } from "@/data/fest";
import { HOME_COPY } from "@/data/home";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { GlintStar } from "@/components/ornaments";
import { cn } from "@/lib/utils";

interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  completed: boolean;
  progressPct: number;
}

function computeCountdown(targetMs: number, cycleStartMs: number): CountdownParts {
  const now = Date.now();
  const diff = Math.max(0, targetMs - now);
  const completed = diff === 0;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  const totalSpan = Math.max(1, targetMs - cycleStartMs);
  const elapsed = Math.max(0, Math.min(totalSpan, now - cycleStartMs));
  const progressPct = Math.max(6, Math.min(100, (elapsed / totalSpan) * 100));

  return { days, hours, minutes, seconds, completed, progressPct };
}

/**
 * Midnight Countdown to 19 Feb 2027 (2027-02-19T00:00:00+05:30).
 * - Uses semantic <time> element
 * - Polite announcement only on minute changes (never spamming every second)
 * - Safe digit flash on tick (<= 1Hz, disabled under prefers-reduced-motion)
 * - Laser progress rail filling as the night approaches
 */
export function MidnightCountdown() {
  const reducedMotion = useReducedMotion();
  const targetMs = useMemo(() => new Date(FEST_META.eventStartIso).getTime(), []);
  const cycleStartMs = useMemo(
    () => new Date(HOME_COPY.countdown.cycleStartIso).getTime(),
    [],
  );

  const [timeLeft, setTimeLeft] = useState<CountdownParts>(() =>
    computeCountdown(targetMs, cycleStartMs),
  );
  const [pulseSec, setPulseSec] = useState(false);
  const prevSecRef = useRef<number>(timeLeft.seconds);

  useEffect(() => {
    const interval = window.setInterval(() => {
      const next = computeCountdown(targetMs, cycleStartMs);
      setTimeLeft(next);
      if (!reducedMotion && next.seconds !== prevSecRef.current) {
        prevSecRef.current = next.seconds;
        setPulseSec(true);
        window.setTimeout(() => setPulseSec(false), 140);
      }
    }, 1000);

    return () => window.clearInterval(interval);
  }, [targetMs, cycleStartMs, reducedMotion]);

  const units = [
    { label: "DAYS", value: String(timeLeft.days).padStart(2, "0"), pulse: false },
    { label: "HRS", value: String(timeLeft.hours).padStart(2, "0"), pulse: false },
    { label: "MIN", value: String(timeLeft.minutes).padStart(2, "0"), pulse: false },
    { label: "SEC", value: String(timeLeft.seconds).padStart(2, "0"), pulse: pulseSec },
  ];

  return (
    <section
      aria-labelledby="countdown-heading"
      className="relative py-20 lg:py-28 bg-charcoal border-y border-chrome/15 texture-halftone-dark overflow-hidden"
    >
      <div className="container-fest relative z-10">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-2.5">
            <GlintStar size={18} className="text-accent" />
            <span id="countdown-heading" className="label-track text-accent">
              {HOME_COPY.countdown.kicker} // {HOME_COPY.countdown.label}
            </span>
          </div>
          <span className="date-stamp">{HOME_COPY.countdown.targetNote}</span>
        </div>

        {/* Polite screen-reader summary updated only when minutes change */}
        <p className="sr-only" aria-live="polite" aria-atomic="true">
          {timeLeft.completed
            ? HOME_COPY.countdown.liveMessage
            : `${timeLeft.days} days, ${timeLeft.hours} hours, and ${timeLeft.minutes} minutes remaining until NUV Yuva 6.0 on 19 February 2027.`}
        </p>

        <time dateTime={FEST_META.eventStartIso} className="block">
          {timeLeft.completed ? (
            <p className="font-condensed text-display font-black uppercase text-accent">
              {HOME_COPY.countdown.liveMessage}
            </p>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              {units.map((unit) => (
                <div
                  key={unit.label}
                  className={cn(
                    "edge-lit bg-void/90 px-5 py-6 sm:p-7 rounded-card relative overflow-hidden",
                    "transition-[border-color,box-shadow] duration-fast ease-snappy",
                    unit.pulse && "border-accent/80 shadow-glow-accent",
                  )}
                >
                  <span className="block label-track text-muted mb-2">{unit.label}</span>
                  <span
                    className={cn(
                      "block font-condensed font-black tabular-nums leading-[0.86] tracking-tight",
                      "text-[clamp(4rem,13vw,8.5rem)]",
                      unit.pulse ? "text-accent" : "chrome-text",
                    )}
                  >
                    {unit.value}
                  </span>
                </div>
              ))}
            </div>
          )}
        </time>

        {/* Filling laser progress beam */}
        <div className="mt-8 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="label-track text-muted">{HOME_COPY.countdown.label}</span>
            <span className="font-stamp text-accent">
              {Math.round(timeLeft.progressPct)}% TO DOORS
            </span>
          </div>
          <div className="h-[3px] w-full bg-void border border-chrome/15 overflow-hidden relative">
            <div
              className="h-full bg-accent shadow-glow-accent relative transition-[width] duration-slow ease-glide"
              style={{ width: `${timeLeft.progressPct}%` }}
            >
              <span
                aria-hidden="true"
                className="absolute right-0 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-chrome shadow-glow-accent-strong"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
