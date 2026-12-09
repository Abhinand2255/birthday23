import { useEffect, useRef, useState } from "react";
import { BIRTHDAY_CONFIG } from "./config/birthdayConfig";
import { OpeningScreen } from "./components/OpeningScreen";
import { SpecialPhoto } from "./components/SpecialPhoto";
import { BirthdayHero } from "./components/BirthdayHero";
import { CoupleGallery } from "./components/CoupleGallery";
import { AnuGallery } from "./components/AnuGallery";
import { SpecialReasons } from "./components/SpecialReasons";
import { LoveLetter } from "./components/LoveLetter";
import { GiftReveal } from "./components/GiftReveal";
import { FinalMemory } from "./components/FinalMemory";
import { MusicPlayer } from "./components/MusicPlayer";
import { ScrollProgress } from "./components/ScrollProgress";

export function App() {
  const [hasOpened, setHasOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const usingFallbackRef = useRef(false);
  const wantsPlayRef = useRef(false);

  // Initialize persistent single Audio instance once
  useEffect(() => {
    const audio = new Audio(BIRTHDAY_CONFIG.music.primaryUrl);
    audio.loop = true;
    audio.volume = BIRTHDAY_CONFIG.music.defaultVolume;
    audio.preload = "auto";

    const handleError = () => {
      if (!usingFallbackRef.current) {
        usingFallbackRef.current = true;
        console.error(
          `[BirthdayMusic] Remote audio failed to load (${BIRTHDAY_CONFIG.music.primaryUrl}). Switching to local fallback at public/assets/music/birthday-song.mp3.`
        );
        audio.src = BIRTHDAY_CONFIG.music.fallbackUrl;
        audio.load();
        if (wantsPlayRef.current) {
          void audio.play().catch((err) => {
            console.error(
              "[BirthdayMusic] Fallback audio playback failed. Place the supplied MP3 at public/assets/music/birthday-song.mp3.",
              err
            );
          });
        }
      } else {
        console.error(
          `[BirthdayMusic] Both remote audio and local fallback (${BIRTHDAY_CONFIG.music.fallbackUrl}) failed to load. Please place the supplied MP3 file at public/assets/music/birthday-song.mp3.`
        );
      }
    };

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    audio.addEventListener("error", handleError);
    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);
    audioRef.current = audio;

    return () => {
      audio.removeEventListener("error", handleError);
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const startMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    wantsPlayRef.current = true;
    try {
      audio.volume = BIRTHDAY_CONFIG.music.defaultVolume;
      await audio.play();
      setIsPlaying(true);
    } catch (err) {
      if (!usingFallbackRef.current) {
        usingFallbackRef.current = true;
        console.error(
          `[BirthdayMusic] Remote audio playback failed (${BIRTHDAY_CONFIG.music.primaryUrl}). Trying local fallback at public/assets/music/birthday-song.mp3.`,
          err
        );
        audio.src = BIRTHDAY_CONFIG.music.fallbackUrl;
        audio.load();
        try {
          await audio.play();
          setIsPlaying(true);
          return;
        } catch (fallbackErr) {
          console.error(
            "[BirthdayMusic] Fallback audio playback failed. Ensure the MP3 is at public/assets/music/birthday-song.mp3.",
            fallbackErr
          );
        }
      } else {
        console.error(
          "[BirthdayMusic] Playback could not start automatically. Ensure the audio file is reachable or placed at public/assets/music/birthday-song.mp3.",
          err
        );
      }
      setIsPlaying(false);
    }
  };

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      await startMusic();
    } else {
      wantsPlayRef.current = false;
      audio.pause();
      setIsPlaying(false);
    }
  };

  const handleOpenSurprise = () => {
    setHasOpened(true);
    void startMusic();

    // Smoothly transition to Section 2 after envelope opening beat
    window.setTimeout(() => {
      const nextSection = document.getElementById("section-special");
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      nextSection?.scrollIntoView({
        behavior: prefersReduced ? "auto" : "smooth",
      });
    }, 680);
  };

  return (
    <div className="min-h-screen w-full bg-ivory text-dark-text relative">
      <ScrollProgress visible={hasOpened} />

      <main>
        <OpeningScreen onOpen={handleOpenSurprise} isOpened={hasOpened} />
        <SpecialPhoto />
        <BirthdayHero />
        <CoupleGallery />
        <AnuGallery />
        <SpecialReasons />
        <LoveLetter />
        <GiftReveal />
        <FinalMemory />
      </main>

      <MusicPlayer
        isPlaying={isPlaying}
        hasStarted={hasOpened}
        onToggle={() => void toggleMusic()}
      />
    </div>
  );
}

export default App;
