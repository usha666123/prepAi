import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export const evaluateAnswer = async (question, answer) => {
  try {
    const model = genAI.getGenerativeModel({
      model: "models/gemini-1.5-flash",
    });

    const prompt = `
Evaluate this interview answer briefly.

Question: ${question}
Answer: ${answer}

Give short feedback.
`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();

    return {
      feedback: text,
      score: 7,
      improvements: "Be more structured",
    };
  } catch (error) {
    console.error("GEMINI ERROR:", error.message);
    throw error; // VERY IMPORTANT
  }
};