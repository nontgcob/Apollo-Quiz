import { useMemo } from 'react'

function Results({ quizData, userAnswers, onStartOver }) {
  const questions = quizData.questions || []

  const { score, percentage, results } = useMemo(() => {
    let correctCount = 0
    const questionResults = []

    questions.forEach((question, index) => {
      const userAnswer = userAnswers[index]
      const correctAnswer = question.correctAnswer
      const isCorrect = userAnswer === correctAnswer

      if (isCorrect) {
        correctCount++
      }

      questionResults.push({
        question: question.question,
        choices: question.choices,
        userAnswer,
        correctAnswer,
        isCorrect
      })
    })

    return {
      score: correctCount,
      percentage: Math.round((correctCount / questions.length) * 100),
      results: questionResults
    }
  }, [questions, userAnswers])

  const getScoreColor = () => {
    if (percentage >= 80) return 'text-green-600'
    if (percentage >= 60) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getScoreMessage = () => {
    if (percentage >= 90) return 'Outstanding! 🎉'
    if (percentage >= 80) return 'Great job! 🌟'
    if (percentage >= 70) return 'Good work! 👍'
    if (percentage >= 60) return 'Not bad! 👌'
    return 'Keep practicing! 💪'
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8">
      {/* Score Section */}
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-apollo-blue mb-4">
          Quiz Results
        </h2>

        <div className="inline-block bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 mb-4">
          <div className={`text-6xl font-bold mb-2 ${getScoreColor()}`}>
            {percentage}%
          </div>
          <div className="text-xl text-gray-700 mb-2">
            {score} out of {questions.length} correct
          </div>
          <div className="text-2xl font-semibold text-apollo-blue">
            {getScoreMessage()}
          </div>
        </div>

        <button
          onClick={onStartOver}
          className="px-6 py-3 bg-apollo-blue text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
        >
          Create Another Quiz
        </button>
      </div>

      {/* Detailed Results */}
      <div>
        <h3 className="text-2xl font-semibold text-gray-800 mb-6">
          Question Review
        </h3>

        <div className="space-y-6">
          {results.map((result, index) => {
            const choiceLabel = (i) => String.fromCharCode(65 + i)

            return (
              <div
                key={index}
                className={`border-2 rounded-lg p-6 ${
                  result.isCorrect
                    ? 'border-green-300 bg-green-50'
                    : 'border-red-300 bg-red-50'
                }`}
              >
                {/* Question */}
                <div className="flex items-start mb-4">
                  <div
                    className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold text-white mr-3 ${
                      result.isCorrect ? 'bg-green-500' : 'bg-red-500'
                    }`}
                  >
                    {result.isCorrect ? '✓' : '✗'}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-lg text-gray-800">
                      {index + 1}. {result.question}
                    </h4>
                  </div>
                </div>

                {/* Choices */}
                <div className="ml-11 space-y-2">
                  {result.choices.map((choice, cIndex) => {
                    const isUserAnswer = result.userAnswer === cIndex
                    const isCorrectAnswer = result.correctAnswer === cIndex

                    let bgColor = 'bg-white'
                    let borderColor = 'border-gray-200'
                    let textColor = 'text-gray-700'

                    if (isCorrectAnswer) {
                      bgColor = 'bg-green-100'
                      borderColor = 'border-green-500'
                      textColor = 'text-green-900'
                    } else if (isUserAnswer && !result.isCorrect) {
                      bgColor = 'bg-red-100'
                      borderColor = 'border-red-500'
                      textColor = 'text-red-900'
                    }

                    return (
                      <div
                        key={cIndex}
                        className={`p-3 rounded-lg border-2 ${bgColor} ${borderColor}`}
                      >
                        <div className="flex items-center justify-between">
                          <span className={textColor}>
                            <span className="font-semibold mr-2">
                              {choiceLabel(cIndex)}.
                            </span>
                            {choice}
                          </span>
                          <div className="flex items-center space-x-2">
                            {isUserAnswer && (
                              <span className="text-xs font-semibold px-2 py-1 bg-blue-100 text-blue-800 rounded">
                                Your Answer
                              </span>
                            )}
                            {isCorrectAnswer && (
                              <span className="text-xs font-semibold px-2 py-1 bg-green-200 text-green-800 rounded">
                                Correct Answer
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Footer Button */}
      <div className="mt-10 text-center">
        <button
          onClick={onStartOver}
          className="px-8 py-3 bg-apollo-blue text-white rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors"
        >
          Create Another Quiz
        </button>
      </div>
    </div>
  )
}

export default Results
