export interface NavItem {
  index: string;
  path: string;
  label: string;
  marqueeText: string;
}

export interface SponsorSticker {
  id: string;
  name: string;
  tag: string;
  rotation: number;
  variant: "paper" | "accent" | "chrome";
}

export const FEST_META = {
  name: "NUV YUVA 6.0",
  shortName: "YUVA 6.0",
  edition: "6th Edition",
  university: "Navrachana University",
  universityShort: "NUV",
  city: "Vadodara",
  venuePlaceholder: "Navrachana University Campus, Vasna-Bhayli Road, Vadodara 391410",
  conceptTitle: "The Last Night of the Millennium",
  tagline: "One night. Six editions. No reset.",
  taglineOptions: [
    "One night. Six editions. No reset.",
    "Turn down the lights. Turn up the millennium.",
    "Before midnight hits, everything burns bright.",
  ],
  eventStartIso: "2027-02-19T00:00:00+05:30",
  eventDatesLabel: "19—21 FEB 2027",
  stampDate: "27 02 19",
  emailPlaceholder: "yuva@nuv.placeholder.edu.in",
  phonePlaceholder: "+91 265 000 0000 (Placeholder)",
  instagramHandle: "@nuvyuva",
  instagramUrl: "https://instagram.com",
  youtubeUrl: "https://youtube.com",
  footerCredit: "Built by the NUV Yuva 6.0 Design & Tech Team",
} as const;

export const NAV_ITEMS: NavItem[] = [
  {
    index: "01",
    path: "/",
    label: "HOME",
    marqueeText: "MIRROR BALL // MIDNIGHT COUNTDOWN // NO RESET",
  },
  {
    index: "02",
    path: "/fest",
    label: "THE FEST",
    marqueeText: "SIXTH EDITION // NAVRACHANA UNIVERSITY // FLYERS",
  },
  {
    index: "03",
    path: "/events",
    label: "EVENTS",
    marqueeText: "CULTURAL // TECHNICAL // SPORTS // GAMING // MUSIC NIGHT",
  },
  {
    index: "04",
    path: "/timeline",
    label: "TIMELINE",
    marqueeText: "DUSK TO DAWN // DAY 01 — DAY 03 // SET TIMES",
  },
  {
    index: "05",
    path: "/gallery",
    label: "GALLERY",
    marqueeText: "35MM FLASH ARCHIVE // YUVA 1.0 TO 5.0 // CONTACT SHEET",
  },
  {
    index: "06",
    path: "/committee",
    label: "COMMITTEE",
    marqueeText: "FACULTY // 3 CORE PASSES // 10 STUDENT TEAMS",
  },
  {
    index: "07",
    path: "/register",
    label: "REGISTER",
    marqueeText: "DOORS OPEN SOON // GUEST LIST // 19 FEB 2027",
  },
];

export const SPONSOR_STICKERS: SponsorSticker[] = [
  { id: "sp-1", name: "VOLT AUDIO", tag: "SOUND SYSTEM (PLACEHOLDER)", rotation: -2.2, variant: "paper" },
  { id: "sp-2", name: "CHROMA LABS", tag: "LASER OPTICS (PLACEHOLDER)", rotation: 1.8, variant: "accent" },
  { id: "sp-3", name: "808 PRESS", tag: "PRINT & ZINES (PLACEHOLDER)", rotation: -1.2, variant: "chrome" },
  { id: "sp-4", name: "NUV RADIO", tag: "CAMPUS FM (PLACEHOLDER)", rotation: 2.5, variant: "paper" },
  { id: "sp-5", name: "TAPE CLUB", tag: "35MM FILM (PLACEHOLDER)", rotation: -1.8, variant: "chrome" },
];

export const FOOTER_COPY = {
  flyerLine: "NO OUTSIDE FLASH // RE-ENTRY WITH WRISTBAND ONLY // DOORS 18:00 IST",
  directionsLabel: "VENUE // VADODARA",
  contactLabel: "BOX OFFICE & PRESS",
  sponsorsLabel: "BACKED BY (PLACEHOLDER STICKERS)",
} as const;

export const NOT_FOUND_COPY = {
  code: "404",
  title: "SIGNAL LOST",
  headline: "This track got scratched",
  body: "The frequency you tuned into jumped off the vinyl or got left on the cutting-room floor before midnight.",
  diagnostic: "SIDE B // TRACK 00 // SKIPPING AT 33 RPM",
  ctaLabel: "Drop Back to Main Floor",
  secondaryLabel: "View Event Lineup",
} as const;

export const LOADER_COPY = {
  kicker: "DROPPING TO MIDNIGHT // 19 FEB 2027",
  venue: "NAVRACHANA UNIVERSITY, VADODARA",
  readyLabel: "BALL DROP",
  skipLabel: "Enter Floor",
  replayLabel: "Replay Ball-Drop Intro",
  sessionKey: "nuv_yuva_6_ball_drop_seen",
  minDurationMs: 1850,
  assetsToPreload: [
    "/images/flyer-crowd.jpg",
    "/images/pass-portrait.jpg",
  ],
} as const;

export interface FestStat {
  id: string;
  value: number;
  suffix: string;
  label: string;
  note: string;
}

export interface FestTrackFragment {
  id: string;
  index: string;
  categorySlug: string;
  title: string;
  tagline: string;
  highlights: string[];
  rotationDeg: number;
  variant: "paper" | "dark";
}

export const CURRENT_FEST_DATA = {
  pageTitle: "The Fest — NUV YUVA 6.0",
  pageDescription:
    "The Last Night of the Millennium: explore Navrachana University's 6th edition manifesto, stats, ticket stubs, and five festival tracks.",
  poster: {
    kicker: "NAVRACHANA UNIVERSITY PRESENTS // EDITION 06",
    headlineTop: "THE LAST NIGHT",
    headlineBottom: "OF THE MILLENNIUM",
    subhead: "THREE DAYS OF SOUND, CODE, TURF & FLASH PHOTOGRAPHY IN VADODARA",
    manifesto:
      "Every February, Navrachana University flips the campus breakers off at dusk and hands the keys to ten student crews. Yuva 6.0 is built like a midnight warehouse rave on 35mm film—no safe templates, no sleepy daytime stalls, just five arenas running till the last track cuts.",
    scribble: "xeroxed @ 02:14 AM — don't lose your wristband",
    stamp: "27 02 19",
    image: "/images/flyer-crowd.jpg",
    imageAlt: "Students under the mirror ball and acid-green lasers at NUV Yuva",
  },
  stubFacts: [
    {
      serial: "FACT-01",
      gate: "DATES // EDITION 06",
      label: "CONFIRMED",
      title: "19—21 FEB 2027",
      subtitle: "Three nights & two sun-drenched afternoons across NUV Vadodara.",
      dateStamp: "27 02 19",
      note: "MIDNIGHT COUNTDOWN OPENS DAY 01",
    },
    {
      serial: "FACT-02",
      gate: "CAMPUS GROUND ZERO",
      label: "VADODARA",
      title: "NUV MAIN ARENA",
      subtitle: "Vasna-Bhayli Campus transformed with laser rigs, LAN cages & turf lights.",
      dateStamp: "NUV 06",
      note: "INTER-COLLEGE WRISTBAND ACCESS",
    },
  ],
  stickers: [
    { id: "stk-1", text: "6TH EDITION // NO RESET", rotation: -3.2, style: "accent" as const },
    { id: "stk-2", text: "35MM DISPOSABLE FLASH ENCOURAGED", rotation: 2.1, style: "paper" as const },
    { id: "stk-3", text: "ZERO TASKBARS // PURE VOLTAGE", rotation: -1.6, style: "chrome" as const },
  ],
  stats: [
    { id: "st-1", value: 3, suffix: "", label: "NIGHTS & DAYS", note: "19—21 Feb 2027" },
    { id: "st-2", value: 5, suffix: "", label: "ARENA TRACKS", note: "Cultural to Music Night" },
    { id: "st-3", value: 28, suffix: "+", label: "EVENTS & DROPS", note: "Placeholder target count" },
    { id: "st-4", value: 4500, suffix: "+", label: "EXPECTED CROWD", note: "Campus & city colleges" },
  ] satisfies FestStat[],
  tracksHeading: {
    kicker: "FLYER FRAGMENTS // CHOOSE A TRACK",
    title: "FIVE ARENAS ON ONE FLOOR",
  },
  tracks: [
    {
      id: "tr-cultural",
      index: "01",
      categorySlug: "cultural",
      title: "CULTURAL",
      tagline: "Street cyphers, couture runway walks, nukkad natak, and spotlight solos.",
      highlights: ["Group Dance Clash", "Y2K Runway", "Battle of Bands"],
      rotationDeg: -2.2,
      variant: "paper",
    },
    {
      id: "tr-technical",
      index: "02",
      categorySlug: "technical",
      title: "TECHNICAL",
      tagline: "Overnight hackathons, hardware combat, and reverse-engineering sprints.",
      highlights: ["Midnight Hack 24H", "Robo Rampage", "UI Glitch Sprint"],
      rotationDeg: 1.9,
      variant: "dark",
    },
    {
      id: "tr-sports",
      index: "03",
      categorySlug: "sports",
      title: "SPORTS",
      tagline: "Floodlit futsal cages, box cricket under stadium poles, and 3v3 courts.",
      highlights: ["Midnight Futsal", "Box Cricket", "3x3 Half-Court"],
      rotationDeg: -1.4,
      variant: "dark",
    },
    {
      id: "tr-gaming",
      index: "04",
      categorySlug: "gaming",
      title: "GAMING",
      tagline: "CRT-era LAN brackets, FPS elimination rooms, and console throwdowns.",
      highlights: ["Valorant 5v5 LAN", "FIFA Knockout", "Retro Arcade"],
      rotationDeg: 2.3,
      variant: "paper",
    },
    {
      id: "tr-music",
      index: "05",
      categorySlug: "music-night",
      title: "MUSIC NIGHT",
      tagline: "The mirror ball drops, lasers slice the lawn, and headliners take over till curfew.",
      highlights: ["Headliner DJ Set", "Campus Support Acts", "Laser Finale"],
      rotationDeg: -1.8,
      variant: "paper",
    },
  ] satisfies FestTrackFragment[],
} as const;

export const REGISTER_COPY = {
  pageTitle: "Register — NUV YUVA 6.0",
  pageDescription:
    "Doors open soon for NUV Yuva 6.0 (19–21 Feb 2027) at Navrachana University, Vadodara. Get on the guest list for early pass drops.",
  kicker: "VELVET ROPE // BOX OFFICE",
  headline: "THE DOORS OPEN SOON.",
  subcopy:
    "Event passes and team registrations are locked in the safe until the official rulebook drops. Drop your email below to get on the guest list first.",
  ticketStub: {
    serial: "GUEST-6000",
    gate: "MAIN LAWN // NUV VADODARA",
    label: "COMING SOON",
    title: "19—21 FEB 2027",
    subtitle: "Navrachana University Annual Fest — 6th Edition",
    dateStamp: "27 02 19",
    note: "GUEST LIST PRE-DROP // WRISTBANDS RELEASE SOON",
  },
  form: {
    title: "GET ON THE GUEST LIST",
    subtitle: "UI-only preview alert — instant confirmation without spam.",
    nameLabel: "FULL NAME",
    namePlaceholder: "Aarav / Diya / Your Name",
    emailLabel: "EMAIL ADDRESS",
    emailPlaceholder: "you@nuv.ac.in",
    collegeLabel: "COLLEGE OR DEPARTMENT",
    collegePlaceholder: "Navrachana University / SOET",
    interestLabel: "PRIMARY ARENA",
    interests: ["Cultural", "Technical", "Sports", "Gaming", "Music Night"],
    submitLabel: "Lock Me On Guest List",
    successTitle: "YOU'RE ON THE LIST",
    successBody:
      "Wristband alert queued. Keep an eye on your inbox before 19 February 2027.",
    resetLabel: "Add Another Guest",
  },
  setlistTitle: "WHAT TO EXPECT // SETLIST",
  setlist: [
    { track: "01", title: "GIANT MIRROR BALL & MIDNIGHT DROP", note: "Main Lawn centerpiece" },
    { track: "02", title: "ZERO RESET 24H HACKATHON", note: "Atrium overnight code sprint" },
    { track: "03", title: "CONCRETE CYPHER & Y2K COUTURE", note: "Dance & runway finals" },
    { track: "04", title: "FLOODLIGHT TURF & CRT LAN CAGE", note: "Sports & gaming brackets" },
    { track: "05", title: "35MM DISPOSABLE FLASH WALL", note: "Contact sheet drops live" },
  ],
} as const;
