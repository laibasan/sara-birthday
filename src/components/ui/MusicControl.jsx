import { useGame } from '../../context/GameContext'
import { toggleMusic, initAudio, playClick } from '../../utils/audio'

const THEMES = [
  { id: 'intro', label: 'Intro', icon: '🌸' },
  { id: 'training', label: 'Training', icon: '⚔️' },
  { id: 'battle', label: 'Battle', icon: '🔥' },
  { id: 'celebration', label: 'Celebration', icon: '🎉' },
]

export default function MusicControl() {
  const { musicOn, setMusicOn, musicTheme, setMusicThemeState } = useGame()

  const handleToggle = () => {
    initAudio(); playClick()
    const next = !musicOn
    toggleMusic(next, musicTheme)
    setMusicOn(next)
  }

  const handleTheme = (theme) => {
    initAudio(); playClick()
    setMusicThemeState(theme)
    if (musicOn) { toggleMusic(false); toggleMusic(true, theme) }
  }

  return (
    <div className="fixed top-4 right-4 z-[100] flex flex-col items-end gap-2">
      <button
        onClick={handleToggle}
        className={`w-11 h-11 rounded-full glass-strong flex items-center justify-center text-lg transition-all hover:scale-110 ${musicOn ? 'ring-2 ring-gold/50' : ''}`}
        aria-label={musicOn ? 'Mute' : 'Play music'}
      >
        {musicOn ? '🔊' : '🔇'}
      </button>
      {musicOn && (
        <div className="flex gap-1 glass-strong p-1.5 rounded-full">
          {THEMES.map((t) => (
            <button
              key={t.id}
              onClick={() => handleTheme(t.id)}
              className={`w-8 h-8 rounded-full text-sm transition-all ${musicTheme === t.id ? 'bg-teal/30 ring-1 ring-teal' : 'hover:bg-white/10'}`}
              title={t.label}
            >
              {t.icon}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
