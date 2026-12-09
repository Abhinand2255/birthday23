import React from "react";
import { Music, VolumeX } from "lucide-react";

interface MusicPlayerProps {
  isPlaying: boolean;
  hasStarted: boolean;
  onToggle: () => void;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({
  isPlaying,
  hasStarted,
  onToggle,
}) => {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2">
      <button
        type="button"
        onClick={onToggle}
        aria-label={isPlaying ? "Pause background music" : "Play background music"}
        title={isPlaying ? "Pause music" : "Play music"}
        className={`group relative flex items-center justify-center w-12 h-12 sm:w-13 sm:h-13 rounded-full shadow-lg border transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-soft-pink ${
          isPlaying
            ? "bg-burgundy text-ivory border-soft-pink/70 hover:bg-rose-red"
            : "bg-ivory/95 text-burgundy border-soft-pink hover:bg-blush"
        }`}
      >
        {isPlaying && (
          <span
            className="absolute inset-0 rounded-full border-2 border-soft-pink/60 animate-ping opacity-40 pointer-events-none"
            aria-hidden="true"
          />
        )}
        {isPlaying ? (
          <Music className="w-5 h-5" />
        ) : (
          <VolumeX className="w-5 h-5" />
        )}
        {!hasStarted && !isPlaying && (
          <span className="sr-only">Music paused</span>
        )}
      </button>
    </div>
  );
};
