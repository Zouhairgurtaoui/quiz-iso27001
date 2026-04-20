import { useState, useMemo } from "react";

export default function ResultsScreen({ results, questions, onRestart }) {
  const [filter, setFilter] = useState("all"); // all | correct | wrong
  const [expandedId, setExpandedId] = useState(null);

  const stats = useMemo(() => {
    const correct = results.filter((r) => r.correct).length;
    const wrong = results.filter((r) => !r.correct).length;
    const total = results.length;
    const percentage = Math.round((correct / total) * 100);
    return { correct, wrong, total, percentage };
  }, [results]);

  const scoreClass = useMemo(() => {
    if (stats.percentage >= 90) return "excellent";
    if (stats.percentage >= 70) return "good";
    if (stats.percentage >= 50) return "average";
    return "poor";
  }, [stats.percentage]);

  const scoreMessage = useMemo(() => {
    if (stats.percentage >= 90)
      return "🎉 Félicitations ! Vous êtes expert en exigences de la norme !";
    if (stats.percentage >= 70)
      return "👏 Très bien ! Vous avez une bonne maîtrise de la norme.";
    if (stats.percentage >= 50)
      return "📚 Pas mal ! Mais il reste des points à approfondir.";
    return "💪 Continuez vos révisions, vous progresserez !";
  }, [stats.percentage]);

  const filteredResults = useMemo(() => {
    return results
      .map((r, idx) => ({ ...r, question: questions[idx] }))
      .filter((r) => {
        if (filter === "correct") return r.correct;
        if (filter === "wrong") return !r.correct;
        return true;
      });
  }, [results, questions, filter]);

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="results-screen">
      {/* Header */}
      <div className="results-header">
        <div className="results-icon">
          {stats.percentage >= 90
            ? "🏆"
            : stats.percentage >= 70
            ? "🌟"
            : stats.percentage >= 50
            ? "📊"
            : "📖"}
        </div>
        <h2>Résultats du Quiz</h2>
        <p className="score-text">{scoreMessage}</p>
      </div>

      {/* Score Circle */}
      <div className="score-circle-container">
        <div className={`score-circle ${scoreClass}`}>
          <div className="score-percentage">{stats.percentage}%</div>
          <div className="score-fraction">
            {stats.correct}/{stats.total}
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="results-stats">
        <div className="result-stat correct">
          <div className="stat-value">{stats.correct}</div>
          <div className="stat-label">Correctes</div>
        </div>
        <div className="result-stat wrong">
          <div className="stat-value">{stats.wrong}</div>
          <div className="stat-label">Avec erreurs</div>
        </div>
        <div className="result-stat skipped">
          <div className="stat-value">
            {results.reduce((sum, r) => sum + r.wrongAttempts, 0)}
          </div>
          <div className="stat-label">Tentatives erronées</div>
        </div>
      </div>

      {/* Restart Button */}
      <div style={{ textAlign: "center", marginBottom: 40 }}>
        <button className="btn btn-primary" onClick={onRestart}>
          🔄 Recommencer le quiz
        </button>
      </div>

      {/* Review Section */}
      <div className="review-section">
        <h3>📝 Révision détaillée</h3>

        {/* Filters */}
        <div className="filter-tabs">
          <button
            className={`filter-tab ${filter === "all" ? "active" : ""}`}
            onClick={() => setFilter("all")}
          >
            Toutes ({stats.total})
          </button>
          <button
            className={`filter-tab ${filter === "correct" ? "active" : ""}`}
            onClick={() => setFilter("correct")}
          >
            ✓ Correctes ({stats.correct})
          </button>
          <button
            className={`filter-tab ${filter === "wrong" ? "active" : ""}`}
            onClick={() => setFilter("wrong")}
          >
            ✗ Avec erreurs ({stats.wrong})
          </button>
        </div>

        {/* Review Cards */}
        {filteredResults.map((r) => {
          const isExpanded = expandedId === r.questionId;
          const q = r.question;
          return (
            <div
              key={r.questionId}
              className={`review-card ${isExpanded ? "expanded" : ""}`}
              onClick={() => toggleExpand(r.questionId)}
            >
              <div className="review-card-header">
                <div
                  className={`review-status ${
                    r.correct ? "correct" : "wrong"
                  }`}
                >
                  {r.correct ? "✓" : "✗"}
                </div>
                <div className="review-question">
                  <strong>Q{q.id}.</strong> {q.text}
                </div>
                <div className="review-toggle">▼</div>
              </div>

              {isExpanded && (
                <div className="review-details">
                  <div className="review-answer-row">
                    <span className="label">Exigence :</span>
                    <span className="value correct-val">
                      {q.isRequirement ? "✓ Oui" : "✗ Non"}
                    </span>
                  </div>
                  {q.isRequirement && (
                    <>
                      <div className="review-answer-row">
                        <span className="label">Article :</span>
                        <span className="value correct-val">{q.article}</span>
                      </div>
                      {q.paragraphs.length > 0 && (
                        <div className="review-answer-row">
                          <span className="label">Paragraphe(s) :</span>
                          <span className="value correct-val">
                            {q.paragraphs.join(" → ")}
                          </span>
                        </div>
                      )}
                    </>
                  )}
                  {!r.correct && (
                    <div className="review-answer-row">
                      <span className="label">Erreurs :</span>
                      <span className="value wrong-val">
                        {r.wrongAttempts} tentative
                        {r.wrongAttempts > 1 ? "s" : ""} erronée
                        {r.wrongAttempts > 1 ? "s" : ""}
                      </span>
                    </div>
                  )}
                  <div className="review-explanation">{q.explanation}</div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
