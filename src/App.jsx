import { useState, useCallback } from "react";
import { quizQuestions } from "./data/quizData";
import WelcomeScreen from "./components/WelcomeScreen";
import QuizQuestion from "./components/QuizQuestion";
import ResultsScreen from "./components/ResultsScreen";

function App() {
  const [gameState, setGameState] = useState("welcome"); // welcome | playing | results
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [results, setResults] = useState([]); // array of { questionId, correct, wrongAttempts }

  const handleStart = useCallback(() => {
    setGameState("playing");
    setCurrentQuestion(0);
    setResults([]);
  }, []);

  const handleQuestionComplete = useCallback(
    (result) => {
      setResults((prev) => [...prev, result]);

      if (currentQuestion < quizQuestions.length - 1) {
        setCurrentQuestion((prev) => prev + 1);
      } else {
        setGameState("results");
      }
    },
    [currentQuestion]
  );

  const handleRestart = useCallback(() => {
    setGameState("welcome");
    setCurrentQuestion(0);
    setResults([]);
  }, []);

  return (
    <div className="app">
      <div className="container">
        <header className="quiz-header">
          <h1>Quiz Exigences ISO 27001:2022</h1>
          <p className="subtitle">
            Système de Management de la Sécurité de l'Information
          </p>
          <div className="badge">🔒 SMSI — 79 questions</div>
        </header>

        {gameState === "welcome" && <WelcomeScreen onStart={handleStart} />}

        {gameState === "playing" && (
          <QuizQuestion
            question={quizQuestions[currentQuestion]}
            questionIndex={currentQuestion}
            totalQuestions={quizQuestions.length}
            onComplete={handleQuestionComplete}
            onRestart={handleRestart}
          />
        )}

        {gameState === "results" && (
          <ResultsScreen
            results={results}
            questions={quizQuestions}
            onRestart={handleRestart}
          />
        )}
      </div>
    </div>
  );
}

export default App;
