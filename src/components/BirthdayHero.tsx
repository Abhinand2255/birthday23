import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Sparkles, ArrowDown } from "lucide-react";
import { BIRTHDAY_CONFIG } from "../config/birthdayConfig";
import { PenguinAnimation } from "./PenguinAnimation";
import { FloatingHearts } from "./FloatingHearts";

const BALLOONS = [
  { left: "6%", top: "14%", color: "#F2B8C6", delay: "0s", duration: "4.6s" },
  { left: "15%", top: "30%", color: "#A8324A", delay: "0.9s", duration: "5.2s" },
  { left: "84%", top: "16%", color: "#651D32", delay: "0.4s", duration: "4.8s" },
  { left: "90%", top: "34%", color: "#F2B8C6", delay: "1.3s", duration: "5.4s" },
];

const CONFETTI_DOTS = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${5 + ((i * 19) % 90)}%`,
  delay: `${(i % 6) * 0.65}s`,
  duration: `${4.2 + (i % 4) * 0.7}s`,
  color: ["#A8324A", "#F2B8C6", "#651D32", "#FFB703", "#FCE7EC"][i % 5],
}));

export const BirthdayHero: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const [celebrateBurst, setCelebrateBurst] = useState(0);

  const handleContinue = () => {
    const nextEl = document.getElementById("section-couple");
    nextEl?.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
  };

  return (
    <section
      id="section-hero"
      className="relative py-20 sm:py-28 px-5 sm:px-8 cream-paper overflow-hidden border-y border-soft-pink/40"
    >
      <FloatingHearts variant="light" density="low" showStars />

      {/* Confetti rain */}
      <div
        key={celebrateBurst}
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        {CONFETTI_DOTS.map((c) => (
          <span
            key={c.id}
            className="absolute -top-6 w-2.5 h-3.5 rounded-sm animate-confetti-fall opacity-75"
            style={
              {
                left: c.left,
                backgroundColor: c.color,
                animationDelay: c.delay,
                "--confetti-duration": c.duration,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      {/* Floating balloons */}
      <div className="pointer-events-none absolute inset-0 hidden sm:block" aria-hidden="true">
        {BALLOONS.map((b, i) => (
          <div
            key={i}
            className="absolute animate-balloon-bob opacity-85"
            style={
              {
                left: b.left,
                top: b.top,
                animationDelay: b.delay,
                "--bob-duration": b.duration,
              } as React.CSSProperties
            }
          >
            <svg width="48" height="82" viewBox="0 0 48 82" fill="none">
              <ellipse cx="24" cy="24" rx="18" ry="22" fill={b.color} />
              <ellipse cx="18" cy="16" rx="4" ry="7" fill="#FFF9F5" fillOpacity="0.4" />
              <path d="M21 46 L27 46 L24 50 Z" fill={b.color} />
              <path
                d="M24 50 Q20 62 25 70 Q28 76 23 81"
                stroke="#651D32"
                strokeOpacity="0.35"
                strokeWidth="1.3"
              />
            </svg>
          </div>
        ))}
      </div>

      <motion.div
        initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75 }}
        className="relative z-10 max-w-3xl mx-auto text-center flex flex-col items-center"
      >
        <div className="inline-flex items-center gap-2 rounded-full bg-blush px-4 py-1.5 text-xs sm:text-sm font-medium text-burgundy border border-soft-pink mb-5">
          <Sparkles className="w-4 h-4 text-rose-red" />
          <span>Chapter 23 • {BIRTHDAY_CONFIG.girlfriendName}</span>
        </div>

        <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-burgundy leading-tight">
          {BIRTHDAY_CONFIG.hero.heading}
        </h2>

        <p className="mt-3 font-script text-2xl sm:text-3xl text-rose-red">
          {BIRTHDAY_CONFIG.hero.subtitle}
        </p>

        {/* Penguin with Birthday Cake */}
        <div
          className="my-7 cursor-pointer"
          onClick={() => setCelebrateBurst((n) => n + 1)}
          title="Tap for extra birthday confetti!"
        >
          <PenguinAnimation
            variant="birthday-cake"
            size={165}
            label="Cute penguin holding a birthday cake with flickering candles"
          />
        </div>

        {/* Birthday Card */}
        <motion.div
          whileHover={prefersReduced ? undefined : { y: -4 }}
          className="w-full max-w-xl rounded-3xl bg-ivory p-7 sm:p-9 shadow-card border-2 border-soft-pink/70 relative"
        >
          {/* Decorative animated "23" candles header */}
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="flex items-end gap-1.5">
              {[0, 1, 2].map((candle) => (
                <div key={candle} className="flex flex-col items-center">
                  <span className="w-2 h-3 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.9)] animate-candle-flicker" />
                  <span className="w-1.5 h-5 rounded-sm bg-rose-red mt-0.5" />
                </div>
              ))}
            </div>
            <span className="font-display text-xl sm:text-2xl font-semibold text-burgundy">
              {BIRTHDAY_CONFIG.hero.cardTitle}
            </span>
          </div>

          <p className="text-dark-text/85 text-sm sm:text-base leading-relaxed">
            {BIRTHDAY_CONFIG.hero.cardMessage}
          </p>

          <p className="mt-4 font-script text-xl text-rose-red">
            Make a wish, my Anu ✨
          </p>
        </motion.div>

        <motion.button
          type="button"
          onClick={handleContinue}
          whileHover={prefersReduced ? undefined : { scale: 1.04 }}
          whileTap={prefersReduced ? undefined : { scale: 0.97 }}
          className="mt-9 inline-flex items-center gap-2 rounded-full bg-burgundy hover:bg-rose-red text-ivory font-medium text-base px-8 py-4 shadow-lg transition-colors min-h-[52px]"
        >
          <span>{BIRTHDAY_CONFIG.hero.buttonLabel}</span>
          <ArrowDown className="w-4 h-4" />
        </motion.button>
      </motion.div>
    </section>
  );
};
