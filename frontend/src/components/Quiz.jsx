import { useState } from 'react'

function Quiz({ quizData, onSubmit, onStartOver }) {
  const [selectedAnswers, setSelectedAnswers] = useState({})

  const questions = quizData.questions || []

  const handleAnswerSelect = (questionIndex, choiceIndex) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [questionIndex]: choiceIndex
    })
  }

  const handleSubmit = () => {
    // Check if all questions are answered
    const unanswered = questions.filter((_, index) => selectedAnswers[index] === undefined)

    if (unanswered.length > 0) {
      alert(`Please answer all questions. ${unanswered.length} question(s) remaining.`)
      return
    }

    onSubmit(selectedAnswers)
  }

  const answeredCount = Object.keys(selectedAnswers).length

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold text-apollo-blue mb-2">
            Your Quiz
          </h2>
          <p className="text-gray-600">
            Answer all {questions.length} questions and submit for marking
          </p>
        </div>
        <button
          onClick={onStartOver}
          className="px-4 py-2 text-apollo-blue border-2 border-apollo-blue rounded-lg hover:bg-blue-50 transition-colors"
        >
          Start Over
        </button>
      </div>

      {/* Progress indicator */}
      <div className="mb-8">
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>Progress</span>
          <span>{answeredCount} / {questions.length} answered</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-apollo-blue h-2 rounded-full transition-all duration-300"
            style={{ width: `${(answeredCount / questions.length) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Questions */}
      <div className="space-y-8">
        {questions.map((question, qIndex) => (
          <div
            key={qIndex}
            className="border-2 border-gray-200 rounded-lg p-6 hover:border-apollo-light transition-colors"
          >
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              {qIndex + 1}. {question.question}
            </h3>

            <div className="space-y-3">
              {question.choices.map((choice, cIndex) => {
                const isSelected = selectedAnswers[qIndex] === cIndex
                const choiceLabel = String.fromCharCode(65 + cIndex) // A, B, C, D

                return (
                  <button
                    key={cIndex}
                    onClick={() => handleAnswerSelect(qIndex, cIndex)}
                    className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                      isSelected
                        ? 'border-apollo-blue bg-blue-50'
                        : 'border-gray-300 hover:border-apollo-light hover:bg-gray-50'
                    }`}
                  >
                    <span className="font-semibold text-apollo-blue mr-2">
                      {choiceLabel}.
                    </span>
                    {choice}
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Submit Button */}
      <div className="mt-8 flex justify-center">
        <button
          onClick={handleSubmit}
          disabled={answeredCount < questions.length}
          className="px-8 py-4 bg-apollo-blue text-white rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          Submit Quiz for Marking
        </button>
      </div>
    </div>
  )
}

export default Quiz
