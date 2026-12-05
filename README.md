# NUV YUVA 6.0 — Navrachana University, Vadodara

Official multi-page web experience for **NUV Yuva 6.0** (6th Edition, **19–21 February 2027**), built around the Y2K (1998–2004) after-dark identity **"The Last Night of the Millennium."**

## Stack

- **Core:** React 19, TypeScript, Vite 6, React Router 7
- **Styling:** Tailwind CSS 3 + CSS design tokens (`src/styles/tokens.css`, `src/styles/textures.css`), restyled dark-mode UI primitives
- **3D & Shaders:** Three.js, `@react-three/fiber`, `@react-three/drei`, `@react-three/postprocessing` (lazy-loaded `InstancedMesh` mirror ball, procedural HDRI reflections, additive lasers, Bloom/ChromaticAberration/Noise, and 2D Canvas/reduced-motion fallbacks)
- **Motion & Forms:** GSAP, Lenis smooth scroll, `react-hook-form` + `zod`
- **Icons:** `lucide-react` and `react-icons`

## Routes

- `/` — Home (3D Mirror Ball depth-layered hero, midnight countdown to `2027-02-19T00:00:00+05:30`, diagonal scroll-velocity marquee, torn flyer teasers, 3 Core committee passes)
- `/fest` — Current Fest (rave poster wall, ticket stubs, animated outlined stats, asymmetric track fragments)
- `/events` — Events Lineup (glow-stick category toggles, stacked importance lineup, desktop flash preview trail, dark glass detail drawer)
- `/timeline` — Dusk-to-Dawn Schedule (Day 01–03 tabs, scroll atmosphere shifts, laser progress rail, sticky mobile times)
- `/gallery` — 35mm Flash Archive (Yuva 1.0–5.0 film-canister tabs, horizontal film strip, scattered polaroids, keyboard flash lightbox)
- `/committee` — Three-tier Committee Directory (Faculty Coordinators, 3 Core `ALL ACCESS` lanyard passes, 10-team lineup index with `?team=<slug>` sync & Arrow/Enter navigation)
- `/register` — Doors Open Soon (`COMING SOON` ticket stub, velvet-rope motif, Zod-validated guest-list form with radial spark burst)
- `*` — 404 `"Signal lost"` scratched vinyl deck

## Setup & Scripts

```bash
npm install
npm run dev      # Local dev server (includes build-time 3-Core / 10-Team guard)
npm run lint     # TypeScript check (tsc --noEmit)
npm run build    # Type-check + production bundle into dist/
npm run preview  # Preview production dist/ locally
```

## Swapping Real Content & Media

All copy and structured records live in `src/data/`:

- `src/data/fest.ts` — University details, taglines, sponsors, Current Fest wall, and Register copy
- `src/data/home.ts` — Hero copy, countdown labels, marquee keywords, and home flyer teasers
- `src/data/events.ts` — Event categories, rules, times, and prize pools
- `src/data/timeline.ts` — Day 1–3 schedules and dusk-to-dawn atmosphere slots
- `src/data/gallery.ts` — Yuva 1.0–5.0 contact sheet & polaroid archive
- `src/data/committee.ts` — Faculty, 3 Core leads, and 10 organizing teams (build fails if `core.length !== 3` or `teams.length !== 10`)

Place real photography in `public/images/` and update the paths in `src/data/*.ts`.

## Deployment

Includes `vercel.json` (Vercel) and `public/_redirects` (Netlify / Cloudflare Pages) for clean SPA history fallback across all routes.
