# Quiz Study App 📚

A web application to help students study for tests by generating random quizzes from a question bank.

## Features

- 🎯 Generate quizzes with 5, 10, or 20 questions
- ❓ Multiple choice questions
- 📊 Instant scoring and feedback
- ✅ Review correct and incorrect answers
- 🎨 Beautiful, modern UI
- 📱 Responsive design

## Tech Stack

**Frontend:**
- React
- Vite
- CSS3

**Backend:**
- Node.js
- Express
- CORS

## Project Structure

```
app-metodos-investigacion/
├── backend/
│   ├── server.js           # Express server
│   └── questionsBank.json  # Question database
├── frontend/
│   ├── src/
│   │   ├── App.jsx         # Main React component
│   │   ├── App.css         # Application styles
│   │   ├── main.jsx        # React entry point
│   │   └── index.css       # Global styles
│   ├── index.html          # HTML template
│   ├── vite.config.js      # Vite configuration
│   └── package.json        # Frontend dependencies
├── package.json            # Root package.json
└── README.md              # This file
```

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm

### Setup

1. **Install all dependencies:**
   ```bash
   npm run install-all
   ```

   Or install manually:
   ```bash
   # Install backend dependencies
   npm install

   # Install frontend dependencies
   cd frontend
   npm install
   cd ..
   ```

## Running the Application

### Option 1: Run both servers simultaneously (recommended)

```bash
npm run dev
```

This will start both the backend server (port 3001) and frontend development server (port 3000).

### Option 2: Run servers separately

**Terminal 1 - Backend:**
```bash
npm run server
```

**Terminal 2 - Frontend:**
```bash
npm run client
```

## Usage

1. Open your browser and navigate to `http://localhost:3000`
2. Select your desired quiz size (5, 10, or 20 questions)
3. Click "Generate Quiz" to start
4. Answer the questions by clicking on the options
5. Navigate between questions using Previous/Next buttons
6. Submit your quiz when finished
7. Review your results and see which answers were correct

## API Endpoints

### `GET /api/quiz/:count`
Generate a new quiz with the specified number of questions.

**Parameters:**
- `count`: Number of questions (5, 10, or 20)

**Response:**
```json
[
  {
    "id": 0,
    "question": "Question text?",
    "options": ["Option 1", "Option 2", "Option 3", "Option 4"],
    "correctAnswer": 1
  }
]
```

### `POST /api/quiz/submit`
Submit quiz answers and get results.

**Request Body:**
```json
{
  "answers": [
    {
      "questionId": 0,
      "correctAnswer": 1,
      "selectedAnswer": 1
    }
  ]
}
```

**Response:**
```json
{
  "score": 8,
  "total": 10,
  "percentage": 80,
  "results": [...]
}
```

### `GET /api/questions`
Get all questions from the question bank (for admin purposes).

## Customizing Questions

To add or modify questions, edit `backend/questionsBank.json`. Each question should follow this format:

```json
{
  "id": 1,
  "question": "Your question text here?",
  "options": [
    "Option A",
    "Option B", 
    "Option C",
    "Option D"
  ],
  "correctAnswer": 0
}
```

**Note:** `correctAnswer` is zero-indexed (0 = first option, 1 = second option, etc.)

## Development

- The frontend uses Vite for fast hot-module replacement (HMR)
- The backend automatically serves the question bank from JSON
- Questions are randomly shuffled for each quiz generation

## Troubleshooting

**"Failed to generate quiz" error:**
- Make sure the backend server is running on port 3001
- Check that `backend/questionsBank.json` exists and contains valid JSON

**Port already in use:**
- Change the port in `backend/server.js` (backend) or `frontend/vite.config.js` (frontend)

**CORS errors:**
- Ensure the backend CORS configuration allows requests from `http://localhost:3000`

## Future Enhancements

- [ ] User authentication and progress tracking
- [ ] Question categories/topics
- [ ] Timer mode for timed quizzes
- [ ] Difficulty levels
- [ ] Admin panel to add questions via UI
- [ ] Export results as PDF
- [ ] Study mode with hints
- [ ] Leaderboards

## 🚀 Deployment

Want to share this app with others online? Check out [DEPLOYMENT.md](DEPLOYMENT.md) for step-by-step instructions to deploy for **FREE** on Render, Railway, or Vercel!

The app is already configured for deployment with:
- ✅ Environment variable support
- ✅ Production-ready CORS
- ✅ Dynamic port configuration

## License

MIT

## Contributing

Feel free to fork this project and submit pull requests with improvements!

