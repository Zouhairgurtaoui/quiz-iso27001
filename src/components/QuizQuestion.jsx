import { useState, useMemo } from "react";
import { articleOptions, paragraphOptions } from "../data/quizData";

export default function QuizQuestion({
  question,
  questionIndex,
  totalQuestions,
  onComplete,
  onRestart,
}) {
  // Steps: 0 = isRequirement, 1 = article, 2+ = paragraphs
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [wrongAttempts, setWrongAttempts] = useState(0);
  const [stepStatus, setStepStatus] = useState({}); // { stepIdx: 'correct' | 'wrong' }
  const [wrongOption, setWrongOption] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [completed, setCompleted] = useState(false);

  // Calculate the total steps for this question
  const totalSteps = useMemo(() => {
    if (!question.isRequirement) return 1;
    return 1 + 1 + question.paragraphs.length; // isReq + article + paragraphs
  }, [question]);

  // Get current step label
  const getStepLabel = (step) => {
    if (step === 0) return "Exigence ?";
    if (step === 1) return "Article";
    return `Paragraphe ${step - 1}`;
  };

  // Build options for current step
  const currentOptions = useMemo(() => {
    if (currentStep === 0) {
      return [
        "Oui, c'est une exigence de la norme ISO 27001 version 2022",
        "Non, ce n'est pas une exigence spécifiée dans l'ISO 27001 version 2022",
      ];
    }
    if (currentStep === 1) {
      return articleOptions;
    }
    // Paragraph steps
    const paragraphIndex = currentStep - 2;
    if (paragraphIndex === 0) {
      // First paragraph level - use the article as key
      const article = question.article;
      return paragraphOptions[article] || [];
    } else {
      // Sub-paragraph - use the previous paragraph as key
      const prevParagraph = question.paragraphs[paragraphIndex - 1];
      return paragraphOptions[prevParagraph] || [];
    }
  }, [currentStep, question]);

  // Get correct answer for current step
  const getCorrectAnswer = () => {
    if (currentStep === 0) {
      return question.isRequirement
        ? "Oui, c'est une exigence de la norme ISO 27001 version 2022"
        : "Non, ce n'est pas une exigence spécifiée dans l'ISO 27001 version 2022";
    }
    if (currentStep === 1) {
      return question.article;
    }
    const paragraphIndex = currentStep - 2;
    return question.paragraphs[paragraphIndex];
  };

  // Get section label
  const getSectionLabel = () => {
    if (currentStep === 0) return "Est-ce une exigence de la norme ISO 27001 version 2022 ?";
    if (currentStep === 1) return "Dans quel article ou type d'annexe se trouve cette exigence ?";
    return "Dans quel paragraphe se trouve cette exigence ?";
  };

  const handleOptionClick = (option) => {
    if (completed || stepStatus[currentStep]) return;

    const correct = getCorrectAnswer();
    const isCorrect = option === correct;

    if (isCorrect) {
      setSelectedAnswers((prev) => ({ ...prev, [currentStep]: option }));
      setStepStatus((prev) => ({ ...prev, [currentStep]: "correct" }));
      setWrongOption(null);

      // Check if this was the last step
      const isLastStep =
        !question.isRequirement
          ? true
          : currentStep >= totalSteps - 1;

      if (isLastStep) {
        setCompleted(true);
        setShowExplanation(true);
      } else {
        // Auto-advance to next step after a brief delay
        setTimeout(() => {
          setCurrentStep((prev) => prev + 1);
        }, 600);
      }
    } else {
      setWrongAttempts((prev) => prev + 1);
      setWrongOption(option);
      setStepStatus((prev) => ({ ...prev, [currentStep]: "wrong" }));

      // Reset wrong status after animation
      setTimeout(() => {
        setStepStatus((prev) => {
          const updated = { ...prev };
          delete updated[currentStep];
          return updated;
        });
        setWrongOption(null);
      }, 800);
    }
  };

  const handleNext = () => {
    onComplete({
      questionId: question.id,
      correct: wrongAttempts === 0,
      wrongAttempts,
    });
    // Reset state for next question
    setCurrentStep(0);
    setSelectedAnswers({});
    setWrongAttempts(0);
    setStepStatus({});
    setWrongOption(null);
    setShowExplanation(false);
    setCompleted(false);
  };

  const progress = ((questionIndex) / totalQuestions) * 100;
  const progressWithCurrent = ((questionIndex + 1) / totalQuestions) * 100;

  return (
    <div>
      {/* Progress */}
      <div className="progress-section">
        <div className="progress-info">
          <span className="progress-label">Progression</span>
          <span className="progress-counter">
            {questionIndex + 1} / {totalQuestions}
          </span>
        </div>
        <div className="progress-bar-track">
          <div
            className="progress-bar-fill"
            style={{ width: `${completed ? progressWithCurrent : progress}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div className="question-card" key={question.id}>
        <div className="question-number">{question.id}</div>
        <p className="question-text">{question.text}</p>

        {/* Step Indicator */}
        {question.isRequirement && totalSteps > 1 && (
          <div className="step-indicator">
            {Array.from({ length: totalSteps }).map((_, idx) => (
              <span key={idx} style={{ display: "contents" }}>
                <div
                  className={`step-dot ${
                    stepStatus[idx] === "correct"
                      ? "completed"
                      : currentStep === idx
                      ? "active"
                      : ""
                  }`}
                  title={getStepLabel(idx)}
                />
                {idx < totalSteps - 1 && (
                  <div
                    className={`step-line ${
                      stepStatus[idx] === "correct" ? "completed" : ""
                    }`}
                  />
                )}
              </span>
            ))}
            <span className="step-label">{getStepLabel(currentStep)}</span>
          </div>
        )}

        {/* Show completed steps */}
        {Object.entries(selectedAnswers)
          .sort(([a], [b]) => Number(a) - Number(b))
          .map(([step, answer]) => {
            const stepNum = Number(step);
            if (stepNum >= currentStep && !completed) return null;
            return (
              <div
                key={step}
                className="question-section"
                style={{ opacity: 0.7 }}
              >
                <div className="section-label">
                  <span className="icon">✅</span>
                  {stepNum === 0
                    ? "Exigence"
                    : stepNum === 1
                    ? "Article"
                    : `Paragraphe`}
                </div>
                <div
                  className="option-btn selected-correct"
                  style={{ cursor: "default" }}
                >
                  <span className="option-marker">✓</span>
                  {answer}
                </div>
              </div>
            );
          })}

        {/* Current step options */}
        {!completed && (
          <div className="question-section">
            <div className="section-label">
              <span className="icon">
                {currentStep === 0 ? "❓" : currentStep === 1 ? "📂" : "📄"}
              </span>
              {getSectionLabel()}
            </div>
            <div className="options-list">
              {currentOptions.map((option, idx) => {
                const isWrong = wrongOption === option;
                const isCorrectlySelected =
                  selectedAnswers[currentStep] === option;

                return (
                  <button
                    key={idx}
                    className={`option-btn ${
                      isCorrectlySelected
                        ? "correct"
                        : isWrong
                        ? "wrong"
                        : stepStatus[currentStep] === "correct"
                        ? "disabled"
                        : ""
                    }`}
                    onClick={() => handleOptionClick(option)}
                    disabled={stepStatus[currentStep] === "correct"}
                  >
                    <span className="option-marker">
                      {isCorrectlySelected
                        ? "✓"
                        : isWrong
                        ? "✗"
                        : String.fromCharCode(65 + idx)}
                    </span>
                    {option}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Show final correct answer for completed */}
        {completed && selectedAnswers[currentStep] && (
          <div className="question-section">
            <div className="section-label">
              <span className="icon">
                {currentStep === 0 ? "❓" : currentStep === 1 ? "📂" : "📄"}
              </span>
              {getSectionLabel()}
            </div>
            <div
              className="option-btn selected-correct"
              style={{ cursor: "default" }}
            >
              <span className="option-marker">✓</span>
              {selectedAnswers[currentStep]}
            </div>
          </div>
        )}

        {/* Explanation */}
        {showExplanation && (
          <div className="explanation-box">
            <div className="explanation-title">
              💡 Explication
            </div>
            <p>{question.explanation}</p>
          </div>
        )}

        {/* Buttons */}
        <div className="button-group">
          <button className="btn btn-secondary" onClick={onRestart}>
            🔄 Recommencer le quiz
          </button>
          {completed && (
            <button className="btn btn-success" onClick={handleNext}>
              {questionIndex < totalQuestions - 1
                ? "Question suivante →"
                : "Voir les résultats →"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
