import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { TitleScene } from "./scenes/TitleScene";
import { WhyItMattersScene } from "./scenes/WhyItMattersScene";
import { ApplicationsScene } from "./scenes/ApplicationsScene";
import { ClosingScene } from "./scenes/ClosingScene";

const SCENE_DURATIONS = {
  title: 180, // 6s
  why: 180, // 6s
  applications: 240, // 8s
  closing: 150, // 5s
};

export const PhilosophyVideo: React.FC = () => {
  return (
    <AbsoluteFill>
      {/* Title Scene */}
      <Sequence from={0} durationInFrames={SCENE_DURATIONS.title}>
        <TitleScene />
      </Sequence>

      {/* Why It Matters Scene - overlapping transition */}
      <Sequence from={150} durationInFrames={SCENE_DURATIONS.why}>
        <WhyItMattersScene />
      </Sequence>

      {/* Applications Scene */}
      <Sequence from={300} durationInFrames={SCENE_DURATIONS.applications}>
        <ApplicationsScene />
      </Sequence>

      {/* Closing Scene */}
      <Sequence from={520} durationInFrames={SCENE_DURATIONS.closing}>
        <ClosingScene />
      </Sequence>
    </AbsoluteFill>
  );
};
