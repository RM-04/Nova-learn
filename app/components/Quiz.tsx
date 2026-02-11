import { useState, useRef, useEffect } from "react";
import type { Question, QuizFeedback, Topic } from "~/types";
import "./Quiz.css";

const TOPICS: Topic[] = [
  { id: "maths", name: "Maths", icon: "\ud83e\uddee", gradient: "var(--gradient-mint)" },
  { id: "francais", name: "Français", icon: "\ud83d\udcda", gradient: "var(--gradient-lavender)" },
  { id: "sciences", name: "Sciences", icon: "\ud83d\udd2c", gradient: "var(--gradient-warm)" },
  { id: "geographie", name: "Géographie", icon: "\ud83c\udf0d", gradient: "var(--gradient-primary)" },
  { id: "histoire", name: "Histoire", icon: "\u23f3", gradient: "var(--gradient-sunset)" },
  { id: "culture", name: "Culture Générale", icon: "\ud83d\udca1", gradient: "var(--gradient-success)" },
];

interface QuizProps {
  addPoints: (pts: number) => void;
  onFetchQuestion: (topic: string) => Promise<Question>;
  onAskHint: (question: string, topic: string, message: string) => Promise<string>;
}

interface HintMessage {
  type: "user" | "bot";
  text: string;
}

export default function Quiz({ addPoints, onFetchQuestion, onAskHint }: QuizProps) {
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [question, setQuestion] = useState<Question | null>(null);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<QuizFeedback | null>(null);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [streak, setStreak] = useState(0);

  // Mini chat state
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<HintMessage[]>([]);
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages]);

  const loadQuestion = async (topic: string) => {
    setLoading(true);
    setFeedback(null);
    setSelectedChoice(null);
    setChatMessages([]);
    setChatOpen(false);
    try {
      const q = await onFetchQuestion(topic);
      setQuestion(q);
    } catch {
      setQuestion(null);
    } finally {
      setLoading(false);
    }
  };

  const handleTopicSelect = (topic: Topic) => {
    setSelectedTopic(topic);
    setStreak(0);
    loadQuestion(topic.id);
  };

  const handleBackToTopics = () => {
    setSelectedTopic(null);
    setQuestion(null);
    setFeedback(null);
    setSelectedChoice(null);
    setChatMessages([]);
    setChatOpen(false);
  };

  const handleAnswer = (choiceIndex: number) => {
    if (feedback || !question) return;
    setSelectedChoice(choiceIndex);

    const isCorrect = choiceIndex === question.correctIndex;

    if (isCorrect) {
      const newStreak = streak + 1;
      setStreak(newStreak);
      addPoints(10);
      setFeedback({
        type: "success",
        message: "Bravo ! C'est la bonne réponse !",
        detail: `+10 points ! Série : ${newStreak}`,
      });
    } else {
      setStreak(0);
      setFeedback({
        type: "error",
        message: "Pas tout \u00e0 fait...",
        detail: `La bonne réponse était : ${question.choices[question.correctIndex]}`,
        explanation: question.hint,
      });
    }
  };

  const handleNextQuestion = () => {
    if (selectedTopic) {
      loadQuestion(selectedTopic.id);
    }
  };

  const handleChatSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || !question || chatLoading) return;

    const userMsg = chatInput.trim();
    setChatMessages((prev) => [...prev, { type: "user", text: userMsg }]);
    setChatInput("");
    setChatLoading(true);

    try {
      const reply = await onAskHint(question.text, question.topic, userMsg);
      setChatMessages((prev) => [...prev, { type: "bot", text: reply }]);
    } catch {
      setChatMessages((prev) => [
        ...prev,
        { type: "bot", text: "Oups, je n'ai pas pu répondre. Réessaie !" },
      ]);
    } finally {
      setChatLoading(false);
    }
  };

  // --- Topic selector screen ---
  if (!selectedTopic) {
    return (
      <div className="quiz">
        <div className="topic-selector">
          <h2>Choisis un sujet</h2>
          <div className="topic-grid">
            {TOPICS.map((topic) => (
              <button
                key={topic.id}
                className="topic-card"
                style={{ background: topic.gradient }}
                onClick={() => handleTopicSelect(topic)}
              >
                <span className="topic-icon">{topic.icon}</span>
                <span>{topic.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // --- Loading state ---
  if (loading) {
    return (
      <div className="quiz">
        <div className="quiz-loading">
          <span className="loading-spinner">{selectedTopic.icon}</span>
          <p>Nova prépare ta question...</p>
        </div>
      </div>
    );
  }

  // --- Question display ---
  return (
    <div className="quiz">
      <div className="quiz-game">
        <div className="quiz-main">
          {/* Header */}
          <div className="quiz-header">
            <div className="quiz-topic-badge">
              {selectedTopic.icon} {selectedTopic.name}
            </div>
            <div className="quiz-stats">
              <div className="streak-display">Série : {streak}</div>
              <button className="back-btn" onClick={handleBackToTopics}>
                Changer de sujet
              </button>
            </div>
          </div>

          {question ? (
            <>
              {/* Question Card */}
              <div className="question-card">
                <div className="question-text">{question.text}</div>
                <div className="choices-grid">
                  {question.choices.map((choice, idx) => {
                    let className = "choice-btn";
                    if (feedback) {
                      if (idx === question.correctIndex) className += " correct reveal";
                      else if (idx === selectedChoice && feedback.type === "error") className += " wrong";
                    }
                    return (
                      <button
                        key={idx}
                        className={className}
                        onClick={() => handleAnswer(idx)}
                        disabled={!!feedback}
                      >
                        {choice}
                      </button>
                    );
                  })}
                </div>

                {/* Feedback */}
                {feedback && (
                  <div className={`feedback ${feedback.type}`}>
                    <div className="feedback-message">{feedback.message}</div>
                    <div className="feedback-detail">{feedback.detail}</div>
                    {feedback.explanation && (
                      <div className="feedback-detail" style={{ marginTop: "0.5rem", opacity: 0.9 }}>
                        Indice : {feedback.explanation}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Next question button */}
              {feedback && (
                <button className="next-question-btn" onClick={handleNextQuestion}>
                  Question suivante
                </button>
              )}

              {/* Mini Chat toggle */}
              {!feedback && (
                <button className="chat-toggle-btn" onClick={() => setChatOpen(!chatOpen)}>
                  {chatOpen ? "Fermer l'aide" : "Demander de l'aide \u00e0 Nova"}
                </button>
              )}

              {/* Mini Chat Panel */}
              {chatOpen && !feedback && (
                <div className="mini-chat">
                  <div className="mini-chat-header">
                    <span>Nova - Aide</span>
                    <button className="mini-chat-close" onClick={() => setChatOpen(false)}>
                      \u00d7
                    </button>
                  </div>

                  <div className="mini-chat-messages">
                    {chatMessages.length === 0 && (
                      <div className="mini-msg bot">
                        <div className="mini-bubble">
                          Pose-moi une question, je t'aide sans donner la réponse !
                        </div>
                      </div>
                    )}
                    {chatMessages.map((msg, idx) => (
                      <div key={idx} className={`mini-msg ${msg.type}`}>
                        <div className="mini-bubble">{msg.text}</div>
                      </div>
                    ))}
                    {chatLoading && (
                      <div className="mini-msg bot typing">
                        <div className="mini-bubble">Nova réfléchit...</div>
                      </div>
                    )}
                    <div ref={chatEndRef} />
                  </div>

                  <form className="mini-chat-input" onSubmit={handleChatSubmit}>
                    <input
                      type="text"
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      placeholder="Demande un indice..."
                      disabled={chatLoading}
                    />
                    <button type="submit" disabled={!chatInput.trim() || chatLoading}>
                      Envoyer
                    </button>
                  </form>
                </div>
              )}
            </>
          ) : (
            <div className="quiz-loading">
              <p>Impossible de charger la question. Réessaie.</p>
              <button className="next-question-btn" onClick={handleNextQuestion}>
                Réessayer
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
