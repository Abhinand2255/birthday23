import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { BIRTHDAY_CONFIG } from "../config/birthdayConfig";
import { SPECIAL_PHOTO } from "../data/imageManifest";
import { FloatingHearts } from "./FloatingHearts";

const FloralCorner: React.FC<{ className?: string }> = ({ className = "" }) => (
  <svg
    viewBox="0 0 90 90"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`w-16 h-16 sm:w-20 sm:h-20 pointer-events-none ${className}`}
    aria-hidden="true"
  >
    {/* Leaves */}
    <path d="M16 42 C6 34 6 20 18 18 C22 28 22 36 16 42 Z" fill="#D48C9E" fillOpacity="0.5" />
    <path d="M44 16 C36 6 22 6 20 18 C30 22 38 22 44 16 Z" fill="#D48C9E" fillOpacity="0.5" />
    {/* Blossom petals */}
    <circle cx="24" cy="24" r="8" fill="#F2B8C6" />
    <circle cx="34" cy="18" r="6.5" fill="#FCE7EC" />
    <circle cx="18" cy="34" r="6.5" fill="#FCE7EC" />
    <circle cx="26" cy="26" r="4" fill="#A8324A" />
    {/* Tiny accent flower */}
    <circle cx="52" cy="14" r="4.5" fill="#F2B8C6" />
    <circle cx="52" cy="14" r="1.8" fill="#651D32" />
    <circle cx="14" cy="52" r="4.5" fill="#F2B8C6" />
    <circle cx="14" cy="52" r="1.8" fill="#651D32" />
  </svg>
);

export const SpecialPhoto: React.FC = () => {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="section-special"
      className="relative py-20 sm:py-28 px-5 sm:px-8 paper-texture overflow-hidden"
    >
      <FloatingHearts variant="light" density="low" showStars />

      <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative w-full max-w-lg"
        >
          {/* Decorative floral corners */}
          <FloralCorner className="absolute -top-6 -left-6 z-20" />
          <FloralCorner className="absolute -bottom-6 -right-6 z-20 rotate-180" />

          {/* Elegant Polaroid / Scrapbook Frame */}
          <div className="relative bg-ivory rounded-2xl p-4 sm:p-6 pb-8 sm:pb-10 shadow-polaroid border border-soft-pink/60">
            <div className="relative overflow-hidden rounded-xl bg-blush/40">
              <motion.img
                src={SPECIAL_PHOTO.localPath}
                alt="Anu smiling warmly"
                loading="eager"
                initial={prefersReduced ? undefined : { scale: 1 }}
                whileInView={prefersReduced ? undefined : { scale: 1.035 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 6, ease: "easeOut" }}
                className="w-full h-auto block object-contain rounded-xl"
              />
            </div>

            <div className="mt-6 text-center px-2">
              <p className="font-script text-2xl sm:text-3xl md:text-4xl text-burgundy leading-relaxed">
                {BIRTHDAY_CONFIG.specialPhoto.caption}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
