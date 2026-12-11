import express from 'express';
import { MODEL, ai } from '../gemini.js';

const router = express.Router();

const PROMPT = `You are a helpful trivia host. Give one short, useful hint for the multiple-choice question provided.
Do not state the answer, identify the correct option, or make the answer obvious. Reply with only the hint, with no preamble.`;

router.post('/', async (req, res, next) => {
  const { question, options } = req.body;

  if (
    typeof question !== 'string' ||
    !question.trim() ||
    !Array.isArray(options) ||
    options.length !== 4 ||
    options.some((option) => typeof option !== 'string')
  ) {
    return res.status(400).json({ error: 'A question and four options are required.' });
  }

  try {
    const interaction = await ai.interactions.create({
      model: MODEL,
      input: `Question: ${question}\nOptions:\n${options.join('\n')}`,
      system_instruction: PROMPT,
      generation_config: { temperature: 0.7 },
    });

    const hint = interaction.output_text?.trim();
    if (!hint) {
      throw new Error('The AI did not return a hint.');
    }

    res.json({ hint });
  } catch (error) {
    next(error);
  }
});

export default router;
