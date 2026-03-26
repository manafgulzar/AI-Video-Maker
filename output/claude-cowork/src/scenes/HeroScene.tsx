import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from "remotion";
import { colors, type } from "../styles";

export const HeroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Animated gradient background
  const bgRotate = (frame / 120) * 360;

  // Text animations
  const titleScale = spring({
    frame,
    fps,
    from: 0.8,
    to: 1,
    durationInFrames: 40,
    config: { damping: 10 },
  });

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const subtitleOpacity = interpolate(frame, [30, 60], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const accentScale = spring({
    frame: Math.max(0, frame - 40),
    fps,
    from: 0,
    to: 1,
    durationInFrames: 50,
    config: { damping: 12 },
  });

  return (
    <AbsoluteFill
      style={{
        background: colors.gradientPrimary,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      {/* Animated background shapes */}
      <div
        style={{
          position: "absolute",
          width: "600px",
          height: "600px",
          borderRadius: "50%",
          background: colors.gradientAccent,
          opacity: 0.15,
          top: "-200px",
          right: "-150px",
          filter: "blur(80px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: "500px",
          height: "500px",
          borderRadius: "50%",
          background: "rgba(239, 68, 68, 0.1)",
          bottom: "-150px",
          left: "-100px",
          filter: "blur(80px)",
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 10,
          textAlign: "center",
          opacity: titleOpacity,
          transform: `scale(${titleScale})`,
        }}
      >
        <h1
          style={{
            ...type.hero,
            color: colors.textPrimary,
            margin: "0 0 20px 0",
            textShadow: "0 20px 40px rgba(0,0,0,0.3)",
          }}
        >
          Claude
        </h1>
        <h2
          style={{
            ...type.h2,
            color: colors.accentBlue,
            margin: 0,
            fontWeight: 600,
          }}
        >
          for Coworking
        </h2>
      </div>

      <div
        style={{
          position: "relative",
          zIndex: 10,
          marginTop: "60px",
          opacity: subtitleOpacity,
          textAlign: "center",
        }}
      >
        <p
          style={{
            ...type.label,
            color: colors.accentBlue,
            margin: 0,
            textShadow: "0 10px 20px rgba(0,0,0,0.2)",
          }}
        >
          AI-Powered Collaboration & Productivity
        </p>
      </div>

      {/* Accent line animation */}
      <div
        style={{
          position: "absolute",
          bottom: "100px",
          width: "100px",
          height: "4px",
          background: colors.accentBlue,
          opacity: accentScale,
          borderRadius: "2px",
          boxShadow: `0 0 20px ${colors.accentBlue}`,
        }}
      />
    </AbsoluteFill>
  );
};
