/**
 * Shapes drawn with the same command structure (one move + four cubic curves),
 * so any of them can morph smoothly into any other. Designed for a -50..50 viewBox.
 */
export const MORPH_SHAPES = {
  circle:
    "M0 -30 C16.57 -30 30 -16.57 30 0 C30 16.57 16.57 30 0 30 C-16.57 30 -30 16.57 -30 0 C-30 -16.57 -16.57 -30 0 -30 Z",
  diamond:
    "M0 -34 C11.33 -22.67 22.67 -11.33 34 0 C22.67 11.33 11.33 22.67 0 34 C-11.33 22.67 -22.67 11.33 -34 0 C-22.67 -11.33 -11.33 -22.67 0 -34 Z",
  squircle:
    "M0 -28 C24 -28 28 -24 28 0 C28 24 24 28 0 28 C-24 28 -28 24 -28 0 C-28 -24 -24 -28 0 -28 Z",
  spark:
    "M0 -36 C4 -9 9 -4 36 0 C9 4 4 9 0 36 C-4 9 -9 4 -36 0 C-9 -4 -4 -9 0 -36 Z",
} as const;

export const MORPH_SEQUENCE = [
  MORPH_SHAPES.circle,
  MORPH_SHAPES.diamond,
  MORPH_SHAPES.squircle,
  MORPH_SHAPES.spark,
] as const;

/** Seconds the intro curtain stays up; hero entrances wait for it. */
export const INTRO_SECONDS = 1.7;
