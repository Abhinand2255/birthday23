import React, { useEffect, useState } from "react";
import { Heart } from "lucide-react";

const CHAPTERS = [
  { id: "section-opening", label: "Surprise" },
  { id: "section-special", label: "Brightest Star" },
  { id: "section-hero", label: "23rd Birthday" },
  { id: "section-couple", label: "Our Little World" },
  { id: "section-anu", label: "Trouble Maker" },
  { id: "section-reasons", label: "Why You're Special" },
  { id: "section-letter", label: "Love Letter" },
  { id: "section-gift", label: "Birthday Gift" },
  { id: "section-final", label: "Keep Walking" },
];

interface ScrollProgressProps {
  visible: boolean;
}

export const ScrollProgress: React.FC<ScrollProgressProps> = ({ visible }) => {
  const [progress, setProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setProgress(pct);

      let current = 0;
      CHAPTERS.forEach((ch, idx) => {
        const el = document.getElementById(ch.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.45) {
            current = idx;
          }
        }
      });
      setActiveIndex(current);
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <>
      {/* Top progress bar */}
      <div
        className="fixed top-0 left-0 right-0 z-50 h-1.5 bg-blush/70 backdrop-blur-sm"
        role="progressbar"
        aria-valuenow={Math.round(progress)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Birthday story progress"
      >
        <div
          className="h-full bg-gradient-to-r from-burgundy via-rose-red to-soft-pink transition-[width] duration-150 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Subtle floating chapter pill */}
      <div className="fixed top-3.5 left-1/2 -translate-x-1/2 z-40 pointer-events-none">
        <div className="inline-flex items-center gap-2 rounded-full bg-ivory/90 backdrop-blur-md border border-soft-pink/60 px-3.5 py-1 shadow-sm text-xs text-burgundy font-medium">
          <Heart className="w-3.5 h-3.5 fill-rose-red text-rose-red" />
          <span className="truncate max-w-[160px] sm:max-w-none">
            {CHAPTERS[activeIndex]?.label}
          </span>
          <span className="text-rose-red/70 font-normal">
            {activeIndex + 1}/{CHAPTERS.length}
          </span>
        </div>
      </div>
    </>
  );
};
