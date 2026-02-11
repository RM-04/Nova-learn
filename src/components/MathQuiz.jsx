import { useState, useEffect } from 'react'
import './MathQuiz.css'
import { getMathExplanation } from '../services/aiService'

function MathQuiz({ addPoints }) {
  const [question, setQuestion] = useState(null)
  const [userAnswer, setUserAnswer] = useState('')
  const [feedback, setFeedback] = useState(null)
  const [streak, setStreak] = useState(0)
  const [loading, setLoading] = useState(false)

  const generateQuestion = () => {
    const operations = [
      { symbol: '+', name: 'addition' },
      { symbol: '-', name: 'soustraction' },
      { symbol: '×', name: 'multiplication' }
    ]

    const op = operations[Math.floor(Math.random() * operations.length)]
    let num1, num2, answer

    if (op.symbol === '+') {
      num1 = Math.floor(Math.random() * 20) + 1
      num2 = Math.floor(Math.random() * 20) + 1
      answer = num1 + num2
    } else if (op.symbol === '-') {
      num1 = Math.floor(Math.random() * 20) + 10
      num2 = Math.floor(Math.random() * num1)
      answer = num1 - num2
    } else {
      num1 = Math.floor(Math.random() * 10) + 1
      num2 = Math.floor(Math.random() * 10) + 1
      answer = num1 * num2
    }

    setQuestion({
      num1,
      num2,
      operation: op.symbol,
      operationName: op.name,
      answer
    })
    setUserAnswer('')
    setFeedback(null)
  }

  useEffect(() => {
    generateQuestion()
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!userAnswer) return

    const isCorrect = parseInt(userAnswer) === question.answer

    if (isCorrect) {
      const newStreak = streak + 1
      setStreak(newStreak)
      addPoints(10)

      setFeedback({
        type: 'success',
        message: '🎉 Bravo ! C\'est la bonne réponse !',
        detail: `Tu as gagné 10 points ! Série : ${newStreak} 🔥`
      })

      setTimeout(() => {
        generateQuestion()
      }, 2000)
    } else {
      setStreak(0)
      setFeedback({
        type: 'error',
        message: '😊 Pas tout à fait...',
        detail: `La bonne réponse était ${question.answer}. Essaie encore !`,
        explanation: await getAIExplanation(question)
      })
    }
  }

  const getAIExplanation = async (q) => {
    setLoading(true)
    try {
      // Utilise l'API Claude pour générer une explication personnalisée
      const explanation = await getMathExplanation(q)
      setLoading(false)
      return explanation
    } catch (error) {
      console.error('Error getting AI explanation:', error)
      setLoading(false)
      return 'Continue de t\'entraîner, tu vas y arriver ! 💪'
    }
  }

  if (!question) return <div>Chargement...</div>

  return (
    <div className="math-quiz">
      <div className="quiz-header">
        <h2>🎮 Quiz de Mathématiques</h2>
        <div className="streak-display">
          Série : {streak} 🔥
        </div>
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
            placeholder="Ta réponse..."
            className="answer-input"
            autoFocus
            disabled={feedback?.type === 'success'}
          />
          <button
            type="submit"
            className="submit-btn"
            disabled={!userAnswer || feedback?.type === 'success'}
          >
            Vérifier ✓
          </button>
        </form>

        {feedback && (
          <div className={`feedback ${feedback.type}`}>
            <div className="feedback-message">{feedback.message}</div>
            <div className="feedback-detail">{feedback.detail}</div>
            {feedback.explanation && (
              <div className="feedback-explanation">
                <strong>💡 Explication :</strong>
                <p>{loading ? 'Nova réfléchit...' : feedback.explanation}</p>
              </div>
            )}
          </div>
        )}
      </div>

      <button onClick={generateQuestion} className="new-question-btn">
        Nouvelle question 🔄
      </button>
    </div>
  )
}

export default MathQuiz
