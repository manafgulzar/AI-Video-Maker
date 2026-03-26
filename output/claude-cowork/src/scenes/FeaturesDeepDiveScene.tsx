import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
} from "remotion";
import { colors, type } from "../styles";

export const FeaturesDeepDiveScene: React.FC = () => {
  const frame = useCurrentFrame();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const createFeatureAnimation = (index: number) => {
    const startFrame = 40 + index * 30;
    return {
      opacity: interpolate(frame, [startFrame, startFrame + 20], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }),
      x: interpolate(frame, [startFrame, startFrame + 20], [-60, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }),
    };
  };

  const features = [
    {
      title: "Advanced Context Understanding",
      desc: "Claude understands complex projects and maintains context across long conversations",
    },
    {
      title: "Multi-Language Expertise",
      desc: "Fluent in programming languages, documentation, and human languages",
    },
    {
      title: "Real-time Collaboration",
      desc: "Share sessions with team members for instant pair programming",
    },
    {
      title: "Safety & Security",
      desc: "Enterprise-grade security with data privacy and compliance",
    },
  ];

  return (
    <AbsoluteFill
      style={{
        background: colors.gradientAccent,
        padding: "80px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background blob */}
      <div
        style={{
          position: "absolute",
          bottom: "-100px",
          left: "-100px",
          width: "500px",
          height: "500px",
          background: "rgba(0,0,0,0.1)",
          borderRadius: "50%",
          filter: "blur(100px)",
        }}
      />

      <h2
        style={{
          ...type.h1,
          color: colors.textPrimary,
          margin: "0 0 80px 0",
          opacity: titleOpacity,
          position: "relative",
          zIndex: 10,
        }}
      >
        Powerful Capabilities
      </h2>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "35px",
          position: "relative",
          zIndex: 10,
        }}
      >
        {features.map((feature, idx) => {
          const anim = createFeatureAnimation(idx);
          return (
            <div
              key={idx}
              style={{
                opacity: anim.opacity,
                transform: `translateX(${anim.x}px)`,
                padding: "40px",
                borderRadius: "16px",
                background: "rgba(255, 255, 255, 0.08)",
                border: "1px solid rgba(255, 255, 255, 0.15)",
                backdropFilter: "blur(10px)",
                display: "flex",
                alignItems: "flex-start",
                gap: "30px",
              }}
            >
              <div
                style={{
                  fontSize: 40,
                  flexShrink: 0,
                }}
              >
                {idx === 0 && "🧠"}
                {idx === 1 && "💬"}
                {idx === 2 && "🔗"}
                {idx === 3 && "🔒"}
              </div>
              <div>
                <h3
                  style={{
                    ...type.h3,
                    color: colors.textPrimary,
                    margin: "0 0 12px 0",
                    fontSize: 32,
                  }}
                >
                  {feature.title}
                </h3>
                <p
                  style={{
                    ...type.body,
                    color: "rgba(255,255,255,0.85)",
                    margin: 0,
                  }}
                >
                  {feature.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
