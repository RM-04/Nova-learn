import { useState, useRef, useEffect } from 'react'
import './Mascot.css'
import { getAIResponse } from '../services/aiService'

function Mascot({ studentName, points }) {
  const [messages, setMessages] = useState([
    {
      type: 'bot',
      text: `Salut ${studentName} ! 👋 Je suis Nova, ton assistant IA personnel ! Je suis là pour t'aider avec tes questions. N'hésite pas à me demander ce que tu veux apprendre !`,
      timestamp: new Date()
    }
  ])
  const [inputValue, setInputValue] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!inputValue.trim()) return

    const userMessage = {
      type: 'user',
      text: inputValue,
      timestamp: new Date()
    }

    setMessages([...messages, userMessage])
    const currentInput = inputValue
    setInputValue('')
    setIsTyping(true)

    // Call Claude AI API for real intelligent responses
    try {
      const botResponse = await getAIResponse(currentInput, points)
      setMessages(prev => [...prev, {
        type: 'bot',
        text: botResponse,
        timestamp: new Date()
      }])
    } catch (error) {
      console.error('Error getting AI response:', error)
      setMessages(prev => [...prev, {
        type: 'bot',
        text: '😊 Oups ! J\'ai un petit souci. Peux-tu réessayer ta question ?',
        timestamp: new Date()
      }])
    } finally {
      setIsTyping(false)
    }
  }


  const quickQuestions = [
    "Comment faire une addition ?",
    "Explique la multiplication",
    "J'ai besoin d'aide en maths",
    "C'est quoi une soustraction ?"
  ]

  return (
    <div className="mascot-container">
      <div className="mascot-header">
        <div className="mascot-avatar">🤖</div>
        <div className="mascot-info">
          <h3>Nova - Ton Assistant IA</h3>
          <p className="mascot-status">
            {isTyping ? '✍️ En train d\'écrire...' : '💚 En ligne'}
          </p>
        </div>
      </div>

      <div className="chat-messages">
        {messages.map((msg, idx) => (
          <div key={idx} className={`message ${msg.type}`}>
            <div className="message-bubble">
              {msg.text}
            </div>
            <div className="message-time">
              {msg.timestamp.toLocaleTimeString('fr-FR', {
                hour: '2-digit',
                minute: '2-digit'
              })}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="message bot">
            <div className="message-bubble typing">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="quick-questions">
        <p>Questions rapides :</p>
        <div className="quick-btns">
          {quickQuestions.map((q, idx) => (
            <button
              key={idx}
              onClick={() => setInputValue(q)}
              className="quick-btn"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="chat-input-form">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Pose ta question à Nova..."
          className="chat-input"
        />
        <button type="submit" className="send-btn" disabled={!inputValue.trim()}>
          Envoyer 📨
        </button>
      </form>
    </div>
  )
}

export default Mascot
