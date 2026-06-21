// Game definitions and configuration
export const FRIEND_NAME = 'Sara'

export const GAMES = [
  {
    id: 'sword-slash',
    title: 'Sword Slash',
    icon: '⚔️',
    description: 'Strike the demons before they vanish!',
    minScore: 100,
    color: 'crimson',
  },
  {
    id: 'memory-cards',
    title: 'Memory Cards',
    icon: '🃏',
    description: 'Match the Demon Slayer characters.',
    minScore: 80,
    color: 'purple',
  },
  {
    id: 'reaction',
    title: 'Reaction Challenge',
    icon: '⚡',
    description: 'Click targets before they disappear!',
    minScore: 60,
    color: 'gold',
  },
  {
    id: 'breathing-quiz',
    title: 'Breathing Quiz',
    icon: '🌊',
    description: 'Test your Demon Slayer knowledge.',
    minScore: 70,
    color: 'teal',
  },
  {
    id: 'maze-collect',
    title: 'Spirit Maze',
    icon: '🏯',
    description: 'Collect spirits while avoiding demons.',
    minScore: 50,
    color: 'emerald',
  },
]

export const BIRTHDAY_WISHES = [
  'May your year be filled with courage as fierce as a Hashira\'s blade.',
  'Like Tanjiro\'s unwavering heart, may you always find light in darkness.',
  'Wishing you adventures as epic as the Infinity Castle!',
  'May your dreams bloom like cherry blossoms in spring.',
  'You bring warmth and joy to everyone around you — never forget that.',
  'Here\'s to another year of being absolutely legendary!',
]

export const STORAGE_KEY = 'demon-slayer-birthday-progress'

export const DEFAULT_PROGRESS = {
  totalScore: 0,
  completedGames: [],
  gameScores: {},
  wishesUnlocked: false,
  hasSeenStory: false,
}
