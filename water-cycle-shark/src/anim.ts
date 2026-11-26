import { Easing, interpolate } from "remotion";

export const kf = (f: number, input: number[], output: number[]) =>
  interpolate(f, input, output, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.sin),
  });

// Deterministic pseudo-random in [0,1) from an integer seed.
export const rand = (seed: number) => {
  let t = (seed * 2654435761) >>> 0;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

export const SURFACE = 770;

// Cloud position over time (it drifts over the island before raining).
export const cloudPos = (f: number) => ({
  x: kf(f, [0, 690, 770], [500, 500, 830]),
  y: kf(f, [0, 690, 770], [440, 440, 425]),
});

// The hero drop's journey through the whole cycle.
export const dropPos = (f: number) => {
  const bob = Math.sin(f / 9) * 8;
  if (f < 260) return { x: 640, y: 1170 + bob, s: 1, vapor: 0 };
  if (f < 330) return { x: kf(f, [260, 330], [640, 450]), y: kf(f, [260, 330], [1170, SURFACE + 10]), s: 1, vapor: 0 };
  if (f < 480) {
    const p = kf(f, [330, 480], [0, 1]);
    return { x: 450 + p * 50 + Math.sin(f / 7) * 18, y: SURFACE - p * 330, s: 1 - p * 0.35, vapor: 1 };
  }
  if (f < 800) {
    const c = cloudPos(f);
    return { x: c.x, y: c.y + 30 + Math.sin(f / 10) * 4, s: kf(f, [480, 520], [0.65, 0.8]), vapor: kf(f, [480, 520], [1, 0]) };
  }
  if (f < 1000) {
    return { x: kf(f, [800, 860], [830, 845]), y: kf(f, [800, 860], [470, 545]), s: kf(f, [800, 860], [0.8, 0.9]), vapor: 0 };
  }
  if (f < 1160) {
    const xs = [845, 828, 858, 800, 730, 690];
    const ys = [545, 598, 628, 690, 742, 778];
    const steps = [1000, 1030, 1060, 1095, 1130, 1160];
    return { x: kf(f, steps, xs), y: kf(f, steps, ys), s: 0.9, vapor: 0 };
  }
  if (f < 1230) return { x: kf(f, [1160, 1230], [690, 640]), y: kf(f, [1160, 1230], [790, 1170]) + bob * kf(f, [1200, 1230], [0, 1]), s: kf(f, [1160, 1230], [0.9, 1]), vapor: 0 };
  return { x: 640, y: 1170 + bob, s: 1, vapor: 0 };
};
