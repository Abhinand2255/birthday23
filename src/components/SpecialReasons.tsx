import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
import { BIRTHDAY_CONFIG } from "../config/birthdayConfig";
import { FloatingHearts } from "./FloatingHearts";

export const SpecialReasons: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const [openedCards, setOpenedCards] = useState<Record<number, boolean>>({});

  const toggleCard = (idx: number) => {
    setOpenedCards((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <section
      id="section-reasons"
      className="relative py-20 sm:py-28 px-5 sm:px-8 cream-paper overflow-hidden"
    >
      <FloatingHearts variant="light" density="low" showStars />

      <div className="relative z-10 max-w-5xl mx-auto">
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 sm:mb-14"
        >
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-burgundy">
            {BIRTHDAY_CONFIG.reasonsSection.heading}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-rose-red/85">
            {BIRTHDAY_CONFIG.reasonsSection.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {BIRTHDAY_CONFIG.reasonsSection.reasons.map((item, idx) => {
            const isToggled = Boolean(openedCards[idx]);
            return (
              <motion.button
                key={item.title}
                type="button"
                onClick={() => toggleCard(idx)}
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 24, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: prefersReduced ? 0 : idx * 0.1 }}
                whileHover={prefersReduced ? undefined : { y: -4 }}
                whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                className={`text-left rounded-2xl p-6 border transition-all duration-300 shadow-card flex flex-col justify-between min-h-[168px] focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-red ${
                  isToggled
                    ? "bg-burgundy text-ivory border-soft-pink"
                    : "bg-ivory text-dark-text border-soft-pink/70 hover:border-rose-red/60"
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span
                    className={`w-9 h-9 rounded-full flex items-center justify-center ${
                      isToggled ? "bg-rose-red text-ivory" : "bg-blush text-rose-red"
                    }`}
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        isToggled ? "fill-ivory" : "fill-rose-red/80"
                      }`}
                    />
                  </span>
                  <span
                    className={`text-xs font-medium inline-flex items-center gap-1 ${
                      isToggled ? "text-soft-pink" : "text-rose-red/60"
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>0{idx + 1}</span>
                  </span>
                </div>

                <div>
                  <h3
                    className={`font-display text-lg sm:text-xl font-semibold leading-snug ${
                      isToggled ? "text-warm-cream" : "text-burgundy"
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`mt-2 text-xs sm:text-sm leading-relaxed transition-opacity duration-300 ${
                      isToggled ? "text-blush/95" : "text-dark-text/75"
                    }`}
                  >
                    {item.note}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
