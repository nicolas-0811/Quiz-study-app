const express = require('express');
const cors = require('cors');
const questionsBank = require('./questionsBank.json');

const app = express();
const PORT = process.env.PORT || 3001;

// CORS configuration - allows requests from your frontend
const corsOptions = {
  origin: process.env.FRONTEND_URL || ['http://localhost:3000', 'http://localhost:5173'],
  credentials: true
};

app.use(cors(corsOptions));
app.use(express.json());

// Get all questions (for admin purposes)
app.get('/api/questions', (req, res) => {
  res.json(questionsBank);
});

// Generate a quiz with specified number of questions
app.get('/api/quiz/:count', (req, res) => {
  const count = parseInt(req.params.count);
  
  if (![5, 10].includes(count)) {
    return res.status(400).json({ error: 'Quiz count must be 5 or 10' });
  }
  
  if (count > questionsBank.length) {
    return res.status(400).json({ 
      error: `Not enough questions in bank. Only ${questionsBank.length} available.` 
    });
  }
  
  // Shuffle and select random questions
  const shuffled = [...questionsBank].sort(() => 0.5 - Math.random());
  const selectedQuestions = shuffled.slice(0, count);
  
  // Remove correct answer from response (send separately for checking)
  const quiz = selectedQuestions.map((q, index) => ({
    id: index,
    question: q.question,
    options: q.options,
    correctAnswer: q.correctAnswer
  }));
  
  res.json(quiz);
});

// Check answers
app.post('/api/quiz/submit', (req, res) => {
  const { answers } = req.body;
  
  let correct = 0;
  const results = answers.map(answer => {
    const isCorrect = answer.selectedAnswer === answer.correctAnswer;
    if (isCorrect) correct++;
    return {
      questionId: answer.questionId,
      isCorrect,
      correctAnswer: answer.correctAnswer,
      selectedAnswer: answer.selectedAnswer
    };
  });
  
  res.json({
    score: correct,
    total: answers.length,
    percentage: Math.round((correct / answers.length) * 100),
    results
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

