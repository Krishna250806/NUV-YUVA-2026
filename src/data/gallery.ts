export type EditionFilter = "all" | "1.0" | "2.0" | "3.0" | "4.0" | "5.0";

export interface FilmCanisterTab {
  slug: EditionFilter;
  code: string;
  label: string;
  year: string;
  iso: string;
}

export interface GalleryPhoto {
  id: string;
  edition: Exclude<EditionFilter, "all">;
  frameNumber: string;
  title: string;
  caption: string;
  dateStamp: string;
  rotationDeg: number;
  image: string;
  imageAlt: string;
  vhsBloom?: boolean;
}

export const GALLERY_COPY = {
  pageTitle: "Gallery — NUV YUVA 6.0",
  pageDescription:
    "35mm disposable-camera archive and contact sheets from NUV Yuva 1.0 to 5.0 at Navrachana University, Vadodara.",
  kicker: "CONTACT SHEET ARCHIVE // YUVA 1.0 — 5.0",
  headline: "35MM FLASH ROLLS",
  subcopy:
    "Five editions before midnight 6.0—captured on harsh flash, cheap film, and late-night campus stages. Placeholder archive snaps until darkroom scans drop.",
  stripLabel: "35MM CONTACT FILM STRIP (SCROLL HORIZONTALLY)",
  tableLabel: "FLASH POLAROID TABLE (HOVER FOR DATE STAMP)",
} as const;

export const FILM_CANISTERS: FilmCanisterTab[] = [
  { slug: "all", code: "ALL", label: "ALL ROLLS", year: "22—26", iso: "ISO 800" },
  { slug: "5.0", code: "5.0", label: "YUVA 5.0", year: "2026", iso: "36 EXP" },
  { slug: "4.0", code: "4.0", label: "YUVA 4.0", year: "2025", iso: "36 EXP" },
  { slug: "3.0", code: "3.0", label: "YUVA 3.0", year: "2024", iso: "27 EXP" },
  { slug: "2.0", code: "2.0", label: "YUVA 2.0", year: "2023", iso: "36 EXP" },
  { slug: "1.0", code: "1.0", label: "YUVA 1.0", year: "2022", iso: "24 EXP" },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "gal-5-1",
    edition: "5.0",
    frameNumber: "01A",
    title: "LAWN LASER OVERDRIVE",
    caption: "Yuva 5.0 closing drop as the smoke machine flooded the front barricade.",
    dateStamp: "26 02 21",
    rotationDeg: -3.2,
    image: "/images/flyer-crowd.jpg",
    imageAlt: "Students cheering under a mirror ball and green lasers during Yuva 5.0",
    vhsBloom: true,
  },
  {
    id: "gal-5-2",
    edition: "5.0",
    frameNumber: "02A",
    title: "BACKSTAGE FLIGHT CASE",
    caption: "Turntables & spare mirror sphere checked 40 minutes before gates opened.",
    dateStamp: "26 02 20",
    rotationDeg: 2.4,
    image: "/images/teaser-stage.jpg",
    imageAlt: "Midnight stage soundcheck rig under acid-green lasers",
  },
  {
    id: "gal-4-1",
    edition: "4.0",
    frameNumber: "05A",
    title: "AMPHITHEATRE CYPHER",
    caption: "Sudden-death dance callout when someone brought a spare spotlight.",
    dateStamp: "25 02 15",
    rotationDeg: -1.8,
    image: "/images/event-dance.jpg",
    imageAlt: "Street dancers locked inside a dramatic overhead spotlight circle",
  },
  {
    id: "gal-4-2",
    edition: "4.0",
    frameNumber: "07A",
    title: "03:00 AM ATRIUM CODE",
    caption: "Half the hackathon floor asleep, the other half shipping in dark mode.",
    dateStamp: "25 02 14",
    rotationDeg: 3.1,
    image: "/images/event-tech.jpg",
    imageAlt: "Late-night LAN and coding monitors glowing in smoky hall",
    vhsBloom: true,
  },
  {
    id: "gal-3-1",
    edition: "3.0",
    frameNumber: "11A",
    title: "FRONT ROW FLASH",
    caption: "Disposable shutter caught the exact drop before the power limiter tripped.",
    dateStamp: "24 02 18",
    rotationDeg: -2.6,
    image: "/images/gallery-crowd-flash.jpg",
    imageAlt: "Front-row college students illuminated by harsh 35mm camera flash at night",
  },
  {
    id: "gal-3-2",
    edition: "3.0",
    frameNumber: "14A",
    title: "SUBS ON MAIN LAWN",
    caption: "Guest DJ booth rigged straight between two neem trees on campus.",
    dateStamp: "24 02 17",
    rotationDeg: 1.5,
    image: "/images/teaser-stage.jpg",
    imageAlt: "Midnight DJ stage lit by sweeping acid-green laser beams",
  },
  {
    id: "gal-2-1",
    edition: "2.0",
    frameNumber: "19A",
    title: "ALL-ACCESS CHECK",
    caption: "Creative crew testing flash polarity outside Block A before soundcheck.",
    dateStamp: "23 02 24",
    rotationDeg: -3.5,
    image: "/images/pass-portrait.jpg",
    imageAlt: "Fest organizer flash portrait in Y2K streetwear",
  },
  {
    id: "gal-2-2",
    edition: "2.0",
    frameNumber: "22A",
    title: "SUNGLASSES AFTER MIDNIGHT",
    caption: "Because stage strobes and disposable flashes leave zero mercy.",
    dateStamp: "23 02 23",
    rotationDeg: 2.8,
    image: "/images/core-2.jpg",
    imageAlt: "Student fest lead in cyber sunglasses under flash lighting",
    vhsBloom: true,
  },
  {
    id: "gal-1-1",
    edition: "1.0",
    frameNumber: "29A",
    title: "WHERE EDITION ONE STARTED",
    caption: "One borrowed projector, two fogger cans, and a packed campus courtyard.",
    dateStamp: "22 02 19",
    rotationDeg: -2.1,
    image: "/images/gallery-crowd-flash.jpg",
    imageAlt: "First edition student crowd flash snapshot",
  },
  {
    id: "gal-1-2",
    edition: "1.0",
    frameNumber: "33A",
    title: "CASSETTE & SOUND CREW",
    caption: "Backstage audio lead rewiring the booth minutes before first walk-in.",
    dateStamp: "22 02 18",
    rotationDeg: 2.0,
    image: "/images/core-3.jpg",
    imageAlt: "Audio crew member holding vintage headphones in smoky club room",
  },
];
