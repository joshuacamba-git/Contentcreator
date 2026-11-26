import { Easing, interpolate } from "remotion";

export const N_DURATION = 1890; // 63 s at 30 fps

export const C = {
  bg: "#061016",
  ink: "#EAF2F5",
  muted: "#7F97A3",
  nh3: "#FFB020",
  no2: "#FF4D7E",
  no3: "#36E0A0",
  bact: "#4FD1E8",
};

export type Line = { from: number; to: number; text: string };
export const LINES: Line[] = [
  { from: 0, to: 120, text: "Kahit malinaw ang tubig, puwedeng may lason dito." },
  { from: 120, to: 270, text: "Galing ito sa dumi ng isda at tirang pagkain: ammonia." },
  { from: 270, to: 420, text: "Nakalalason ang ammonia sa isda, kahit kaunti lang." },
  { from: 420, to: 570, text: "Pero may mabuting bakterya sa filter at sa graba." },
  { from: 570, to: 720, text: "Kinakain nila ang ammonia at ginagawang nitrite." },
  { from: 720, to: 840, text: "Nakalalason pa rin ang nitrite." },
  { from: 840, to: 990, text: "Kaya may ikalawang grupo ng bakterya…" },
  { from: 990, to: 1140, text: "…na ginagawa itong nitrate. Mas hindi ito mapanganib." },
  { from: 1140, to: 1260, text: "Sinisipsip ng mga halaman ang ilang nitrate…" },
  { from: 1260, to: 1410, text: "…at ang natitira, inaalis ng regular na water change." },
  { from: 1410, to: 1560, text: "Sa bagong tank, 4 hanggang 6 na linggo bago dumami ang bakterya." },
  { from: 1560, to: 1710, text: "Kaya dahan-dahan lang sa pagdagdag ng isda." },
  { from: 1710, to: 1890, text: "Target: ammonia 0, nitrite 0, nitrate mababa. I-test ang tubig mo!" },
];

export type Title = { from: number; to: number; kicker: string; parts: [string, string?][] };
// parts: [text, colorKey?]
export const TITLES: Title[] = [
  { from: 0, to: 420, kicker: "SIMULA", parts: [["Lasong "], ["hindi nakikita", "nh3"]] },
  { from: 420, to: 840, kicker: "HAKBANG 1 / 3", parts: [["Ammonia", "nh3"], [" → "], ["Nitrite", "no2"]] },
  { from: 840, to: 1140, kicker: "HAKBANG 2 / 3", parts: [["Nitrite", "no2"], [" → "], ["Nitrate", "no3"]] },
  { from: 1140, to: 1410, kicker: "HAKBANG 3 / 3", parts: [["Pag-alis ng "], ["nitrate", "no3"]] },
  { from: 1410, to: 1710, kicker: "BAGONG TANK", parts: [["Pag-cycle: "], ["4–6 linggo", "bact"]] },
  { from: 1710, to: 1890, kicker: "TARGET", parts: [["Ligtas na tubig"]] },
];

export const kf = (f: number, input: number[], output: number[]) =>
  interpolate(f, input, output, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

export const rand = (seed: number) => {
  let t = (seed * 2654435761) >>> 0;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

// Tank geometry (1080×1920 canvas)
export const TANK = { x0: 80, x1: 1000, y0: 450, y1: 1140, water: 490, gravel: 1065 };
export const INTAKE = { x: 905, y: 990 };
export const OUTLET = { x: 860, y: 520 };

// Illustrative water-test values (not measurements).
export const levels = (f: number) => ({
  nh3: f < 1710 ? kf(f, [120, 420, 600, 840], [0, 1, 1, 0]) : 0,
  no2: kf(f, [600, 760, 1000, 1140], [0, 1, 1, 0]),
  no3: kf(f, [1000, 1140, 1150, 1260, 1300, 1400], [0, 40, 40, 30, 30, 12]),
});

export const sharkPos = (f: number) => {
  const x = 520 + 250 * Math.sin(f / 170);
  const y = 800 + 50 * Math.sin(f / 95);
  const dir = Math.max(-1, Math.min(1, Math.cos(f / 170) * 4));
  return { x, y, dir };
};
