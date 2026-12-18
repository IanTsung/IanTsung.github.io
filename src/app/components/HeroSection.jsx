"use client";
import React, { useEffect } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  animate,
} from "framer-motion";
import { ArrowDownTrayIcon, ChevronDownIcon } from "@heroicons/react/24/solid";
import HeroVideo from "./HeroVideo";
import { OPEN_CHAT_EVENT } from "./chat-client";

const ROLES = [
  { title: "Back End Developer", company: "Viva Leisure" },
  { title: "AI Product Engineer", company: "Drinkinn AI" },
];

const CHAT_ENABLED = Boolean(process.env.NEXT_PUBLIC_CHAT_ENDPOINT);

const HeroSection = () => {
  const { scrollY } = useScroll();
  const scrollOpacity = useTransform(scrollY, [0, 240], [1, 0]);
  const scrollTranslateY = useTransform(scrollY, [0, 240], [0, 24]);

  const enter = useMotionValue(0);
  const hintOpacity = useTransform(
    [enter, scrollOpacity],
    ([e, s]) => e * s
  );

  useEffect(() => {
    const controls = animate(enter, 1, {
      delay: 0.9,
      duration: 0.6,
      ease: "easeOut",
    });
    return () => controls.stop();
  }, [enter]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Looping AI-generated background video */}
      <HeroVideo />

      {/* Text readability vignette — dims only around the copy, edges stay vibrant */}
      <div
        aria-hidden="true"
        className="force-light-palette pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 50% 50%, rgb(var(--apple-bg-rgb) / 0.55) 0%, rgb(var(--apple-bg-rgb) / 0.15) 70%, transparent 100%)",
        }}
      />

      {/* Subtle blue tint behind the copy */}
      <div
        aria-hidden="true"
        className="force-light-palette pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 55%, rgb(var(--apple-blue-rgb) / 0.12), transparent 70%)",
        }}
      />

      {/* Bottom fade — theme-adaptive so it blends into the next section.
          Kept mostly transparent so it doesn't overpower the video; only the
          final ~25% ramps hard to the next-section bg for a clean seam. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 z-0"
        style={{
          background:
            "linear-gradient(to bottom, transparent 0%, transparent 45%, rgb(var(--apple-bg-rgb) / 0.2) 75%, rgb(var(--apple-bg-rgb)) 100%)",
        }}
      />

      <div className="force-light-palette relative z-10 max-w-6xl mx-auto px-6 pt-32 pb-24 text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="apple-eyebrow mb-5"
        >
          Ian Cong · Canberra, Australia
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="apple-heading text-apple-text text-[40px] sm:text-6xl md:text-7xl lg:text-8xl"
        >
          Serverless backends
          <br />
          <span className="bg-gradient-to-b from-apple-text to-apple-text/60 bg-clip-text text-transparent">
            AI in production
          </span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 flex flex-col items-center gap-4"
        >
          <ul className="flex flex-col sm:flex-row items-center sm:divide-x divide-apple-line gap-2 sm:gap-0">
            {ROLES.map((r) => (
              <li key={r.company} className="sm:px-6 text-center">
                <span className="block text-lg md:text-xl text-apple-text font-medium">
                  {r.title}
                </span>
                <span className="block text-sm md:text-base text-apple-dim">
                  {r.company}
                </span>
              </li>
            ))}
          </ul>
          <span className="inline-flex items-center gap-2 rounded-full border border-apple-line bg-apple-tint-b px-4 py-1.5 text-xs md:text-sm text-apple-dim">
            <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-apple-blue" />
            AWS Certified Solutions Architect – Professional
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-wrap justify-center gap-3"
        >
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              document
                .querySelector("#projects")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="btn-primary inline-flex items-center gap-1"
          >
            See my work
            <span aria-hidden="true">›</span>
          </a>
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="/Cong_CV.pdf"
            className="btn-ghost inline-flex items-center gap-2"
          >
            Download CV
            <ArrowDownTrayIcon className="w-4 h-4" />
          </a>
        </motion.div>

        {CHAT_ENABLED && (
          <motion.button
            type="button"
            onClick={() => window.dispatchEvent(new Event(OPEN_CHAT_EVENT))}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.5 }}
            className="mt-6 text-sm md:text-base text-apple-dim hover:text-apple-text transition-colors"
          >
            Questions? Ask my AI twin <span aria-hidden="true">→</span>
          </motion.button>
        )}
      </div>

      {/* Scroll hint — sits outside the force-light-palette scope so its
          colour tracks the actual theme and stays readable over the fade. */}
      <motion.div
        style={{ opacity: hintOpacity, y: scrollTranslateY }}
        className="absolute inset-x-0 bottom-10 z-20 hidden md:flex flex-col items-center gap-2 text-apple-dim pointer-events-none"
      >
        <span className="text-xs tracking-[0.2em] uppercase">Scroll</span>
        <ChevronDownIcon className="w-4 h-4 scroll-hint" />
      </motion.div>
    </section>
  );
};

export default HeroSection;
