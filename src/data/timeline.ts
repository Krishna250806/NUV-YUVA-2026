export type AtmospherePhase = "dusk" | "peak" | "blackout" | "dawn";

export type SlotStatus = "live-next" | "upcoming";

export interface TimelineSlot {
  id: string;
  time: string;
  endTime: string;
  title: string;
  category: string;
  venue: string;
  atmosphere: AtmospherePhase;
  status: SlotStatus;
  description: string;
}

export interface TimelineDay {
  dayNumber: 1 | 2 | 3;
  slug: "day-1" | "day-2" | "day-3";
  label: string;
  dateLabel: string;
  subtitle: string;
  slots: TimelineSlot[];
}

export const TIMELINE_COPY = {
  pageTitle: "Timeline — NUV YUVA 6.0",
  pageDescription:
    "Day-wise dusk-to-dawn schedule for NUV Yuva 6.0 at Navrachana University, Vadodara (19–21 Feb 2027).",
  kicker: "NIGHT-LONG RUN SHEET // 19—21 FEB 2027",
  headline: "DUSK TO DAWN",
  subcopy:
    "The room shifts color as the night gets deeper: dusk doors, peak laser hour, midnight blackout, and dawn cool-down. Placeholder set times until final cue sheet.",
  liveBadge: "NEXT UP // LIVE QUEUE",
  atmosphereLabels: {
    dusk: { code: "01 // DUSK", label: "Doors & Golden-Hour Warmup" },
    peak: { code: "02 // PEAK NIGHT", label: "Full Rig & Main Stage" },
    blackout: { code: "03 // BLACKOUT", label: "After-Hours / Midnight Lock-In" },
    dawn: { code: "04 // DAWN LIGHT", label: "First Light & Wrap" },
  },
} as const;

export const TIMELINE_DAYS: TimelineDay[] = [
  {
    dayNumber: 1,
    slug: "day-1",
    label: "DAY 01",
    dateLabel: "19 FEB 2027",
    subtitle: "Opening Ignition, Y2K Couture & 24H Hack Kickoff",
    slots: [
      {
        id: "d1-1",
        time: "16:30",
        endTime: "18:00",
        title: "WRISTBAND CHECK-IN & FLOODLIGHT FUTSAL",
        category: "Sports // Doors",
        venue: "NUV Main Gate & Astro Turf",
        atmosphere: "dusk",
        status: "upcoming",
        description:
          "Wristbands snap on, 35mm disposable rolls handed out at the desk, and opening 5-a-side turf matches kick off under twilight poles.",
      },
      {
        id: "d1-2",
        time: "18:00",
        endTime: "20:00",
        title: "ZERO RESET // 24H HACKATHON LAUNCH",
        category: "Technical",
        venue: "Engineering Atrium Labs",
        atmosphere: "dusk",
        status: "live-next",
        description:
          "Problem statements drop on the big screen. Student squads lock seats, wire laptops, and begin the overnight sprint.",
      },
      {
        id: "d1-3",
        time: "20:00",
        endTime: "22:15",
        title: "MILLENNIUM RUNWAY // Y2K COUTURE",
        category: "Cultural",
        venue: "Main Lawn Runway",
        atmosphere: "peak",
        status: "upcoming",
        description:
          "Chrome hardware, cyber-goth tailoring, and strobe-safe flash walks cut straight across the main lawn catwalk.",
      },
      {
        id: "d1-4",
        time: "22:30",
        endTime: "01:30",
        title: "BLACKOUT LAN BRACKETS & OPEN DECKS",
        category: "Gaming // Music",
        venue: "Block B Pit & Deck Booth",
        atmosphere: "blackout",
        status: "upcoming",
        description:
          "Overhead house lights drop out. Valorant quarterfinals run in the gaming pit while student DJs spin vinyl & USB warmup sets.",
      },
      {
        id: "d1-5",
        time: "05:30",
        endTime: "07:00",
        title: "DAWN CHAI & HACKATHON CHECKPOINT",
        category: "Technical",
        venue: "Atrium Terrace",
        atmosphere: "dawn",
        status: "upcoming",
        description:
          "Mid-sprint mentor review as Vadodara sunrise hits the glass facade. Fresh chai flasks keep the keyboards moving.",
      },
    ],
  },
  {
    dayNumber: 2,
    slug: "day-2",
    label: "DAY 02",
    dateLabel: "20 FEB 2027",
    subtitle: "Robo Clash, Street Cypher & Battle of Bands",
    slots: [
      {
        id: "d2-1",
        time: "15:00",
        endTime: "17:30",
        title: "STEEL CLASH FINALS & STREET SIGNAL",
        category: "Technical // Cultural",
        venue: "Central Courtyard",
        atmosphere: "dusk",
        status: "upcoming",
        description:
          "Custom bots collide in the steel cage while unplugged nukkad natak crews pack the courtyard circle.",
      },
      {
        id: "d2-2",
        time: "18:00",
        endTime: "20:00",
        title: "STATIC NOISE // BATTLE OF BANDS",
        category: "Music Night",
        venue: "Main Lawn Stage",
        atmosphere: "peak",
        status: "live-next",
        description:
          "Live amps cranked across the lawn. Original student rock, indie, and electronic-fusion bands compete for the Day 3 opening slot.",
      },
      {
        id: "d2-3",
        time: "20:15",
        endTime: "22:30",
        title: "CONCRETE CYPHER // CREW FINALS",
        category: "Cultural",
        venue: "Central Amphitheatre",
        atmosphere: "peak",
        status: "upcoming",
        description:
          "Top dance crews face off under a razor spotlight ring before sudden-death 1v1 freestyle callouts.",
      },
      {
        id: "d2-4",
        time: "23:00",
        endTime: "01:00",
        title: "MIDNIGHT BOX CRICKET KNOCKOUTS",
        category: "Sports",
        venue: "Sports Quadrangle",
        atmosphere: "blackout",
        status: "upcoming",
        description:
          "Last-ball sixes under netted stadium poles while the rest of campus cools down.",
      },
      {
        id: "d2-5",
        time: "06:00",
        endTime: "07:15",
        title: "MORNING LOAD-IN & STAGE TUNING",
        category: "Production",
        venue: "Main Lawn",
        atmosphere: "dawn",
        status: "upcoming",
        description:
          "Sound & laser crew aligns the giant mirror ball rig for Night 3's final drop.",
      },
    ],
  },
  {
    dayNumber: 3,
    slug: "day-3",
    label: "DAY 03",
    dateLabel: "21 FEB 2027",
    subtitle: "Grand Finals, Mirror Ball Drop & Closing Set",
    slots: [
      {
        id: "d3-1",
        time: "16:00",
        endTime: "18:30",
        title: "LAN & TURF CHAMPIONSHIP FINALS",
        category: "Gaming // Sports",
        venue: "Block B & Astro Turf",
        atmosphere: "dusk",
        status: "upcoming",
        description:
          "Valorant grand final and Futsal championship decide the inter-college trophies.",
      },
      {
        id: "d3-2",
        time: "19:30",
        endTime: "21:00",
        title: "CLOSING AWARDS & CORE TAKEOVER",
        category: "Ceremony",
        venue: "Main Lawn Stage",
        atmosphere: "peak",
        status: "upcoming",
        description:
          "Winners claim chrome hardware on stage before the house lights kill for the final chapter.",
      },
      {
        id: "d3-3",
        time: "21:30",
        endTime: "00:30",
        title: "MIDNIGHT MIRROR DROP // HEADLINER SET",
        category: "Music Night",
        venue: "NUV Main Lawn",
        atmosphere: "blackout",
        status: "live-next",
        description:
          "All 640 mirror facets spinning. Acid-green lasers cut through the smoke as headliner DJs close NUV Yuva 6.0.",
      },
      {
        id: "d3-4",
        time: "01:00",
        endTime: "02:30",
        title: "CONTACT SHEET DROP & LAST BUS OUT",
        category: "Wrap",
        venue: "Main Lawn Gate",
        atmosphere: "dawn",
        status: "upcoming",
        description:
          "House lights come back softly, wristbands become souvenirs, and 35mm rolls head to the darkroom.",
      },
    ],
  },
];
