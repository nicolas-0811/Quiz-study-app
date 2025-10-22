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
  const [studentName, setStudentName] = useState('')

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001'

  const generateQuiz = async () => {
    if (!studentName.trim()) {
      alert('Por favor, ingresa tu nombre antes de comenzar el cuestionario.')
      return
    }
    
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
      alert('No se pudo generar el cuestionario. Asegúrate de que el servidor backend esté funcionando.')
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
      alert('No se pudo enviar el cuestionario.')
    }
  }

  const resetQuiz = () => {
    setQuiz(null)
    setCurrentQuestion(0)
    setSelectedAnswers({})
    setShowResults(false)
    setResults(null)
    setStudentName('')
  }

  if (loading) {
    return (
      <div className="app">
        <div className="loading">Generando cuestionario...</div>
      </div>
    )
  }

  if (showResults && results) {
    return (
      <div className="app">
        <div className="results-container">
          <h1>Resultados del Cuestionario</h1>
          <div className="student-name-display">
            <strong>Estudiante:</strong> {studentName}
          </div>
          <div className="score-card">
            <div className="score-large">{results.percentage}%</div>
            <div className="score-text">
              ¡Obtuviste {results.score} de {results.total} preguntas correctas!
            </div>
          </div>
          
          <div className="results-details">
            <h2>Revisión de Preguntas</h2>
            {quiz.map((q, index) => {
              const result = results.results[index]
              const isCorrect = result.isCorrect
              const userAnswer = result.selectedAnswer
              const correctAnswer = result.correctAnswer
              
              return (
                <div key={q.id} className="result-item">
                  <div className="result-header">
                    <span className="question-number">Pregunta {index + 1}</span>
                    <span className={`result-badge ${isCorrect ? 'correct' : 'incorrect'}`}>
                      {isCorrect ? '✓ Correcta' : '✗ Incorrecta'}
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
                    <p className="not-answered">⚠ No respondiste esta pregunta</p>
                  )}
                </div>
              )
            })}
          </div>
          
          <button className="button button-primary" onClick={resetQuiz}>
            Generar Nuevo Cuestionario
          </button>
        </div>
      </div>
    )
  }

  if (!quiz) {
    return (
      <div className="app">
        <div className="welcome-container">
          <h1>📚 Aplicación de Cuestionarios</h1>
          <p className="subtitle">¡Pon a prueba tus conocimientos con cuestionarios generados aleatoriamente!</p>
          
          <div className="quiz-setup">
            <h2>Ingresa tu Nombre</h2>
            <input
              type="text"
              className="name-input"
              placeholder="Escribe tu nombre aquí..."
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              maxLength={50}
            />
            
            <h2>Selecciona el Tamaño del Cuestionario</h2>
            <div className="size-options">
              <button
                className={`size-button ${quizSize === 5 ? 'active' : ''}`}
                onClick={() => setQuizSize(5)}
              >
                5 Preguntas
              </button>
              <button
                className={`size-button ${quizSize === 10 ? 'active' : ''}`}
                onClick={() => setQuizSize(10)}
              >
                10 Preguntas
              </button>
            </div>
            
            <button className="button button-primary button-large" onClick={generateQuiz}>
              Generar Cuestionario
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
          <h1>Cuestionario en Progreso</h1>
          <div className="progress-info">
            Pregunta {currentQuestion + 1} de {quiz.length} | Respondidas: {answeredCount}/{quiz.length}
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
            ← Anterior
          </button>
          
          {currentQuestion === quiz.length - 1 ? (
            <button
              className="button button-primary"
              onClick={submitQuiz}
            >
              Enviar Cuestionario
            </button>
          ) : (
            <button
              className="button button-primary"
              onClick={handleNext}
            >
              Siguiente →
            </button>
          )}
        </div>

        <button className="button button-text" onClick={resetQuiz}>
          Cancelar Cuestionario
        </button>
      </div>
    </div>
  )
}

export default App

