import { useState } from 'react'
import './App.css'
import Mascot from './components/Mascot'
import MathQuiz from './components/MathQuiz'
import Dashboard from './components/Dashboard'

function App() {
  const [points, setPoints] = useState(0)
  const [badges, setBadges] = useState([])
  const [currentView, setCurrentView] = useState('home')

  const addPoints = (pts) => {
    const newPoints = points + pts
    setPoints(newPoints)

    // Check for new badges
    if (newPoints >= 50 && !badges.includes('🌟 Débutant')) {
      setBadges([...badges, '🌟 Débutant'])
    }
    if (newPoints >= 100 && !badges.includes('⭐ Expert')) {
      setBadges([...badges, '⭐ Expert'])
    }
    if (newPoints >= 200 && !badges.includes('🏆 Champion')) {
      setBadges([...badges, '🏆 Champion'])
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>🚀 NovaLearn</h1>
        <div className="points-display">
          <span className="points">⭐ {points} points</span>
          <div className="badges">
            {badges.map((badge, idx) => (
              <span key={idx} className="badge">{badge}</span>
            ))}
          </div>
        </div>
      </header>

      <nav className="nav-tabs">
        <button
          className={currentView === 'home' ? 'active' : ''}
          onClick={() => setCurrentView('home')}
        >
          🏠 Accueil
        </button>
        <button
          className={currentView === 'quiz' ? 'active' : ''}
          onClick={() => setCurrentView('quiz')}
        >
          🎮 Quiz Maths
        </button>
        <button
          className={currentView === 'chat' ? 'active' : ''}
          onClick={() => setCurrentView('chat')}
        >
          🤖 Nova (IA)
        </button>
      </nav>

      <main className="app-main">
        {currentView === 'home' && (
          <Dashboard points={points} badges={badges} />
        )}

        {currentView === 'quiz' && (
          <MathQuiz addPoints={addPoints} />
        )}

        {currentView === 'chat' && (
          <Mascot studentName="Élève" points={points} />
        )}
      </main>
    </div>
  )
}

export default App
