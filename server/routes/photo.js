import express from 'express';
import { MODEL, ai } from '../gemini.js';

const router = express.Router();

const PROMPT = `You are a trivia question generator. Look at the image and write ONE fun multiple choice trivia question about it, including a fun fact about the answer. Reply as JSON with this exact shape: 
{"question": string, "options": [string, string, string, string], "answer": string, "funFact": string}
The "answer" must be exactly one of the four options. No preamble and no markdown.`;

router.post('/', async (req, res) => {
  const { image, mimeType } = req.body;

  const interaction = await ai.interactions.create({
    model: MODEL,
    input: [
      { type: "image", data: image, mime_type: mimeType},
      { type: "text", text: "Write a trivia question about this image." }
    ],
    system_instruction: PROMPT,
    generation_config: { temperature: 0.9 },
    response_format: { type: "text", mime_type: "application/json" }
  });

  console.log(interaction.output_text);

  const quiz = JSON.parse(interaction.output_text);
  res.json(quiz);
  });

export default router;
