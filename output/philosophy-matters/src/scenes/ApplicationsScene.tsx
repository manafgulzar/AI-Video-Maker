import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
} from "remotion";
import { colors, type } from "../styles";

export const ApplicationsScene: React.FC = () => {
  const frame = useCurrentFrame();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const createItemOpacity = (index: number) =>
    interpolate(frame, [40 + index * 20, 80 + index * 20], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  const applications = [
    { title: "AI & Ethics", desc: "How should we build responsible AI?" },
    { title: "Climate Crisis", desc: "What do we owe future generations?" },
    { title: "Technology", desc: "What role should tech play in society?" },
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: colors.bg,
        padding: "80px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
      }}
    >
      {/* Top accent line */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 4,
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
        Philosophy in Action
      </h2>

      <div style={{ display: "flex", flexDirection: "column", gap: "40px" }}>
        {applications.map((app, idx) => (
          <div
            key={idx}
            style={{
              padding: "30px 40px",
              borderLeft: `4px solid ${colors.accent}`,
              backgroundColor: colors.bgDark,
              opacity: createItemOpacity(idx),
            }}
          >
            <h3
              style={{
                ...type.h3,
                color: colors.textPrimary,
                margin: "0 0 10px 0",
              }}
            >
              {app.title}
            </h3>
            <p
              style={{
                ...type.body,
                color: colors.textSecondary,
                margin: 0,
              }}
            >
              {app.desc}
            </p>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
