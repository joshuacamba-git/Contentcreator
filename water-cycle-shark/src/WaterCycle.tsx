import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import "@fontsource/baloo-2/latin-600.css";
import "@fontsource/baloo-2/latin-800.css";
import { World } from "./World";
import { Finn } from "./Finn";
import { kf } from "./anim";
import { LINES, STEPS, RECAP_FROM } from "./script";

const fontFamily = "'Baloo 2', sans-serif";

const Bubble: React.FC<{ f: number }> = ({ f }) => {
  const { fps } = useVideoConfig();
  const line = LINES.find((l) => f >= l.from && f < l.to);
  if (!line) return null;
  const local = f - line.from;
  const pop = spring({ frame: local, fps, config: { damping: 12, stiffness: 180 } });
  const out = line.to === 1560 ? 1 : kf(f, [line.to - 6, line.to], [1, 0]);
  const words = line.text.split(" ");
  return (
    <div
      style={{
        position: "absolute", left: 90, top: 860, width: 900,
        transform: `scale(${0.85 + pop * 0.15})`, transformOrigin: "30% 100%", opacity: Math.min(pop, out),
      }}
    >
      <div style={{ background: "#FFFFFF", borderRadius: 48, padding: "36px 48px", boxShadow: "0 14px 0 rgba(8,60,100,0.25)", border: "6px solid #1B2A41" }}>
        <div style={{ fontFamily, fontWeight: 800, fontSize: 74, lineHeight: 1.12, color: "#1B2A41" }}>
          {words.map((w, i) => {
            const a = kf(local, [2 + i * 3, 6 + i * 3], [0, 1]);
            return (
              <span key={i} style={{ opacity: a, display: "inline-block", transform: `translateY(${(1 - a) * 14}px)`, marginRight: 18 }}>
                {w}
              </span>
            );
          })}
        </div>
      </div>
      <svg width={120} height={80} style={{ position: "absolute", left: 300, top: "100%", marginTop: -8 }}>
        <path d="M10 0 L90 0 L34 72 Z" fill="#FFFFFF" stroke="#1B2A41" strokeWidth={6} strokeLinejoin="round" />
        <rect x={12} y={0} width={76} height={10} fill="#FFFFFF" />
      </svg>
    </div>
  );
};

const StepLabel: React.FC<{ f: number }> = ({ f }) => {
  const { fps } = useVideoConfig();
  const step = STEPS.find((s) => f >= s.from && f < s.to);
  if (!step) return null;
  const pop = spring({ frame: f - step.from, fps, config: { damping: 13 } });
  const out = kf(f, [step.to - 8, step.to], [1, 0]);
  return (
    <div style={{ position: "absolute", top: 290, right: 70, display: "flex", justifyContent: "flex-end", opacity: out }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18, background: step.color, color: "#fff", borderRadius: 999, padding: "10px 40px 10px 12px", fontFamily, fontWeight: 800, fontSize: 60, transform: `translateY(${(1 - pop) * -40}px) scale(${0.8 + pop * 0.2})`, border: "6px solid #1B2A41" }}>
        <span style={{ background: "#fff", color: step.color, width: 76, height: 76, borderRadius: 999, display: "flex", alignItems: "center", justifyContent: "center" }}>{step.n}</span>
        {step.name}
      </div>
    </div>
  );
};

const Recap: React.FC<{ f: number }> = ({ f }) => {
  if (f < RECAP_FROM) return null;
  const local = f - RECAP_FROM;
  const a = kf(local, [0, 15], [0, 1]);
  const cx = 540, cy = 525, r = 125;
  const spots = [
    { s: STEPS[0], x: cx - r - 10, y: cy, align: "right" },
    { s: STEPS[1], x: cx, y: cy - r - 10, align: "top" },
    { s: STEPS[2], x: cx + r + 10, y: cy, align: "left" },
    { s: STEPS[3], x: cx, y: cy + r + 10, align: "bottom" },
  ] as const;
  return (
    <AbsoluteFill style={{ opacity: a }}>
      <div style={{ position: "absolute", left: 40, top: 280, width: 1000, height: 480, borderRadius: 50, background: "rgba(255,255,255,0.82)" }} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <marker id="arr" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto">
            <path d="M0 0 L10 5 L0 10 Z" fill="#1B2A41" />
          </marker>
        </defs>
        {[0, 1, 2, 3].map((i) => {
          const a0 = Math.PI + i * (Math.PI / 2) + 0.35;
          const a1 = a0 + Math.PI / 2 - 0.7;
          const p = kf(local, [10 + i * 18, 26 + i * 18], [0, 1]);
          const end = a0 + (a1 - a0) * p;
          if (p <= 0) return null;
          return (
            <path key={i} d={`M${cx + r * Math.cos(a0)} ${cy + r * Math.sin(a0)} A${r} ${r} 0 0 1 ${cx + r * Math.cos(end)} ${cy + r * Math.sin(end)}`} stroke="#1B2A41" strokeWidth={10} fill="none" strokeLinecap="round" markerEnd={p > 0.9 ? "url(#arr)" : undefined} />
          );
        })}
      </svg>
      {spots.map(({ s, x, y, align }, i) => {
        const p = kf(local, [4 + i * 18, 14 + i * 18], [0, 1]);
        const tx = align === "right" ? "-100%" : align === "left" ? "0%" : "-50%";
        const ty = align === "top" ? "-100%" : align === "bottom" ? "0%" : "-50%";
        return (
          <div key={s.n} style={{ position: "absolute", left: x, top: y, transform: `translate(${tx}, ${ty}) scale(${0.7 + p * 0.3})`, opacity: p, background: s.color, color: "#fff", fontFamily, fontWeight: 800, fontSize: 42, padding: "4px 24px", borderRadius: 999, border: "5px solid #1B2A41", whiteSpace: "nowrap" }}>
            {s.n} {s.name}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

export const WaterCycle: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: "#0B4C7A" }}>
      <World f={f}>
        <Finn f={f} />
      </World>
      <StepLabel f={f} />
      <Recap f={f} />
      <Bubble f={f} />
    </AbsoluteFill>
  );
};
