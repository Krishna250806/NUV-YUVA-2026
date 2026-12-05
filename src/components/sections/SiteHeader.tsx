import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { FEST_META } from "@/data/fest";
import { YuvaMark } from "@/components/ornaments";
import { FlowingMenu } from "./FlowingMenu";
import { cn } from "@/lib/utils";

/**
 * Persistent top chrome: fest wordmark stays anchored top-left even when
 * the full-screen overlay menu is opened from the compact corner trigger.
 * Deliberately avoids any retro taskbar or floating pill bar.
 */
export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const handleClose = () => {
    setMenuOpen(false);
    requestAnimationFrame(() => triggerRef.current?.focus());
  };

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-[70] pointer-events-none">
        <div className="container-fest h-20 flex items-center justify-between gap-4">
          {/* Persistent fest wordmark */}
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="pointer-events-auto inline-flex items-center gap-2.5 min-h-[44px] pr-3 group"
            aria-label={`${FEST_META.name} home`}
          >
            <YuvaMark
              size={30}
              className="text-accent transition-transform duration-fast ease-snappy group-hover:rotate-45"
            />
            <span className="flex flex-col leading-none">
              <span className="font-condensed text-2xl sm:text-[26px] font-black uppercase tracking-tight text-chrome group-hover:text-accent transition-colors duration-fast">
                {FEST_META.name}
              </span>
              <span className="font-stamp text-[10px] tracking-[0.16em] text-muted uppercase">
                {FEST_META.universityShort} // {FEST_META.city}
              </span>
            </span>
          </Link>

          {/* Compact corner overlay menu trigger */}
          <button
            ref={triggerRef}
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="main-overlay-menu"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className={cn(
              "pointer-events-auto inline-flex items-center gap-2.5 min-h-[44px] px-4 rounded-sharp",
              "border transition-[background-color,border-color,color,box-shadow] duration-fast ease-snappy",
              menuOpen
                ? "bg-accent text-void border-accent shadow-glow-accent"
                : "bg-void/80 backdrop-blur-md text-chrome border-chrome/30 hover:border-accent hover:text-accent",
            )}
          >
            <span className="label-track text-[11px]">{menuOpen ? "CLOSE" : "MENU"}</span>
            {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </header>

      <FlowingMenu open={menuOpen} onClose={handleClose} />
    </>
  );
}
