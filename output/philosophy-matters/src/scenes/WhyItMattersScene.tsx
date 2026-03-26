import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
} from "remotion";
import { colors, type } from "../styles";

export const WhyItMattersScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const contentOpacity = interpolate(frame, [40, 80], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const points = [
    { icon: "🤔", title: "Clarity", desc: "Cut through confusion" },
    { icon: "💡", title: "Wisdom", desc: "Navigate complexity" },
    { icon: "⚡", title: "Agency", desc: "Make better choices" },
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: colors.bgDark,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "80px",
      }}
    >
      {/* Right accent line */}
      <div
        style={{
          position: "absolute",
          right: 0,
          top: 0,
          width: 4,
          height: "100%",
          backgroundColor: colors.accent,
        }}
      />

      <h2
        style={{
          ...type.h1,
          color: colors.textPrimary,
          margin: "0 0 60px 0",
          opacity: titleOpacity,
        }}
      >
        In a world of information overload, philosophy offers...
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "40px",
          opacity: contentOpacity,
        }}
      >
        {points.map((point, idx) => (
          <div
            key={idx}
            style={{
              padding: "40px",
              border: `1px solid ${colors.border}`,
              backgroundColor: colors.bg,
            }}
          >
            <p style={{ fontSize: 48, margin: "0 0 20px 0" }}>
              {point.icon}
            </p>
            <h3
              style={{
                ...type.h3,
                color: colors.textPrimary,
                margin: "0 0 10px 0",
              }}
            >
              {point.title}
            </h3>
            <p
              style={{
                ...type.body,
                color: colors.textSecondary,
                margin: 0,
              }}
            >
              {point.desc}
            </p>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
