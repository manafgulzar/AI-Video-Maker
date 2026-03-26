import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
} from "remotion";
import { colors, type } from "../styles";

export const BenefitsScene: React.FC = () => {
  const frame = useCurrentFrame();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const createBenefitAnimation = (index: number) => {
    const startFrame = 40 + index * 25;
    return {
      opacity: interpolate(frame, [startFrame, startFrame + 20], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }),
      scale: interpolate(frame, [startFrame, startFrame + 20], [0.9, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }),
    };
  };

  const benefits = [
    { number: "⏱️", title: "Save Time", desc: "Get solutions instantly" },
    { number: "💰", title: "Reduce Costs", desc: "Maximize productivity" },
    { number: "🎯", title: "Better Quality", desc: "Consistent excellence" },
    { number: "🚀", title: "Speed Growth", desc: "Scale faster" },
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
          top: "-100px",
          left: "100px",
          width: "400px",
          height: "400px",
          background: colors.gradientPrimary,
          opacity: 0.1,
          borderRadius: "50%",
          filter: "blur(80px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "-50px",
          right: "50px",
          width: "500px",
          height: "500px",
          background: colors.gradientAccent,
          opacity: 0.08,
          borderRadius: "50%",
          filter: "blur(80px)",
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
        The Benefits
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: "40px",
          position: "relative",
          zIndex: 10,
        }}
      >
        {benefits.map((benefit, idx) => {
          const anim = createBenefitAnimation(idx);
          return (
            <div
              key={idx}
              style={{
                padding: "50px",
                borderRadius: "20px",
                background: `linear-gradient(135deg, ${colors.bgAlt}, ${colors.bgLight})`,
                border: `2px solid ${colors.accentBlue}`,
                opacity: anim.opacity,
                transform: `scale(${anim.scale})`,
                cursor: "pointer",
              }}
            >
              <p style={{ fontSize: 56, margin: "0 0 20px 0" }}>
                {benefit.number}
              </p>
              <h3
                style={{
                  ...type.h3,
                  color: colors.textPrimary,
                  margin: "0 0 12px 0",
                }}
              >
                {benefit.title}
              </h3>
              <p
                style={{
                  ...type.body,
                  color: colors.textSecondary,
                  margin: 0,
                }}
              >
                {benefit.desc}
              </p>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
