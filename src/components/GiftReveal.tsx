import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowDown, Gift } from "lucide-react";
import { BIRTHDAY_CONFIG } from "../config/birthdayConfig";
import { PenguinAnimation } from "./PenguinAnimation";
import { FloatingHearts } from "./FloatingHearts";

const GIFT_BURST = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  x: Math.cos((i / 28) * Math.PI * 2) * (80 + (i % 5) * 30),
  y: Math.sin((i / 28) * Math.PI * 2) * (70 + (i % 4) * 28) - 40,
  color: ["#A8324A", "#F2B8C6", "#651D32", "#FFB703", "#FCE7EC"][i % 5],
  size: 7 + (i % 3) * 3,
}));

export const GiftReveal: React.FC = () => {
  const [unwrapped, setUnwrapped] = useState(false);
  const prefersReduced = useReducedMotion();

  const handleContinue = () => {
    const finalEl = document.getElementById("section-final");
    finalEl?.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
  };

  return (
    <section
      id="section-gift"
      className="relative py-20 sm:py-28 px-5 sm:px-8 bg-gradient-to-b from-blush/60 via-warm-cream to-blush/80 overflow-hidden border-t border-soft-pink/50"
    >
      <FloatingHearts variant="light" density="low" showStars />

      <div className="relative z-10 max-w-2xl mx-auto text-center flex flex-col items-center">
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-burgundy">
            {BIRTHDAY_CONFIG.giftSection.heading}
          </h2>
          {!unwrapped && (
            <p className="mt-3 text-sm sm:text-base text-rose-red/85">
              {BIRTHDAY_CONFIG.giftSection.prompt}
            </p>
          )}
        </motion.div>

        <div className="relative mt-10 flex flex-col items-center w-full">
          {/* Confetti Burst */}
          <AnimatePresence>
            {unwrapped && !prefersReduced && (
              <div
                className="pointer-events-none absolute top-16 left-1/2 -translate-x-1/2 z-20"
                aria-hidden="true"
              >
                {GIFT_BURST.map((p) => (
                  <motion.span
                    key={p.id}
                    initial={{ x: 0, y: 0, scale: 0.3, opacity: 1 }}
                    animate={{
                      x: p.x,
                      y: p.y,
                      scale: 1,
                      opacity: 0,
                      rotate: 300,
                    }}
                    transition={{ duration: 1.3, ease: "easeOut" }}
                    className="absolute block rounded-sm"
                    style={{
                      width: p.size,
                      height: p.size,
                      backgroundColor: p.color,
                    }}
                  />
                ))}
              </div>
            )}
          </AnimatePresence>

          {/* Interactive Gift Box */}
          {!unwrapped ? (
            <motion.button
              type="button"
              onClick={() => setUnwrapped(true)}
              whileHover={prefersReduced ? undefined : { scale: 1.05, rotate: [-1.5, 1.5, 0] }}
              whileTap={prefersReduced ? undefined : { scale: 0.95 }}
              aria-label="Open birthday gift box"
              className="group relative flex flex-col items-center focus:outline-none cursor-pointer"
            >
              <div className="relative w-44 h-44 sm:w-52 sm:h-52 flex items-center justify-center">
                {/* Lid */}
                <motion.div
                  animate={prefersReduced ? undefined : { y: [0, -5, 0] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-6 inset-x-2 h-11 bg-rose-red rounded-xl shadow-md border-2 border-burgundy z-10 flex items-center justify-center"
                >
                  {/* Bow */}
                  <div className="absolute -top-6 flex items-center justify-center">
                    <span className="w-8 h-6 rounded-full border-4 border-burgundy bg-soft-pink -rotate-12" />
                    <span className="w-4 h-4 rounded-full bg-burgundy -mx-1.5 z-10" />
                    <span className="w-8 h-6 rounded-full border-4 border-burgundy bg-soft-pink rotate-12" />
                  </div>
                  <div className="w-7 h-full bg-soft-pink/90" />
                </motion.div>

                {/* Box body */}
                <div className="absolute top-16 inset-x-5 bottom-4 bg-burgundy rounded-b-2xl shadow-xl border-2 border-burgundy flex items-center justify-center overflow-hidden">
                  <div className="w-7 h-full bg-soft-pink/90" />
                  <div className="absolute inset-x-0 h-6 bg-soft-pink/80" />
                </div>
              </div>

              <span className="mt-3 inline-flex items-center gap-2 rounded-full bg-burgundy text-ivory px-6 py-3 text-sm font-medium shadow-md group-hover:bg-rose-red transition-colors min-h-[46px]">
                <Gift className="w-4 h-4" />
                <span>Unwrap Gift</span>
              </span>
            </motion.button>
          ) : (
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.85, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 220, damping: 18 }}
              className="w-full max-w-xl bg-ivory rounded-3xl p-7 sm:p-10 shadow-polaroid border-2 border-soft-pink flex flex-col items-center"
            >
              <PenguinAnimation
                variant="gift-pop"
                size={150}
                label="Joyful penguin popping out of your birthday gift"
              />

              <p className="mt-4 font-script text-2xl sm:text-3xl text-burgundy leading-relaxed">
                {BIRTHDAY_CONFIG.giftSection.revealMessage}
              </p>

              <motion.button
                type="button"
                onClick={handleContinue}
                whileHover={prefersReduced ? undefined : { scale: 1.04 }}
                whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-rose-red hover:bg-burgundy text-ivory font-medium text-base px-8 py-3.5 shadow-lg transition-colors min-h-[48px]"
              >
                <span>{BIRTHDAY_CONFIG.giftSection.continueLabel}</span>
                <ArrowDown className="w-4 h-4" />
              </motion.button>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};
