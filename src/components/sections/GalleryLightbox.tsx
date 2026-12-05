import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryPhoto } from "@/data/gallery";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

interface GalleryLightboxProps {
  photos: GalleryPhoto[];
  activeIndex: number | null;
  onChangeIndex: (index: number) => void;
  onClose: () => void;
}

/**
 * Keyboard-navigable 35mm archive lightbox with a safe camera flash-on-open cue.
 * Supports Escape, ArrowLeft, and ArrowRight.
 */
export function GalleryLightbox({
  photos,
  activeIndex,
  onChangeIndex,
  onClose,
}: GalleryLightboxProps) {
  const reducedMotion = useReducedMotion();
  const [flashActive, setFlashActive] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const photo = activeIndex !== null ? photos[activeIndex] ?? null : null;

  useEffect(() => {
    if (activeIndex === null || !photo) return;
    closeBtnRef.current?.focus();

    if (!reducedMotion) {
      setFlashActive(true);
      const t = window.setTimeout(() => setFlashActive(false), 240);
      return () => window.clearTimeout(t);
    }
  }, [activeIndex, photo, reducedMotion]);

  useEffect(() => {
    if (activeIndex === null) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight") {
        onChangeIndex((activeIndex + 1) % photos.length);
      } else if (e.key === "ArrowLeft") {
        onChangeIndex((activeIndex - 1 + photos.length) % photos.length);
      }
    };

    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [activeIndex, photos.length, onChangeIndex, onClose]);

  if (activeIndex === null || !photo) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Photo frame ${photo.frameNumber}: ${photo.title}`}
      className="fixed inset-0 z-[78] bg-void/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
    >
      {/* Safe flash-on-open camera burst */}
      {!reducedMotion && (
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 bg-chrome transition-opacity duration-base ease-snappy z-30",
            flashActive ? "opacity-45" : "opacity-0",
          )}
        />
      )}

      {/* Top controls */}
      <div className="fixed top-4 inset-x-4 sm:inset-x-8 z-20 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <Badge variant="accent">YUVA {photo.edition}</Badge>
          <span className="font-stamp text-xs tracking-[0.16em] text-chrome">
            FRAME {photo.frameNumber} ({activeIndex + 1}/{photos.length})
          </span>
        </div>

        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-sharp bg-charcoal border border-chrome/35 text-chrome hover:border-accent hover:text-accent transition-colors duration-fast"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Prev / Next desktop & mobile controls */}
      <button
        type="button"
        onClick={() => onChangeIndex((activeIndex - 1 + photos.length) % photos.length)}
        aria-label="Previous photo"
        className="fixed left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 inline-flex min-h-[48px] min-w-[48px] items-center justify-center rounded-sharp bg-charcoal/85 border border-chrome/30 text-chrome hover:border-accent hover:text-accent transition-colors duration-fast"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button
        type="button"
        onClick={() => onChangeIndex((activeIndex + 1) % photos.length)}
        aria-label="Next photo"
        className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 inline-flex min-h-[48px] min-w-[48px] items-center justify-center rounded-sharp bg-charcoal/85 border border-chrome/30 text-chrome hover:border-accent hover:text-accent transition-colors duration-fast"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Main polaroid/negative frame */}
      <figure className="relative z-10 max-w-3xl w-full bg-paper text-toner p-3 sm:p-5 shadow-flyer border border-toner">
        <div className="relative aspect-[4/3] bg-toner overflow-hidden">
          <img
            src={photo.image}
            alt={photo.imageAlt}
            className={cn(
              "w-full h-full object-cover",
              photo.vhsBloom && "contrast-115 saturate-110",
            )}
          />
          <span className="date-stamp absolute bottom-3 right-3 bg-void/85 px-2 py-0.5">
            {photo.dateStamp}
          </span>
        </div>

        <figcaption className="pt-4 pb-1 px-1 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h2 className="font-condensed text-3xl sm:text-4xl font-black uppercase leading-none text-toner">
              {photo.title}
            </h2>
            <p className="text-sm font-medium text-toner/80 mt-1">{photo.caption}</p>
          </div>
          <span className="font-marker text-sm text-toner bg-accent px-2.5 py-1 shrink-0">
            Roll {photo.edition} // {photo.frameNumber}
          </span>
        </figcaption>
      </figure>
    </div>
  );
}
