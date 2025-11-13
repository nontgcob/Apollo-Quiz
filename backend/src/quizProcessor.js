import fs from 'fs/promises';
import pdfParse from 'pdf-parse';
import { YoutubeTranscript } from 'youtube-transcript';
import OpenAI from 'openai';
import { getMockExamples } from './mockData.js';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

/**
 * Extract text from PDF file
 */
async function processPDF(filePath) {
  try {
    const dataBuffer = await fs.readFile(filePath);
    const data = await pdfParse(dataBuffer);
    return data.text;
  } catch (error) {
    throw new Error(`PDF processing failed: ${error.message}`);
  }
}

/**
 * Extract text from TXT file
 */
async function processTXT(filePath) {
  try {
    const text = await fs.readFile(filePath, 'utf-8');
    return text;
  } catch (error) {
    throw new Error(`TXT processing failed: ${error.message}`);
  }
}

/**
 * Transcribe audio file using OpenAI Whisper
 */
async function processAudio(filePath) {
  try {
    const transcription = await openai.audio.transcriptions.create({
      file: await fs.readFile(filePath),
      model: "whisper-1",
    });
    return transcription.text;
  } catch (error) {
    throw new Error(`Audio transcription failed: ${error.message}`);
  }
}

/**
 * Extract transcript from YouTube video
 */
async function processYouTube(url) {
  try {
    const transcript = await YoutubeTranscript.fetchTranscript(url);
    return transcript.map(item => item.text).join(' ');
  } catch (error) {
    throw new Error(`YouTube transcript extraction failed: ${error.message}`);
  }
}

/**
 * Generate quiz using OpenAI API
 */
async function generateQuizWithLLM(context, instruction, numberOfQuestions) {
  const systemPrompt = `You are an educational quiz generator. Generate multiple choice quizzes based on the provided context.

Rules:
1. Generate exactly ${numberOfQuestions} questions
2. Each question must have exactly 4 answer choices (A, B, C, D)
3. Mark the correct answer
4. Follow the user's instruction for quiz style
5. Return ONLY valid JSON in the exact format specified below

Response format (JSON):
{
  "questions": [
    {
      "question": "Question text here?",
      "choices": ["Choice A", "Choice B", "Choice C", "Choice D"],
      "correctAnswer": 0
    }
  ]
}

Note: correctAnswer is the index (0-3) of the correct choice in the choices array.`;

  const userPrompt = `Context for quiz generation:
${context}

Instruction: ${instruction}

Generate ${numberOfQuestions} multiple choice questions based on this context.`;

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4-turbo-preview",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt }
      ],
      response_format: { type: "json_object" },
      temperature: 0.7,
    });

    const response = JSON.parse(completion.choices[0].message.content);
    return response;
  } catch (error) {
    throw new Error(`LLM generation failed: ${error.message}`);
  }
}

/**
 * Main quiz processing function
 */
export async function processQuizGeneration(params) {
  const {
    pdfFile,
    txtFile,
    audioFile,
    youtubeUrl,
    customText,
    instruction,
    numberOfQuestions,
    useMockExample
  } = params;

  // If using mock example, return mock data
  if (useMockExample) {
    const mockExamples = getMockExamples();
    const mockData = mockExamples[0]; // Return first example
    return {
      quiz: mockData.expectedOutput,
      context: mockData.context.substring(0, 500) + '...'
    };
  }

  let contextParts = [];

  try {
    // Process PDF
    if (pdfFile) {
      console.log('Processing PDF file...');
      const pdfText = await processPDF(pdfFile.path);
      contextParts.push(`[PDF Content]\n${pdfText}`);
      // Clean up uploaded file
      await fs.unlink(pdfFile.path).catch(console.error);
    }

    // Process TXT
    if (txtFile) {
      console.log('Processing TXT file...');
      const txtText = await processTXT(txtFile.path);
      contextParts.push(`[Text File Content]\n${txtText}`);
      // Clean up uploaded file
      await fs.unlink(txtFile.path).catch(console.error);
    }

    // Process Audio
    if (audioFile) {
      console.log('Processing audio file...');
      const audioText = await processAudio(audioFile.path);
      contextParts.push(`[Audio Transcription]\n${audioText}`);
      // Clean up uploaded file
      await fs.unlink(audioFile.path).catch(console.error);
    }

    // Process YouTube
    if (youtubeUrl && youtubeUrl.trim()) {
      console.log('Processing YouTube URL...');
      const youtubeText = await processYouTube(youtubeUrl.trim());
      contextParts.push(`[YouTube Transcript]\n${youtubeText}`);
    }

    // Process custom text
    if (customText && customText.trim()) {
      contextParts.push(`[Custom Text]\n${customText.trim()}`);
    }

    // Validate that we have at least one context source
    if (contextParts.length === 0) {
      throw new Error('Please provide at least one context source (file, URL, or text)');
    }

    // Combine all context
    const fullContext = contextParts.join('\n\n---\n\n');

    // Validate instruction
    if (!instruction || instruction.trim().length === 0) {
      throw new Error('Please provide quiz generation instructions');
    }

    const wordCount = instruction.trim().split(/\s+/).length;
    if (wordCount > 100) {
      throw new Error(`Instruction must be less than 100 words (current: ${wordCount} words)`);
    }

    // Generate quiz using LLM
    console.log('Generating quiz with LLM...');
    const quizData = await generateQuizWithLLM(fullContext, instruction, numberOfQuestions);

    return {
      quiz: quizData,
      context: fullContext.substring(0, 1000) + (fullContext.length > 1000 ? '...' : '')
    };

  } catch (error) {
    // Clean up any remaining files
    if (pdfFile) await fs.unlink(pdfFile.path).catch(() => {});
    if (txtFile) await fs.unlink(txtFile.path).catch(() => {});
    if (audioFile) await fs.unlink(audioFile.path).catch(() => {});

    throw error;
  }
}
