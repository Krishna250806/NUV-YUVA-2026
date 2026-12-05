/**
 * Centralized motion tokens for NUV Yuva 6.0.
 * Mirrors CSS variables in src/styles/tokens.css so JS animations and CSS
 * transitions share exact curves and durations.
 */
export const MOTION_EASING = {
  snappy: [0.16, 1, 0.3, 1] as const,
  glide: [0.22, 0.61, 0.36, 1] as const,
  cssSnappy: "cubic-bezier(0.16, 1, 0.3, 1)",
  cssGlide: "cubic-bezier(0.22, 0.61, 0.36, 1)",
} as const;

export const MOTION_DURATION = {
  fastMs: 150,
  baseMs: 320,
  slowMs: 650,
  fastSec: 0.15,
  baseSec: 0.32,
  slowSec: 0.65,
} as const;

/** Safe strobe guardrails: <= 3 flashes per second, never full-screen high-contrast. */
export const SAFE_STROBE_MAX_HZ = 2.5;
export const SAFE_STROBE_MIN_INTERVAL_MS = 420;
