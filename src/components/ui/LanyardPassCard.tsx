import { useRef, useState } from "react";
import { FaInstagram, FaLinkedinIn } from "react-icons/fa6";
import { HiOutlineMail } from "react-icons/hi";
import type { Member } from "@/data/committee";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Badge } from "@/components/ui/Badge";
import { PassPhoto } from "@/components/ui/PassPhoto";
import { YuvaMark } from "@/components/ornaments";
import { cn } from "@/lib/utils";

export type PassVariant = "core" | "lead" | "crew";

interface LanyardPassCardProps {
  tierLabel: "ALL ACCESS" | "TEAM LEAD" | "CREW";
  variant: PassVariant;
  member: Member;
  subtitle?: string;
  quote?: string;
  serial: string;
  showLanyard?: boolean;
  className?: string;
}

/**
 * Backstage Pass Card with holographic foil sheen, lanyard clasp, and subtle
 * physics-tilt response on desktop pointer hover. Tilt/physics are disabled
 * automatically for touch pointers and prefers-reduced-motion.
 */
export function LanyardPassCard({
  tierLabel,
  variant,
  member,
  subtitle,
  quote,
  serial,
  showLanyard = false,
  className,
}: LanyardPassCardProps) {
  const reducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const enablePhysics = variant === "core" && !reducedMotion;

  const handleMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!enablePhysics || e.pointerType !== "mouse" || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 9,
      ry: (px - 0.5) * 11,
      gx: px * 100,
      gy: py * 100,
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const socials = member.socials;

  return (
    <div className={cn("flex flex-col items-center", className)}>
      {showLanyard && (
        <>
          <div
            aria-hidden="true"
            className="w-8 h-12 bg-surface-elevated border-x border-t border-chrome/35 flex items-center justify-center -mb-2 z-0"
          >
            <span className="font-stamp text-[8px] tracking-widest text-accent rotate-90">
              NUV
            </span>
          </div>
          <div
            aria-hidden="true"
            className="w-4 h-4 rounded-full border-2 border-chrome/70 bg-void -mb-2.5 z-20"
          />
        </>
      )}

      <article
        ref={cardRef}
        onPointerMove={handleMove}
        onPointerLeave={resetTilt}
        style={
          enablePhysics
            ? {
                transform: `perspective(950px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                transition:
                  tilt.rx === 0 && tilt.ry === 0
                    ? "transform var(--duration-base) var(--ease-snappy)"
                    : "transform 70ms linear",
              }
            : undefined
        }
        className={cn(
          "group relative w-full bg-charcoal border rounded-card overflow-hidden shadow-edge-light",
          "transition-[border-color,box-shadow] duration-base ease-snappy",
          variant === "core" && "p-5 sm:p-6 border-chrome/35 hover:border-accent hover:shadow-glow-accent",
          variant === "lead" && "p-5 border-accent/60 shadow-glow-accent",
          variant === "crew" && "p-3.5 border-chrome/25 hover:border-accent/70",
        )}
      >
        {/* Dynamic holographic foil highlight */}
        <div
          aria-hidden="true"
          className="holo-foil pointer-events-none absolute inset-0 opacity-45 group-hover:opacity-75 transition-opacity duration-base"
          style={
            enablePhysics
              ? {
                  backgroundPosition: `${tilt.gx}% ${tilt.gy}%`,
                }
              : undefined
          }
        />

        {/* Lanyard grommet */}
        <div aria-hidden="true" className="relative z-10 flex justify-center mb-3">
          <span
            className={cn(
              "rounded-band bg-void border border-chrome/35",
              variant === "crew" ? "h-1.5 w-10" : "h-2.5 w-14",
            )}
          />
        </div>

        {/* Tier & Serial */}
        <div className="relative z-10 flex items-center justify-between gap-2 mb-3">
          <Badge variant={tierLabel === "CREW" ? "chrome" : "accent"}>{tierLabel}</Badge>
          <span className="font-stamp text-[10px] tracking-[0.14em] text-muted">{serial}</span>
        </div>

        {/* Portrait */}
        <PassPhoto
          src={member.photo}
          alt={`${member.name} — ${member.role}`}
          className={cn(
            "relative z-10 mb-3.5",
            variant === "core" && "aspect-[3/4]",
            variant === "lead" && "aspect-[4/3] sm:aspect-[16/10]",
            variant === "crew" && "aspect-square",
          )}
        />

        {/* Identity */}
        <div className="relative z-10">
          <h3
            className={cn(
              "font-condensed font-black uppercase leading-[0.92] text-chrome tracking-tight break-words",
              variant === "core" && "text-3xl sm:text-4xl",
              variant === "lead" && "text-3xl sm:text-4xl",
              variant === "crew" && "text-lg sm:text-2xl",
            )}
          >
            {member.name}
          </h3>
          <p
            className={cn(
              "label-track mt-1",
              variant === "crew" ? "text-silver text-[10px]" : "text-accent",
            )}
          >
            {subtitle || member.role}
          </p>

          {quote && variant === "core" && (
            <p className="text-sm text-silver mt-3 border-l-2 border-accent/65 pl-3 italic">
              "{quote}"
            </p>
          )}
        </div>

        {/* Social strip */}
        {variant !== "crew" && (
          <div className="relative z-10 mt-4 pt-3 border-t border-chrome/15 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              {socials?.instagram && (
                <a
                  href={socials.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${member.name} on Instagram`}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-sharp border border-chrome/20 text-silver hover:border-accent hover:text-accent transition-colors duration-fast"
                >
                  <FaInstagram className="w-4 h-4" />
                </a>
              )}
              {socials?.linkedin && (
                <a
                  href={socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${member.name} on LinkedIn`}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-sharp border border-chrome/20 text-silver hover:border-accent hover:text-accent transition-colors duration-fast"
                >
                  <FaLinkedinIn className="w-4 h-4" />
                </a>
              )}
              {socials?.email && (
                <a
                  href={`mailto:${socials.email}`}
                  aria-label={`Email ${member.name}`}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-sharp border border-chrome/20 text-silver hover:border-accent hover:text-accent transition-colors duration-fast"
                >
                  <HiOutlineMail className="w-4 h-4" />
                </a>
              )}
            </div>
            <YuvaMark size={22} className="text-chrome/60 shrink-0" />
          </div>
        )}
      </article>
    </div>
  );
}
