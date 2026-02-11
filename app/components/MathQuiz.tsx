import { useState, useEffect } from "react";
import type { MathQuestion, QuizFeedback, MathQuizProps } from "~/types";
import "./MathQuiz.css";

interface MathQuizComponentProps extends MathQuizProps {
  onGetExplanation?: (question: MathQuestion) => Promise<string>;
}

export default function MathQuiz({ addPoints, onGetExplanation }: MathQuizComponentProps) {
  const [question, setQuestion] = useState<MathQuestion | null>(null);
  const [userAnswer, setUserAnswer] = useState("");
  const [feedback, setFeedback] = useState<QuizFeedback | null>(null);
  const [streak, setStreak] = useState(0);
  const [loading, setLoading] = useState(false);

  const generateQuestion = () => {
    const operations = [
      { symbol: "+", name: "addition" },
      { symbol: "-", name: "soustraction" },
      { symbol: "\u00d7", name: "multiplication" },
    ];
    const op = operations[Math.floor(Math.random() * operations.length)];
    let num1: number, num2: number, answer: number;

    if (op.symbol === "+") {
      num1 = Math.floor(Math.random() * 20) + 1;
      num2 = Math.floor(Math.random() * 20) + 1;
      answer = num1 + num2;
    } else if (op.symbol === "-") {
      num1 = Math.floor(Math.random() * 20) + 10;
      num2 = Math.floor(Math.random() * num1);
      answer = num1 - num2;
    } else {
      num1 = Math.floor(Math.random() * 10) + 1;
      num2 = Math.floor(Math.random() * 10) + 1;
      answer = num1 * num2;
    }

    setQuestion({ num1, num2, operation: op.symbol, operationName: op.name, answer });
    setUserAnswer("");
    setFeedback(null);
  };

  useEffect(() => { generateQuestion(); }, []);

  const getAIExplanation = async (q: MathQuestion): Promise<string> => {
    if (!onGetExplanation) return "Continue de t\u2019entra\u00eener, tu vas y arriver ! \ud83d\udcaa";
    setLoading(true);
    try {
      return await onGetExplanation(q);
    } catch (error) {
      console.error("Error getting AI explanation:", error);
      return "Continue de t\u2019entra\u00eener, tu vas y arriver ! \ud83d\udcaa";
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userAnswer || !question) return;

    const isCorrect = parseInt(userAnswer) === question.answer;

    if (isCorrect) {
      const newStreak = streak + 1;
      setStreak(newStreak);
      addPoints(10);
      setFeedback({
        type: "success",
        message: "\ud83c\udf89 Bravo ! C\u2019est la bonne r\u00e9ponse !",
        detail: `Tu as gagn\u00e9 10 points ! S\u00e9rie : ${newStreak} \ud83d\udd25`,
      });
      setTimeout(() => generateQuestion(), 2000);
    } else {
      setStreak(0);
      const explanation = await getAIExplanation(question);
      setFeedback({
        type: "error",
        message: "\ud83d\ude0a Pas tout \u00e0 fait...",
        detail: `La bonne r\u00e9ponse \u00e9tait ${question.answer}. Essaie encore !`,
        explanation,
      });
    }
  };

  if (!question) return <div>Chargement...</div>;

  return (
    <div className="math-quiz">
      <div className="quiz-header">
        <h2>{"\ud83c\udfae Quiz de Math\u00e9matiques"}</h2>
        <div className="streak-display">{"S\u00e9rie : "}{streak}{" \ud83d\udd25"}</div>
      </div>

      <div className="question-card">
        <div className="question-text">
          <span className="number">{question.num1}</span>
          <span className="operation">{question.operation}</span>
          <span className="number">{question.num2}</span>
          <span className="equals">=</span>
          <span className="question-mark">?</span>
        </div>

        <form onSubmit={handleSubmit} className="answer-form">
          <input
            type="number"
            value={userAnswer}
            onChange={(e) => setUserAnswer(e.target.value)}
            placeholder="Ta r\u00e9ponse..."
            className="answer-input"
            autoFocus
            disabled={feedback?.type === "success"}
          />
          <button type="submit" className="submit-btn" disabled={!userAnswer || feedback?.type === "success"}>
            {"V\u00e9rifier \u2713"}
          </button>
        </form>

        {feedback && (
          <div className={`feedback ${feedback.type}`}>
            <div className="feedback-message">{feedback.message}</div>
            <div className="feedback-detail">{feedback.detail}</div>
            {feedback.explanation && (
              <div className="feedback-explanation">
                <strong>{"\ud83d\udca1 Explication :"}</strong>
                <p>{loading ? "Nova r\u00e9fl\u00e9chit..." : feedback.explanation}</p>
              </div>
            )}
          </div>
        )}
      </div>

      <button onClick={generateQuestion} className="new-question-btn">
        {"Nouvelle question \ud83d\udd04"}
      </button>
    </div>
  );
}
