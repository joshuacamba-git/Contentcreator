import { C, TANK, INTAKE, OUTLET, kf, rand, sharkPos } from "./data";
import { Particles } from "./Particles";

const Gravel = () => (
  <g>
    {Array.from({ length: 260 }).map((_, i) => {
      const x = TANK.x0 + 6 + rand(i) * (TANK.x1 - TANK.x0 - 12);
      const y = TANK.gravel + 8 + rand(i + 999) * (TANK.y1 - TANK.gravel - 16);
      const r = 6 + rand(i + 77) * 7;
      const shade = 70 + Math.floor(rand(i + 5) * 60);
      return <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.7} fill={`rgb(${shade + 20},${shade + 12},${shade})`} />;
    })}
  </g>
);

const Plants: React.FC<{ f: number }> = ({ f }) => (
  <g>
    {[0, 1, 2, 3, 4].map((i) => {
      const bx = 130 + i * 42;
      const h = 300 + rand(i + 40) * 230;
      const sway = Math.sin(f / 45 + i) * 14;
      const top = TANK.gravel - h;
      const d = `M${bx} ${TANK.gravel + 10} C${bx + sway} ${TANK.gravel - h * 0.4} ${bx - sway} ${TANK.gravel - h * 0.7} ${bx + sway * 1.4} ${top}`;
      return (
        <g key={i}>
          <path d={d} stroke="#1F6E4A" strokeWidth={6} fill="none" />
          {Array.from({ length: 7 }).map((__, k) => {
            const t = (k + 1) / 8;
            const ly = TANK.gravel - h * t;
            const lx = bx + sway * t * 1.2;
            const side = k % 2 ? 1 : -1;
            return <ellipse key={k} cx={lx + side * 22} cy={ly} rx={26} ry={8} fill={k % 2 ? "#2E9E68" : "#278A5B"} transform={`rotate(${side * -25} ${lx + side * 22} ${ly})`} />;
          })}
        </g>
      );
    })}
  </g>
);

const Filter: React.FC<{ f: number }> = ({ f }) => {
  const bact = kf(f, [420, 480], [0, 1]);
  return (
    <g>
      {/* intake tube */}
      <rect x={INTAKE.x - 9} y={560} width={18} height={INTAKE.y - 560} rx={9} fill="#26343B" stroke="#3B4D56" strokeWidth={2} />
      <rect x={INTAKE.x - 16} y={INTAKE.y - 30} width={32} height={34} rx={6} fill="#1C282E" stroke="#3B4D56" strokeWidth={2} />
      {/* filter box with cutaway media window */}
      <rect x={850} y={410} width={130} height={170} rx={10} fill="#18242A" stroke="#43575F" strokeWidth={2} />
      <rect x={864} y={428} width={102} height={130} rx={6} fill="#22323A" />
      {Array.from({ length: 40 }).map((_, i) => (
        <circle key={i} cx={870 + rand(i + 300) * 90} cy={434 + rand(i + 400) * 118} r={5} fill="#2E434C" />
      ))}
      {Array.from({ length: 34 }).map((_, i) => (
        <circle key={`b${i}`} cx={870 + rand(i + 500) * 90} cy={434 + rand(i + 600) * 118} r={3.5} fill={C.bact} opacity={bact * (0.55 + 0.45 * Math.sin(f / 9 + i))} />
      ))}
      {/* outlet stream */}
      <path d={`M${OUTLET.x} 500 q-10 30 -6 70`} stroke="#9FE7F5" strokeWidth={6} opacity={0.45} fill="none" strokeDasharray="10 12" strokeDashoffset={-f * 3} />
    </g>
  );
};

const GravelBacteria: React.FC<{ f: number }> = ({ f }) => {
  const a = kf(f, [440, 520], [0, 1]);
  if (!a) return null;
  return (
    <g opacity={a}>
      {Array.from({ length: 50 }).map((_, i) => (
        <circle key={i} cx={TANK.x0 + 20 + rand(i + 700) * 880} cy={TANK.gravel + 2 + rand(i + 800) * 30} r={3} fill={C.bact} opacity={0.5 + 0.5 * Math.sin(f / 11 + i)} />
      ))}
    </g>
  );
};

const Shark: React.FC<{ f: number }> = ({ f }) => {
  const { x, y, dir } = sharkPos(f);
  const tail = Math.sin(f / 4) * 7;
  return (
    <g transform={`translate(${x} ${y}) scale(${1.15 * dir} 1.15) translate(-150 -50)`}>
      <defs>
        <linearGradient id="sharkBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4C5D6B" />
          <stop offset="0.55" stopColor="#8A9BA8" />
          <stop offset="0.7" stopColor="#D5DEE4" />
          <stop offset="1" stopColor="#E9EEF1" />
        </linearGradient>
      </defs>
      <g transform={`rotate(${tail} 34 50)`}>
        <path d="M38 50 L2 12 Q14 40 14 50 Q14 62 6 92 Z" fill="#4C5D6B" />
      </g>
      <path d="M126 33 Q138 4 166 0 Q154 16 162 33 Z" fill="#4C5D6B" />
      <path d="M30 50 C70 30 170 22 240 38 C268 44 290 50 298 56 C284 64 246 68 206 68 C146 74 70 66 30 50 Z" fill="url(#sharkBody)" />
      <path d="M176 64 Q160 92 140 98 Q160 80 196 66 Z" fill="#5A6B78" />
      <path d="M96 62 Q90 76 82 80 Q96 74 108 63 Z" fill="#5A6B78" />
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M${206 + i * 7} 44 q-3 8 0 16`} stroke="#5A6B78" strokeWidth={1.6} fill="none" />
      ))}
      <circle cx={256} cy={47} r={3.6} fill="#0B1418" />
      <circle cx={257} cy={46} r={1.1} fill="#fff" opacity={0.8} />
    </g>
  );
};

export const Tank: React.FC<{ f: number; dim: number }> = ({ f, dim }) => {
  // water change: level drops then refills
  const level = TANK.water + kf(f, [1290, 1340, 1360, 1410], [0, 130, 130, 0]);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, opacity: dim }}>
      <defs>
        <linearGradient id="water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#13485A" />
          <stop offset="1" stopColor="#0A2430" />
        </linearGradient>
        <clipPath id="tankClip">
          <rect x={TANK.x0} y={TANK.y0} width={TANK.x1 - TANK.x0} height={TANK.y1 - TANK.y0} rx={6} />
        </clipPath>
      </defs>
      {/* back glass + air */}
      <rect x={TANK.x0} y={TANK.y0} width={TANK.x1 - TANK.x0} height={TANK.y1 - TANK.y0} fill="#0B1A21" />
      <g clipPath="url(#tankClip)">
        <rect x={TANK.x0} y={level} width={TANK.x1 - TANK.x0} height={TANK.y1 - level} fill="url(#water)" />
        {/* caustic light bands */}
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={i} d={`M${TANK.x0 + 80 + i * 190 + Math.sin(f / 60 + i) * 30} ${level} l60 0 l120 ${TANK.gravel - level} l-90 0 Z`} fill="#BFEFFF" opacity={0.035} />
        ))}
        <line x1={TANK.x0} x2={TANK.x1} y1={level} y2={level} stroke="#8FE3F2" strokeWidth={3} opacity={0.6} />
        <Plants f={f} />
        <Gravel />
        <GravelBacteria f={f} />
        <Filter f={f} />
        <Particles f={f} level={level} />
        <Shark f={f} />
      </g>
      {/* glass frame */}
      <rect x={TANK.x0} y={TANK.y0} width={TANK.x1 - TANK.x0} height={TANK.y1 - TANK.y0} rx={6} fill="none" stroke="#9FB8C2" strokeOpacity={0.45} strokeWidth={4} />
      <rect x={TANK.x0 - 10} y={TANK.y1} width={TANK.x1 - TANK.x0 + 20} height={22} rx={4} fill="#1A262C" />
      <line x1={TANK.x0 + 14} y1={TANK.y0 + 14} x2={TANK.x0 + 14} y2={TANK.y1 - 120} stroke="#FFFFFF" strokeOpacity={0.08} strokeWidth={8} />
      {/* water-change tag */}
      {f > 1290 && f < 1420 && (
        <g opacity={kf(f, [1290, 1310, 1395, 1420], [0, 1, 1, 0])}>
          <line x1={TANK.x0 + 380} x2={TANK.x1 - 170} y1={TANK.water} y2={TANK.water} stroke={C.muted} strokeDasharray="8 8" strokeWidth={2} />
          <text x={TANK.x0 + 380} y={TANK.water + 50} fill={C.ink} fontFamily="JetBrains Mono" fontWeight={700} fontSize={30}>−25% WATER CHANGE</text>
        </g>
      )}
      {/* bacteria callout */}
      {f > 430 && f < 1150 && (
        <g opacity={kf(f, [430, 460, 1120, 1150], [0, 1, 1, 0])}>
          <line x1={856} y1={540} x2={760} y2={610} stroke={C.bact} strokeWidth={2} />
          <circle cx={856} cy={540} r={5} fill={C.bact} />
          <text x={750} y={622} textAnchor="end" stroke="#061016" strokeWidth={10} paintOrder="stroke" fill={C.bact} fontFamily="JetBrains Mono" fontWeight={700} fontSize={28}>BAKTERYA</text>
        </g>
      )}
    </svg>
  );
};
