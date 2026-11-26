import { AbsoluteFill, useCurrentFrame } from "remotion";
import "@fontsource/manrope/latin-700.css";
import "@fontsource/manrope/latin-800.css";
import "@fontsource/jetbrains-mono/latin-500.css";
import "@fontsource/jetbrains-mono/latin-700.css";
import { C, kf } from "./data";
import { Tank } from "./Tank";
import { Caption, Chart, HUD, Header, Target } from "./Overlays";

export const NitrogenCycle: React.FC = () => {
  const f = useCurrentFrame();
  // dim the tank behind the chart and the final target card
  const dim = kf(f, [1410, 1440, 1690, 1740], [1, 0.12, 0.12, 0.35]);
  const hudDim = kf(f, [1410, 1440, 1690, 1715], [1, 0, 0, 0]) ;
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 40%, #0C2029 0%, ${C.bg} 70%)` }}>
      <Tank f={f} dim={dim} />
      <HUD f={f} dim={hudDim} />
      <Chart f={f} />
      <Target f={f} />
      <Header f={f} />
      <Caption f={f} />
    </AbsoluteFill>
  );
};
