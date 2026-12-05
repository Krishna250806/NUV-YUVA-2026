export interface HomeFlyerTeaser {
  id: string;
  to: string;
  badge: string;
  headline: string;
  subhead: string;
  scribble: string;
  dateStamp: string;
  image: string;
  imageAlt: string;
  rotationDeg: number;
  ctaLabel: string;
}

export const HOME_COPY = {
  pageTitle: "NUV YUVA 6.0 — Navrachana University Annual Fest",
  pageDescription:
    "The Last Night of the Millennium. Navrachana University, Vadodara presents NUV Yuva 6.0 on 19 February 2027.",
  hero: {
    eyebrow: "NAVRACHANA UNIVERSITY // VADODARA // 6TH EDITION",
    wordTop: "NUV YUVA",
    wordBottom: "6.0",
    subline: "THE LAST NIGHT OF THE MILLENNIUM — 19 FEB 2027",
    primaryCta: "Get On The Guest List",
    secondaryCta: "Explore Lineup",
    scrollCue: "SCROLL FOR BALL DROP",
  },
  countdown: {
    kicker: "MIDNIGHT SEQUENCE",
    label: "TILL MIDNIGHT",
    targetNote: "DOORS DROP 19 FEBRUARY 2027 // 00:00 IST",
    cycleStartIso: "2026-09-01T00:00:00+05:30",
    liveMessage: "THE MIRROR BALL HAS DROPPED. DOORS ARE OPEN.",
  },
  marqueeKeywords: [
    "ONE NIGHT",
    "SIX EDITIONS",
    "NO RESET",
    "19 FEB 2027",
    "NAVRACHANA UNIVERSITY",
    "MIRROR BALL",
    "ZERO CURFEW",
    "FIVE ARENAS",
  ],
  teasersHeading: {
    kicker: "TORN FROM THE BULLETIN BOARD",
    title: "PICK YOUR ARENA",
    subcopy:
      "Three nights across the Navrachana campus. Five arenas, zero sleep, and a 35mm roll waiting to burn.",
  },
  committeeTeaser: {
    kicker: "ALL ACCESS PASSES // TIER 02",
    title: "WHO RUNS THE FLOOR",
    body: "Three core leads holding the master keys, backed by ten student crews keeping every stage, rig, and barricade alive.",
    ctaLabel: "Meet All 10 Teams",
  },
} as const;

export const HOME_FLYER_TEASERS: HomeFlyerTeaser[] = [
  {
    id: "teaser-fest",
    to: "/fest",
    badge: "EDITION 06 // MANIFESTO",
    headline: "LAST NIGHT OF THE MILLENNIUM",
    subhead: "THEME WALL // STATS // TRACKS",
    scribble: "inside the 6th edition",
    dateStamp: "27 02 19",
    image: "/images/flyer-crowd.jpg",
    imageAlt: "Students dancing beneath a mirror ball and acid-green lasers",
    rotationDeg: -2.4,
    ctaLabel: "Open Fest Wall",
  },
  {
    id: "teaser-events",
    to: "/events",
    badge: "5 CATEGORIES // 25+ PROPS",
    headline: "THE STAGE LINEUP",
    subhead: "CULTURAL // TECH // SPORTS // GAMING // MUSIC",
    scribble: "win the crowd or go home",
    dateStamp: "27 02 20",
    image: "/images/teaser-stage.jpg",
    imageAlt: "Midnight main stage rigged with sweeping acid-green lasers through haze",
    rotationDeg: 1.9,
    ctaLabel: "View Lineup",
  },
  {
    id: "teaser-gallery",
    to: "/gallery",
    badge: "ARCHIVE // 1.0 — 5.0",
    headline: "35MM FLASH ROLLS",
    subhead: "FIVE PAST EDITIONS ON CONTACT SHEETS",
    scribble: "red-eye & zero regrets",
    dateStamp: "25 02 14",
    image: "/images/flyer-crowd.jpg",
    imageAlt: "Flash photography from previous NUV Yuva campus nights",
    rotationDeg: -1.6,
    ctaLabel: "Open Contact Sheet",
  },
];
