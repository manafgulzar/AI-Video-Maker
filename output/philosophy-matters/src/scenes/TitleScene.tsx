import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
} from "remotion";
import { colors, type } from "../styles";

export const TitleScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const subtitleOpacity = interpolate(frame, [40, 70], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: colors.bg,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: "80px",
      }}
    >
      {/* Left accent line */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 4,
          height: "100%",
          backgroundColor: colors.accent,
        }}
      />

      <div
        style={{
          opacity: titleOpacity,
          textAlign: "center",
          maxWidth: "800px",
        }}
      >
        <h1
          style={{
            ...type.hero,
            color: colors.textPrimary,
            margin: "0 0 30px 0",
          }}
        >
          Why Philosophy Matters
        </h1>
        <p
          style={{
            ...type.h2,
            color: colors.textSecondary,
            margin: 0,
          }}
        >
          in Modern Times
        </p>
      </div>

      <div
        style={{
          opacity: subtitleOpacity,
          marginTop: "80px",
          textAlign: "center",
        }}
      >
        <p
          style={{
            ...type.label,
            color: colors.textTertiary,
            margin: 0,
          }}
        >
          A Journey Through Thought & Meaning
        </p>
      </div>
    </AbsoluteFill>
  );
};
