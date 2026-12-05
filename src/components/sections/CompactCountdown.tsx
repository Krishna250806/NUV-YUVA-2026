import { useEffect, useMemo, useState } from "react";
import { FEST_META } from "@/data/fest";

interface TimeParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getRemaining(targetMs: number): TimeParts {
  const diff = Math.max(0, targetMs - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

/** Compact midnight countdown strip for the Register / Guest List page. */
export function CompactCountdown() {
  const targetMs = useMemo(() => new Date(FEST_META.eventStartIso).getTime(), []);
  const [parts, setParts] = useState<TimeParts>(() => getRemaining(targetMs));

  useEffect(() => {
    const id = window.setInterval(() => setParts(getRemaining(targetMs)), 1000);
    return () => window.clearInterval(id);
  }, [targetMs]);

  return (
    <div className="edge-lit bg-charcoal/85 p-5 rounded-card">
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="label-track text-accent">TILL MIDNIGHT</span>
        <span className="date-stamp">19 FEB 2027</span>
      </div>

      <time dateTime={FEST_META.eventStartIso} className="grid grid-cols-4 gap-2 text-center">
        {[
          { k: "D", v: parts.days },
          { k: "H", v: parts.hours },
          { k: "M", v: parts.minutes },
          { k: "S", v: parts.seconds },
        ].map((item) => (
          <div key={item.k} className="bg-void border border-chrome/15 py-2.5 px-1">
            <span className="block font-condensed text-3xl sm:text-4xl font-black tabular-nums leading-none chrome-text">
              {String(item.v).padStart(2, "0")}
            </span>
            <span className="block font-stamp text-[10px] tracking-widest text-muted mt-1">
              {item.k}
            </span>
          </div>
        ))}
      </time>
    </div>
  );
}
