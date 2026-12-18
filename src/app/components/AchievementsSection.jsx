"use client";
import React from "react";
import dynamic from "next/dynamic";

const AnimatedNumbers = dynamic(() => import("react-animated-numbers"), {
  ssr: false,
});

import { twinNotes } from "../../data/profile";

const years = new Date().getFullYear() - twinNotes.careerStart;

// Every figure here must be backed by the experience entries in profile.js.
const achievementsList = [
  { metric: "Years in software & data", value: years, postfix: "+" },
  { metric: "Agent accuracy from LLM routing", value: 2, postfix: "×" },
  { metric: "MCP tools in production", value: 30, postfix: "+" },
];

const AchievementsSection = () => {
  return (
    <div className="mt-24 md:mt-32 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 border-t border-apple-line pt-16">
      {achievementsList.map((a, index) => (
        <div key={a.metric} className="text-center md:text-left">
          <div className="flex items-baseline justify-center md:justify-start gap-1 text-apple-text">
            <span className="apple-heading text-5xl md:text-6xl lg:text-7xl">
              <AnimatedNumbers
                includeComma
                animateToNumber={a.value}
                locale="en-US"
                className="apple-heading text-5xl md:text-6xl lg:text-7xl"
                transitions={() => ({
                  type: "spring",
                  duration: index * 0.5 + 1.5,
                })}
              />
            </span>
            {a.postfix && (
              <span className="apple-heading text-5xl md:text-6xl lg:text-7xl text-apple-blue">
                {a.postfix}
              </span>
            )}
          </div>
          <p className="mt-3 text-sm uppercase tracking-[0.15em] text-apple-dim">
            {a.metric}
          </p>
        </div>
      ))}
    </div>
  );
};

export default AchievementsSection;
