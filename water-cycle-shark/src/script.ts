// All timings in frames at 30 fps.
export const FPS = 30;
export const DURATION = 1560; // 52 s

export type Line = { from: number; to: number; text: string };

export const LINES: Line[] = [
  { from: 0, to: 135, text: "This drop was a cloud last week!" },
  { from: 135, to: 270, text: "The ocean holds about 97% of Earth's water." },
  { from: 270, to: 390, text: "The sun warms the sea's surface…" },
  { from: 390, to: 510, text: "…and water rises as invisible vapor." },
  { from: 510, to: 630, text: "Up high, the air is cold." },
  { from: 630, to: 750, text: "Vapor cools into tiny droplets. Clouds!" },
  { from: 750, to: 870, text: "Droplets bump, join up and get heavy…" },
  { from: 870, to: 990, text: "…then fall as rain, or snow." },
  { from: 990, to: 1110, text: "Rain trickles into streams and rivers…" },
  { from: 1110, to: 1230, text: "…and rivers carry it back to me!" },
  { from: 1230, to: 1410, text: "Same water, going round and round." },
  { from: 1410, to: 1560, text: "Next: why is the sea salty? Follow me!" },
];

export type Step = { from: number; to: number; n: number; name: string; color: string };

export const STEPS: Step[] = [
  { from: 270, to: 510, n: 1, name: "Evaporation", color: "#FF8A3D" },
  { from: 510, to: 750, n: 2, name: "Condensation", color: "#6C7BD9" },
  { from: 750, to: 990, n: 3, name: "Precipitation", color: "#2F8FE0" },
  { from: 990, to: 1230, n: 4, name: "Collection", color: "#1FA37A" },
];

export const RECAP_FROM = 1230;
