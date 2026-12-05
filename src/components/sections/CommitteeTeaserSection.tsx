import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { core } from "@/data/committee";
import { HOME_COPY } from "@/data/home";
import { PassCard } from "@/components/ui/PassCard";
import { Button } from "@/components/ui/Button";
import { MagneticWrap } from "@/components/effects/MagneticWrap";
import { ThornRing } from "@/components/ornaments";

/**
 * Home Committee Teaser: displays the 3 Core Committee ALL ACCESS passes
 * hanging on short lanyards at staggered heights + link to all 10 teams.
 */
export function CommitteeTeaserSection() {
  const staggerOffsets = ["lg:mt-0", "lg:mt-10", "lg:mt-4"];

  return (
    <section
      aria-labelledby="committee-teaser-heading"
      className="relative section-rhythm bg-charcoal border-t border-chrome/15 texture-halftone-dark overflow-hidden"
    >
      <ThornRing
        size={220}
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 top-12 text-accent/10"
      />

      <div className="container-fest relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <p className="label-track text-accent mb-3">{HOME_COPY.committeeTeaser.kicker}</p>
            <h2
              id="committee-teaser-heading"
              className="font-condensed text-display font-black uppercase leading-[0.88] chrome-text"
            >
              {HOME_COPY.committeeTeaser.title}
            </h2>
          </div>

          <div className="space-y-4 max-w-md">
            <p className="text-sm text-silver">{HOME_COPY.committeeTeaser.body}</p>
            <MagneticWrap>
              <Button asChild variant="primary">
                <Link to="/committee">
                  {HOME_COPY.committeeTeaser.ctaLabel}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </MagneticWrap>
          </div>
        </div>

        {/* 3 Core passes hanging on short lanyards at staggered heights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {core.map((member, idx) => (
            <div key={member.id} className={`relative flex flex-col items-center ${staggerOffsets[idx] ?? ""}`}>
              {/* Short woven club lanyard strap */}
              <div
                aria-hidden="true"
                className="w-8 h-10 bg-surface-elevated border-x border-t border-chrome/35 flex items-center justify-center relative -mb-2 z-0"
              >
                <span className="font-stamp text-[8px] tracking-widest text-accent rotate-90">
                  NUV
                </span>
              </div>
              <div
                aria-hidden="true"
                className="w-4 h-4 rounded-full border-2 border-chrome/60 bg-void -mb-2.5 z-20"
              />

              <PassCard
                tierLabel="ALL ACCESS"
                editionTag="CORE // TIER 02"
                name={member.name}
                role={member.role}
                quote={member.quote}
                photo={member.photo || "/images/pass-portrait.jpg"}
                photoAlt={`${member.name} — ${member.role}`}
                serial={`CORE-0${idx + 1}`}
                className="w-full"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
