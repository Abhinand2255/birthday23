import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { BIRTHDAY_CONFIG } from "../config/birthdayConfig";
import { FINAL_PHOTOS } from "../data/imageManifest";
import { FloatingHearts } from "./FloatingHearts";
import { PenguinAnimation } from "./PenguinAnimation";

export const FinalMemory: React.FC = () => {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="section-final"
      className="relative min-h-screen w-full bg-gradient-to-b from-[#3B101E] via-burgundy to-[#1B070E] text-ivory py-20 sm:py-28 px-5 sm:px-8 overflow-hidden flex flex-col items-center justify-center"
    >
      <FloatingHearts variant="dark" density="medium" showStars />

      <div className="relative z-10 max-w-4xl w-full mx-auto flex flex-col items-center text-center">
        {/* Prelude: Walking together from behind (Section 4 matched photo) */}
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mb-10 flex flex-col items-center"
        >
          <div className="w-48 sm:w-56 bg-ivory/95 p-2 pb-4 rounded-xl shadow-xl border border-soft-pink/50 -rotate-2">
            <img
              src={FINAL_PHOTOS.walkingMemory.localPath}
              alt={FINAL_PHOTOS.walkingMemory.alt}
              loading="lazy"
              className="w-full h-auto block rounded-lg object-contain"
            />
            <p className="mt-2 font-script text-lg text-burgundy">
              {FINAL_PHOTOS.walkingMemory.caption}
            </p>
          </div>
        </motion.div>

        {/* First line */}
        <motion.h2
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
          className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-warm-cream mb-8"
        >
          {BIRTHDAY_CONFIG.finalSection.walkLine}
        </motion.h2>

        {/* Main Final Photograph (enhanced natural warm finish, no cropping) */}
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.95, ease: "easeOut" }}
          className="relative w-full max-w-3xl rounded-2xl p-2.5 sm:p-3.5 bg-gradient-to-br from-soft-pink/35 via-warm-cream/20 to-rose-red/35 shadow-[0_24px_60px_rgba(0,0,0,0.45)] border border-soft-pink/40"
        >
          <div className="relative overflow-hidden rounded-xl">
            <img
              src={FINAL_PHOTOS.mainFinal.localPath}
              alt={FINAL_PHOTOS.mainFinal.alt}
              className="w-full h-auto block object-contain rounded-xl"
            />
            {/* Subtle warm romantic edge vignette */}
            <div
              className="pointer-events-none absolute inset-0 rounded-xl shadow-[inset_0_0_48px_rgba(27,7,14,0.35)]"
              aria-hidden="true"
            />
          </div>
        </motion.div>

        {/* Promise line */}
        <motion.p
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="mt-10 max-w-2xl font-display italic text-xl sm:text-2xl text-blush/95 leading-relaxed"
        >
          {BIRTHDAY_CONFIG.finalSection.promiseLine}
        </motion.p>

        {/* Penguin holding two hearts + final birthday wishes */}
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, delay: 0.25 }}
          className="mt-10 flex flex-col items-center"
        >
          <PenguinAnimation
            variant="two-hearts"
            size={130}
            label="Cute penguin holding two hearts"
          />

          <p className="mt-4 font-script text-4xl sm:text-5xl text-warm-cream">
            {BIRTHDAY_CONFIG.finalSection.closingLine}
          </p>
          <p className="mt-3 font-script text-3xl sm:text-4xl text-soft-pink">
            {BIRTHDAY_CONFIG.finalSection.loveLine}
          </p>

          <p className="mt-10 text-xs tracking-widest uppercase text-soft-pink/60">
            {BIRTHDAY_CONFIG.tagline}
          </p>
        </motion.div>
      </div>

      {/* Gentle bottom fade into final floating hearts */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#120409] to-transparent"
        aria-hidden="true"
      />
    </section>
  );
};
