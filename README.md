# Apollo AI Quiz Generator

A full-stack web application that transforms any content into interactive AI-generated quizzes. Upload documents, audio files, YouTube videos, or paste text, and let AI create personalized multiple-choice quizzes for you.

## Features

- **Multiple Input Methods**:
  - PDF documents (with OCR text extraction)
  - Text files (.txt)
  - Audio files (.mp3, .wav, .m4a) with automatic transcription
  - YouTube video transcripts
  - Direct text input
  - Mix and match multiple sources in one quiz!

- **AI-Powered Quiz Generation**: Uses OpenAI GPT-4 to create intelligent, contextually relevant questions

- **Customizable Instructions**: Control quiz focus (big picture vs. details, theoretical vs. practical, etc.)

- **Interactive Quiz Interface**: Clean, modern UI with progress tracking

- **Instant Feedback**: Automatic grading with detailed results showing correct/incorrect answers

- **Demo Mode**: Three pre-loaded examples to try the app without custom content

## Tech Stack

### Frontend
- React 18
- Vite (build tool)
- Tailwind CSS (styling)
- Axios (HTTP client)

### Backend
- Node.js + Express
- OpenAI API (GPT-4 for quiz generation, Whisper for audio transcription)
- pdf-parse (PDF text extraction)
- youtube-transcript (YouTube video transcripts)
- Multer (file upload handling)

## Project Structure

```
Apollo-Quiz/
├── backend/
│   ├── src/
│   │   ├── server.js          # Express server
│   │   ├── quizProcessor.js   # Core processing logic
│   │   └── mockData.js        # Demo examples
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── QuizInput.jsx  # Input form
│   │   │   ├── Quiz.jsx       # Quiz interface
│   │   │   └── Results.jsx    # Results display
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
├── uploads/                   # Temporary file storage
└── README.md
```

## Installation

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- OpenAI API key ([Get one here](https://platform.openai.com/api-keys))

### Step 1: Clone the Repository
```bash
git clone <repository-url>
cd Apollo-Quiz
```

### Step 2: Backend Setup
```bash
cd backend
npm install

# Create .env file
cp .env.example .env

# Edit .env and add your OpenAI API key
# OPENAI_API_KEY=your_openai_api_key_here
```

### Step 3: Frontend Setup
```bash
cd ../frontend
npm install
```

## Running the Application

You need to run both the backend and frontend servers:

### Terminal 1 - Backend Server
```bash
cd backend
npm start
```
Backend runs on `http://localhost:3001`

### Terminal 2 - Frontend Server
```bash
cd frontend
npm run dev
```
Frontend runs on `http://localhost:3000`

Open your browser and navigate to `http://localhost:3000`

## Usage

### Option 1: Try the Demo Examples
1. Click on one of the three pre-loaded examples (Photosynthesis, World War II, or Machine Learning)
2. The form will auto-fill with sample content
3. Click "Generate Quiz"
4. Answer the questions and submit for grading

### Option 2: Create Your Own Quiz

1. **Provide Context** (at least one required):
   - Upload a PDF document
   - Upload a text file
   - Upload an audio file (will be transcribed)
   - Paste a YouTube video URL
   - Type or paste text directly

2. **Set Instructions** (max 100 words):
   - Guide the AI on what type of questions to generate
   - Example: "Focus on practical applications rather than theory"

3. **Choose Number of Questions**:
   - Use the slider to select between 3-10 questions

4. **Generate & Take Quiz**:
   - Click "Generate Quiz" and wait for AI processing
   - Answer all questions
   - Submit for instant grading

5. **View Results**:
   - See your score and percentage
   - Review each question with correct answers highlighted
   - Your incorrect answers are marked in red

## API Endpoints

### `GET /api/health`
Health check endpoint

### `GET /api/mock-examples`
Returns the three demo examples

### `POST /api/generate-quiz`
Generate a quiz from provided content

**Form Data:**
- `pdfFile` (optional): PDF file
- `txtFile` (optional): Text file
- `audioFile` (optional): Audio file
- `youtubeUrl` (optional): YouTube URL
- `customText` (optional): Plain text
- `instruction` (required): Quiz generation instructions (max 100 words)
- `numberOfQuestions` (required): 3-10
- `useMockExample` (optional): 'true' or 'false'

**Response:**
```json
{
  "quiz": {
    "questions": [
      {
        "question": "Question text?",
        "choices": ["A", "B", "C", "D"],
        "correctAnswer": 0
      }
    ]
  },
  "context": "Processed context preview..."
}
```

## Workflow

1. **Input Processing**:
   - PDF → OCR text extraction
   - TXT → Direct text reading
   - Audio → Whisper API transcription
   - YouTube → Transcript extraction
   - Text → Direct use

2. **Quiz Generation**:
   - All processed content is combined
   - Sent to GPT-4 with instructions
   - Returns structured JSON with questions

3. **Quiz Display**:
   - Frontend renders questions
   - User selects answers
   - Progress tracked in real-time

4. **Grading**:
   - Client-side comparison with correct answers
   - Instant feedback with color coding
   - Detailed results breakdown

## Configuration

### Environment Variables (backend/.env)
```env
OPENAI_API_KEY=your_api_key_here
PORT=3001
```

### Supported File Types
- **PDF**: .pdf
- **Text**: .txt
- **Audio**: .mp3, .wav, .m4a (max 50MB)

## Development

### Backend Development Mode
```bash
cd backend
npm run dev  # Auto-restarts on file changes
```

### Frontend Development Mode
```bash
cd frontend
npm run dev  # Hot module replacement enabled
```

### Build for Production
```bash
cd frontend
npm run build
```

## Troubleshooting

### "Failed to generate quiz"
- Check that your OpenAI API key is valid
- Ensure you have API credits available
- Check the backend console for detailed error messages

### Audio transcription failing
- Verify file size is under 50MB
- Ensure audio format is supported (.mp3, .wav, .m4a)
- Check OpenAI API credits

### YouTube transcript not found
- Some videos don't have transcripts available
- Try videos with captions/subtitles
- Ensure the URL is valid

### File upload not working
- Check file size limits (50MB max)
- Ensure the `uploads/` directory exists
- Check backend logs for errors

## Future Enhancements

- Support for more file formats (DOCX, PPTX, etc.)
- User accounts and quiz history
- Multiple question types (true/false, short answer)
- Difficulty level selection
- Quiz sharing functionality
- Export quiz as PDF
- Leaderboard and social features

## License

MIT License - Feel free to use this project for learning or commercial purposes.

## Credits

- OpenAI GPT-4 for quiz generation
- OpenAI Whisper for audio transcription
- Built with React, Vite, and Express

## Support

For issues or questions, please open an issue on the GitHub repository.
