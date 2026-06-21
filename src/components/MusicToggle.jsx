import { useGame } from '../context/GameContext'
import { toggleMusic, initAudio, playClick } from '../utils/audio'

/** Floating music toggle button */
export default function MusicToggle() {
  const { musicOn, setMusicOn } = useGame()

  const handleToggle = () => {
    initAudio()
    playClick()
    const next = !musicOn
    toggleMusic(next)
    setMusicOn(next)
  }

  return (
    <button
      className={`music-toggle ${musicOn ? 'music-on' : ''}`}
      onClick={handleToggle}
      aria-label={musicOn ? 'Mute music' : 'Play music'}
      title={musicOn ? 'Mute music' : 'Play music'}
    >
      {musicOn ? '🔊' : '🔇'}
    </button>
  )
}
