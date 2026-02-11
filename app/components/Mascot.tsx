import { useState, useRef, useEffect } from "react";
import type { ChatMessage, MascotProps } from "~/types";
import "./Mascot.css";

interface MascotComponentProps extends MascotProps {
  onSendMessage?: (message: string) => Promise<string>;
}

export default function Mascot({ studentName, points, onSendMessage }: MascotComponentProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      type: "bot",
      text: `Salut ${studentName} ! \ud83d\udc4b Je suis Nova, ton assistant IA personnel ! Je suis l\u00e0 pour t\u2019aider avec tes questions. N\u2019h\u00e9site pas \u00e0 me demander ce que tu veux apprendre !`,
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMessage: ChatMessage = { type: "user", text: inputValue, timestamp: new Date() };
    setMessages((prev) => [...prev, userMessage]);
    const currentInput = inputValue;
    setInputValue("");
    setIsTyping(true);

    try {
      const botResponse = onSendMessage
        ? await onSendMessage(currentInput)
        : "Je ne suis pas connect\u00e9 pour le moment. R\u00e9essaie plus tard !";
      setMessages((prev) => [...prev, { type: "bot", text: botResponse, timestamp: new Date() }]);
    } catch (error) {
      console.error("Error getting AI response:", error);
      setMessages((prev) => [...prev, { type: "bot", text: "Oups ! J\u2019ai un petit souci. Peux-tu r\u00e9essayer ta question ?", timestamp: new Date() }]);
    } finally {
      setIsTyping(false);
    }
  };

  const quickQuestions = [
    "Comment faire une addition ?",
    "Explique la multiplication",
    "J\u2019ai besoin d\u2019aide en maths",
    "C\u2019est quoi une soustraction ?",
  ];

  return (
    <div className="mascot-container">
      <div className="mascot-header">
        <div className="mascot-avatar">{"\ud83e\udd16"}</div>
        <div className="mascot-info">
          <h3>Nova - Ton Assistant IA</h3>
          <p className="mascot-status">
            {isTyping ? "\u270d\ufe0f En train d\u2019\u00e9crire..." : "\ud83d\udc9a En ligne"}
          </p>
        </div>
      </div>

      <div className="chat-messages">
        {messages.map((msg, idx) => (
          <div key={idx} className={`message ${msg.type}`}>
            <div className="message-bubble">{msg.text}</div>
            <div className="message-time">
              {msg.timestamp.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="message bot">
            <div className="message-bubble typing"><span></span><span></span><span></span></div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="quick-questions">
        <p>Questions rapides :</p>
        <div className="quick-btns">
          {quickQuestions.map((q, idx) => (
            <button key={idx} onClick={() => setInputValue(q)} className="quick-btn">{q}</button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="chat-input-form">
        <input
          type="text" value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Pose ta question \u00e0 Nova..."
          className="chat-input"
        />
        <button type="submit" className="send-btn" disabled={!inputValue.trim()}>
          {"Envoyer \ud83d\udce8"}
        </button>
      </form>
    </div>
  );
}
