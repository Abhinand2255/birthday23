import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Sparkles, Heart } from "lucide-react";
import { BIRTHDAY_CONFIG } from "../config/birthdayConfig";
import { ANU_SOLO_PHOTOS } from "../data/imageManifest";
import { PenguinAnimation } from "./PenguinAnimation";
import { FloatingHearts } from "./FloatingHearts";

const STICKER_ROTATIONS = [
  "-rotate-2",
  "rotate-2",
  "-rotate-1",
  "rotate-1",
  "-rotate-2",
];

const PinkBlossom: React.FC<{ className?: string }> = ({ className = "" }) => (
  <svg
    viewBox="0 0 60 60"
    fill="none"
    className={`w-10 h-10 pointer-events-none ${className}`}
    aria-hidden="true"
  >
    <circle cx="30" cy="17" r="9" fill="#F2B8C6" />
    <circle cx="42" cy="26" r="9" fill="#FCE7EC" />
    <circle cx="37" cy="40" r="9" fill="#F2B8C6" />
    <circle cx="23" cy="40" r="9" fill="#FCE7EC" />
    <circle cx="18" cy="26" r="9" fill="#F2B8C6" />
    <circle cx="30" cy="30" r="6" fill="#A8324A" />
  </svg>
);

export const AnuGallery: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const featuredAnuPhoto = ANU_SOLO_PHOTOS[0];

  return (
    <section
      id="section-anu"
      className="relative py-20 sm:py-28 px-5 sm:px-8 bg-gradient-to-b from-blush/50 via-warm-cream to-ivory overflow-hidden border-t border-soft-pink/40"
    >
      <FloatingHearts variant="light" density="low" showStars />

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-burgundy">
            {BIRTHDAY_CONFIG.anuSection.heading}
          </h2>
          <p className="mt-3 font-script text-2xl sm:text-3xl text-rose-red">
            {BIRTHDAY_CONFIG.anuSection.subtitle}
          </p>
        </motion.div>

        {/* Scrapbook Collage Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left / Center Featured Polaroid of Anu */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75 }}
            className="lg:col-span-6 flex justify-center"
          >
            <div className="relative max-w-md w-full bg-ivory rounded-2xl p-4 pb-7 shadow-polaroid border border-soft-pink/70 -rotate-1 hover:rotate-0 transition-transform duration-300">
              {/* Washi Tape */}
              <div
                className="washi-tape absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-6 rounded-sm rotate-1 z-10"
                aria-hidden="true"
              />
              {/* Pink flower stickers */}
              <PinkBlossom className="absolute -top-5 -left-5 z-20" />
              <PinkBlossom className="absolute -bottom-4 -right-4 z-20 scale-90" />

              <div className="overflow-hidden rounded-xl bg-blush/30">
                <img
                  src={featuredAnuPhoto.localPath}
                  alt={featuredAnuPhoto.alt}
                  loading="lazy"
                  className="w-full h-auto block object-contain"
                />
              </div>

              <div className="mt-4 flex items-center justify-center gap-2">
                <p className="font-script text-2xl sm:text-3xl text-burgundy text-center">
                  {featuredAnuPhoto.caption}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Playful Sticker Captions + Peeking Penguin */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            <div className="flex items-center justify-center lg:justify-start gap-3 mb-1">
              <PenguinAnimation
                variant="peeking"
                size={96}
                label="Cute penguin wearing a scarf"
              />
              <div className="rounded-2xl bg-ivory/90 px-4 py-2.5 border border-soft-pink shadow-sm">
                <p className="text-xs uppercase tracking-wider text-rose-red font-medium">
                  Official Notes on Anu
                </p>
                <p className="font-script text-xl text-burgundy">
                  Handle with extra hugs 🐧💗
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {BIRTHDAY_CONFIG.anuSection.playfulCaptions.map((caption, idx) => (
                <motion.div
                  key={caption}
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.94, y: 16 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: prefersReduced ? 0 : idx * 0.08,
                  }}
                  whileHover={prefersReduced ? undefined : { scale: 1.03, rotate: 0 }}
                  className={`relative bg-ivory rounded-xl p-4 shadow-card border border-soft-pink/70 ${
                    STICKER_ROTATIONS[idx % STICKER_ROTATIONS.length]
                  } ${
                    idx === BIRTHDAY_CONFIG.anuSection.playfulCaptions.length - 1
                      ? "sm:col-span-2"
                      : ""
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <span className="mt-0.5 w-6 h-6 rounded-full bg-blush text-rose-red flex items-center justify-center shrink-0">
                      {idx % 2 === 0 ? (
                        <Heart className="w-3.5 h-3.5 fill-rose-red" />
                      ) : (
                        <Sparkles className="w-3.5 h-3.5" />
                      )}
                    </span>
                    <p className="font-script text-xl sm:text-2xl text-burgundy leading-snug">
                      "{caption}"
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
