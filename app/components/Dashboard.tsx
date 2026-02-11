import type { DashboardProps } from "~/types";
import "./Dashboard.css";

export default function Dashboard({ points, badges }: DashboardProps) {
  return (
    <div className="dashboard">
      <div className="welcome-section">
        <h2>{"Bienvenue dans ton espace d\u2019apprentissage ! \ud83c\udf89"}</h2>
        <p>{"Choisis une activité pour commencer :"}</p>
      </div>

      <div className="activity-cards">
        <div className="activity-card quiz-card">
          <div className="card-icon">{"\ud83c\udfae"}</div>
          <h3>Quiz Multi-sujets</h3>
          <p>{"Maths, français, sciences, géographie, histoire... Choisis ton sujet et teste tes connaissances !"}</p>
          <div className="card-stats">
            <span>{"\u2b50 +10 points par bonne réponse"}</span>
          </div>
        </div>

        <div className="activity-card chat-card">
          <div className="card-icon">{"\ud83e\udd16"}</div>
          <h3>Parle avec Nova</h3>
          <p>{"Pose tes questions \u00e0 ton assistant IA personnel !"}</p>
          <div className="card-stats">
            <span>{"\ud83d\udcac Aide personnalisée"}</span>
          </div>
        </div>
      </div>

      <div className="stats-section">
        <h3>{"\ud83d\udcca Tes Statistiques"}</h3>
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
            <div className="stat-label">{"Questions réussies"}</div>
          </div>
        </div>
      </div>

      {badges.length > 0 && (
        <div className="badges-showcase">
          <h3>{"\ud83c\udfc6 Tes Badges"}</h3>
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
  );
}
