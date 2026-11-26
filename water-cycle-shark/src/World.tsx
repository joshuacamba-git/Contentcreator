import { kf, rand, SURFACE, cloudPos, dropPos } from "./anim";

const W = 1080;

const wavePath = (f: number, amp: number, phase: number, bottom: number) => {
  let d = `M0 ${bottom} L0 ${SURFACE}`;
  for (let x = 0; x <= W; x += 20) {
    d += ` L${x} ${SURFACE + Math.sin(x / 60 + f / 12 + phase) * amp}`;
  }
  return d + ` L${W} ${bottom} Z`;
};

const Sun: React.FC<{ f: number }> = ({ f }) => {
  const heat = kf(f, [260, 300, 480, 520], [0, 1, 1, 0]);
  const r = 72 + heat * 10 + Math.sin(f / 10) * 2;
  return (
    <g transform="translate(170 400)">
      <circle r={r + 40 + heat * 40} fill="#FFE27A" opacity={0.25 + heat * 0.25} />
      <g transform={`rotate(${f * 0.6})`}>
        {Array.from({ length: 12 }).map((_, i) => (
          <rect key={i} x={-6} y={-(r + 34 + heat * 14)} width={12} height={26 + heat * 12} rx={6} fill="#FFC93C" transform={`rotate(${i * 30})`} />
        ))}
      </g>
      <circle r={r} fill="#FFD43B" />
      {/* sleepy-happy sun face */}
      <path d="M-26 -6 q8 -8 16 0 M10 -6 q8 -8 16 0" stroke="#B7791F" strokeWidth={5} fill="none" strokeLinecap="round" />
      <path d="M-14 16 q14 12 28 0" stroke="#B7791F" strokeWidth={5} fill="none" strokeLinecap="round" />
    </g>
  );
};

const Island: React.FC<{ f: number }> = ({ f }) => {
  const flow = kf(f, [990, 1020, 1200, 1230], [0, 1, 1, 0]);
  const river = "M846 548 C826 596 878 626 802 690 S722 742 690 780";
  return (
    <g>
      <path d="M590 782 L760 566 L830 520 L905 566 L980 520 L1080 470 L1080 782 Z" fill="#6BBF73" />
      <path d="M830 520 L905 566 L980 520 L1080 470 L1080 782 L860 782 Z" fill="#58A862" />
      <path d="M792 545 L830 520 L868 545 L852 552 L832 541 L812 554 Z" fill="#FFFFFF" />
      <path d={river} stroke="#46B3F2" strokeWidth={16} fill="none" strokeLinecap="round" />
      <path d={river} stroke="#D8F3FF" strokeWidth={6} fill="none" strokeLinecap="round" strokeDasharray="18 30" strokeDashoffset={-f * 3} opacity={0.3 + flow * 0.7} />
    </g>
  );
};

const Vapor: React.FC<{ f: number }> = ({ f }) => {
  const a = kf(f, [300, 340, 520, 580], [0, 1, 1, 0]);
  if (a <= 0) return null;
  return (
    <g opacity={a}>
      {Array.from({ length: 7 }).map((_, i) => {
        const x0 = 230 + i * 55;
        const p = ((f + i * 23) % 95) / 95;
        const y = SURFACE - 20 - p * 300;
        let d = `M${x0} ${y}`;
        for (let k = 1; k <= 6; k++) d += ` Q${x0 + (k % 2 ? 16 : -16)} ${y - k * 12 + 6} ${x0} ${y - k * 12}`;
        return <path key={i} d={d} stroke="#FFFFFF" strokeWidth={6} fill="none" strokeLinecap="round" opacity={Math.sin(p * Math.PI) * 0.9} />;
      })}
      {/* heat shimmer on the surface */}
      {Array.from({ length: 5 }).map((_, i) => (
        <path key={`h${i}`} d={`M${200 + i * 80} ${SURFACE - 6} q10 -8 20 0 t20 0`} stroke="#FFB347" strokeWidth={4} fill="none" opacity={0.5 + 0.5 * Math.sin(f / 5 + i)} />
      ))}
    </g>
  );
};

const Cloud: React.FC<{ f: number }> = ({ f }) => {
  const grow = kf(f, [470, 620], [0, 1]);
  if (grow <= 0) return null;
  const { x, y } = cloudPos(f);
  const heavy = kf(f, [700, 780, 1000, 1080], [0, 1, 1, 0.2]);
  const shade = `rgb(${255 - heavy * 70}, ${255 - heavy * 58}, ${255 - heavy * 40})`;
  const puffs = [[-110, 20, 60], [-50, -18, 78], [30, -30, 86], [105, 4, 66], [0, 30, 70], [-70, 36, 52], [70, 36, 56]];
  // condensation: tiny droplets gather into the cloud
  const gather = kf(f, [560, 700], [1, 0]);
  return (
    <g transform={`translate(${x} ${y}) scale(${0.4 + grow * 0.6})`}>
      {f > 540 && f < 720 &&
        Array.from({ length: 22 }).map((_, i) => {
          const ang = rand(i) * Math.PI * 2;
          const dist = 60 + gather * (120 + rand(i + 50) * 80);
          return <circle key={i} cx={Math.cos(ang) * dist} cy={Math.sin(ang) * dist * 0.6} r={7} fill="#E9F7FF" stroke="#9CC9E8" strokeWidth={2} opacity={kf(f, [540, 570, 690, 720], [0, 1, 1, 0])} />;
        })}
      {puffs.map(([px, py, r], i) => (
        <circle key={i} cx={px} cy={py} r={r} fill={shade} />
      ))}
      <ellipse cx={0} cy={40} rx={160} ry={34} fill={shade} />
    </g>
  );
};

const Rain: React.FC<{ f: number }> = ({ f }) => {
  const a = kf(f, [770, 790, 990, 1010], [0, 1, 1, 0]);
  if (a <= 0) return null;
  const { x, y } = cloudPos(f);
  return (
    <g opacity={a}>
      {Array.from({ length: 26 }).map((_, i) => {
        const dx = (rand(i) - 0.5) * 260;
        const p = ((f * 1.0 + rand(i + 9) * 30) % 30) / 30;
        const yy = y + 60 + p * (SURFACE - y - 60);
        const snow = f > 880 && i % 3 === 0 && dx < 40;
        return snow ? (
          <circle key={i} cx={x + dx + Math.sin(f / 6 + i) * 6} cy={y + 60 + (((f * 0.5 + i * 7) % 60) / 60) * 160} r={7} fill="#FFFFFF" />
        ) : (
          <line key={i} x1={x + dx} y1={yy} x2={x + dx - 4} y2={yy + 26} stroke="#3C8FD8" strokeWidth={6} strokeLinecap="round" />
        );
      })}
    </g>
  );
};

const Underwater: React.FC<{ f: number }> = ({ f }) => (
  <g>
    {/* light rays */}
    {[0, 1, 2, 3].map((i) => {
      const sx = 120 + i * 260 + Math.sin(f / 50 + i) * 30;
      return <path key={i} d={`M${sx} ${SURFACE} L${sx + 90} ${SURFACE} L${sx + 220} 1760 L${sx - 60} 1760 Z`} fill="#FFFFFF" opacity={0.06} />;
    })}
    {/* sand */}
    <path d="M0 1730 Q270 1680 540 1720 T1080 1700 L1080 1920 L0 1920 Z" fill="#F0D59B" />
    <path d="M0 1800 Q300 1760 600 1795 T1080 1780 L1080 1920 L0 1920 Z" fill="#E6C482" />
    {/* seaweed */}
    {[60, 120, 930, 990, 1040].map((sx, i) => {
      const sway = Math.sin(f / 22 + i) * 26;
      const h = 230 + (i % 2) * 90;
      return <path key={i} d={`M${sx} 1760 Q${sx + sway} ${1760 - h / 2} ${sx + sway * 1.6} ${1760 - h}`} stroke={i % 2 ? "#2E9E6A" : "#3DBB7E"} strokeWidth={20} fill="none" strokeLinecap="round" />;
    })}
    {/* coral */}
    <g fill="#FF7F6E">
      <circle cx={820} cy={1730} r={34} />
      <circle cx={860} cy={1700} r={26} />
      <circle cx={786} cy={1704} r={22} />
    </g>
    <circle cx={250} cy={1748} r={22} fill="#FFB3A7" />
    {/* bubbles */}
    {Array.from({ length: 16 }).map((_, i) => {
      const speed = 2 + rand(i) * 2.5;
      const yy = 1740 - ((f * speed + rand(i + 3) * 1000) % 960);
      const xx = 60 + rand(i + 7) * 960 + Math.sin(f / 15 + i) * 10;
      const r = 6 + rand(i + 11) * 10;
      return <circle key={i} cx={xx} cy={yy} r={r} fill="none" stroke="#CFF3FF" strokeWidth={3} opacity={0.55} />;
    })}
  </g>
);

const HeroDrop: React.FC<{ f: number }> = ({ f }) => {
  const { x, y, s, vapor } = dropPos(f);
  const glow = 0.5 + 0.5 * Math.sin(f / 6);
  return (
    <g transform={`translate(${x} ${y}) scale(${s * 1.5})`} opacity={1 - vapor * 0.25}>
      <circle r={34 + glow * 6} fill="#FFFFFF" opacity={0.25} />
      <path d="M0 -30 C14 -10 22 2 22 12 A22 22 0 0 1 -22 12 C-22 2 -14 -10 0 -30 Z" fill={vapor > 0.5 ? "#F2FBFF" : "#7FD3FF"} stroke="#FFFFFF" strokeWidth={4} strokeDasharray={vapor > 0.5 ? "6 6" : "0"} />
      <circle cx={-7} cy={10} r={3.5} fill="#1B2A41" />
      <circle cx={7} cy={10} r={3.5} fill="#1B2A41" />
      <path d="M-5 18 q5 4 10 0" stroke="#1B2A41" strokeWidth={2.5} fill="none" strokeLinecap="round" />
      <path d="M-12 -2 q-3 8 0 14" stroke="#FFFFFF" strokeWidth={3} fill="none" opacity={0.8} />
    </g>
  );
};

export const World: React.FC<{ f: number; children?: React.ReactNode }> = ({ f, children }) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#7CCBFF" />
        <stop offset="1" stopColor="#E3F6FF" />
      </linearGradient>
      <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#25B5CB" />
        <stop offset="0.45" stopColor="#127DA6" />
        <stop offset="1" stopColor="#0B4C7A" />
      </linearGradient>
    </defs>
    <rect width={1080} height={SURFACE + 20} fill="url(#sky)" />
    <Sun f={f} />
    <Island f={f} />
    <Vapor f={f} />
    <Cloud f={f} />
    <Rain f={f} />
    <path d={wavePath(f, 9, 0, 1920)} fill="url(#sea)" />
    <path d={wavePath(f, 9, 0, SURFACE + 30)} fill="#6FE0EE" opacity={0.5} />
    <Underwater f={f} />
    {children}
    <HeroDrop f={f} />
  </svg>
);
