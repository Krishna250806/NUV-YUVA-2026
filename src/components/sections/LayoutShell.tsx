import { Outlet } from "react-router-dom";
import { SmoothScroll } from "@/components/effects/SmoothScroll";
import { BeamCursor } from "@/components/effects/BeamCursor";
import { PageTransition } from "@/components/effects/PageTransition";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";

/** Shared layout shell wrapping every page route with skip-to-content support. */
export function LayoutShell() {
  return (
    <div className="min-h-[100dvh] flex flex-col bg-void text-chrome relative">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-accent focus:text-void focus:px-4 focus:py-2.5 focus:font-bold focus:uppercase focus:tracking-wider focus:rounded-sharp"
      >
        Skip to main content
      </a>

      <SmoothScroll />
      <BeamCursor />
      <PageTransition />
      <SiteHeader />

      <div id="main-content" tabIndex={-1} className="flex-1 outline-none">
        <Outlet />
      </div>

      <SiteFooter />
    </div>
  );
}
