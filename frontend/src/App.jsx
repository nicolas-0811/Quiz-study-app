import { useState } from 'react'
import './App.css'

function App() {
  const [quizSize, setQuizSize] = useState(5)
  const [quiz, setQuiz] = useState(null)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState({})
  const [showResults, setShowResults] = useState(false)
  const [results, setResults] = useState(null)
  const [loading, setLoading] = useState(false)

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001'

  const generateQuiz = async () => {
    setLoading(true)
    try {
      const response = await fetch(`${API_URL}/api/quiz/${quizSize}`)
      const data = await response.json()
      setQuiz(data)
      setCurrentQuestion(0)
      setSelectedAnswers({})
      setShowResults(false)
      setResults(null)
    } catch (error) {
      console.error('Error generating quiz:', error)
      alert('Failed to generate quiz. Make sure the backend server is running.')
    } finally {
      setLoading(false)
    }
  }

  const handleAnswerSelect = (questionId, answerIndex) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [questionId]: answerIndex
    })
  }

  const handleNext = () => {
    if (currentQuestion < quiz.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const submitQuiz = async () => {
    const answers = quiz.map(q => ({
      questionId: q.id,
      correctAnswer: q.correctAnswer,
      selectedAnswer: selectedAnswers[q.id] !== undefined ? selectedAnswers[q.id] : -1
    }))

    try {
      const response = await fetch(`${API_URL}/api/quiz/submit`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ answers })
      })
      const data = await response.json()
      setResults(data)
      setShowResults(true)
    } catch (error) {
      console.error('Error submitting quiz:', error)
      alert('Failed to submit quiz.')
    }
  }

  const resetQuiz = () => {
    setQuiz(null)
    setCurrentQuestion(0)
    setSelectedAnswers({})
    setShowResults(false)
    setResults(null)
  }

  if (loading) {
    return (
      <div className="app">
        <div className="loading">Generating quiz...</div>
      </div>
    )
  }

  if (showResults && results) {
    return (
      <div className="app">
        <div className="results-container">
          <h1>Quiz Results</h1>
          <div className="score-card">
            <div className="score-large">{results.percentage}%</div>
            <div className="score-text">
              You got {results.score} out of {results.total} questions correct!
            </div>
          </div>
          
          <div className="results-details">
            <h2>Question Review</h2>
            {quiz.map((q, index) => {
              const result = results.results[index]
              const isCorrect = result.isCorrect
              const userAnswer = result.selectedAnswer
              const correctAnswer = result.correctAnswer
              
              return (
                <div key={q.id} className="result-item">
                  <div className="result-header">
                    <span className="question-number">Question {index + 1}</span>
                    <span className={`result-badge ${isCorrect ? 'correct' : 'incorrect'}`}>
                      {isCorrect ? '✓ Correct' : '✗ Incorrect'}
                    </span>
                  </div>
                  <p className="question-text">{q.question}</p>
                  
                  <div className="options-container-review">
                    {q.options.map((option, optionIndex) => {
                      let optionClass = 'option-button-review'
                      
                      // Highlight user's selected answer
                      if (userAnswer === optionIndex) {
                        if (isCorrect) {
                          optionClass += ' correct-answer-option'
                        } else {
                          optionClass += ' wrong-answer-option'
                        }
                      }
                      // Highlight correct answer if user got it wrong
                      else if (!isCorrect && correctAnswer === optionIndex) {
                        optionClass += ' correct-answer-option'
                      }
                      
                      return (
                        <div key={optionIndex} className={optionClass}>
                          <span className="option-letter">{String.fromCharCode(65 + optionIndex)}</span>
                          <span className="option-text">{option}</span>
                          {userAnswer === optionIndex && (
                            <span className="option-indicator">
                              {isCorrect ? '✓' : '✗'}
                            </span>
                          )}
                          {!isCorrect && correctAnswer === optionIndex && userAnswer !== optionIndex && (
                            <span className="option-indicator correct">✓</span>
                          )}
                        </div>
                      )
                    })}
                  </div>
                  
                  {userAnswer === -1 && (
                    <p className="not-answered">⚠ You did not answer this question</p>
                  )}
                </div>
              )
            })}
          </div>
          
          <button className="button button-primary" onClick={resetQuiz}>
            Generate New Quiz
          </button>
        </div>
      </div>
    )
  }

  if (!quiz) {
    return (
      <div className="app">
        <div className="welcome-container">
          <h1>📚 Quiz Study App</h1>
          <p className="subtitle">Test your knowledge with randomly generated quizzes!</p>
          
          <div className="quiz-setup">
            <h2>Select Quiz Size</h2>
            <div className="size-options">
              <button
                className={`size-button ${quizSize === 5 ? 'active' : ''}`}
                onClick={() => setQuizSize(5)}
              >
                5 Questions
              </button>
              <button
                className={`size-button ${quizSize === 10 ? 'active' : ''}`}
                onClick={() => setQuizSize(10)}
              >
                10 Questions
              </button>
              <button
                className={`size-button ${quizSize === 20 ? 'active' : ''}`}
                onClick={() => setQuizSize(20)}
              >
                20 Questions
              </button>
            </div>
            
            <button className="button button-primary button-large" onClick={generateQuiz}>
              Generate Quiz
            </button>
          </div>
        </div>
      </div>
    )
  }

  const currentQ = quiz[currentQuestion]
  const answeredCount = Object.keys(selectedAnswers).length
  const progress = ((currentQuestion + 1) / quiz.length) * 100

  return (
    <div className="app">
      <div className="quiz-container">
        <div className="quiz-header">
          <h1>Quiz in Progress</h1>
          <div className="progress-info">
            Question {currentQuestion + 1} of {quiz.length} | Answered: {answeredCount}/{quiz.length}
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }}></div>
          </div>
        </div>

        <div className="question-card">
          <h2 className="question-text">{currentQ.question}</h2>
          
          <div className="options-container">
            {currentQ.options.map((option, index) => (
              <button
                key={index}
                className={`option-button ${selectedAnswers[currentQ.id] === index ? 'selected' : ''}`}
                onClick={() => handleAnswerSelect(currentQ.id, index)}
              >
                <span className="option-letter">{String.fromCharCode(65 + index)}</span>
                <span className="option-text">{option}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="navigation-buttons">
          <button
            className="button button-secondary"
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
          >
            ← Previous
          </button>
          
          {currentQuestion === quiz.length - 1 ? (
            <button
              className="button button-primary"
              onClick={submitQuiz}
            >
              Submit Quiz
            </button>
          ) : (
            <button
              className="button button-primary"
              onClick={handleNext}
            >
              Next →
            </button>
          )}
        </div>

        <button className="button button-text" onClick={resetQuiz}>
          Cancel Quiz
        </button>
      </div>
    </div>
  )
}

export default App

