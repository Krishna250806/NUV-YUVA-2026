import { Link } from "react-router-dom";
import { FaInstagram, FaYoutube } from "react-icons/fa6";
import { HiOutlineMail } from "react-icons/hi";
import {
  FEST_META,
  FOOTER_COPY,
  NAV_ITEMS,
  SPONSOR_STICKERS,
} from "@/data/fest";
import { BarbedDivider, YuvaMark } from "@/components/ornaments";
import { cn } from "@/lib/utils";

/**
 * Flyer-bottom footer: sponsor sticker strip, Navrachana University venue &
 * contact details, route index, social icons, and design-tech team credit.
 */
export function SiteFooter() {
  return (
    <footer className="relative bg-charcoal border-t border-chrome/20 texture-halftone-dark overflow-hidden">
      <div aria-hidden="true" className="laser-beam h-[1px] w-full opacity-70" />

      <div className="container-fest pt-14 pb-10">
        {/* Sponsor sticker strip */}
        <div className="pb-10 border-b border-chrome/15">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <span className="label-track text-muted">{FOOTER_COPY.sponsorsLabel}</span>
            <span className="date-stamp">{FEST_META.stampDate}</span>
          </div>

          <div className="flex flex-wrap items-center gap-4 sm:gap-5">
            {SPONSOR_STICKERS.map((sp) => (
              <div
                key={sp.id}
                style={{ transform: `rotate(${sp.rotation}deg)` }}
                className={cn(
                  "px-4 py-2.5 border transition-transform duration-fast ease-snappy hover:rotate-0",
                  sp.variant === "paper" && "bg-paper text-toner border-toner shadow-flyer",
                  sp.variant === "accent" && "bg-accent text-void border-void shadow-glow-accent",
                  sp.variant === "chrome" && "bg-surface text-chrome border-chrome/35 shadow-edge-light",
                )}
              >
                <span className="block font-condensed text-2xl font-black uppercase leading-none">
                  {sp.name}
                </span>
                <span className="block font-stamp text-[10px] tracking-[0.14em] opacity-80 mt-0.5">
                  {sp.tag}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Main flyer-bottom columns */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <YuvaMark size={34} className="text-accent shrink-0" />
              <span className="font-condensed text-5xl sm:text-6xl font-black uppercase leading-none chrome-text">
                {FEST_META.name}
              </span>
            </div>
            <p className="text-sm text-silver">
              {FEST_META.tagline} {FEST_META.edition} of {FEST_META.university}&apos;s flagship
              annual student fest in {FEST_META.city}.
            </p>
            <p className="font-stamp text-[11px] tracking-[0.14em] text-muted uppercase">
              {FOOTER_COPY.flyerLine}
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="label-track text-accent">SETLIST ROUTES</p>
            <ul className="space-y-1">
              {NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="inline-flex items-center gap-2 py-1.5 text-sm text-silver hover:text-accent transition-colors duration-fast"
                  >
                    <span className="font-stamp text-[11px] text-muted">{item.index}</span>
                    <span className="uppercase tracking-wider font-medium">{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-5">
            <div>
              <p className="label-track text-accent mb-1.5">{FOOTER_COPY.directionsLabel}</p>
              <p className="text-sm text-silver">{FEST_META.venuePlaceholder}</p>
            </div>

            <div>
              <p className="label-track text-accent mb-1.5">{FOOTER_COPY.contactLabel}</p>
              <p className="text-sm text-chrome">{FEST_META.emailPlaceholder}</p>
              <p className="text-xs text-muted mt-0.5">{FEST_META.phonePlaceholder}</p>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <a
                href={FEST_META.instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="NUV Yuva on Instagram"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-sharp border border-chrome/25 text-silver hover:border-accent hover:text-accent transition-colors duration-fast"
              >
                <FaInstagram className="w-4 h-4" />
              </a>
              <a
                href={FEST_META.youtubeUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="NUV Yuva on YouTube"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-sharp border border-chrome/25 text-silver hover:border-accent hover:text-accent transition-colors duration-fast"
              >
                <FaYoutube className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${FEST_META.emailPlaceholder}`}
                aria-label="Email NUV Yuva team"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-sharp border border-chrome/25 text-silver hover:border-accent hover:text-accent transition-colors duration-fast"
              >
                <HiOutlineMail className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <BarbedDivider className="w-full h-5 text-chrome/45 my-4" />

        {/* Flyer bottom credit strip */}
        <div className="pt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-muted">
          <span>
            &copy; 2027 {FEST_META.name} // {FEST_META.university}, {FEST_META.city}
          </span>
          <span className="font-medium text-silver">{FEST_META.footerCredit}</span>
        </div>
      </div>
    </footer>
  );
}
