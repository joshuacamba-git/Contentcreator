import { C, INTAKE, OUTLET, TANK, kf, rand, sharkPos } from "./data";

const N = 48;

const mix = (a: string, b: string, t: number) => {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return `rgb(${pa.map((v, k) => Math.round(v + (pb[k] - v) * t)).join(",")})`;
};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export const Particles: React.FC<{ f: number; level: number }> = ({ f, level }) => {
  return (
    <g>
      {Array.from({ length: N }).map((_, i) => {
        const spawn = 130 + i * 5.5;
        if (f < spawn) return null;
        const c1 = 600 + i * 5;
        const c2 = 1000 + i * 3;
        const fate = i % 3; // 0 plants, 1 water change, 2 stays
        const absorb = 1150 + i * 2;

        // home drift position
        const hx = TANK.x0 + 260 + rand(i) * 520 + Math.sin(f / 40 + i) * 26;
        const hy = Math.max(level + 30, 560 + rand(i + 31) * 440 + Math.cos(f / 50 + i * 2) * 22);

        // origin: shark waste (even) or food from the surface (odd)
        const s = sharkPos(spawn);
        const ox = i % 2 ? TANK.x0 + 300 + rand(i + 90) * 400 : s.x - 90 * s.dir;
        const oy = i % 2 ? TANK.water + 6 : s.y + 20;
        let x = lerp(ox, hx, kf(f, [spawn, spawn + 70], [0, 1]));
        let y = lerp(oy, hy, kf(f, [spawn, spawn + 70], [0, 1]));
        let op = kf(f, [spawn, spawn + 12], [0, 1]);

        const pass = (c: number) => {
          // travel to intake, vanish inside filter, re-emerge at outlet and drift home
          const toIn = kf(f, [c - 45, c - 5], [0, 1]);
          const fromOut = kf(f, [c + 15, c + 85], [0, 1]);
          if (f >= c - 45 && f < c) {
            x = lerp(x, INTAKE.x, toIn);
            y = lerp(y, INTAKE.y, toIn);
            op *= 1 - kf(f, [c - 10, c - 4], [0, 1]);
          } else if (f >= c && f < c + 85) {
            x = lerp(OUTLET.x, x, fromOut);
            y = lerp(OUTLET.y + 40, y, fromOut);
            op *= kf(f, [c + 15, c + 22], [0, 1]);
          }
        };
        pass(c1);
        pass(c2);

        if (fate === 0 && f > absorb - 40) {
          const t = kf(f, [absorb - 40, absorb], [0, 1]);
          x = lerp(x, 150 + rand(i + 3) * 160, t);
          y = lerp(y, 640 + rand(i + 4) * 360, t);
          op *= 1 - kf(f, [absorb, absorb + 15], [0, 1]);
        }
        if (fate === 1 && f > 1295) {
          const t = kf(f, [1295 + (i % 12) * 3, 1345], [0, 1]);
          y = lerp(y, level - 60, t);
          op *= 1 - t;
        }

        const toNo2 = kf(f, [c1 - 2, c1 + 2], [0, 1]);
        const toNo3 = kf(f, [c2 - 2, c2 + 2], [0, 1]);
        const col = toNo3 > 0 ? mix(C.no2, C.no3, toNo3) : mix(C.nh3, C.no2, toNo2);
        const flash = Math.max(kf(f, [c1 + 15, c1 + 25, c1 + 45], [0, 1, 0]), kf(f, [c2 + 15, c2 + 25, c2 + 45], [0, 1, 0]));
        if (op <= 0.01) return null;
        return (
          <g key={i} opacity={op}>
            <circle cx={x} cy={y} r={18 + flash * 14} fill={col} opacity={0.16 + flash * 0.2} />
            <circle cx={x} cy={y} r={7.5} fill={col} />
          </g>
        );
      })}
    </g>
  );
};
