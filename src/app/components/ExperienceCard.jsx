"use client";
import React from "react";

// Cards sit side by side in a carousel, so keep them a similar height.
const MAX_HIGHLIGHTS = 4;

const initialsOf = (name) =>
  name
    .split(/\s+/)
    .filter((w) => /^[A-Z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

const ExperienceCard = ({
  title,
  company,
  companyIcon,
  duration,
  type,
  description,
  highlights,
  skills,
}) => {
  const points = (highlights ?? []).slice(0, MAX_HIGHLIGHTS);

  return (
    <article className="card p-8 md:p-10 h-full flex flex-col group transition-transform duration-500 hover:-translate-y-1">
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 rounded-2xl overflow-hidden bg-apple-elev shrink-0 flex items-center justify-center">
          {companyIcon ? (
            <img
              src={companyIcon}
              alt={`${company} logo`}
              className="w-full h-full object-cover"
            />
          ) : (
            <span
              aria-hidden="true"
              className="text-lg font-semibold text-apple-dim"
            >
              {initialsOf(company)}
            </span>
          )}
        </div>
        <div className="min-w-0">
          <h3 className="text-lg md:text-xl font-semibold text-apple-text truncate">
            {company}
          </h3>
          <p className="text-sm text-apple-dim">
            {duration}
            {type && <span> · {type}</span>}
          </p>
        </div>
      </div>

      <h4 className="mt-6 text-2xl md:text-3xl apple-heading text-apple-text">
        {title}
      </h4>

      {points.length > 0 ? (
        <ul className="mt-4 space-y-2 flex-grow">
          {points.map((h) => (
            <li
              key={h}
              className="flex gap-3 text-apple-dim text-sm md:text-base leading-relaxed"
            >
              <span
                aria-hidden="true"
                className="mt-[0.6em] w-1.5 h-1.5 rounded-full bg-apple-blue shrink-0"
              />
              <span>{h}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-3 text-apple-dim text-base leading-relaxed flex-grow">
          {description}
        </p>
      )}

      <div className="flex flex-wrap gap-2 mt-6">
        {skills.map((skill) => (
          <span
            key={skill}
            className="text-xs text-apple-text/85 bg-apple-tint-b border border-apple-line rounded-full px-3 py-1"
          >
            {skill}
          </span>
        ))}
      </div>
    </article>
  );
};

export default ExperienceCard;
