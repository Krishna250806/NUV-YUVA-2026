import { useMemo, useState } from "react";
import { Film } from "lucide-react";
import {
  FILM_CANISTERS,
  GALLERY_COPY,
  GALLERY_PHOTOS,
  type EditionFilter,
} from "@/data/gallery";
import { usePageMeta } from "@/hooks/usePageMeta";
import { BlurImage } from "@/components/ui/BlurImage";
import { GalleryLightbox } from "@/components/sections/GalleryLightbox";
import { CrosshairReticle, GlintStar } from "@/components/ornaments";
import { cn } from "@/lib/utils";

/**
 * Gallery Page (/gallery):
 * - Edition filter styled as numbered 35mm film-canister tabs (All, 1.0 to 5.0)
 * - Horizontal 35mm contact film-strip scroll with sprocket borders
 * - Flash-lit polaroids scattered on a dark table; hover/focus reveals orange date-stamp
 * - Keyboard-navigable lightbox with safe flash-on-open cue
 */
export function GalleryPage() {
  usePageMeta({
    title: GALLERY_COPY.pageTitle,
    description: GALLERY_COPY.pageDescription,
  });

  const [edition, setEdition] = useState<EditionFilter>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visiblePhotos = useMemo(() => {
    if (edition === "all") return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((p) => p.edition === edition);
  }, [edition]);

  return (
    <main className="min-h-[100dvh] bg-void text-chrome pt-28 pb-24 texture-haze texture-grain overflow-x-clip">
      <div className="container-fest relative z-10">
        {/* Header & Film-Canister Edition Filter */}
        <header className="pb-10 border-b border-chrome/15">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <span className="label-track text-accent">{GALLERY_COPY.kicker}</span>
            <span className="date-stamp">{visiblePhotos.length} FRAMES DEVELOPED</span>
          </div>

          <h1 className="font-condensed text-[clamp(3.75rem,12vw,9rem)] font-black uppercase leading-[0.86] chrome-text">
            {GALLERY_COPY.headline}
          </h1>

          <p className="text-body text-silver mt-4">{GALLERY_COPY.subcopy}</p>

          {/* Numbered Film-Canister Tabs */}
          <div
            role="tablist"
            aria-label="Filter gallery by Yuva edition"
            className="mt-8 flex flex-wrap gap-3"
          >
            {FILM_CANISTERS.map((canister) => {
              const selected = edition === canister.slug;
              return (
                <button
                  key={canister.slug}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => {
                    setEdition(canister.slug);
                    setLightboxIndex(null);
                  }}
                  className={cn(
                    "relative min-h-[56px] min-w-[104px] px-4 pt-3 pb-2.5 text-left border transition-[transform,border-color,background-color,box-shadow] duration-fast ease-snappy",
                    selected
                      ? "bg-accent text-void border-accent shadow-glow-accent -translate-y-0.5"
                      : "bg-charcoal text-chrome border-chrome/25 hover:border-accent/70",
                  )}
                >
                  {/* Film canister spool cap */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute -top-1.5 left-1/2 -translate-x-1/2 w-8 h-1.5 border",
                      selected
                        ? "bg-void border-accent"
                        : "bg-surface-elevated border-chrome/35",
                    )}
                  />
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-condensed text-2xl font-black uppercase leading-none">
                      {canister.code}
                    </span>
                    <span className="font-stamp text-[9px] tracking-widest opacity-75">
                      {canister.iso}
                    </span>
                  </div>
                  <span className="block font-stamp text-[10px] tracking-[0.14em] mt-1 opacity-80">
                    {canister.label} // {canister.year}
                  </span>
                </button>
              );
            })}
          </div>
        </header>

        {/* 1. HORIZONTAL 35MM FILM STRIP SCROLL */}
        <section aria-label="35mm contact film strip" className="mt-12">
          <div className="flex items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2 text-accent">
              <Film className="w-4 h-4" />
              <span className="label-track">{GALLERY_COPY.stripLabel}</span>
            </div>
            <GlintStar size={16} className="text-chrome/55" />
          </div>

          <div className="relative bg-toner border-y-2 border-chrome/30 py-3 overflow-x-auto">
            {/* Top sprocket strip */}
            <div
              aria-hidden="true"
              className="h-3 mb-2.5 opacity-60"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(90deg, #dfddd6 0 10px, transparent 10px 22px)",
              }}
            />

            <div className="flex items-stretch gap-4 px-4 w-max">
              {visiblePhotos.map((photo, idx) => (
                <button
                  key={`strip-${photo.id}`}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group relative w-52 sm:w-64 shrink-0 text-left border border-chrome/25 bg-void p-2 hover:border-accent transition-colors duration-fast focus-visible:border-accent"
                >
                  <div className="flex items-center justify-between text-[10px] font-stamp text-laser-alt mb-1.5">
                    <span>{photo.frameNumber}</span>
                    <span>YUVA {photo.edition}</span>
                  </div>

                  <BlurImage
                    src={photo.image}
                    alt={photo.imageAlt}
                    className="aspect-[4/3] w-full"
                    imgClassName={cn(
                      "contrast-115",
                      photo.vhsBloom && "saturate-125 brightness-105",
                    )}
                  />

                  <span className="block font-stamp text-[10px] tracking-[0.12em] text-silver mt-2 truncate group-hover:text-accent">
                    {photo.title}
                  </span>
                </button>
              ))}
            </div>

            {/* Bottom sprocket strip */}
            <div
              aria-hidden="true"
              className="h-3 mt-2.5 opacity-60"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(90deg, #dfddd6 0 10px, transparent 10px 22px)",
              }}
            />
          </div>
        </section>

        {/* 2. SCATTERED POLAROIDS ON A DARK TABLE */}
        <section
          aria-label="Flash-lit polaroids on dark table"
          className="mt-16 p-6 sm:p-10 bg-charcoal/85 border border-chrome/15 texture-halftone-dark relative"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 mb-10">
            <div className="flex items-center gap-2.5">
              <CrosshairReticle size={18} className="text-accent" />
              <span className="label-track text-accent">{GALLERY_COPY.tableLabel}</span>
            </div>
            <span className="date-stamp">CLICK ANY PRINT FOR FULL FLASH VIEW</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 sm:gap-12 items-start">
            {visiblePhotos.map((photo, idx) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                style={{ transform: `rotate(${photo.rotationDeg}deg)` }}
                className={cn(
                  "group relative text-left bg-paper text-toner p-3 sm:p-4 pb-6 shadow-flyer border border-toner",
                  "transition-[transform,box-shadow] duration-base ease-snappy",
                  "hover:rotate-0 hover:scale-[1.02] hover:shadow-glow-accent focus-visible:rotate-0",
                  idx % 3 === 1 && "lg:mt-8",
                )}
              >
                {/* Corner tape on every second print */}
                {idx % 2 === 0 && (
                  <span
                    aria-hidden="true"
                    className="tape-strip absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-5 -rotate-2 z-20"
                  />
                )}

                <div className="relative aspect-[4/3] bg-toner overflow-hidden border border-toner/80">
                  <BlurImage
                    src={photo.image}
                    alt={photo.imageAlt}
                    className="w-full h-full"
                    imgClassName={cn(
                      "contrast-120",
                      photo.vhsBloom && "brightness-105 saturate-120",
                    )}
                  />

                  {/* Orange 35mm date-stamp revealed clearly on hover/focus */}
                  <span
                    className={cn(
                      "date-stamp absolute bottom-2 right-2 bg-void/90 px-2 py-0.5",
                      "opacity-35 sm:opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100",
                      "transition-opacity duration-fast ease-snappy",
                    )}
                  >
                    {photo.dateStamp}
                  </span>
                </div>

                <div className="mt-3.5 flex items-start justify-between gap-2">
                  <div>
                    <h2 className="font-condensed text-2xl sm:text-3xl font-black uppercase leading-none text-toner">
                      {photo.title}
                    </h2>
                    <p className="font-marker text-xs sm:text-sm text-toner/80 mt-1.5">
                      {photo.caption}
                    </p>
                  </div>
                  <span className="font-stamp text-[10px] font-bold tracking-widest bg-toner text-paper px-1.5 py-0.5 shrink-0">
                    {photo.edition}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>
      </div>

      <GalleryLightbox
        photos={visiblePhotos}
        activeIndex={lightboxIndex}
        onChangeIndex={setLightboxIndex}
        onClose={() => setLightboxIndex(null)}
      />
    </main>
  );
}
