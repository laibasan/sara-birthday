import { useGame } from '../../context/GameContext'
import { playClick } from '../../utils/audio'

export default function Nav() {
  const { navigate, progress, toggleDarkMode, resetAll } = useGame()

  return (
    <nav className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[90] flex items-center gap-1 glass-strong px-3 py-2 rounded-full sm:top-4 sm:bottom-auto sm:left-4 sm:translate-x-0">
      {[
        { id: 'hub', icon: '🏯', label: 'HQ' },
        { id: 'progress', icon: '📊', label: 'Progress' },
        { id: 'chamber', icon: '🎂', label: 'Chamber' },
      ].map((item) => (
        <button
          key={item.id}
          onClick={() => { playClick(); navigate(item.id) }}
          className="px-3 py-1.5 rounded-full text-sm hover:bg-white/10 transition-colors flex items-center gap-1"
          title={item.label}
        >
          <span>{item.icon}</span>
          <span className="hidden sm:inline">{item.label}</span>
        </button>
      ))}

      <button
        onClick={toggleDarkMode}
        className="px-2 py-1.5 rounded-full hover:bg-white/10 text-sm"
        title="Toggle theme"
      >
        {progress.darkMode !== false ? '🌙' : '☀️'}
      </button>

      {progress.totalScore > 0 && (
        <span className="text-gold-glow text-xs px-2 hidden sm:inline">⚔️ {progress.totalScore}</span>
      )}

      {progress.completedGames.length > 0 && (
        <button
          onClick={() => { if (confirm('Reset all progress?')) resetAll() }}
          className="text-white/20 hover:text-white/50 text-xs px-1"
          title="Reset"
        >
          ↺
        </button>
      )}
    </nav>
  )
}
