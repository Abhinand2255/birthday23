# Happy 23rd Birthday, Anu ❤️🐧

A romantic digital love letter and interactive scrapbook website built with React, Vite, TypeScript, Tailwind CSS, Framer Motion, and Lucide icons.

## Running Locally

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
npm run preview
```

## Background Music & Local Fallback

The website plays the supplied birthday song (`BIRTHDAY_CONFIG.music.primaryUrl`) at 40% volume in a continuous loop once **"Open Your Surprise ❤️"** is clicked.

The supplied MP3 is also pre-saved locally as the automatic fallback at:

```
public/assets/music/birthday-song.mp3
```

If you ever need to replace the fallback song manually, place your `.mp3` file at `public/assets/music/birthday-song.mp3` (keeping that exact filename).

## Project Structure

- `src/config/birthdayConfig.ts` — Central configuration (names, age, quotes, section copy, music settings).
- `src/data/imageManifest.ts` — Photo manifest with local asset paths, original ImgBB source URLs, categories, captions, and display order.
- `src/components/` — Reusable sections and animated UI components (`OpeningScreen`, `SpecialPhoto`, `BirthdayHero`, `CoupleGallery`, `AnuGallery`, `SpecialReasons`, `LoveLetter`, `GiftReveal`, `FinalMemory`, `PenguinAnimation`, `FloatingHearts`, `ScrollProgress`, `MusicPlayer`).
- `public/assets/photos/` — Categorized photos (`anu/`, `couple/`, `final/`), with original untouched files preserved in `raw_assets/` and `public/assets/photos/final/final_jP63gWfQ.png`.
