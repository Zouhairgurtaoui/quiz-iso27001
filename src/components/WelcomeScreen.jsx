export default function WelcomeScreen({ onStart }) {
  return (
    <div className="welcome-screen">
      <div className="welcome-icon">🛡️</div>
      <h2>Testez vos connaissances</h2>
      <p>
        Évaluez votre maîtrise des exigences de la norme ISO 27001 version 2022.
        Pour chaque exigence proposée, identifiez si elle fait partie de la norme,
        puis trouvez l'article et le paragraphe correspondant.
      </p>

      <div className="stats-row">
        <div className="stat-card">
          <div className="stat-number">79</div>
          <div className="stat-label">Questions</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">11</div>
          <div className="stat-label">Articles</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">4</div>
          <div className="stat-label">Annexes</div>
        </div>
      </div>

      <div className="rules-box">
        <h3>📋 Règles du jeu</h3>
        <ol>
          <li>
            Pour chaque question, déterminez d'abord <strong>si c'est une exigence</strong> de
            la norme ISO 27001:2022.
          </li>
          <li>
            Si c'est une exigence, identifiez <strong>l'article</strong> ou le type d'annexe
            correspondant.
          </li>
          <li>
            Si applicable, identifiez le <strong>paragraphe</strong> et éventuellement le
            sous-paragraphe.
          </li>
          <li>
            Une <strong>explication détaillée</strong> est fournie après chaque réponse pour
            renforcer votre apprentissage.
          </li>
        </ol>
      </div>

      <button className="btn btn-primary" onClick={onStart} style={{ padding: '16px 48px', fontSize: '1rem' }}>
        🚀 Commencer le quiz
      </button>
    </div>
  );
}
