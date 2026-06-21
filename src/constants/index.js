// ============================================
// Core configuration — birthday adventure
// ============================================

export const FRIEND_NAME = 'Sara'
export const BIRTHDAY_MONTH = 5 // June (0-indexed)
export const BIRTHDAY_DAY = 27

export const STORAGE_KEY = 'demon-slayer-birthday-v2'

export const RANKS = [
  { id: 'c', label: 'C Rank', minScore: 0, color: 'text-slate-400', icon: '🥉' },
  { id: 'b', label: 'B Rank', minScore: 150, color: 'text-teal-glow', icon: '🥈' },
  { id: 'a', label: 'A Rank', minScore: 300, color: 'text-gold-glow', icon: '🥇' },
  { id: 'hashira', label: 'Hashira Rank', minScore: 500, color: 'text-crimson-glow', icon: '⚔️' },
]

export const GAMES = [
  { id: 'sword-slash', title: 'Sword Slash Trial', icon: '⚔️', description: 'Strike shadows before they vanish!', minScore: 100, chapter: 2 },
  { id: 'memory-cards', title: 'Memory Card Challenge', icon: '🃏', description: 'Match the slayer corps symbols.', minScore: 80, chapter: 2 },
  { id: 'breathing-quiz', title: 'Breathing Technique Quiz', icon: '🌊', description: 'Master the breathing forms.', minScore: 70, chapter: 3 },
  { id: 'reaction', title: 'Reaction Speed Training', icon: '⚡', description: 'Test your slayer reflexes.', minScore: 60, chapter: 3 },
  { id: 'maze-collect', title: 'Maze Adventure', icon: '🏯', description: 'Navigate the spirit maze.', minScore: 50, chapter: 4 },
]

export const CHAPTERS = [
  {
    id: 1,
    title: 'The Beginning',
    subtitle: 'A warrior awakens on a special night',
    image: '/assets/manga-chapter1.png',
    unlockRequirement: { type: 'cinematic' },
    panels: [
      { image: '/assets/manga-chapter1.png', bubble: 'On the eve of a sacred day, a new slayer opens their eyes beneath the moonlit sky...', speaker: 'Narrator' },
      { bubble: `${FRIEND_NAME}, you have been chosen. The petals fall, and destiny calls your name.`, speaker: 'Elder Spirit' },
      { bubble: 'Five trials await. Only by mastering them all can you reach the final chapter.', speaker: 'Elder Spirit' },
    ],
  },
  {
    id: 2,
    title: 'The Training Arc',
    subtitle: 'Steel your body and spirit',
    image: '/assets/manga-training.png',
    unlockRequirement: { type: 'games', count: 1 },
    panels: [
      { image: '/assets/manga-training.png', bubble: 'The training grounds glow with emerald breath. Every slash brings you closer to mastery.', speaker: 'Narrator' },
      { bubble: 'Total Concentration Breathing — feel the air flow through your blade!', speaker: 'Master' },
      { bubble: 'Two trials down this path. Your spirit grows stronger with each victory.', speaker: 'Master' },
    ],
  },
  {
    id: 3,
    title: 'The Hashira Trials',
    subtitle: 'Prove your worth among legends',
    image: '/assets/manga-training.png',
    unlockRequirement: { type: 'games', count: 3 },
    panels: [
      { bubble: 'The Hashira watch from the peaks. They test not just strength — but heart.', speaker: 'Narrator' },
      { bubble: 'Knowledge and speed — the twin pillars of a true slayer.', speaker: 'Wind Pillar' },
      { bubble: `${FRIEND_NAME}, your aura burns brighter than the lanterns below.`, speaker: 'Flame Pillar' },
    ],
  },
  {
    id: 4,
    title: 'The Final Battle',
    subtitle: 'One last trial before the gate',
    image: '/assets/hero-landscape.png',
    unlockRequirement: { type: 'games', count: 4 },
    panels: [
      { image: '/assets/hero-landscape.png', bubble: 'The spirit maze opens beneath the crimson torii. Demons lurk in every shadow.', speaker: 'Narrator' },
      { bubble: 'Collect every spirit orb. Do not let the darkness claim you.', speaker: 'Moon Spirit' },
      { bubble: 'When all five trials fall, the gate to the final chapter shall stir...', speaker: 'Moon Spirit' },
    ],
  },
  {
    id: 5,
    title: 'The Birthday Chapter',
    subtitle: 'The final chapter unlocks on June 27',
    image: '/assets/birthday-gate.png',
    unlockRequirement: { type: 'birthday', games: 5 },
    panels: [
      { image: '/assets/birthday-gate.png', bubble: 'Beyond this gate lies the truth — wishes written in starlight, meant for one soul alone.', speaker: 'Narrator' },
      { bubble: `Happy Birthday, ${FRIEND_NAME}. You completed every chapter.`, speaker: 'The Spirits' },
      { image: '/assets/celebration-scene.png', bubble: 'May your year blaze with courage, joy, and endless adventure.', speaker: 'Narrator' },
    ],
  },
]

export const BIRTHDAY_WISHES = [
  `May your path always lead toward light, ${FRIEND_NAME}.`,
  'Like the strongest breath forms, may you find power in every challenge.',
  'Your courage inspires everyone who walks beside you.',
  'May cherry blossoms bloom wherever your dreams take root.',
  'The stars align tonight — this world is brighter because you exist.',
  'Here is to a year as legendary as the greatest slayer tales.',
]

export const DEFAULT_PROGRESS = {
  totalScore: 0,
  completedGames: [],
  gameScores: {},
  readChapters: [],
  hasSeenCinematic: false,
  hasSeenStory: false,
  darkMode: true,
  musicTheme: 'intro',
}
