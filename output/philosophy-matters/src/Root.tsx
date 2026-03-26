import { Composition } from "remotion";
import { PhilosophyVideo } from "./PhilosophyVideo";

export const Root = () => {
  return (
    <Composition
      id="PhilosophyMatters"
      component={PhilosophyVideo}
      durationInFrames={900}
      fps={30}
      width={1920}
      height={1080}
      defaultProps={{}}
    />
  );
};
