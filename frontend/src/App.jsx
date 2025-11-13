import { useState } from 'react'
import axios from 'axios'
import QuizInput from './components/QuizInput'
import Quiz from './components/Quiz'
import Results from './components/Results'

function App() {
  const [currentView, setCurrentView] = useState('input') // 'input', 'quiz', 'results'
  const [quizData, setQuizData] = useState(null)
  const [userAnswers, setUserAnswers] = useState({})
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleGenerateQuiz = async (formData) => {
    setLoading(true)
    setError(null)

    try {
      const response = await axios.post('/api/generate-quiz', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })

      setQuizData(response.data.quiz)
      setUserAnswers({})
      setCurrentView('quiz')
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to generate quiz. Please try again.')
      console.error('Error generating quiz:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleQuizSubmit = (answers) => {
    setUserAnswers(answers)
    setCurrentView('results')
  }

  const handleStartOver = () => {
    setCurrentView('input')
    setQuizData(null)
    setUserAnswers({})
    setError(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold text-apollo-blue mb-3">
            Apollo AI Quiz Generator
          </h1>
          <p className="text-gray-600 text-lg">
            Transform any content into an interactive quiz powered by AI
          </p>
        </header>

        {error && (
          <div className="max-w-4xl mx-auto mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
            <p className="font-semibold">Error:</p>
            <p>{error}</p>
          </div>
        )}

        <main className="max-w-6xl mx-auto">
          {currentView === 'input' && (
            <QuizInput
              onGenerate={handleGenerateQuiz}
              loading={loading}
            />
          )}

          {currentView === 'quiz' && quizData && (
            <Quiz
              quizData={quizData}
              onSubmit={handleQuizSubmit}
              onStartOver={handleStartOver}
            />
          )}

          {currentView === 'results' && quizData && (
            <Results
              quizData={quizData}
              userAnswers={userAnswers}
              onStartOver={handleStartOver}
            />
          )}
        </main>

        <footer className="text-center mt-16 text-gray-500">
          <p>Powered by AI • Built with React & OpenAI</p>
        </footer>
      </div>
    </div>
  )
}

export default App
