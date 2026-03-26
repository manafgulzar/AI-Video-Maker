import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { HeroScene } from "./scenes/HeroScene";
import { FeaturesScene } from "./scenes/FeaturesScene";
import { DetailedUseCasesScene } from "./scenes/DetailedUseCasesScene";
import { UseCasesScene } from "./scenes/UseCasesScene";
import { FeaturesDeepDiveScene } from "./scenes/FeaturesDeepDiveScene";
import { MetricsScene } from "./scenes/MetricsScene";
import { CollaborationScene } from "./scenes/CollaborationScene";
import { BenefitsScene } from "./scenes/BenefitsScene";
import { CtaScene } from "./scenes/CtaScene";

const SCENE_DURATIONS = {
  hero: 180, // 6s
  features: 210, // 7s
  detailedUseCases: 240, // 8s
  useCases: 240, // 8s
  featuresDive: 250, // 8.3s
  metrics: 240, // 8s
  collaboration: 240, // 8s
  benefits: 210, // 7s
  cta: 180, // 6s
};

export const ClaudeCoworkVideo: React.FC = () => {
  return (
    <AbsoluteFill>
      {/* Hero Scene */}
      <Sequence from={0} durationInFrames={SCENE_DURATIONS.hero}>
        <HeroScene />
      </Sequence>

      {/* Features Scene - with overlap transition */}
      <Sequence from={150} durationInFrames={SCENE_DURATIONS.features}>
        <FeaturesScene />
      </Sequence>

      {/* Detailed Use Cases */}
      <Sequence from={330} durationInFrames={SCENE_DURATIONS.detailedUseCases}>
        <DetailedUseCasesScene />
      </Sequence>

      {/* Use Cases Scene */}
      <Sequence from={540} durationInFrames={SCENE_DURATIONS.useCases}>
        <UseCasesScene />
      </Sequence>

      {/* Features Deep Dive */}
      <Sequence from={750} durationInFrames={SCENE_DURATIONS.featuresDive}>
        <FeaturesDeepDiveScene />
      </Sequence>

      {/* Metrics & Impact */}
      <Sequence from={980} durationInFrames={SCENE_DURATIONS.metrics}>
        <MetricsScene />
      </Sequence>

      {/* Team Collaboration */}
      <Sequence from={1200} durationInFrames={SCENE_DURATIONS.collaboration}>
        <CollaborationScene />
      </Sequence>

      {/* Benefits Scene */}
      <Sequence from={1420} durationInFrames={SCENE_DURATIONS.benefits}>
        <BenefitsScene />
      </Sequence>

      {/* CTA Scene */}
      <Sequence from={1620} durationInFrames={SCENE_DURATIONS.cta}>
        <CtaScene />
      </Sequence>
    </AbsoluteFill>
  );
};
