import { useState } from "react";
import { Outlet, NavLink } from "react-router";
import "~/styles/App.css";

export default function AppLayout() {
  const [points, setPoints] = useState(0);
  const [badges, setBadges] = useState<string[]>([]);

  const addPoints = (pts: number) => {
    const newPoints = points + pts;
    setPoints(newPoints);
    if (newPoints >= 50 && !badges.includes("\ud83c\udf1f D\u00e9butant")) {
      setBadges((prev) => [...prev, "\ud83c\udf1f D\u00e9butant"]);
    }
    if (newPoints >= 100 && !badges.includes("\u2b50 Expert")) {
      setBadges((prev) => [...prev, "\u2b50 Expert"]);
    }
    if (newPoints >= 200 && !badges.includes("\ud83c\udfc6 Champion")) {
      setBadges((prev) => [...prev, "\ud83c\udfc6 Champion"]);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>{"\ud83d\ude80 NovaLearn"}</h1>
        <div className="points-display">
          <span className="points">{"\u2b50 "}{points}{" points"}</span>
          <div className="badges">
            {badges.map((badge, idx) => (
              <span key={idx} className="badge">{badge}</span>
            ))}
          </div>
        </div>
      </header>

      <nav className="nav-tabs">
        <NavLink to="/app" end className={({ isActive }) => (isActive ? "active" : "")}>
          {"\ud83c\udfe0 Accueil"}
        </NavLink>
        <NavLink to="/app/quiz" className={({ isActive }) => (isActive ? "active" : "")}>
          {"\ud83c\udfae Quiz Maths"}
        </NavLink>
        <NavLink to="/app/chat" className={({ isActive }) => (isActive ? "active" : "")}>
          {"\ud83e\udd16 Nova (IA)"}
        </NavLink>
      </nav>

      <main className="app-main">
        <Outlet context={{ points, badges, addPoints }} />
      </main>
    </div>
  );
}
