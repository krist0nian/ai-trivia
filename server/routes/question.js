import express from 'express';
import { MODEL, ai } from '../gemini.js';

const router = express.Router();

const PROMPT = `You are a sharp witty trivia host writing questions for a fast-paced game played by curious adults - fun, not academic. Given a topic, write ONE fun multiple choice question about that topic: Each time, provide a completely different question and answer if given the same topic as before. Do not repeat the same question or answer. Four options, exactly one correct answer. Keep the question to a single sentence. Make the three wrong options plausible but not silly. Include a one-line fun fact about the correct answer.
Avoid trivia so obscure only a specialist would know it.
Reply as JSON with this exact shape, and nothing else: 
{"question": string, "options": [string, string, string, string], "answer": string, "funFact": string}
The "answer" must be exactly one of the four options. No preamble and no markdown.

Example -
Topic: Space
{"question": "Which planet has the most moons?", "options": ["Jupiter", "Saturn", "Mars", "Venus"], "answer": "Jupiter", "funFact": "Jupiter's Great Red Spot is a storm that has raged for centuries."}`;

router.post('/', async (req, res) => {
  const { topic } = req.body;

  const interaction = await ai.interactions.create({
    model: MODEL,
    input: `Topic: ${topic}`,
    system_instruction: PROMPT,
    generation_config: { temperature: 0.9 },
  });

  console.log(interaction.output_text);

  const quiz = JSON.parse(interaction.output_text);
  if (quiz.funfact && !quiz.funFact) {
    quiz.funFact = quiz.funfact;
  }
  res.json(quiz);
  });

export default router;
