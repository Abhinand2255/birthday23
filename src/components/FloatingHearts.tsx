import React from "react";

interface FloatingHeartsProps {
  variant?: "dark" | "light";
  density?: "low" | "medium";
  showStars?: boolean;
  className?: string;
}

const HEARTS = [
  { left: "6%", size: 16, delay: "0s", duration: "13s", opacity: 0.45 },
  { left: "16%", size: 22, delay: "2.5s", duration: "16s", opacity: 0.35 },
  { left: "28%", size: 14, delay: "5s", duration: "12s", opacity: 0.5 },
  { left: "42%", size: 19, delay: "1.2s", duration: "15s", opacity: 0.38 },
  { left: "58%", size: 15, delay: "3.8s", duration: "14s", opacity: 0.45 },
  { left: "71%", size: 24, delay: "0.7s", duration: "17s", opacity: 0.32 },
  { left: "84%", size: 17, delay: "4.4s", duration: "13.5s", opacity: 0.48 },
  { left: "93%", size: 14, delay: "6.2s", duration: "15.5s", opacity: 0.4 },
];

const STARS = [
  { left: "10%", top: "16%", size: 12, delay: "0.4s", duration: "3.2s" },
  { left: "22%", top: "68%", size: 10, delay: "1.3s", duration: "2.8s" },
  { left: "37%", top: "24%", size: 14, delay: "0.8s", duration: "3.6s" },
  { left: "64%", top: "18%", size: 11, delay: "1.9s", duration: "3.0s" },
  { left: "78%", top: "74%", size: 13, delay: "0.2s", duration: "3.4s" },
  { left: "89%", top: "32%", size: 10, delay: "2.1s", duration: "2.9s" },
];

export const FloatingHearts: React.FC<FloatingHeartsProps> = ({
  variant = "light",
  density = "medium",
  showStars = true,
  className = "",
}) => {
  const activeHearts = density === "low" ? HEARTS.slice(0, 5) : HEARTS;
  const heartColor = variant === "dark" ? "#F2B8C6" : "#A8324A";
  const starColor = variant === "dark" ? "#FFF0E9" : "#F2B8C6";

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {activeHearts.map((h, idx) => (
        <div
          key={`heart-${idx}`}
          className="absolute -bottom-10 animate-float-up"
          style={
            {
              left: h.left,
              animationDelay: h.delay,
              "--float-duration": h.duration,
              opacity: h.opacity,
            } as React.CSSProperties
          }
        >
          <svg
            width={h.size}
            height={h.size}
            viewBox="0 0 24 24"
            fill={heartColor}
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </div>
      ))}

      {showStars &&
        STARS.map((s, idx) => (
          <div
            key={`star-${idx}`}
            className="absolute animate-twinkle"
            style={
              {
                left: s.left,
                top: s.top,
                animationDelay: s.delay,
                "--twinkle-duration": s.duration,
              } as React.CSSProperties
            }
          >
            <svg
              width={s.size}
              height={s.size}
              viewBox="0 0 24 24"
              fill={starColor}
            >
              <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
            </svg>
          </div>
        ))}
    </div>
  );
};
