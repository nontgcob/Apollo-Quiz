import express from 'express';
import cors from 'cors';
import multer from 'multer';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { processQuizGeneration } from './quizProcessor.js';
import { getMockExamples } from './mockData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../../uploads'));
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + '-' + file.originalname);
  }
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 50 * 1024 * 1024 } // 50MB limit
});

// Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running' });
});

app.get('/api/mock-examples', (req, res) => {
  try {
    const examples = getMockExamples();
    res.json(examples);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/generate-quiz', upload.fields([
  { name: 'pdfFile', maxCount: 1 },
  { name: 'txtFile', maxCount: 1 },
  { name: 'audioFile', maxCount: 1 }
]), async (req, res) => {
  try {
    const {
      youtubeUrl,
      customText,
      instruction,
      numberOfQuestions,
      useMockExample
    } = req.body;

    const files = req.files || {};

    const result = await processQuizGeneration({
      pdfFile: files.pdfFile?.[0],
      txtFile: files.txtFile?.[0],
      audioFile: files.audioFile?.[0],
      youtubeUrl,
      customText,
      instruction,
      numberOfQuestions: parseInt(numberOfQuestions) || 5,
      useMockExample: useMockExample === 'true'
    });

    res.json(result);
  } catch (error) {
    console.error('Error generating quiz:', error);
    res.status(500).json({
      error: error.message || 'Failed to generate quiz',
      details: error.stack
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
