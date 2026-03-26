import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
} from "remotion";
import { colors, type } from "../styles";

export const UseCasesScene: React.FC = () => {
  const frame = useCurrentFrame();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const createItemAnimation = (index: number) => {
    const startFrame = 40 + index * 25;
    return {
      opacity: interpolate(frame, [startFrame, startFrame + 20], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }),
      x: interpolate(frame, [startFrame, startFrame + 20], [-50, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }),
    };
  };

  const useCases = [
    { title: "Development Teams", desc: "Code review, debugging, architecture design" },
    { title: "Content Creators", desc: "Copywriting, editing, brainstorming ideas" },
    { title: "Project Managers", desc: "Planning, documentation, decision support" },
    { title: "Students & Learners", desc: "Learning assistance, problem solving, tutoring" },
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
          bottom: 0,
          left: 0,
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
          margin: "0 0 60px 0",
          opacity: titleOpacity,
          position: "relative",
          zIndex: 10,
        }}
      >
        Perfect For
      </h2>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "30px",
          position: "relative",
          zIndex: 10,
        }}
      >
        {useCases.map((useCase, idx) => {
          const anim = createItemAnimation(idx);
          return (
            <div
              key={idx}
              style={{
                padding: "30px 40px",
                borderRadius: "12px",
                background: "rgba(255, 255, 255, 0.1)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                opacity: anim.opacity,
                transform: `translateX(${anim.x}px)`,
                display: "flex",
                alignItems: "center",
                gap: "30px",
              }}
            >
              <div
                style={{
                  width: "60px",
                  height: "60px",
                  borderRadius: "12px",
                  background: colors.gradientAccent,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "32px",
                  flexShrink: 0,
                }}
              >
                {idx === 0 && "👨‍💻"}
                {idx === 1 && "✍️"}
                {idx === 2 && "📋"}
                {idx === 3 && "🎓"}
              </div>
              <div>
                <h3
                  style={{
                    ...type.h3,
                    color: colors.textPrimary,
                    margin: "0 0 8px 0",
                  }}
                >
                  {useCase.title}
                </h3>
                <p
                  style={{
                    ...type.body,
                    color: "rgba(255,255,255,0.8)",
                    margin: 0,
                  }}
                >
                  {useCase.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
