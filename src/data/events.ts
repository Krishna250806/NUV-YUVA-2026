export type EventCategory =
  | "cultural"
  | "technical"
  | "sports"
  | "gaming"
  | "music-night";

export type EventImportance = "headliner" | "co-headliner" | "undercard";

export interface FestEvent {
  id: string;
  slug: string;
  title: string;
  category: EventCategory;
  categoryLabel: string;
  importance: EventImportance;
  tagline: string;
  description: string;
  day: string;
  time: string;
  venue: string;
  teamSize: string;
  prizePlaceholder: string;
  rules: string[];
  image: string;
  imageAlt: string;
}

export const EVENTS_PAGE_COPY = {
  pageTitle: "Events Lineup — NUV YUVA 6.0",
  pageDescription:
    "Filter Cultural, Technical, Sports, Gaming, and Music Night events at Navrachana University's NUV Yuva 6.0.",
  kicker: "FESTIVAL BILL // 19—21 FEB 2027",
  headline: "THE LINEUP",
  subcopy:
    "Stacked like a warehouse rave bill: headliners up top in colossal type, stage details one click away. Placeholder schedule & prizes until final rulebook drops.",
  emptyMessage: "No tracks queued in this filter yet.",
  registerCta: "Lock Spot on Guest List",
  closePanelLabel: "Close event details",
} as const;

export const EVENT_CATEGORIES: Array<{ slug: "all" | EventCategory; label: string }> = [
  { slug: "all", label: "All Sets" },
  { slug: "cultural", label: "Cultural" },
  { slug: "technical", label: "Technical" },
  { slug: "sports", label: "Sports" },
  { slug: "gaming", label: "Gaming" },
  { slug: "music-night", label: "Music Night" },
];

export const EVENTS_LIST: FestEvent[] = [
  {
    id: "ev-1",
    slug: "midnight-mirror-drop",
    title: "MIDNIGHT MIRROR DROP // DJ LINEUP",
    category: "music-night",
    categoryLabel: "Music Night",
    importance: "headliner",
    tagline: "Headliner electronic & bass showcase under the giant mirror ball.",
    description:
      "Our flagship after-dark closing set on the Main Lawn. Multi-laser rig, sub-heavy sound stack, and back-to-back campus & guest DJ sets running right up to the final curfew bell.",
    day: "DAY 03 // 21 FEB",
    time: "21:30 — 00:30",
    venue: "NUV Main Lawn Stage",
    teamSize: "All Wristband Holders",
    prizePlaceholder: "Headliner Showcase (Non-Competitive)",
    rules: [
      "Valid NUV Yuva 6.0 wristband mandatory at main gate.",
      "Zero bottles or sharp props inside the pit.",
      "Disposable cameras welcome; flash-free zone near the DJ booth.",
    ],
    image: "/images/teaser-stage.jpg",
    imageAlt: "Midnight main stage under sweeping acid-green laser beams",
  },
  {
    id: "ev-2",
    slug: "zero-reset-hackathon",
    title: "ZERO RESET // 24H HACKATHON",
    category: "technical",
    categoryLabel: "Technical",
    importance: "headliner",
    tagline: "Build, ship, and demo before midnight strikes in the NUV tech cage.",
    description:
      "Twenty-four hours of caffeine, late-night debugging, and live hardware/software pitches judged by industry mentors and alumni engineers.",
    day: "DAY 01—02 // 19—20 FEB",
    time: "18:00 — 18:00",
    venue: "Engineering Atrium Labs",
    teamSize: "2—4 Builders",
    prizePlaceholder: "INR 40,000 Pool (Placeholder)",
    rules: [
      "All commits must happen inside the 24-hour hackathon window.",
      "Bring your own laptops, chargers, and extension strips.",
      "Working prototype required for the 3-minute stage demo.",
    ],
    image: "/images/event-tech.jpg",
    imageAlt: "Students coding and gaming in a dark smoky CRT-lit tech hall",
  },
  {
    id: "ev-3",
    slug: "concrete-cypher",
    title: "CONCRETE CYPHER // DANCE CLASH",
    category: "cultural",
    categoryLabel: "Cultural",
    importance: "headliner",
    tagline: "Crew vs crew street choreography and 1v1 freestyle callouts.",
    description:
      "Raw spotlight circle on the Amphitheatre floor. Crews bring 6-minute thematic sets before top qualifiers clash in sudden-death 1v1 freestyle rounds.",
    day: "DAY 02 // 20 FEB",
    time: "19:00 — 21:30",
    venue: "Central Amphitheatre",
    teamSize: "6—14 Dancers",
    prizePlaceholder: "INR 30,000 Pool (Placeholder)",
    rules: [
      "Submit MP3 track 48 hours prior; bring backup USB.",
      "Props allowed if stage cleanup takes under 45 seconds.",
      "No pyrotechnics or liquid floor hazards.",
    ],
    image: "/images/event-dance.jpg",
    imageAlt: "Street dance crew framed by harsh camera flash and overhead beam",
  },
  {
    id: "ev-4",
    slug: "millennium-runway",
    title: "MILLENNIUM RUNWAY // Y2K COUTURE",
    category: "cultural",
    categoryLabel: "Cultural",
    importance: "co-headliner",
    tagline: "Chrome silhouettes, cyber-goth tailoring, and flash-lit stage walks.",
    description:
      "Student styling collectives interpret 1998–2004 club culture through upcycled denim, reflective hardware, and original soundscapes.",
    day: "DAY 01 // 19 FEB",
    time: "20:00 — 22:00",
    venue: "Main Lawn Runway",
    teamSize: "8—12 Models + Stylist",
    prizePlaceholder: "INR 25,000 Pool (Placeholder)",
    rules: [
      "8-minute runway slot including setup.",
      "Theme interpretation carries 40% of judging score.",
    ],
    image: "/images/flyer-crowd.jpg",
    imageAlt: "Flash-lit stage runway atmosphere at NUV Yuva",
  },
  {
    id: "ev-5",
    slug: "valorant-lan-cage",
    title: "LAN CAGE // VALORANT 5V5",
    category: "gaming",
    categoryLabel: "Gaming",
    importance: "co-headliner",
    tagline: "Zero-ping double-elimination bracket inside the darkened gaming pit.",
    description:
      "Campus and visiting squads lock in on wired tournament rigs. Quarterfinals onwards play live on stage monitors with crowd shoutcasting.",
    day: "DAY 01—02 // 19—20 FEB",
    time: "11:00 — 20:00",
    venue: "Block B Gaming Arena",
    teamSize: "5 Players + 1 Sub",
    prizePlaceholder: "INR 20,000 Pool (Placeholder)",
    rules: [
      "Standard Riot tournament map veto rules apply.",
      "Players may bring personal mice, pads, and headsets.",
    ],
    image: "/images/event-tech.jpg",
    imageAlt: "Dark LAN gaming hall illuminated by green monitors",
  },
  {
    id: "ev-6",
    slug: "floodlight-futsal",
    title: "FLOODLIGHT FUTSAL // 5-A-SIDE",
    category: "sports",
    categoryLabel: "Sports",
    importance: "co-headliner",
    tagline: "Fast 14-minute halves under the campus turf towers.",
    description:
      "High-tempo cage football with rolling subs, tight sidelines, and sudden-death penalty shootouts under stadium floodlights.",
    day: "DAY 01—03 // 19—21 FEB",
    time: "16:30 — 22:00",
    venue: "NUV Astro Turf",
    teamSize: "5 + 3 Subs",
    prizePlaceholder: "INR 18,000 Pool (Placeholder)",
    rules: [
      "Turf shoes / flats mandatory — metal studs strictly prohibited.",
      "Valid college ID required before kickoff.",
    ],
    image: "/images/flyer-crowd.jpg",
    imageAlt: "Nighttime campus energy under floodlights",
  },
  {
    id: "ev-7",
    slug: "static-noise-bands",
    title: "STATIC NOISE // BATTLE OF BANDS",
    category: "music-night",
    categoryLabel: "Music Night",
    importance: "co-headliner",
    tagline: "Distorted guitars, live drums, and original college sets.",
    description:
      "Live indie, alt-rock, and fusion bands battle for the opening slot on Night 3's main stage.",
    day: "DAY 02 // 20 FEB",
    time: "18:00 — 20:30",
    venue: "Main Lawn Stage",
    teamSize: "3—7 Musicians",
    prizePlaceholder: "INR 22,000 Pool (Placeholder)",
    rules: [
      "12 minutes stage time including line check.",
      "At least one original composition required.",
    ],
    image: "/images/teaser-stage.jpg",
    imageAlt: "Live concert lighting rig slicing through dark haze",
  },
  {
    id: "ev-8",
    slug: "bot-collision",
    title: "STEEL CLASH // ROBO SOCCER & RACE",
    category: "technical",
    categoryLabel: "Technical",
    importance: "undercard",
    tagline: "Custom wired & wireless bots tearing through obstacle chicanes.",
    description:
      "Engineering squads push torque, grip, and chassis durability across timed slalom tracks and 1v1 steel-cage soccer matches.",
    day: "DAY 02 // 20 FEB",
    time: "11:00 — 16:00",
    venue: "Central Courtyard",
    teamSize: "2—4 Engineers",
    prizePlaceholder: "INR 15,000 Pool (Placeholder)",
    rules: [
      "Max bot weight 4 kg; max 24V onboard battery.",
      "No arena-damaging weapons permitted.",
    ],
    image: "/images/event-tech.jpg",
    imageAlt: "Late-night technical workshop arena",
  },
  {
    id: "ev-9",
    slug: "box-cricket-clash",
    title: "UNDER-LIGHTS BOX CRICKET",
    category: "sports",
    categoryLabel: "Sports",
    importance: "undercard",
    tagline: "6-over knockout sprints where every wall shot counts.",
    description:
      "Fast-paced campus bracket inside netted floodlit boxes with live boundary sirens.",
    day: "DAY 01—02 // 19—20 FEB",
    time: "14:00 — 20:00",
    venue: "Sports Quadrangle",
    teamSize: "7 Players",
    prizePlaceholder: "INR 12,000 Pool (Placeholder)",
    rules: [
      "Soft tennis ball format; underarm/chucking prohibited.",
      "Umpire calls are final.",
    ],
    image: "/images/flyer-crowd.jpg",
    imageAlt: "College crowd cheering under lights",
  },
  {
    id: "ev-10",
    slug: "retro-arcade-fifa",
    title: "FIFA KNOCKOUT & RETRO ARCADE",
    category: "gaming",
    categoryLabel: "Gaming",
    importance: "undercard",
    tagline: "1v1 console brackets plus Tekken side-cabinets.",
    description:
      "Drop in, grab a controller, and defend your win streak on the big projection wall.",
    day: "DAY 02—03 // 20—21 FEB",
    time: "12:00 — 18:00",
    venue: "Student Lounge B",
    teamSize: "Solo",
    prizePlaceholder: "INR 10,000 Pool (Placeholder)",
    rules: [
      "6-minute halves, Legendary difficulty, classic squads.",
      "No custom tactical sliders.",
    ],
    image: "/images/event-tech.jpg",
    imageAlt: "Dark gaming booth with glowing monitors",
  },
  {
    id: "ev-11",
    slug: "nukkad-signal",
    title: "STREET SIGNAL // NUKKAD NATAK",
    category: "cultural",
    categoryLabel: "Cultural",
    importance: "undercard",
    tagline: "Unplugged acoustic theatre circles fueled by dhol and raw vocals.",
    description:
      "No mics, no stage lights—just high-volume student street theatre gripping the courtyard circle.",
    day: "DAY 01 // 19 FEB",
    time: "15:00 — 17:30",
    venue: "NUV Open Courtyard",
    teamSize: "10—18 Performers",
    prizePlaceholder: "INR 15,000 Pool (Placeholder)",
    rules: [
      "Strictly acoustic instruments only.",
      "15-minute maximum performance cap.",
    ],
    image: "/images/event-dance.jpg",
    imageAlt: "Performers gathered in a dramatic spotlight circle",
  },
  {
    id: "ev-12",
    slug: "vinyl-open-decks",
    title: "OPEN DECKS // SUNSET TO DUSK",
    category: "music-night",
    categoryLabel: "Music Night",
    importance: "undercard",
    tagline: "Student producers & bedroom DJs spinning 20-minute boiler sets.",
    description:
      "Warm up the main lawn before the headliners take over. Bring your Rekordbox USB and earn the crowd.",
    day: "DAY 01 // 19 FEB",
    time: "17:30 — 19:30",
    venue: "Main Lawn Deck Booth",
    teamSize: "Solo / Duo",
    prizePlaceholder: "Main-Stage Opening Slot",
    rules: [
      "20-minute live mixing slot; no pre-recorded full mixes.",
      "Submit a 5-minute demo clip during registration.",
    ],
    image: "/images/teaser-stage.jpg",
    imageAlt: "DJ booth lit by acid-green lasers",
  },
];
