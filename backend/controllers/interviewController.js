import Interview from "../models/Interview.js";
import { evaluateAnswer } from "../utils/gemini.js";


export const getInterviewHistory = async (req, res) => {
  try {
    const interviews = await Interview.find({ user: req.user._id })
      .sort({ createdAt: -1 });

    res.status(200).json(interviews);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch interview history" });
  }
};


export const startInterview = async (req, res) => {
  const { role } = req.body;

  const questions = [
    `Explain ${role}`,
    `What are the challenges in ${role}?`,
    `Describe a real-world project related to ${role}`,
  ];

  const interview = await Interview.create({
    user: req.user._id,
    role,
    questions,
    answers: [],
    feedback: [],
    score: 0,
  });

  res.json({ interviewId: interview._id, question: questions[0] });
};

// export const submitAnswer = async (req, res) => {
//     console.log("submit answer here",req.body);
//   try {
//     const { interviewId, answer } = req.body;


//     const interview = await Interview.findById(interviewId);

//     const question =
//       interview.questions[interview.answers.length];

//     // AI evaluation
//     const aiResult = await evaluateAnswer(question, answer);

//     interview.answers.push(answer);
//     interview.feedback.push(aiResult.feedback);
//     interview.score += aiResult.score;

//     await interview.save();

//     const nextQuestion =
//       interview.questions[interview.answers.length] || null;

//     res.json({
//       feedback: aiResult.feedback,
//       score: interview.score,
//       improvements: aiResult.improvements,
//       nextQuestion,
//     });
//   } catch (error) {
//     res.status(500).json({ message: "AI evaluation failed" });
//   }
// };

export const submitAnswer = async (req, res) => {
  try {
    const { interviewId, answer } = req.body;

    const interview = await Interview.findById(interviewId);
    if (!interview) {
      return res.status(404).json({ message: "Interview not found" });
    }

    const question =
      interview.questions[interview.answers.length];

    const aiResult = await evaluateAnswer(question, answer);

    interview.answers.push(answer);
    interview.feedback.push(aiResult.feedback);
    interview.score += aiResult.score;

    await interview.save();

    const nextQuestion =
      interview.questions[interview.answers.length] || null;

    res.json({
      feedback: aiResult.feedback,
      score: interview.score,
      improvements: aiResult.improvements,
      nextQuestion,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "AI evaluation failed" });
  }
};