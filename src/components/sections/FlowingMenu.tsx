import { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import gsap from "gsap";
import { FEST_META, NAV_ITEMS, type NavItem } from "@/data/fest";
import { GlintStar } from "@/components/ornaments";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface FlowingMenuProps {
  open: boolean;
  onClose: () => void;
}

function findClosestEdge(mouseY: number, top: number, height: number): "top" | "bottom" {
  return mouseY - top < height / 2 ? "top" : "bottom";
}

function FlowingMenuRow({
  item,
  isActive,
  onSelect,
  reducedMotion,
}: {
  item: NavItem;
  isActive: boolean;
  onSelect: () => void;
  reducedMotion: boolean;
}) {
  const rowRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const marqueeInnerRef = useRef<HTMLDivElement>(null);

  const handleEnter = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (reducedMotion || !rowRef.current || !marqueeRef.current || !marqueeInnerRef.current) return;
    const rect = rowRef.current.getBoundingClientRect();
    const edge = findClosestEdge(e.clientY, rect.top, rect.height);
    gsap
      .timeline({ defaults: { duration: 0.42, ease: "expo.out" } })
      .set(marqueeRef.current, { y: edge === "top" ? "-101%" : "101%" })
      .set(marqueeInnerRef.current, { y: edge === "top" ? "101%" : "-101%" })
      .to([marqueeRef.current, marqueeInnerRef.current], { y: "0%" });
  };

  const handleLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (reducedMotion || !rowRef.current || !marqueeRef.current || !marqueeInnerRef.current) return;
    const rect = rowRef.current.getBoundingClientRect();
    const edge = findClosestEdge(e.clientY, rect.top, rect.height);
    gsap
      .timeline({ defaults: { duration: 0.36, ease: "expo.in" } })
      .to(marqueeRef.current, { y: edge === "top" ? "-101%" : "101%" })
      .to(marqueeInnerRef.current, { y: edge === "top" ? "101%" : "-101%" }, 0);
  };

  return (
    <div
      ref={rowRef}
      className="relative overflow-hidden border-b border-chrome/15 last:border-b-0"
    >
      <Link
        to={item.path}
        onClick={onSelect}
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
        className={cn(
          "relative z-10 flex items-center justify-between gap-4 px-4 sm:px-8 lg:px-16 py-4 sm:py-5 min-h-[60px]",
          "transition-colors duration-fast ease-snappy group",
          isActive ? "text-accent" : "text-chrome hover:text-accent",
        )}
      >
        <div className="flex items-baseline gap-4 sm:gap-7">
          <span className="font-stamp text-xs tracking-[0.16em] text-muted group-hover:text-accent">
            {item.index}
          </span>
          <span className="font-condensed text-4xl sm:text-6xl lg:text-7xl font-black uppercase leading-none tracking-tight">
            {item.label}
          </span>
        </div>

        <div className="flex items-center gap-3">
          {isActive && (
            <span className="hidden sm:inline-block label-track text-[11px] bg-accent text-void px-2 py-1 rounded-sharp">
              ACTIVE
            </span>
          )}
          <GlintStar
            size={20}
            className={cn(
              "transition-transform duration-fast ease-snappy group-hover:rotate-45",
              isActive ? "text-accent" : "text-chrome/40 group-hover:text-accent",
            )}
          />
        </div>
      </Link>

      {/* Flowing marquee band (React Bits FlowingMenu mechanic) */}
      <div
        ref={marqueeRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 overflow-hidden bg-accent text-void translate-y-[101%]"
      >
        <div ref={marqueeInnerRef} className="h-full w-full flex items-center -translate-y-[101%]">
          <div className="flex items-center whitespace-nowrap animate-flowing-marquee">
            {[0, 1, 2, 3].map((copy) => (
              <span
                key={copy}
                className="inline-flex items-center gap-6 px-4 font-condensed text-3xl sm:text-5xl font-black uppercase tracking-tight"
              >
                <span>{item.label}</span>
                <GlintStar size={18} className="text-void" />
                <span className="font-extended text-base sm:text-xl font-bold tracking-wider">
                  {item.marqueeText}
                </span>
                <GlintStar size={18} className="text-void" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/** Full-screen overlay navigation menu inspired by React Bits FlowingMenu. */
export function FlowingMenu({ open, onClose }: FlowingMenuProps) {
  const { pathname } = useLocation();
  const reducedMotion = useReducedMotion();
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!overlayRef.current) return;
    if (reducedMotion) return;

    if (open) {
      gsap.fromTo(
        overlayRef.current,
        { opacity: 0, y: -12 },
        { opacity: 1, y: 0, duration: 0.28, ease: "power3.out" },
      );
    }
  }, [open, reducedMotion]);

  if (!open) return null;

  return (
    <div
      ref={overlayRef}
      id="main-overlay-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Primary site navigation"
      className="fixed inset-0 z-[65] bg-void/95 backdrop-blur-md texture-haze texture-grain flex flex-col justify-between pt-24 pb-8 overflow-y-auto"
    >
      <nav aria-label="Site routes" className="border-t border-chrome/15 my-auto">
        {NAV_ITEMS.map((item) => (
          <FlowingMenuRow
            key={item.path}
            item={item}
            isActive={pathname === item.path}
            onSelect={onClose}
            reducedMotion={reducedMotion}
          />
        ))}
      </nav>

      {/* Bottom club metadata */}
      <div className="container-fest pt-6 border-t border-chrome/15 flex flex-wrap items-center justify-between gap-4 text-xs">
        <div>
          <p className="label-track text-silver">
            {FEST_META.university} // {FEST_META.city}
          </p>
          <p className="text-muted mt-1">{FEST_META.tagline}</p>
        </div>

        <div className="flex items-center gap-4">
          <span className="date-stamp">{FEST_META.stampDate}</span>
          <span className="label-track text-accent">{FEST_META.eventDatesLabel}</span>
        </div>
      </div>
    </div>
  );
}
