import { useState, useEffect } from 'react'
import axios from 'axios'

function QuizInput({ onGenerate, loading }) {
  const [mockExamples, setMockExamples] = useState([])
  const [selectedExample, setSelectedExample] = useState(null)

  // Form state
  const [pdfFile, setPdfFile] = useState(null)
  const [txtFile, setTxtFile] = useState(null)
  const [audioFile, setAudioFile] = useState(null)
  const [youtubeUrl, setYoutubeUrl] = useState('')
  const [customText, setCustomText] = useState('')
  const [instruction, setInstruction] = useState('')
  const [numberOfQuestions, setNumberOfQuestions] = useState(5)
  const [wordCount, setWordCount] = useState(0)

  useEffect(() => {
    // Fetch mock examples
    axios.get('/api/mock-examples')
      .then(response => setMockExamples(response.data))
      .catch(error => console.error('Error fetching examples:', error))
  }, [])

  useEffect(() => {
    // Update word count
    const words = instruction.trim().split(/\s+/).filter(w => w.length > 0)
    setWordCount(words.length)
  }, [instruction])

  const handleExampleSelect = (example) => {
    if (selectedExample?.id === example.id) {
      // Deselect
      setSelectedExample(null)
      setCustomText('')
      setInstruction('')
      setNumberOfQuestions(5)
    } else {
      // Select new example
      setSelectedExample(example)
      setCustomText(example.context)
      setInstruction(example.instruction)
      setNumberOfQuestions(example.numberOfQuestions)
      // Clear files and URLs when using example
      setPdfFile(null)
      setTxtFile(null)
      setAudioFile(null)
      setYoutubeUrl('')
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    // Validation
    if (!pdfFile && !txtFile && !audioFile && !youtubeUrl.trim() && !customText.trim()) {
      alert('Please provide at least one context source (file, URL, or text)')
      return
    }

    if (!instruction.trim()) {
      alert('Please provide quiz generation instructions')
      return
    }

    if (wordCount > 100) {
      alert(`Instruction must be less than 100 words (current: ${wordCount} words)`)
      return
    }

    // Create form data
    const formData = new FormData()

    if (pdfFile) formData.append('pdfFile', pdfFile)
    if (txtFile) formData.append('txtFile', txtFile)
    if (audioFile) formData.append('audioFile', audioFile)
    if (youtubeUrl.trim()) formData.append('youtubeUrl', youtubeUrl.trim())
    if (customText.trim()) formData.append('customText', customText.trim())
    formData.append('instruction', instruction.trim())
    formData.append('numberOfQuestions', numberOfQuestions.toString())
    formData.append('useMockExample', selectedExample ? 'true' : 'false')

    onGenerate(formData)
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8">
      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Mock Examples Section */}
        <div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            1. Pick an Example (Optional)
          </h2>
          <p className="text-gray-600 mb-4">
            Try these pre-made examples to see how it works
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {mockExamples.map((example) => (
              <button
                key={example.id}
                type="button"
                onClick={() => handleExampleSelect(example)}
                className={`p-4 border-2 rounded-lg text-left transition-all ${
                  selectedExample?.id === example.id
                    ? 'border-apollo-blue bg-blue-50'
                    : 'border-gray-300 hover:border-apollo-light'
                }`}
              >
                <h3 className="font-semibold text-lg mb-2">{example.title}</h3>
                <p className="text-sm text-gray-600">{example.description}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Quiz Context Section */}
        <div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            2. Quiz Context
          </h2>
          <p className="text-gray-600 mb-4">
            Provide at least one source (you can provide multiple)
          </p>

          <div className="space-y-4">
            {/* PDF Upload */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                PDF Document
              </label>
              <input
                type="file"
                accept=".pdf"
                onChange={(e) => setPdfFile(e.target.files[0])}
                disabled={selectedExample !== null}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-apollo-blue focus:border-transparent disabled:bg-gray-100"
              />
              {pdfFile && (
                <p className="text-sm text-green-600 mt-1">Selected: {pdfFile.name}</p>
              )}
            </div>

            {/* TXT Upload */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Text File (.txt)
              </label>
              <input
                type="file"
                accept=".txt"
                onChange={(e) => setTxtFile(e.target.files[0])}
                disabled={selectedExample !== null}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-apollo-blue focus:border-transparent disabled:bg-gray-100"
              />
              {txtFile && (
                <p className="text-sm text-green-600 mt-1">Selected: {txtFile.name}</p>
              )}
            </div>

            {/* Audio Upload */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Audio File (.mp3, .wav, .m4a)
              </label>
              <input
                type="file"
                accept=".mp3,.wav,.m4a"
                onChange={(e) => setAudioFile(e.target.files[0])}
                disabled={selectedExample !== null}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-apollo-blue focus:border-transparent disabled:bg-gray-100"
              />
              {audioFile && (
                <p className="text-sm text-green-600 mt-1">Selected: {audioFile.name}</p>
              )}
            </div>

            {/* YouTube URL */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                YouTube Video URL
              </label>
              <input
                type="url"
                value={youtubeUrl}
                onChange={(e) => setYoutubeUrl(e.target.value)}
                disabled={selectedExample !== null}
                placeholder="https://www.youtube.com/watch?v=..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-apollo-blue focus:border-transparent disabled:bg-gray-100"
              />
            </div>

            {/* Custom Text */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Custom Text
              </label>
              <textarea
                value={customText}
                onChange={(e) => setCustomText(e.target.value)}
                disabled={selectedExample !== null}
                placeholder="Paste your text content here..."
                rows={6}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-apollo-blue focus:border-transparent disabled:bg-gray-100"
              />
            </div>
          </div>
        </div>

        {/* Instruction Section */}
        <div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            3. Quiz Generation Instruction
          </h2>
          <textarea
            value={instruction}
            onChange={(e) => setInstruction(e.target.value)}
            placeholder="E.g., Prioritize questions that focus on the big picture and theoretical concepts/ideas rather than specific names or terminology"
            rows={3}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-apollo-blue focus:border-transparent"
            required
          />
          <p className={`text-sm mt-1 ${wordCount > 100 ? 'text-red-600' : 'text-gray-500'}`}>
            Word count: {wordCount} / 100
          </p>
        </div>

        {/* Number of Questions */}
        <div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            4. Number of Questions
          </h2>
          <div className="flex items-center space-x-4">
            <input
              type="range"
              min="3"
              max="10"
              step="1"
              value={numberOfQuestions}
              onChange={(e) => setNumberOfQuestions(parseInt(e.target.value))}
              className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            />
            <span className="text-2xl font-bold text-apollo-blue w-12 text-center">
              {numberOfQuestions}
            </span>
          </div>
        </div>

        {/* Submit Button */}
        <div className="pt-4">
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-apollo-blue text-white py-4 px-6 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Generating Quiz...
              </span>
            ) : (
              'Generate Quiz'
            )}
          </button>
        </div>
      </form>
    </div>
  )
}

export default QuizInput
