import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
} from "remotion";
import { colors, type } from "../styles";

export const ClosingScene: React.FC = () => {
  const frame = useCurrentFrame();

  const mainOpacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const ctaOpacity = interpolate(frame, [80, 110], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: colors.bgDarker,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: "80px",
      }}
    >
      {/* Bottom accent line */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 4,
          backgroundColor: colors.accent,
        }}
      />

      <div style={{ textAlign: "center", maxWidth: "800px" }}>
        <blockquote
          style={{
            ...type.bodyLg,
            color: colors.textPrimary,
            fontStyle: "italic",
            margin: "0 0 40px 0",
            opacity: mainOpacity,
          }}
        >
          "The unexamined life is not worth living" — Socrates
        </blockquote>

        <p
          style={{
            ...type.body,
            color: colors.textSecondary,
            margin: "0 0 80px 0",
            opacity: mainOpacity,
            lineHeight: 1.8,
          }}
        >
          Philosophy isn't just ancient wisdom. It's a practical tool for
          understanding ourselves, our societies, and the challenges we face
          today.
        </p>

        <div style={{ opacity: ctaOpacity }}>
          <p
            style={{
              ...type.label,
              color: colors.textTertiary,
              margin: 0,
            }}
          >
            Begin your philosophical journey today
          </p>
        </div>
      </div>
    </AbsoluteFill>
  );
};
