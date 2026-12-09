import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Heart, X } from "lucide-react";
import { BIRTHDAY_CONFIG } from "../config/birthdayConfig";
import { COUPLE_PHOTOS, PhotoManifestItem } from "../data/imageManifest";

export const CoupleGallery: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoManifestItem | null>(
    null
  );

  return (
    <section
      id="section-couple"
      className="relative py-20 sm:py-28 px-4 sm:px-8 paper-texture overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 sm:mb-16"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-blush px-4 py-1.5 text-xs sm:text-sm font-medium text-burgundy border border-soft-pink mb-4">
            <Heart className="w-3.5 h-3.5 fill-rose-red text-rose-red" />
            <span>Us Together</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-burgundy">
            {BIRTHDAY_CONFIG.coupleSection.heading}
          </h2>
          <p className="mt-3 font-script text-2xl sm:text-3xl text-rose-red">
            {BIRTHDAY_CONFIG.coupleSection.subtitle}
          </p>
        </motion.div>

        {/* Responsive Masonry Scrapbook Layout (preserves original aspect ratios without cropping) */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 sm:gap-7 space-y-6 sm:space-y-7">
          {COUPLE_PHOTOS.map((photo, idx) => (
            <motion.figure
              key={photo.id}
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.6,
                delay: prefersReduced ? 0 : (idx % 3) * 0.08,
              }}
              onClick={() => setSelectedPhoto(photo)}
              className={`break-inside-avoid group relative cursor-pointer bg-ivory rounded-xl p-3 sm:p-3.5 pb-5 shadow-polaroid hover:shadow-polaroid-hover border border-soft-pink/55 transition-all duration-300 ${
                photo.tiltClass ?? ""
              } hover:rotate-0 hover:-translate-y-1`}
            >
              {/* Washi tape accent */}
              <div
                className="washi-tape absolute -top-2.5 left-1/2 -translate-x-1/2 w-20 h-5 rounded-sm -rotate-2 opacity-90 pointer-events-none z-10"
                aria-hidden="true"
              />

              <div className="overflow-hidden rounded-lg bg-blush/30">
                <img
                  src={photo.localPath}
                  alt={photo.alt}
                  loading="lazy"
                  className="w-full h-auto block object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>

              <figcaption className="mt-3.5 px-1 flex items-center justify-between gap-2">
                <span className="font-script text-xl sm:text-2xl text-burgundy leading-snug">
                  {photo.caption}
                </span>
                <Heart className="w-4 h-4 shrink-0 text-rose-red/50 group-hover:fill-rose-red group-hover:text-rose-red transition-colors" />
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>

      {/* Gentle Lightbox Modal on Tap */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-50 bg-dark-text/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={prefersReduced ? { opacity: 0 } : { scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full bg-ivory rounded-2xl p-3 sm:p-5 pb-6 shadow-2xl border border-soft-pink"
            >
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                aria-label="Close photo preview"
                className="absolute -top-3 -right-3 w-10 h-10 rounded-full bg-burgundy text-ivory flex items-center justify-center shadow-lg hover:bg-rose-red transition-colors z-10"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={selectedPhoto.localPath}
                alt={selectedPhoto.alt}
                className="w-full max-h-[75vh] object-contain rounded-xl bg-blush/20"
              />
              <p className="mt-4 text-center font-script text-2xl sm:text-3xl text-burgundy">
                {selectedPhoto.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
