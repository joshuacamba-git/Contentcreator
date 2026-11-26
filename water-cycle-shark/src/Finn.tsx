import { spring, useVideoConfig } from "remotion";
import { LINES } from "./script";

// Finn: a small, round, friendly blue shark. Drawn facing right in a 400×260 box.
export const Finn: React.FC<{ f: number }> = ({ f }) => {
  const { fps } = useVideoConfig();
  const enter = spring({ frame: f, fps, config: { damping: 14 } });
  const x = -260 + enter * 360 + Math.sin(f / 40) * 14;
  const y = 1150 + Math.sin(f / 14) * 12;
  const tilt = Math.sin(f / 14 + 1) * 2.5;

  const line = LINES.find((l) => f >= l.from && f < l.to);
  const talking = line && f < line.from + (line.to - line.from) * 0.7;
  const mouth = talking ? Math.abs(Math.sin(f * 0.5)) : 0;

  const blinkPhase = f % 110;
  const eyeScale = blinkPhase > 104 ? 0.15 : 1;
  const tail = Math.sin(f / 5) * 9;
  const wave = f > 1420 ? Math.sin((f - 1420) / 4) * 25 - 20 : Math.sin(f / 8) * 6;

  const scale = 1.35;
  return (
    <g transform={`translate(${x} ${y}) rotate(${tilt} 200 130) scale(${scale})`}>
      {/* tail */}
      <g transform={`rotate(${tail} 95 130)`}>
        <path d="M100 130 L22 62 Q48 130 22 200 Z" fill="#3B7ACB" />
      </g>
      {/* dorsal fin */}
      <path d="M190 72 Q222 6 268 64 Z" fill="#3B7ACB" />
      {/* body */}
      <path d="M82 130 C118 50 300 38 372 118 C386 140 366 178 322 188 C242 208 120 204 82 130 Z" fill="#5A9BE8" />
      {/* belly */}
      <path d="M150 168 C210 150 320 150 368 140 C364 166 342 182 318 188 C250 204 186 196 150 168 Z" fill="#E4F2FF" />
      {/* gills */}
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M${246 + i * 14} 112 q-8 16 0 32`} stroke="#3B7ACB" strokeWidth={4} fill="none" strokeLinecap="round" />
      ))}
      {/* pectoral fin (waves) */}
      <g transform={`rotate(${wave} 240 168)`}>
        <path d="M240 166 Q236 232 196 232 Q214 196 222 164 Z" fill="#3B7ACB" />
      </g>
      {/* eye */}
      <g transform={`translate(312 108) scale(1 ${eyeScale}) translate(-312 -108)`}>
        <circle cx={312} cy={108} r={22} fill="#fff" />
        <circle cx={318} cy={110} r={13} fill="#1B2A41" />
        <circle cx={323} cy={104} r={5} fill="#fff" />
      </g>
      {/* blush */}
      <ellipse cx={300} cy={146} rx={16} ry={9} fill="#FF8FA3" opacity={0.65} />
      {/* mouth */}
      {mouth > 0.08 ? (
        <ellipse cx={344} cy={150} rx={13} ry={4 + mouth * 9} fill="#7A2E3B" />
      ) : (
        <path d="M330 148 Q344 160 358 146" stroke="#1B2A41" strokeWidth={4} fill="none" strokeLinecap="round" />
      )}
    </g>
  );
};
