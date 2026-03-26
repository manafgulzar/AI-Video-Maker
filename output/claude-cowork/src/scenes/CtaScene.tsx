import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from "remotion";
import { colors, type } from "../styles";

export const CtaScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const mainOpacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const buttonScale = spring({
    frame: Math.max(0, frame - 80),
    fps,
    from: 0.8,
    to: 1,
    durationInFrames: 40,
    config: { damping: 12 },
  });

  const buttonOpacity = interpolate(frame, [80, 110], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: colors.gradientPrimary,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: "80px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Animated background shapes */}
      <div
        style={{
          position: "absolute",
          width: "700px",
          height: "700px",
          borderRadius: "50%",
          background: colors.gradientAccent,
          opacity: 0.12,
          top: "-200px",
          right: "-150px",
          filter: "blur(100px)",
        }}
      />

      <div style={{ textAlign: "center", maxWidth: "900px", position: "relative", zIndex: 10 }}>
        <h2
          style={{
            ...type.h1,
            color: colors.textPrimary,
            margin: "0 0 30px 0",
            opacity: mainOpacity,
            textShadow: "0 20px 40px rgba(0,0,0,0.3)",
          }}
        >
          Ready to Transform Your Workflow?
        </h2>

        <p
          style={{
            ...type.bodyLg,
            color: colors.textSecondary,
            margin: "0 0 60px 0",
            opacity: mainOpacity,
            lineHeight: 1.8,
          }}
        >
          Claude is here to amplify your team's productivity, creativity, and
          success in the coworking space.
        </p>

        {/* CTA Button */}
        <div
          style={{
            opacity: buttonOpacity,
            transform: `scale(${buttonScale})`,
          }}
        >
          <div
            style={{
              display: "inline-block",
              padding: "20px 60px",
              borderRadius: "12px",
              background: colors.accentBlue,
              color: colors.bg,
              ...type.label,
              cursor: "pointer",
              boxShadow: `0 20px 40px rgba(14, 165, 233, 0.4)`,
              transition: "all 0.3s ease",
            }}
          >
            Get Started Now
          </div>
        </div>

        <p
          style={{
            ...type.label,
            color: colors.textMuted,
            marginTop: "60px",
            opacity: mainOpacity,
          }}
        >
          Free Trial • No Credit Card Required
        </p>
      </div>
    </AbsoluteFill>
  );
};
