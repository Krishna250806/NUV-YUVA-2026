import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { HOME_COPY, HOME_FLYER_TEASERS } from "@/data/home";
import { FlyerScrap } from "@/components/ui/FlyerScrap";
import { Button } from "@/components/ui/Button";
import { CrosshairReticle, RazorWing } from "@/components/ornaments";

/**
 * Asymmetrical torn-flyer teaser wall taped at varied angles over the dark club floor.
 */
export function FlyerTeasersSection() {
  return (
    <section
      aria-labelledby="flyer-teasers-heading"
      className="relative section-rhythm bg-void text-chrome texture-haze overflow-hidden"
    >
      <div className="container-fest relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <CrosshairReticle size={22} className="text-accent" />
              <p className="label-track text-accent">{HOME_COPY.teasersHeading.kicker}</p>
            </div>
            <h2
              id="flyer-teasers-heading"
              className="font-condensed text-display font-black uppercase leading-[0.88] chrome-text"
            >
              {HOME_COPY.teasersHeading.title}
            </h2>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-3">
            <RazorWing className="w-32 text-chrome/35 hidden sm:block" />
            <p className="text-sm text-silver max-w-md lg:text-right">
              {HOME_COPY.teasersHeading.subcopy}
            </p>
          </div>
        </div>

        {/* Staggered asymmetric flyer collage (deliberately NOT a uniform card grid) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-y-12 md:gap-8 items-start">
          {HOME_FLYER_TEASERS.map((item, idx) => {
            const colClasses =
              idx === 0
                ? "md:col-span-5 md:mt-0"
                : idx === 1
                  ? "md:col-span-4 md:mt-14"
                  : "md:col-span-3 md:-mt-4";

            return (
              <div key={item.id} className={colClasses}>
                <FlyerScrap
                  badge={item.badge}
                  headline={item.headline}
                  subhead={item.subhead}
                  scribble={item.scribble}
                  dateStamp={item.dateStamp}
                  image={item.image}
                  imageAlt={item.imageAlt}
                  rotationDeg={item.rotationDeg}
                  className="mx-auto md:mx-0"
                />
                <div className="mt-5 flex justify-center md:justify-start">
                  <Button asChild variant="chrome" size="sm">
                    <Link to={item.to}>
                      {item.ctaLabel} <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
