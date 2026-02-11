import './Dashboard.css'

function Dashboard({ points, badges }) {
  return (
    <div className="dashboard">
      <div className="welcome-section">
        <h2>Bienvenue dans ton espace d'apprentissage ! 🎉</h2>
        <p>Choisis une activité pour commencer :</p>
      </div>

      <div className="activity-cards">
        <div className="activity-card quiz-card">
          <div className="card-icon">🎮</div>
          <h3>Quiz de Maths</h3>
          <p>Résous des problèmes amusants et gagne des points !</p>
          <div className="card-stats">
            <span>⭐ +10 points par bonne réponse</span>
          </div>
        </div>

        <div className="activity-card chat-card">
          <div className="card-icon">🤖</div>
          <h3>Parle avec Nova</h3>
          <p>Pose tes questions à ton assistant IA personnel !</p>
          <div className="card-stats">
            <span>💬 Aide personnalisée</span>
          </div>
        </div>
      </div>

      <div className="stats-section">
        <h3>Tes Statistiques 📊</h3>
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-value">{points}</div>
            <div className="stat-label">Points totaux</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{badges.length}</div>
            <div className="stat-label">Badges obtenus</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{Math.floor(points / 10)}</div>
            <div className="stat-label">Questions réussies</div>
          </div>
        </div>
      </div>

      {badges.length > 0 && (
        <div className="badges-showcase">
          <h3>Tes Badges 🏆</h3>
          <div className="badges-list">
            {badges.map((badge, idx) => (
              <div key={idx} className="badge-item">
                {badge}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default Dashboard
