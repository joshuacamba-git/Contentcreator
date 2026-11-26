import { C, LINES, TITLES, kf, levels } from "./data";

export const SANS = "Manrope, sans-serif";
export const MONO = "'JetBrains Mono', monospace";

const KEY: [RegExp, string][] = [
  [/^ammonia/i, C.nh3],
  [/^nitrite/i, C.no2],
  [/^nitrate/i, C.no3],
  [/^bakterya/i, C.bact],
];

const phaseColor = (f: number) => (f < 570 ? C.nh3 : f < 990 ? C.no2 : f < 1410 ? C.no3 : C.bact);

export const Chem: React.FC<{ k: "nh3" | "no2" | "no3" }> = ({ k }) =>
  k === "nh3" ? (
    <span>NH<sub style={{ fontSize: "0.65em" }}>3</sub></span>
  ) : k === "no2" ? (
    <span>NO<sub style={{ fontSize: "0.65em" }}>2</sub><sup style={{ fontSize: "0.6em" }}>−</sup></span>
  ) : (
    <span>NO<sub style={{ fontSize: "0.65em" }}>3</sub><sup style={{ fontSize: "0.6em" }}>−</sup></span>
  );

export const Header: React.FC<{ f: number }> = ({ f }) => {
  const t = TITLES.find((x) => f >= x.from && f < x.to);
  if (!t) return null;
  const local = f - t.from;
  const a = kf(local, [0, 14], [0, 1]) * (t.to === 1890 ? 1 : kf(f, [t.to - 8, t.to], [1, 0]));
  return (
    <div style={{ position: "absolute", left: 80, right: 80, top: 285, opacity: a, transform: `translateY(${(1 - kf(local, [0, 14], [0, 1])) * 16}px)` }}>
      <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 28, letterSpacing: 6, color: C.muted }}>
        SIKLO NG NITROGEN · {t.kicker}
      </div>
      <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 78, color: C.ink, letterSpacing: -1.5, marginTop: 4, lineHeight: 1.05 }}>
        {t.parts.map(([txt, col], i) => (
          <span key={i} style={{ color: col ? (C as Record<string, string>)[col] : C.ink }}>{txt}</span>
        ))}
      </div>
    </div>
  );
};

export const HUD: React.FC<{ f: number; dim: number }> = ({ f, dim }) => {
  const v = levels(f);
  const rows = [
    { k: "nh3" as const, col: C.nh3, val: v.nh3, max: 1, fmt: v.nh3.toFixed(2) },
    { k: "no2" as const, col: C.no2, val: v.no2, max: 1, fmt: v.no2.toFixed(2) },
    { k: "no3" as const, col: C.no3, val: v.no3, max: 40, fmt: v.no3.toFixed(0).padStart(2, " ") },
  ];
  return (
    <div style={{ position: "absolute", left: 104, top: 520, width: 330, opacity: dim * kf(f, [110, 140], [0, 1]), background: "rgba(5,14,19,0.88)", border: "1px solid #2A3E47", borderRadius: 14, padding: "16px 20px" }}>
      <div style={{ fontFamily: MONO, fontSize: 20, letterSpacing: 3, color: C.muted, marginBottom: 8 }}>WATER TEST · ppm</div>
      {rows.map((r) => (
        <div key={r.k} style={{ display: "flex", alignItems: "center", gap: 12, height: 44 }}>
          <div style={{ width: 82, fontFamily: MONO, fontWeight: 700, fontSize: 26, color: r.col }}><Chem k={r.k} /></div>
          <div style={{ flex: 1, height: 8, background: "#1B2B32", borderRadius: 4 }}>
            <div style={{ width: `${(r.val / r.max) * 100}%`, height: 8, background: r.col, borderRadius: 4 }} />
          </div>
          <div style={{ width: 70, textAlign: "right", fontFamily: MONO, fontWeight: 700, fontSize: 24, color: C.ink }}>{r.fmt}</div>
        </div>
      ))}
      <div style={{ fontFamily: MONO, fontSize: 16, color: C.muted, marginTop: 4 }}>ilustrasyon lamang</div>
    </div>
  );
};

export const Caption: React.FC<{ f: number }> = ({ f }) => {
  const line = LINES.find((l) => f >= l.from && f < l.to);
  if (!line) return null;
  const local = f - line.from;
  const out = line.to === 1890 ? 1 : kf(f, [line.to - 5, line.to], [1, 0]);
  const words = line.text.split(" ");
  return (
    <div style={{ position: "absolute", left: 80, right: 80, top: 1215, opacity: out }}>
      <div style={{ display: "flex", gap: 16, alignItems: "center", marginBottom: 14, fontFamily: MONO, fontSize: 24, letterSpacing: 4, color: C.muted }}>
        <span style={{ width: 14, height: 14, borderRadius: 7, background: phaseColor(f), display: "inline-block" }} />
        FINN, ANG PATING
      </div>
      <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 64, lineHeight: 1.18, color: C.ink, letterSpacing: -0.5 }}>
        {words.map((w, i) => {
          const a = kf(local, [i * 2, i * 2 + 6], [0.15, 1]);
          const hit = KEY.find(([re]) => re.test(w.replace(/^[…]/, "")));
          return (
            <span key={i} style={{ opacity: a, color: hit ? hit[1] : C.ink, marginRight: 16, display: "inline-block" }}>{w}</span>
          );
        })}
      </div>
    </div>
  );
};

export const Chart: React.FC<{ f: number }> = ({ f }) => {
  const a = kf(f, [1410, 1440, 1690, 1715], [0, 1, 1, 0]);
  if (a <= 0) return null;
  const reveal = kf(f, [1440, 1620], [0, 1]);
  const X0 = 150, X1 = 940, Y0 = 560, Y1 = 1010;
  const wx = (w: number) => X0 + (w / 6) * (X1 - X0);
  const hy = (v: number) => Y1 - v * (Y1 - Y0);
  const curve = (fn: (w: number) => number) => {
    let d = "";
    for (let w = 0; w <= 6.001; w += 0.05) d += `${d ? "L" : "M"}${wx(w).toFixed(1)} ${hy(fn(w)).toFixed(1)} `;
    return d;
  };
  const nh3 = (w: number) => Math.exp(-(((w - 1.4) / 0.75) ** 2)) * Math.min(1, w * 2);
  const no2 = (w: number) => Math.exp(-(((w - 3) / 0.8) ** 2));
  const no3 = (w: number) => 0.75 / (1 + Math.exp(-(w - 3.3) * 2.6));
  const safe = kf(f, [1560, 1600], [0, 1]);
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: a }}>
      <defs>
        <clipPath id="rev"><rect x={X0 - 10} y={Y0 - 60} width={(X1 - X0 + 20) * reveal} height={Y1 - Y0 + 80} /></clipPath>
      </defs>
      <rect x={wx(5)} y={Y0 - 20} width={wx(6) - wx(5)} height={Y1 - Y0 + 20} fill={C.no3} opacity={0.12 * safe} />
      <text x={(wx(5) + wx(6)) / 2} y={Y0 + 10} textAnchor="middle" fill={C.no3} opacity={safe} fontFamily={MONO} fontWeight={700} fontSize={24}>
        <tspan x={(wx(5) + wx(6)) / 2} dy={0}>PUWEDE</tspan>
        <tspan x={(wx(5) + wx(6)) / 2} dy={30}>NANG ISDA</tspan>
      </text>
      {[0, 1, 2, 3, 4, 5, 6].map((w) => (
        <g key={w}>
          <line x1={wx(w)} x2={wx(w)} y1={Y0 - 20} y2={Y1} stroke="#1E3038" strokeWidth={2} />
          <text x={wx(w)} y={Y1 + 44} textAnchor="middle" fill={C.muted} fontFamily={MONO} fontSize={26}>{w}</text>
        </g>
      ))}
      <line x1={X0} x2={X1} y1={Y1} y2={Y1} stroke="#56707B" strokeWidth={3} />
      <text x={(X0 + X1) / 2} y={Y1 + 92} textAnchor="middle" fill={C.muted} fontFamily={MONO} fontSize={24} letterSpacing={4}>LINGGO · ilustrasyon</text>
      <g clipPath="url(#rev)" fill="none" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round">
        <path d={curve(nh3)} stroke={C.nh3} />
        <path d={curve(no2)} stroke={C.no2} />
        <path d={curve(no3)} stroke={C.no3} />
      </g>
      {[
        { w: 1.4, v: nh3(1.4), t: "AMMONIA", c: C.nh3 },
        { w: 3, v: no2(3), t: "NITRITE", c: C.no2 },
        { w: 4.6, v: no3(4.6), t: "NITRATE", c: C.no3 },
      ].map((l) => (
        <text key={l.t} x={wx(l.w)} y={hy(l.v) - 22} textAnchor="middle" fill={l.c} fontFamily={MONO} fontWeight={700} fontSize={26} opacity={kf(reveal, [(l.w / 6) - 0.02, l.w / 6 + 0.06], [0, 1])}>{l.t}</text>
      ))}
    </svg>
  );
};

const Check = ({ col }: { col: string }) => (
  <svg width={44} height={44} viewBox="0 0 44 44"><circle cx={22} cy={22} r={20} fill={col} /><path d="M12 22 l7 7 l13 -14" stroke="#061016" strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

export const Target: React.FC<{ f: number }> = ({ f }) => {
  if (f < 1710) return null;
  const rows = [
    { k: "nh3" as const, col: C.nh3, v: "0 ppm" },
    { k: "no2" as const, col: C.no2, v: "0 ppm" },
    { k: "no3" as const, col: C.no3, v: "< 40 ppm" },
  ];
  return (
    <div style={{ position: "absolute", left: 140, right: 140, top: 560 }}>
      {rows.map((r, i) => {
        const a = kf(f, [1720 + i * 12, 1740 + i * 12], [0, 1]);
        return (
          <div key={r.k} style={{ opacity: a, transform: `translateX(${(1 - a) * -30}px)`, display: "flex", alignItems: "center", gap: 24, background: "rgba(5,14,19,0.92)", border: `2px solid ${r.col}`, borderRadius: 18, padding: "18px 28px", marginBottom: 22 }}>
            <Check col={r.col} />
            <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 52, color: r.col, width: 190 }}><Chem k={r.k} /></div>
            <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 56, color: C.ink, marginLeft: "auto" }}>{r.v}</div>
          </div>
        );
      })}
    </div>
  );
};
