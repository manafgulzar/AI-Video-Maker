import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
} from "remotion";
import { colors, type } from "../styles";

export const DetailedUseCasesScene: React.FC = () => {
  const frame = useCurrentFrame();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const createDetailAnimation = (index: number) => {
    const startFrame = 40 + index * 35;
    return {
      opacity: interpolate(frame, [startFrame, startFrame + 25], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }),
      y: interpolate(frame, [startFrame, startFrame + 25], [40, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }),
    };
  };

  const details = [
    {
      title: "Software Development",
      points: [
        "Code review and pair programming",
        "Bug debugging and optimization",
        "Architecture and design patterns",
        "Documentation generation",
      ],
    },
    {
      title: "Business & Strategy",
      points: [
        "Market research and analysis",
        "Business plan development",
        "Competitive landscape review",
        "Strategic decision support",
      ],
    },
    {
      title: "Content & Marketing",
      points: [
        "Copywriting and content creation",
        "SEO optimization",
        "Campaign planning",
        "Brand messaging",
      ],
    },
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
      {/* Background accent */}
      <div
        style={{
          position: "absolute",
          top: "-200px",
          right: "-100px",
          width: "600px",
          height: "600px",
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
        Real-World Applications
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "50px",
          position: "relative",
          zIndex: 10,
        }}
      >
        {details.map((detail, idx) => {
          const anim = createDetailAnimation(idx);
          return (
            <div
              key={idx}
              style={{
                opacity: anim.opacity,
                transform: `translateY(${anim.y}px)`,
              }}
            >
              <h3
                style={{
                  ...type.h2,
                  color: colors.accentBlue,
                  margin: "0 0 25px 0",
                  fontSize: 36,
                }}
              >
                {detail.title}
              </h3>
              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  margin: 0,
                }}
              >
                {detail.points.map((point, pidx) => (
                  <li
                    key={pidx}
                    style={{
                      ...type.body,
                      color: colors.textSecondary,
                      margin: "0 0 20px 0",
                      paddingLeft: "25px",
                      position: "relative",
                    }}
                  >
                    <span
                      style={{
                        position: "absolute",
                        left: 0,
                        color: colors.accentOrange,
                        fontWeight: "bold",
                      }}
                    >
                      ✓
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
