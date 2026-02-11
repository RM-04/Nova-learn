import { Link } from "react-router";
import "~/styles/home.css";

export default function Home() {
  return (
    <div className="landing">
      {/* Navbar */}
      <nav className="landing-nav">
        <span className="logo">NovaLearn</span>
        <Link to="/app" className="nav-cta">Commencer</Link>
      </nav>

      {/* Hero */}
      <section className="hero">
        <div className="hero-floats">
          <span className="hero-float">+</span>
          <span className="hero-float">=</span>
          <span className="hero-float">?</span>
          <span className="hero-float">%</span>
          <span className="hero-float">!</span>
          <span className="hero-float">*</span>
        </div>

        <div className="hero-content">
          <span className="hero-emoji" role="img" aria-label="fusee">
            {"\ud83d\ude80"}
          </span>
          <h1>
            Apprendre devient une{" "}
            <span className="highlight">aventure</span>
          </h1>
          <p className="hero-subtitle">
            NovaLearn accompagne les enfants de 6 a 11 ans avec des quiz
            interactifs, une IA bienveillante et un systeme de progression
            motivant.
          </p>
          <Link to="/app" className="hero-cta">
            {"C'est parti !"} {"\u2728"}
          </Link>

          <div className="hero-badges">
            <span className="hero-badge">{"\u2705"} Gratuit</span>
            <span className="hero-badge">{"\ud83e\udde0"} IA educative</span>
            <span className="hero-badge">{"\ud83c\udfae"} Ludique</span>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features">
        <div className="section-title">
          <h2>Tout pour apprendre en s'amusant</h2>
          <p>Des outils adaptes aux enfants, concu pour stimuler la curiosite et la confiance en soi.</p>
        </div>

        <div className="features-grid">
          <div className="feature-card animate-in">
            <span className="feature-icon">{"\ud83c\udfae"}</span>
            <h3>Quiz Multi-sujets</h3>
            <p>
              Maths, français, sciences, géographie, histoire et culture
              générale : des questions générées par l'IA et adaptées \u00e0 ton
              niveau. Gagne des points \u00e0 chaque bonne réponse !
            </p>
          </div>

          <div className="feature-card animate-in">
            <span className="feature-icon">{"\ud83e\udd16"}</span>
            <h3>Nova, ton assistant IA</h3>
            <p>
              Pose tes questions a Nova, une intelligence artificielle
              bienveillante qui explique tout avec des mots simples et des
              exemples amusants.
            </p>
          </div>

          <div className="feature-card animate-in">
            <span className="feature-icon">{"\ud83c\udfc6"}</span>
            <h3>Points et badges</h3>
            <p>
              Accumule des points, debloque des badges et suis ta progression.
              Chaque effort est recompense !
            </p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works">
        <div className="section-title">
          <h2>Comment ca marche ?</h2>
          <p>3 etapes simples pour commencer l'aventure.</p>
        </div>

        <div className="steps">
          <div className="step">
            <div className="step-number">1</div>
            <span className="step-icon">{"\ud83d\udc4b"}</span>
            <h3>Connecte-toi</h3>
            <p>Entre dans ton espace personnel et retrouve ta progression.</p>
          </div>

          <div className="step">
            <div className="step-number">2</div>
            <span className="step-icon">{"\ud83c\udfaf"}</span>
            <h3>Choisis une activite</h3>
            <p>Quiz de maths, discussion avec Nova... a toi de choisir !</p>
          </div>

          <div className="step">
            <div className="step-number">3</div>
            <span className="step-icon">{"\ud83d\ude80"}</span>
            <h3>Progresse</h3>
            <p>Gagne des points, debloque des badges et deviens un champion !</p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="stats">
        <div className="stats-row">
          <div className="stat-item">
            <span className="stat-number">1000+</span>
            <span className="stat-label">Questions disponibles</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">IA</span>
            <span className="stat-label">Personnalisee</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">6-11</span>
            <span className="stat-label">ans</span>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="final-cta">
        <h2>{"Pret pour l'aventure ?"}</h2>
        <p>Rejoins NovaLearn et decouvre une nouvelle facon d'apprendre.</p>
        <Link to="/app" className="final-cta-btn">
          {"Commencer maintenant"} {"\ud83d\ude80"}
        </Link>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="footer-brand">NovaLearn</div>
        <p className="footer-text">Plateforme d'apprentissage intelligente pour enfants</p>
      </footer>
    </div>
  );
}
