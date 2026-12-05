import { UserRound } from "lucide-react";
import { BlurImage } from "@/components/ui/BlurImage";
import { CrosshairReticle } from "@/components/ornaments";
import { cn } from "@/lib/utils";

interface PassPhotoProps {
  src: string;
  alt: string;
  serial?: string;
  className?: string;
}

/**
 * Member portrait with BlurImage loading and a styled Y2K "Photo Coming Soon"
 * silhouette fallback when no portrait path is provided.
 */
export function PassPhoto({ src, alt, serial, className }: PassPhotoProps) {
  const hasPhoto = Boolean(src && src.trim().length > 0);

  return (
    <div
      className={cn(
        "relative overflow-hidden bg-surface border border-chrome/20",
        className,
      )}
    >
      {hasPhoto ? (
        <BlurImage src={src} alt={alt} className="w-full h-full" />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-4 bg-charcoal texture-halftone-dark text-center relative">
          <CrosshairReticle
            size={28}
            className="text-accent/45 mb-2"
          />
          <div className="w-16 h-16 rounded-full border border-chrome/25 bg-void/80 flex items-center justify-center mb-2">
            <UserRound className="w-8 h-8 text-silver/65" aria-hidden="true" />
          </div>
          <span className="font-stamp text-[10px] tracking-[0.16em] text-muted uppercase">
            PHOTO COMING SOON
          </span>
        </div>
      )}

      {serial && (
        <span className="date-stamp absolute top-2 left-2 bg-void/85 px-1.5 py-0.5 text-[10px]">
          {serial}
        </span>
      )}
    </div>
  );
}
