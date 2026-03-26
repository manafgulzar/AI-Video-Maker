import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from "remotion";
import { colors, type } from "../styles";

export const MetricsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const createMetricAnimation = (index: number) => {
    const startFrame = 40 + index * 40;
    const countFrame = Math.max(0, frame - startFrame);

    return {
      opacity: interpolate(frame, [startFrame, startFrame + 20], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }),
      scale: spring({
        frame: countFrame,
        fps,
        from: 0.5,
        to: 1,
        durationInFrames: 30,
        config: { damping: 10 },
      }),
    };
  };

  const metrics = [
    { value: "40%", label: "Time Saved", icon: "⏱️" },
    { value: "3x", label: "Code Quality", icon: "⭐" },
    { value: "85%", label: "Less Errors", icon: "✅" },
    { value: "∞", label: "Learning Potential", icon: "📈" },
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
      {/* Multiple accent blobs */}
      <div
        style={{
          position: "absolute",
          top: "-150px",
          left: "50%",
          transform: "translateX(-50%)",
          width: "700px",
          height: "700px",
          background: colors.gradientPrimary,
          opacity: 0.1,
          borderRadius: "50%",
          filter: "blur(100px)",
        }}
      />

      <h2
        style={{
          ...type.h1,
          color: colors.textPrimary,
          margin: "0 0 100px 0",
          opacity: titleOpacity,
          position: "relative",
          zIndex: 10,
          textAlign: "center",
        }}
      >
        Impact You Can Measure
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "40px",
          position: "relative",
          zIndex: 10,
        }}
      >
        {metrics.map((metric, idx) => {
          const anim = createMetricAnimation(idx);
          return (
            <div
              key={idx}
              style={{
                padding: "50px 30px",
                borderRadius: "20px",
                background: `linear-gradient(135deg, ${colors.bgAlt}, ${colors.bgLight})`,
                border: `2px solid ${colors.accentPurple}`,
                opacity: anim.opacity,
                transform: `scale(${anim.scale})`,
                textAlign: "center",
              }}
            >
              <p style={{ fontSize: 56, margin: "0 0 15px 0" }}>
                {metric.icon}
              </p>
              <h3
                style={{
                  ...type.hero,
                  fontSize: 56,
                  color: colors.accentBlue,
                  margin: "0 0 10px 0",
                }}
              >
                {metric.value}
              </h3>
              <p
                style={{
                  ...type.body,
                  color: colors.textSecondary,
                  margin: 0,
                }}
              >
                {metric.label}
              </p>
            </div>
          );
        })}
      </div>

      <p
        style={{
          ...type.body,
          color: colors.textMuted,
          textAlign: "center",
          marginTop: "80px",
          opacity: titleOpacity,
          position: "relative",
          zIndex: 10,
        }}
      >
        Typical productivity gains reported by coworking teams
      </p>
    </AbsoluteFill>
  );
};
