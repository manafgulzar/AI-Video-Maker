import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from "remotion";
import { colors, type } from "../styles";

export const FeaturesScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const createCardAnimation = (index: number) => {
    const startFrame = 40 + index * 30;
    return {
      opacity: interpolate(frame, [startFrame, startFrame + 20], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }),
      y: interpolate(frame, [startFrame, startFrame + 20], [30, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }),
    };
  };

  const features = [
    { title: "Smart Code", icon: "⚡", desc: "Write better code faster" },
    { title: "Quick Answers", icon: "💡", desc: "Instant solutions to problems" },
    { title: "Collaboration", icon: "🤝", desc: "Work together seamlessly" },
  ];

  return (
    <AbsoluteFill
      style={{
        background: colors.bg,
        padding: "80px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background gradient accent */}
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: "800px",
          height: "800px",
          background: colors.gradientAccent,
          opacity: 0.08,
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
        Key Features
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "40px",
          position: "relative",
          zIndex: 10,
        }}
      >
        {features.map((feature, idx) => {
          const anim = createCardAnimation(idx);
          return (
            <div
              key={idx}
              style={{
                padding: "40px",
                borderRadius: "16px",
                background: `linear-gradient(135deg, ${colors.bgAlt}, ${colors.bgLight})`,
                border: `2px solid ${colors.accentPurple}`,
                opacity: anim.opacity,
                transform: `translateY(${anim.y}px)`,
                backdropFilter: "blur(10px)",
              }}
            >
              <p style={{ fontSize: 48, margin: "0 0 20px 0" }}>
                {feature.icon}
              </p>
              <h3
                style={{
                  ...type.h3,
                  color: colors.accentBlue,
                  margin: "0 0 12px 0",
                }}
              >
                {feature.title}
              </h3>
              <p
                style={{
                  ...type.body,
                  color: colors.textSecondary,
                  margin: 0,
                }}
              >
                {feature.desc}
              </p>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
