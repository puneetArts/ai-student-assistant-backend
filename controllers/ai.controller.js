import { callOpenAI } from "../services/ai.service.js";
import { buildPrompt } from "../utils/promptBuilder.js";

export const generateAIResponse = async (req, res) => {
  try {
    const { prompt, mode } = req.body;

    if (!prompt || !mode) {
      return res.status(400).json({
        error: "Prompt and mode are required"
      });
    }

    const structuredPrompt = buildPrompt(prompt, mode);
    const aiResponse = await callOpenAI(structuredPrompt);

    res.json({ response: aiResponse });
  } catch (error) {
    console.error("AI Error:", error.message);
    res.status(500).json({
      error: "Failed to generate AI response"
    });
  }
};
