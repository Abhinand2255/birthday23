import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { MailOpen, Heart } from "lucide-react";
import { BIRTHDAY_CONFIG } from "../config/birthdayConfig";
import { FloatingHearts } from "./FloatingHearts";

export const LoveLetter: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="section-letter"
      className="relative py-20 sm:py-28 px-5 sm:px-8 paper-texture overflow-hidden"
    >
      <FloatingHearts variant="light" density="medium" showStars />

      <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-10"
        >
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-burgundy">
            {BIRTHDAY_CONFIG.letterSection.heading}
          </h2>
        </motion.div>

        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.div
              key="closed-letter"
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.45 }}
              className="w-full max-w-md flex flex-col items-center bg-warm-cream rounded-3xl p-8 sm:p-10 shadow-card border border-soft-pink/70 text-center"
            >
              {/* Small animated envelope */}
              <motion.div
                animate={prefersReduced ? undefined : { y: [0, -6, 0] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                className="mb-6"
              >
                <div className="relative w-40 h-28 rounded-xl bg-ivory border-2 border-soft-pink shadow-md flex items-center justify-center overflow-hidden">
                  <svg viewBox="0 0 160 112" className="w-full h-full">
                    <path d="M0 0 L80 58 L160 0 Z" fill="#F2B8C6" />
                    <path d="M0 112 L80 54 L160 112 Z" fill="#FCE7EC" />
                  </svg>
                  <div className="absolute w-9 h-9 rounded-full bg-rose-red flex items-center justify-center shadow border border-ivory">
                    <Heart className="w-4 h-4 text-ivory fill-ivory" />
                  </div>
                </div>
              </motion.div>

              <p className="font-script text-2xl text-burgundy mb-6">
                A handwritten note waiting just for you...
              </p>

              <motion.button
                type="button"
                onClick={() => setIsOpen(true)}
                whileHover={prefersReduced ? undefined : { scale: 1.04 }}
                whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                className="inline-flex items-center gap-2 rounded-full bg-burgundy hover:bg-rose-red text-ivory font-medium text-base px-8 py-4 shadow-lg transition-colors min-h-[52px]"
              >
                <MailOpen className="w-5 h-5" />
                <span>{BIRTHDAY_CONFIG.letterSection.buttonLabel}</span>
              </motion.button>
            </motion.div>
          ) : (
            <motion.article
              key="open-letter"
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 30, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="relative w-full max-w-2xl ruled-letter-paper rounded-2xl shadow-polaroid border border-soft-pink/80 p-7 sm:p-12 text-dark-text"
            >
              {/* Decorative top heart wax seal */}
              <div className="flex items-center justify-between border-b border-soft-pink/50 pb-4 mb-6">
                <span className="font-script text-2xl sm:text-3xl text-rose-red">
                  Dear {BIRTHDAY_CONFIG.nickname},
                </span>
                <span className="w-10 h-10 rounded-full bg-rose-red/10 border border-rose-red/30 flex items-center justify-center">
                  <Heart className="w-5 h-5 text-rose-red fill-rose-red" />
                </span>
              </div>

              <motion.p
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.2 }}
                className="font-script text-2xl sm:text-3xl md:text-[32px] leading-[1.65] text-burgundy"
              >
                {BIRTHDAY_CONFIG.letterSection.exactQuote}
              </motion.p>

              <motion.div
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.5 }}
                className="mt-8 pt-4 flex items-center justify-between"
              >
                <span className="text-xs uppercase tracking-widest text-rose-red/70">
                  {BIRTHDAY_CONFIG.girlfriendName} • {BIRTHDAY_CONFIG.age}
                </span>
                <span className="font-script text-2xl text-rose-red">
                  {BIRTHDAY_CONFIG.letterSection.signature}
                </span>
              </motion.div>
            </motion.article>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
