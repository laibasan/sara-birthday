# Happy Birthday Sara — Demon Slayer Trials ⚔️

Premium interactive birthday adventure: manga chapters, mini-games, June 27 unlock, and celebration.

**Live site:** https://laibasan.github.io/sara-birthday/

## Features

- **Opening cinematic** with sword slash animation
- **5 Manga chapters** with panels and speech bubbles
- **5 Mini-games** with C / B / A / Hashira ranks
- **June 27 birthday lock** — wishes unlock on local date
- **Countdown timer** to the final chapter
- **PWA** — installable on mobile
- **4 music themes** — intro, training, battle, celebration
- **Dark mode**, sakura petals, lanterns, fireworks
- **Progress saved** in localStorage

## Customize

Edit `src/constants/index.js`:
- `FRIEND_NAME`
- `BIRTHDAY_DAY` / `BIRTHDAY_MONTH`
- `BIRTHDAY_WISHES`

## Develop

```bash
npm install
npm run dev
```

## Deploy

Push to `main` — GitHub Actions deploys to Pages automatically.

```bash
git add .
git commit -m "Update site"
git push
```

## Stack

React 18 · Vite 6 · Tailwind CSS · Framer Motion · PWA
