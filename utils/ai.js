const axios = require("axios");

async function askAI(question) {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("Gemini API key missing");
  }

  const url =
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent";

  const prompt = `
Answer the following question using ONLY ONE WORD.
Do not use articles, explanations, or punctuation.

Question: ${question}
`;

  const response = await axios.post(
    url,
    {
      contents: [
        {
          parts: [{ text: prompt }]
        }
      ]
    },
    {
      params: {
        key: process.env.GEMINI_API_KEY
      },
      headers: {
        "Content-Type": "application/json"
      }
    }
  );

  const text =
    response.data?.candidates?.[0]?.content?.parts?.[0]?.text;

  if (!text) {
    throw new Error("Empty AI response");
  }

  return text.trim().split(/\s+/)[0].replace(/[^a-zA-Z]/g, "");
}

module.exports = { askAI };