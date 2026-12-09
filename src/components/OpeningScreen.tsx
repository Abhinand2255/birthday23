import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { BIRTHDAY_CONFIG } from "../config/birthdayConfig";
import { FloatingHearts } from "./FloatingHearts";
import { PenguinAnimation } from "./PenguinAnimation";

interface OpeningScreenProps {
  onOpen: () => void;
  isOpened: boolean;
}

const BURST_PIECES = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  angle: (i / 24) * Math.PI * 2,
  distance: 90 + (i % 4) * 35,
  color: ["#F2B8C6", "#FCE7EC", "#FFF0E9", "#A8324A", "#FFD166"][i % 5],
  isHeart: i % 3 === 0,
}));

export const OpeningScreen: React.FC<OpeningScreenProps> = ({
  onOpen,
  isOpened,
}) => {
  const [openingAnim, setOpeningAnim] = useState(false);
  const prefersReduced = useReducedMotion();

  const handleClick = () => {
    if (openingAnim) return;
    setOpeningAnim(true);
    onOpen();
  };

  return (
    <section
      id="section-opening"
      className="relative min-h-screen w-full bg-gradient-to-b from-burgundy via-[#58172B] to-[#4A1223] text-ivory flex flex-col items-center justify-center px-5 py-12 overflow-hidden"
    >
      <FloatingHearts variant="dark" density="medium" showStars />

      {/* Soft radial glow */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(242,184,198,0.14)_0%,transparent_65%)]"
        aria-hidden="true"
      />

      <motion.div
        initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="relative z-10 max-w-xl w-full flex flex-col items-center text-center"
      >
        {/* Penguin holding a heart */}
        <motion.div
          initial={prefersReduced ? false : { scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mb-3"
        >
          <PenguinAnimation
            variant="holding-heart"
            size={132}
            label="A cute penguin holding a heart for Anu"
          />
        </motion.div>

        {/* Opening headline */}
        <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight leading-snug text-warm-cream mb-16 sm:mb-20 drop-shadow-sm">
          {BIRTHDAY_CONFIG.opening.title}
        </h1>

        {/* Closed / Opening Animated Envelope */}
        <div className="relative mb-9 flex items-center justify-center">
          {/* Burst confetti & hearts on click */}
          <AnimatePresence>
            {openingAnim && !prefersReduced && (
              <div
                className="pointer-events-none absolute inset-0 flex items-center justify-center"
                aria-hidden="true"
              >
                {BURST_PIECES.map((p) => (
                  <motion.span
                    key={p.id}
                    initial={{ x: 0, y: 0, scale: 0.4, opacity: 1 }}
                    animate={{
                      x: Math.cos(p.angle) * p.distance,
                      y: Math.sin(p.angle) * p.distance - 20,
                      scale: 1,
                      opacity: 0,
                      rotate: 220,
                    }}
                    transition={{ duration: 1.15, ease: "easeOut" }}
                    className="absolute block"
                  >
                    {p.isHeart ? (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill={p.color}>
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                      </svg>
                    ) : (
                      <span
                        className="block w-2.5 h-2.5 rounded-sm"
                        style={{ backgroundColor: p.color }}
                      />
                    )}
                  </motion.span>
                ))}
              </div>
            )}
          </AnimatePresence>

          <button
            type="button"
            onClick={handleClick}
            aria-label="Open surprise envelope"
            className="group relative focus:outline-none"
          >
            <div className="relative w-56 h-36 sm:w-64 sm:h-40">
              {/* Envelope back */}
              <div className="absolute inset-0 rounded-xl bg-warm-cream shadow-2xl border border-soft-pink/70 overflow-hidden" />

              {/* Rising mini note inside */}
              <motion.div
                initial={{ y: 12, opacity: 0.7 }}
                animate={
                  openingAnim
                    ? { y: -28, opacity: 1 }
                    : { y: 10, opacity: 0.7 }
                }
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="absolute left-4 right-4 top-3 h-24 rounded-lg bg-ivory border border-soft-pink/50 shadow-sm flex flex-col items-center justify-center px-3"
              >
                <span className="font-script text-xl text-rose-red">
                  For my Anu ❤️
                </span>
                <span className="text-[11px] text-dark-text/70 mt-0.5">
                  Happy 23rd Birthday
                </span>
              </motion.div>

              {/* Envelope bottom pocket folds */}
              <svg
                viewBox="0 0 256 160"
                className="absolute inset-0 w-full h-full pointer-events-none"
                fill="none"
              >
                <path
                  d="M0 16 L128 96 L256 16 L256 160 L0 160 Z"
                  fill="#FCE7EC"
                />
                <path
                  d="M0 160 L128 84 L256 160 Z"
                  fill="#FFF0E9"
                  stroke="#F2B8C6"
                  strokeWidth="1.5"
                />
              </svg>

              {/* Animated top flap */}
              <motion.div
                style={{ transformOrigin: "top center" }}
                animate={
                  openingAnim
                    ? { rotateX: 165, opacity: 0.9 }
                    : { rotateX: 0, opacity: 1 }
                }
                transition={{ duration: 0.55, ease: "easeInOut" }}
                className="absolute inset-x-0 top-0 pointer-events-none"
              >
                <svg viewBox="0 0 256 96" className="w-full h-auto drop-shadow-sm">
                  <path
                    d="M0 0 L256 0 L128 90 Z"
                    fill="#F2B8C6"
                    stroke="#A8324A"
                    strokeOpacity="0.25"
                    strokeWidth="1.5"
                  />
                </svg>
              </motion.div>

              {/* Wax heart seal */}
              <motion.div
                animate={openingAnim ? { scale: 0, opacity: 0 } : { scale: 1, opacity: 1 }}
                transition={{ duration: 0.25 }}
                className="absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-rose-red shadow-md flex items-center justify-center border-2 border-warm-cream group-hover:scale-110 transition-transform"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="#FFF9F5">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              </motion.div>
            </div>
          </button>
        </div>

        {/* Main CTA Button */}
        <motion.button
          type="button"
          onClick={handleClick}
          whileHover={prefersReduced ? undefined : { scale: 1.04 }}
          whileTap={prefersReduced ? undefined : { scale: 0.97 }}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-rose-red to-[#B93A54] hover:from-[#B93A54] hover:to-rose-red text-ivory font-medium text-base sm:text-lg px-8 py-4 shadow-xl shadow-black/25 border border-soft-pink/50 transition-colors cursor-pointer min-h-[52px]"
        >
          <span>{BIRTHDAY_CONFIG.opening.buttonLabel}</span>
        </motion.button>

        {isOpened && (
          <p className="mt-4 text-xs text-soft-pink/80">
            Scroll down to continue your surprise ↓
          </p>
        )}
      </motion.div>
    </section>
  );
};
