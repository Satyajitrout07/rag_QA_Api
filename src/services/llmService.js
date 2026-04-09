import dotenv from "dotenv";
dotenv.config();

import OpenAI from "openai";

// 🔁 Toggle this (true = mock, false = real API)
const USE_MOCK = true;

// ✅ Initialize OpenAI only if needed
let client;
if (!USE_MOCK) {
  client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });
}

// 🧠 MAIN FUNCTION
export const askLLM = async (context, question) => {
  try {
    // 🟢 MOCK MODE (recommended for your assignment)
    if (USE_MOCK) {
      return `Mock Answer: Based on docs → ${context}`;
    }

    // 🔵 REAL OPENAI MODE
    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You are a helpful assistant that answers using given context only.",
        },
        {
          role: "user",
          content: `Context: ${context}\nQuestion: ${question}`,
        },
      ],
    });

    return response.choices[0].message.content;
  } catch (error) {
    console.error("LLM ERROR:", error.message);

    // fallback (important for stability)
    return "Something went wrong while generating answer.";
  }
};
