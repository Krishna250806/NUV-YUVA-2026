import { Link } from "react-router-dom";
import { Disc3, ArrowLeft, Radio } from "lucide-react";
import { FEST_META, NOT_FOUND_COPY } from "@/data/fest";
import { usePageMeta } from "@/hooks/usePageMeta";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { MagneticWrap } from "@/components/effects/MagneticWrap";
import { CrosshairReticle, GlintStar } from "@/components/ornaments";

/**
 * 404 "Signal lost" page featuring a skipping scratched vinyl deck and static texture.
 */
export function NotFoundPage() {
  usePageMeta({
    title: `404 Signal Lost — ${FEST_META.name}`,
    description: "This track got scratched. Return to the NUV Yuva 6.0 main floor.",
  });

  return (
    <main className="min-h-[100dvh] pt-28 pb-20 flex items-center bg-void text-chrome texture-haze texture-grain relative overflow-hidden">
      {/* Subtle static horizontal lines (non-strobing) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(230,233,242,0.06) 0px, rgba(230,233,242,0.06) 1px, transparent 1px, transparent 4px)",
        }}
      />

      <div className="container-fest relative z-10 grid lg:grid-cols-12 gap-12 items-center">
        {/* Scratched vinyl deck visual */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 flex items-center justify-center">
            {/* Vinyl disc */}
            <div className="w-full h-full rounded-full border-2 border-chrome/35 bg-charcoal shadow-edge-light flex items-center justify-center relative animate-vinyl-spin">
              {/* Grooves */}
              <div className="w-[84%] h-[84%] rounded-full border border-chrome/15 flex items-center justify-center">
                <div className="w-[68%] h-[68%] rounded-full border border-chrome/20 flex items-center justify-center">
                  <div className="w-[46%] h-[46%] rounded-full bg-accent text-void flex flex-col items-center justify-center text-center p-2 border-2 border-void">
                    <Disc3 className="w-5 h-5 mb-0.5" />
                    <span className="font-condensed text-xl font-black leading-none">
                      SIDE B
                    </span>
                    <span className="font-stamp text-[9px] tracking-widest">ERR 404</span>
                  </div>
                </div>
              </div>

              {/* Scratch mark across vinyl */}
              <span
                aria-hidden="true"
                className="absolute top-8 right-10 w-20 h-[2px] bg-laser-alt rotate-[28deg] shadow-[0_0_8px_rgba(255,77,26,0.85)]"
              />
            </div>

            {/* Tonearm / needle */}
            <div
              aria-hidden="true"
              className="absolute -top-2 right-4 w-2 h-32 bg-silver/85 border border-chrome origin-top rotate-[24deg] rounded-sharp"
            >
              <span className="absolute bottom-0 -left-1 w-4 h-6 bg-accent border border-void" />
            </div>

            <CrosshairReticle
              size={34}
              className="absolute -bottom-3 -left-3 text-accent/70"
            />
          </div>
        </div>

        {/* Copy & Recovery CTAs */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <Badge variant="stamp">
              <Radio className="w-3.5 h-3.5" /> {NOT_FOUND_COPY.title}
            </Badge>
            <span className="font-stamp text-xs tracking-[0.16em] text-muted">
              {NOT_FOUND_COPY.diagnostic}
            </span>
          </div>

          <h1 className="font-condensed text-[clamp(4rem,12vw,8.5rem)] font-black uppercase leading-[0.88] tracking-tight">
            <span className="outline-text-accent block">{NOT_FOUND_COPY.code}</span>
            <span className="chrome-text block">{NOT_FOUND_COPY.headline}</span>
          </h1>

          <p className="text-body text-silver">{NOT_FOUND_COPY.body}</p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <MagneticWrap>
              <Button asChild variant="primary" size="lg">
                <Link to="/">
                  <ArrowLeft className="w-4 h-4" />
                  {NOT_FOUND_COPY.ctaLabel}
                </Link>
              </Button>
            </MagneticWrap>

            <Button asChild variant="chrome" size="lg">
              <Link to="/events">
                <GlintStar size={14} className="text-accent" />
                {NOT_FOUND_COPY.secondaryLabel}
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}
