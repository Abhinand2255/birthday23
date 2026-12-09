import React from "react";

export type PenguinVariant =
  | "holding-heart"
  | "birthday-cake"
  | "peeking"
  | "gift-pop"
  | "two-hearts";

interface PenguinAnimationProps {
  variant?: PenguinVariant;
  className?: string;
  size?: number;
  label?: string;
}

export const PenguinAnimation: React.FC<PenguinAnimationProps> = ({
  variant = "holding-heart",
  className = "",
  size = 140,
  label = "Cute animated penguin",
}) => {
  return (
    <div
      className={`inline-flex items-center justify-center select-none animate-penguin-waddle ${className}`}
      style={{ width: size, height: size }}
      role="img"
      aria-label={label}
    >
      <svg
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-md"
      >
        {/* Soft ground shadow */}
        <ellipse cx="100" cy="184" rx="46" ry="8" fill="#351923" fillOpacity="0.14" />

        {/* Party Hat for birthday-cake variant */}
        {variant === "birthday-cake" && (
          <g>
            <path d="M100 10 L76 48 L124 48 Z" fill="#F2B8C6" stroke="#651D32" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M84 35 L116 35" stroke="#A8324A" strokeWidth="4" strokeLinecap="round" />
            <circle cx="100" cy="10" r="7" fill="#A8324A" />
          </g>
        )}

        {/* Feet */}
        <ellipse cx="78" cy="176" rx="16" ry="8" fill="#F4A261" stroke="#351923" strokeWidth="2.5" />
        <ellipse cx="122" cy="176" rx="16" ry="8" fill="#F4A261" stroke="#351923" strokeWidth="2.5" />

        {/* Penguin outer body */}
        <path
          d="M100 38 C60 38 42 74 42 118 C42 158 64 176 100 176 C136 176 158 158 158 118 C158 74 140 38 100 38 Z"
          fill="#2D222B"
          stroke="#1E151C"
          strokeWidth="3"
        />

        {/* Flippers / Wings */}
        {variant === "gift-pop" ? (
          <>
            <path
              d="M46 95 C24 72 22 52 36 48 C48 45 55 68 56 90 Z"
              fill="#2D222B"
              stroke="#1E151C"
              strokeWidth="2.5"
            />
            <path
              d="M154 95 C176 72 178 52 164 48 C152 45 145 68 144 90 Z"
              fill="#2D222B"
              stroke="#1E151C"
              strokeWidth="2.5"
            />
          </>
        ) : (
          <>
            <path
              d="M45 98 C25 110 24 134 38 140 C48 144 54 128 54 110 Z"
              fill="#2D222B"
              stroke="#1E151C"
              strokeWidth="2.5"
            />
            <path
              d="M155 98 C175 110 176 134 162 140 C152 144 146 128 146 110 Z"
              fill="#2D222B"
              stroke="#1E151C"
              strokeWidth="2.5"
            />
          </>
        )}

        {/* White/ivory belly & heart-shaped face patch */}
        <path
          d="M100 56 C86 48 62 56 60 82 C58 104 56 128 64 148 C72 166 86 170 100 170 C114 170 128 166 136 148 C144 128 142 104 140 82 C138 56 114 48 100 56 Z"
          fill="#FFF9F5"
        />

        {/* Cozy blush scarf for peeking variant */}
        {variant === "peeking" && (
          <g>
            <path
              d="M64 102 Q100 116 136 102 L134 114 Q100 128 66 114 Z"
              fill="#A8324A"
            />
            <path
              d="M116 112 L128 134 L116 138 L108 116 Z"
              fill="#8E263C"
            />
          </g>
        )}

        {/* Eyes */}
        <circle cx="80" cy="80" r="7" fill="#1E151C" />
        <circle cx="120" cy="80" r="7" fill="#1E151C" />
        <circle cx="82.5" cy="77.5" r="2.4" fill="#FFF9F5" />
        <circle cx="122.5" cy="77.5" r="2.4" fill="#FFF9F5" />

        {/* Rosy cheeks */}
        <ellipse cx="69" cy="91" rx="8" ry="5" fill="#F2B8C6" fillOpacity="0.85" />
        <ellipse cx="131" cy="91" rx="8" ry="5" fill="#F2B8C6" fillOpacity="0.85" />

        {/* Cute beak */}
        <path
          d="M92 87 Q100 84 108 87 Q104 97 100 98 Q96 97 92 87 Z"
          fill="#F4A261"
          stroke="#351923"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Variant Accessories */}
        {variant === "holding-heart" && (
          <g transform="translate(100, 132)">
            <path
              d="M0 18 C0 18 -24 2 -24 -12 C-24 -21 -16 -27 -8 -27 C-3 -27 0 -23 0 -20 C0 -23 3 -27 8 -27 C16 -27 24 -21 24 -12 C24 2 0 18 0 18 Z"
              fill="#A8324A"
              stroke="#651D32"
              strokeWidth="2.5"
            />
            <path
              d="M-13 -16 C-16 -13 -16 -8 -14 -5"
              stroke="#FCE7EC"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </g>
        )}

        {variant === "two-hearts" && (
          <g>
            {/* Left heart */}
            <g transform="translate(76, 132) scale(0.72)">
              <path
                d="M0 18 C0 18 -24 2 -24 -12 C-24 -21 -16 -27 -8 -27 C-3 -27 0 -23 0 -20 C0 -23 3 -27 8 -27 C16 -27 24 -21 24 -12 C24 2 0 18 0 18 Z"
                fill="#A8324A"
                stroke="#651D32"
                strokeWidth="2.5"
              />
            </g>
            {/* Right heart */}
            <g transform="translate(124, 132) scale(0.72)">
              <path
                d="M0 18 C0 18 -24 2 -24 -12 C-24 -21 -16 -27 -8 -27 C-3 -27 0 -23 0 -20 C0 -23 3 -27 8 -27 C16 -27 24 -21 24 -12 C24 2 0 18 0 18 Z"
                fill="#F2B8C6"
                stroke="#A8324A"
                strokeWidth="2.5"
              />
            </g>
          </g>
        )}

        {variant === "birthday-cake" && (
          <g transform="translate(64, 114)">
            {/* Plate */}
            <ellipse cx="36" cy="40" rx="34" ry="7" fill="#FCE7EC" stroke="#651D32" strokeWidth="2" />
            {/* Cake base */}
            <rect x="10" y="16" width="52" height="24" rx="6" fill="#F2B8C6" stroke="#651D32" strokeWidth="2.2" />
            {/* Frosting wave */}
            <path
              d="M10 22 Q18 28 26 22 Q36 28 46 22 Q54 28 62 22 L62 16 Q36 12 10 16 Z"
              fill="#FFF9F5"
            />
            {/* Candles */}
            <rect x="24" y="2" width="5" height="14" rx="2" fill="#A8324A" />
            <rect x="34" y="0" width="5" height="16" rx="2" fill="#651D32" />
            <rect x="44" y="2" width="5" height="14" rx="2" fill="#A8324A" />
            {/* Flames */}
            <path d="M26.5 -6 C23 -2 24 2 26.5 2 C29 2 30 -2 26.5 -6 Z" fill="#FFB703" className="animate-candle-flicker" />
            <path d="M36.5 -8 C33 -4 34 0 36.5 0 C39 0 40 -4 36.5 -8 Z" fill="#FFB703" className="animate-candle-flicker" />
            <path d="M46.5 -6 C43 -2 44 2 46.5 2 C49 2 50 -2 46.5 -6 Z" fill="#FFB703" className="animate-candle-flicker" />
          </g>
        )}

        {variant === "gift-pop" && (
          <g>
            <path
              d="M36 28 L39 36 L47 39 L39 42 L36 50 L33 42 L25 39 L33 36 Z"
              fill="#F2B8C6"
            />
            <path
              d="M164 26 L167 34 L175 37 L167 40 L164 48 L161 40 L153 37 L161 34 Z"
              fill="#F2B8C6"
            />
          </g>
        )}
      </svg>
    </div>
  );
};
