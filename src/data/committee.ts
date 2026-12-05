export type Member = {
  id: string;
  name: string;
  role: string; // e.g. "Core Lead", "Team Lead", "Member"
  photo: string; // path, with fallback silhouette if missing
  socials?: { instagram?: string; linkedin?: string; email?: string };
};

export type Faculty = Member & { designation: string; department: string };
export type Core = Member & { quote?: string; portfolio: string };
export type Team = {
  slug: string; // used in ?team= param
  name: string;
  tagline: string;
  lead: Member;
  members: Member[];
};

export const COMMITTEE_COPY = {
  pageTitle: "Committee — NUV YUVA 6.0",
  pageDescription:
    "Faculty Coordinators, 3 Core Committee leads, and the 10 student organizing teams behind NUV Yuva 6.0 at Navrachana University, Vadodara.",
  headerKicker: "ORGANIZING DIRECTORY // NAVRACHANA UNIVERSITY",
  headerTitle: "THE COMMITTEE",
  headerSubcopy:
    "Three tiers of leadership keeping the midnight clock running—faculty guidance, three core keys, and ten student crews across campus.",
  facultyBandLabel: "PRESENTED UNDER THE GUIDANCE OF",
  facultyBandTitle: "FACULTY COORDINATORS",
  coreKicker: "TIER 02 // MASTER KEYS",
  coreTitle: "CORE COMMITTEE",
  teamsKicker: "TIER 03 // 10 STUDENT CREWS",
  teamsTitle: "TEAM LINEUP INDEX",
  teamsHint: "Select or use Arrow keys + Enter to spotlight a team.",
} as const;

/**
 * Placeholder faculty coordinators for NUV Yuva 6.0 (Navrachana University).
 * Replace names, designations, and portraits once official list is finalized.
 */
export const faculty: Faculty[] = [
  {
    id: "fac-1",
    name: "Dr. Meera Kulkarni (Placeholder)",
    role: "Chief Faculty Advisor",
    designation: "Professor & Dean of Student Affairs",
    department: "School of Engineering & Technology, NUV",
    photo: "",
    socials: { email: "faculty.advisor@nuv.placeholder.edu.in" },
  },
  {
    id: "fac-2",
    name: "Prof. Siddharth Joshi (Placeholder)",
    role: "Faculty Cultural & Operations Coordinator",
    designation: "Associate Professor",
    department: "School of Liberal Studies & Design, NUV",
    photo: "",
    socials: { email: "student.council@nuv.placeholder.edu.in" },
  },
];

/**
 * Exactly 3 Core Committee leads of NUV Yuva 6.0.
 */
export const core: Core[] = [
  {
    id: "core-1",
    name: "Aarav Shah (Placeholder)",
    role: "Core Lead — Fest Convenor",
    portfolio: "Overall Direction & University Liaison",
    quote: "If the mirror ball stops spinning before 2 AM, check the main breaker.",
    photo: "/images/pass-portrait.jpg",
    socials: {
      instagram: "https://instagram.com",
      linkedin: "https://linkedin.com",
      email: "convenor@nuv.placeholder.edu.in",
    },
  },
  {
    id: "core-2",
    name: "Diya Patel (Placeholder)",
    role: "Core Lead — Head of Creative & Experience",
    portfolio: "Stage, Visual Identity & Night Lineup",
    quote: "No pastel flyers. No generic grids. Only flash, chrome, and high voltage.",
    photo: "/images/core-2.jpg",
    socials: {
      instagram: "https://instagram.com",
      linkedin: "https://linkedin.com",
      email: "creative@nuv.placeholder.edu.in",
    },
  },
  {
    id: "core-3",
    name: "Kabir Mehta (Placeholder)",
    role: "Core Lead — Head of Operations & Finance",
    portfolio: "Production, Logistics & Sponsorships",
    quote: "Three nights, ten crews, zero dead air across the Navrachana campus.",
    photo: "/images/core-3.jpg",
    socials: {
      instagram: "https://instagram.com",
      linkedin: "https://linkedin.com",
      email: "ops@nuv.placeholder.edu.in",
    },
  },
];

function makeCrew(prefix: string, names: string[]): Member[] {
  return names.map((name, idx) => ({
    id: `${prefix}-m-${idx + 1}`,
    name: `${name} (Placeholder)`,
    role: "Member",
    photo: "",
    socials: { instagram: "https://instagram.com" },
  }));
}

/**
 * Exactly 10 student organizing teams for NUV Yuva 6.0.
 */
export const teams: Team[] = [
  {
    slug: "cultural",
    name: "Cultural",
    tagline: "Dance battles, street theatre, fashion walk, and main-stage chaos.",
    lead: {
      id: "cul-lead",
      name: "Rhea Desai (Placeholder)",
      role: "Team Lead",
      photo: "/images/core-2.jpg",
      socials: { instagram: "https://instagram.com", linkedin: "https://linkedin.com" },
    },
    members: makeCrew("cul", ["Tanvi Rao", "Neev Parikh", "Sana Qureshi", "Harshil Dave"]),
  },
  {
    slug: "technical",
    name: "Technical",
    tagline: "24-hour midnight hackathons, robo-clashes, and glitch-code sprints.",
    lead: {
      id: "tech-lead",
      name: "Vihaan Trivedi (Placeholder)",
      role: "Team Lead",
      photo: "/images/core-3.jpg",
      socials: { instagram: "https://instagram.com", linkedin: "https://linkedin.com" },
    },
    members: makeCrew("tech", ["Aryan Modi", "Kavya Amin", "Rohan Vyas", "Isha Pandya", "Devansh Soni"]),
  },
  {
    slug: "sports",
    name: "Sports",
    tagline: "Floodlit turf futsal, box cricket, and midnight court showdowns.",
    lead: {
      id: "spt-lead",
      name: "Zaid Shaikh (Placeholder)",
      role: "Team Lead",
      photo: "/images/pass-portrait.jpg",
      socials: { instagram: "https://instagram.com" },
    },
    members: makeCrew("spt", ["Pratham Gohil", "Nidhi Chauhan", "Kunal Barot", "Yashvi Rana"]),
  },
  {
    slug: "gaming",
    name: "Gaming",
    tagline: "CRT-era LAN tournaments, Valorant brackets, and arcade high scores.",
    lead: {
      id: "gam-lead",
      name: "Omkar Nair (Placeholder)",
      role: "Team Lead",
      photo: "",
      socials: { instagram: "https://instagram.com", linkedin: "https://linkedin.com" },
    },
    members: makeCrew("gam", ["Samarth Kulkarni", "Ritvik Bhatt", "Hitarth Shah", "Manya Joshi"]),
  },
  {
    slug: "music-night",
    name: "Music Night",
    tagline: "Headliner DJs, laser rigs, subs shaking the ground until curfew.",
    lead: {
      id: "mus-lead",
      name: "Ananya Kapoor (Placeholder)",
      role: "Team Lead",
      photo: "/images/core-2.jpg",
      socials: { instagram: "https://instagram.com" },
    },
    members: makeCrew("mus", ["Rehan Merchant", "Tara Shukla", "Daksh Patel", "Neil Christian"]),
  },
  {
    slug: "design-creative",
    name: "Design & Creative",
    tagline: "Rave flyers, chrome signage, campus installations, and stage art.",
    lead: {
      id: "des-lead",
      name: "Mahi Panchal (Placeholder)",
      role: "Team Lead",
      photo: "/images/pass-portrait.jpg",
      socials: { instagram: "https://instagram.com", linkedin: "https://linkedin.com" },
    },
    members: makeCrew("des", ["Krish Patel", "Jhanvi Tailor", "Aayush Solanki", "Prerna Verma"]),
  },
  {
    slug: "marketing-pr",
    name: "Marketing & PR",
    tagline: "Reels, campus blitzes, college outreach across Vadodara and beyond.",
    lead: {
      id: "mkt-lead",
      name: "Shlok Bhatia (Placeholder)",
      role: "Team Lead",
      photo: "",
      socials: { instagram: "https://instagram.com", linkedin: "https://linkedin.com" },
    },
    members: makeCrew("mkt", ["Mehek Gandhi", "Vedant Choksi", "Palak Jadeja", "Arjun Thakkar"]),
  },
  {
    slug: "sponsorship",
    name: "Sponsorship",
    tagline: "Brand decks, stage partnerships, and keeping the lights powered on.",
    lead: {
      id: "spn-lead",
      name: "Ira Deshmukh (Placeholder)",
      role: "Team Lead",
      photo: "/images/core-2.jpg",
      socials: { linkedin: "https://linkedin.com", email: "sponsors@nuv.placeholder.edu.in" },
    },
    members: makeCrew("spn", ["Rishi Kothari", "Nupur Mehta", "Tushar Rawal"]),
  },
  {
    slug: "logistics-operations",
    name: "Logistics & Operations",
    tagline: "Barricades, wrist-bands, power drops, and backstage discipline.",
    lead: {
      id: "log-lead",
      name: "Harshvardhan Jadeja (Placeholder)",
      role: "Team Lead",
      photo: "/images/core-3.jpg",
      socials: { instagram: "https://instagram.com" },
    },
    members: makeCrew("log", ["Manav Gohil", "Krina Patel", "Sanket Parmar", "Uday Zala"]),
  },
  {
    slug: "media-photography",
    name: "Media & Photography",
    tagline: "Disposable-flash aftermovies, contact sheets, and raw stage frames.",
    lead: {
      id: "med-lead",
      name: "Niharika Sen (Placeholder)",
      role: "Team Lead",
      photo: "",
      socials: { instagram: "https://instagram.com", linkedin: "https://linkedin.com" },
    },
    members: makeCrew("med", ["Dhruvika Rana", "Smit Prajapati", "Vivaan Dave", "Kairav Shah"]),
  },
];

// Hard structural guard executed at import / build verification time
if (core.length !== 3) {
  throw new Error(`[committee.ts] Expected exactly 3 core members, got ${core.length}`);
}
if (teams.length !== 10) {
  throw new Error(`[committee.ts] Expected exactly 10 teams, got ${teams.length}`);
}
