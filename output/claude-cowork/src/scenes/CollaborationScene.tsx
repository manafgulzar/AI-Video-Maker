import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
} from "remotion";
import { colors, type } from "../styles";

export const CollaborationScene: React.FC = () => {
  const frame = useCurrentFrame();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const contentOpacity = interpolate(frame, [40, 80], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const points = [
    {
      title: "Seamless Integration",
      desc: "Works with your existing tools - Slack, GitHub, Jira, VS Code",
    },
    {
      title: "Knowledge Sharing",
      desc: "Capture team wisdom and best practices in shared conversations",
    },
    {
      title: "Onboarding Accelerator",
      desc: "New team members get up to speed 10x faster with Claude's guidance",
    },
    {
      title: "Decision Support",
      desc: "Make better decisions with data-driven analysis and insights",
    },
  ];

  return (
    <AbsoluteFill
      style={{
        background: colors.gradientWarm,
        padding: "80px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background accent */}
      <div
        style={{
          position: "absolute",
          bottom: "-100px",
          right: "-100px",
          width: "600px",
          height: "600px",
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
        Built for Team Success
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: "40px",
          position: "relative",
          zIndex: 10,
          opacity: contentOpacity,
        }}
      >
        {points.map((point, idx) => (
          <div
            key={idx}
            style={{
              padding: "40px",
              borderRadius: "16px",
              background: "rgba(255, 255, 255, 0.1)",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(255, 255, 255, 0.2)",
            }}
          >
            <h3
              style={{
                ...type.h3,
                color: colors.textPrimary,
                margin: "0 0 15px 0",
                fontSize: 28,
              }}
            >
              {point.title}
            </h3>
            <p
              style={{
                ...type.body,
                color: "rgba(255,255,255,0.85)",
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
