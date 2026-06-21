# Happy Birthday — Demon Slayer Trials ⚔️

A magical, anime-inspired birthday adventure website. Complete five trials to unlock special birthday wishes!

## Features

- **Welcome & Story** — Dramatic landing page with sakura petals, particles, and breathing animations
- **5 Mini-Games:**
  - ⚔️ Sword Slash — Click moving demons
  - 🃏 Memory Cards — Match Demon Slayer characters
  - ⚡ Reaction Challenge — Three difficulty levels
  - 🌊 Breathing Quiz — Anime trivia
  - 🏯 Spirit Maze — Keyboard-controlled collection game
- **Progress System** — Scores saved to localStorage
- **Birthday Wishes** — Unlocked after completing all trials
- **Audio** — Procedural background music and sound effects (no external files needed)
- **Fully Responsive** — Mobile, tablet, and desktop

## Customize

Edit `src/constants/games.js` to change:
- `FRIEND_NAME` — Your friend's name
- `BIRTHDAY_WISHES` — Personal birthday messages

## Run Locally

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Build for Production

```bash
npm run build
npm run preview
```

## Tech Stack

- React 18 + Vite
- CSS animations (no external animation libraries)
- Web Audio API for sound
- localStorage for progress persistence
