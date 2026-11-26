import { Composition, Folder } from "remotion";
import { WaterCycle } from "./WaterCycle";
import { NitrogenCycle } from "./nitrogen/NitrogenCycle";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="Episodes">
        <Composition id="FinnWaterCycle" component={WaterCycle} durationInFrames={1560} fps={30} width={1080} height={1920} />
        <Composition id="NitrogenCycleTagalog" component={NitrogenCycle} durationInFrames={1890} fps={30} width={1080} height={1920} />
      </Folder>
    </>
  );
};
