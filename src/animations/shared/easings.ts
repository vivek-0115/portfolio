export const DURATIONS = {
  instant: 0.14,
  fast: 0.2,
  base: 0.3,
  slow: 0.52,
  cinematic: 0.8,
}

export const EASINGS = {
  out: [0.23, 1, 0.32, 1] as const,
  inOut: [0.77, 0, 0.175, 1] as const,
  drawer: [0.32, 0.72, 0, 1] as const,
}
