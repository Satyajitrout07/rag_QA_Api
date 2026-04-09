import { getRelevantDocs } from "../services/ragService.js";
import { askLLM } from "../services/llmService.js";

export const askQuestion = async (req, res) => {
  try {
    const { question } = req.body;

    // ❗ Validate input
    if (!question) {
      return res.status(400).json({ error: "Question is required" });
    }

    // 1. Get docs
    const docs = await getRelevantDocs(question);

    if (docs.length === 0) {
      return res.json({
        answer: "No relevant documents found",
        sources: [],
        confidence: "low",
      });
    }

    // 2. Build context
    const context = docs.map((d) => d.content).join("\n");

    // 3. Ask LLM (mock)
    const answer = await askLLM(context, question);

    // 4. Send response
    res.json({
      answer,
      sources: docs.map((d) => d._id),
      confidence: "medium",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
};
