import { useState, useEffect } from 'react'
import './App.css'

interface Game {
  id: string
  name: string
  tagline: string
  url: string
  icon: string
  color: string
  bgGradient: string
}

const GAMES: Game[] = [
  {
    id: 'cinephile',
    name: 'Cinéphile Daily',
    tagline: 'Guess the movie from clues',
    url: 'https://cinephile.codyp.xyz',
    icon: '🎬',
    color: '#e50914',
    bgGradient: 'linear-gradient(135deg, #1a0a0a, #2d0a0a)',
  },
  {
    id: 'chromacle',
    name: 'Chromacle',
    tagline: 'Guess the color',
    url: 'https://chromacle.codyp.xyz',
    icon: '🎨',
    color: '#a855f7',
    bgGradient: 'linear-gradient(135deg, #1a0a2e, #2d0a3e)',
  },
  {
    id: 'geodle',
    name: 'Geodle',
    tagline: 'Guess the country',
    url: 'https://geodle.codyp.xyz',
    icon: '🌍',
    color: '#22c55e',
    bgGradient: 'linear-gradient(135deg, #0a1a0a, #0a2d0a)',
  },
  {
    id: 'pokedle',
    name: 'Pokédle',
    tagline: 'Guess the Pokémon',
    url: 'https://pokedle.codyp.xyz',
    icon: '⚡',
    color: '#facc15',
    bgGradient: 'linear-gradient(135deg, #1a1a0a, #2d2d0a)',
  },
  {
    id: 'flaggle',
    name: 'Flaggle',
    tagline: 'Guess the flag',
    url: 'https://flaggle.codyp.xyz',
    icon: '🏁',
    color: '#3b82f6',
    bgGradient: 'linear-gradient(135deg, #0a0a1a, #0a0a2d)',
  },
  {
    id: 'cosmole',
    name: 'Cosmole',
    tagline: 'Guess the celestial object',
    url: 'https://cosmole.codyp.xyz',
    icon: '🪐',
    color: '#f97316',
    bgGradient: 'linear-gradient(135deg, #1a0f0a, #2d1a0a)',
  },
]

function getTodayKey() {
  return new Date().toISOString().slice(0, 10)
}

function App() {
  const [completed, setCompleted] = useState<Record<string, boolean>>(() => {
    try {
      const stored = localStorage.getItem('daily-hub-completed')
      if (stored) {
        const parsed = JSON.parse(stored)
        if (parsed.date === getTodayKey()) return parsed.games
      }
    } catch {}
    return {}
  })

  useEffect(() => {
    localStorage.setItem(
      'daily-hub-completed',
      JSON.stringify({ date: getTodayKey(), games: completed })
    )
  }, [completed])

  const toggleComplete = (id: string, e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setCompleted((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const completedCount = Object.values(completed).filter(Boolean).length
  const totalGames = GAMES.length

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <div className="app">
      <div className="scanlines" />

      <header>
        <div className="logo">
          <span className="logo-icon">🕹️</span>
          <h1>The Daily Hub</h1>
        </div>
        <p className="date">{today}</p>
        <div className="progress-bar">
          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${(completedCount / totalGames) * 100}%` }}
            />
          </div>
          <span className="progress-label">
            {completedCount}/{totalGames} completed
            {completedCount === totalGames && ' 🏆'}
          </span>
        </div>
      </header>

      <main className="grid">
        {GAMES.map((game) => (
          <a
            key={game.id}
            href={game.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`card ${completed[game.id] ? 'completed' : ''}`}
            style={{
              background: game.bgGradient,
              '--accent': game.color,
            } as React.CSSProperties}
          >
            <div className="card-glow" style={{ background: game.color }} />
            <div className="card-content">
              <div className="card-header">
                <span className="card-icon">{game.icon}</span>
                <button
                  className={`check-btn ${completed[game.id] ? 'checked' : ''}`}
                  onClick={(e) => toggleComplete(game.id, e)}
                  title="Mark as completed"
                  style={{
                    borderColor: game.color,
                    background: completed[game.id] ? game.color : 'transparent',
                  }}
                >
                  {completed[game.id] ? '✓' : ''}
                </button>
              </div>
              <h2 style={{ color: game.color }}>{game.name}</h2>
              <p className="tagline">{game.tagline}</p>
              <span className="play-btn" style={{ borderColor: game.color, color: game.color }}>
                Play →
              </span>
            </div>
          </a>
        ))}
      </main>

      <footer>
        <p>
          A collection of daily challenges by{' '}
          <a href="https://codyp.xyz" target="_blank" rel="noopener noreferrer">
            Cody P.
          </a>
        </p>
      </footer>
    </div>
  )
}

export default App
