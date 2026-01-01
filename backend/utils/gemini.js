import { GoogleGenerativeAI } from "@google/generative-ai";
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export const evaluateAnswer = async (question, answer) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      throw new Error("GEMINI_API_KEY not found");
    }
    const model = genAI.getGenerativeModel({
      model: "gemini-1.0-pro",
    });

    const prompt = `
      You are an interview evaluator.

      Interview Question:
      ${question}

      Candidate Answer:
      ${answer}

      Give short, constructive feedback in 2–3 lines.
      Do NOT include markdown or bullet points.`;

    const result = await model.generateContent(prompt);
    const feedback = result.response.text();

    if (!feedback || feedback.trim().length === 0) {
      throw new Error("Empty Gemini response");
    }

    return {
      feedback,
      score: 7, // static for now (can improve later)
    };
  } catch (error) {
    console.error("GEMINI ERROR:", error.message);

    // Graceful fallback (VERY IMPORTANT)
    return {
      feedback: "AI evaluation unavailable. Answer recorded.",
      score: 5,
    };
  }
};


export const generateQuestions = async (role, level) => {
  const model = genAI.getGenerativeModel({
    model: "models/gemini-1.5-flash",
  });

  const prompt = `
Generate 5 ${level} level interview questions for a ${role} role.
Questions should be realistic and commonly asked in interviews.
Return only the questions as a numbered list.
`;

  const result = await model.generateContent(prompt);
  const text = result.response.text();

  // Convert to array safely
  return text
    .split("\n")
    .filter((q) => q.trim().length > 5)
    .map((q) => q.replace(/^\d+[\).\s]+/, "").trim());
};

