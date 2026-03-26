import { Composition } from "remotion";
import { ClaudeCoworkVideo } from "./ClaudeCoworkVideo";

export const Root = () => {
  return (
    <Composition
      id="ClaudeCowork"
      component={ClaudeCoworkVideo}
      durationInFrames={1800}
      fps={30}
      width={1920}
      height={1080}
      defaultProps={{}}
    />
  );
};
