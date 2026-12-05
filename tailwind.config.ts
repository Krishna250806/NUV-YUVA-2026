import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

const config: Config = {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        void: "var(--color-void)",
        charcoal: "var(--color-charcoal)",
        surface: "var(--color-surface)",
        "surface-elevated": "var(--color-surface-elevated)",
        chrome: "var(--color-chrome)",
        silver: "var(--color-silver)",
        muted: "var(--color-muted)",
        accent: "var(--color-accent)",
        "accent-dim": "var(--color-accent-dim)",
        "laser-alt": "var(--color-laser-alt)",
        paper: "var(--color-paper)",
        "paper-aged": "var(--color-paper-aged)",
        toner: "var(--color-toner)",
        danger: "var(--color-danger)",
      },
      fontFamily: {
        condensed: ["var(--font-condensed)"],
        extended: ["var(--font-extended)"],
        sans: ["var(--font-body)"],
        marker: ["var(--font-marker)"],
        stamp: ["var(--font-stamp)"],
      },
      fontSize: {
        hero: "var(--text-hero)",
        display: "var(--text-display)",
        h1: "var(--text-h1)",
        h2: "var(--text-h2)",
        h3: "var(--text-h3)",
        body: "var(--text-body)",
        label: "var(--text-label)",
        stamp: "var(--text-stamp)",
      },
      borderRadius: {
        none: "var(--radius-none)",
        sharp: "var(--radius-sharp)",
        card: "var(--radius-card)",
        stub: "var(--radius-stub)",
        band: "var(--radius-band)",
      },
      boxShadow: {
        "glow-accent": "var(--glow-accent)",
        "glow-accent-strong": "var(--glow-accent-strong)",
        "glow-chrome": "var(--glow-chrome)",
        flyer: "var(--shadow-flyer)",
        "edge-light": "var(--shadow-edge-light)",
      },
      transitionTimingFunction: {
        snappy: "var(--ease-snappy)",
        glide: "var(--ease-glide)",
      },
      transitionDuration: {
        fast: "var(--duration-fast)",
        base: "var(--duration-base)",
        slow: "var(--duration-slow)",
      },
      maxWidth: {
        fest: "var(--container-max)",
      },
    },
  },
  plugins: [animate],
};

export default config;
