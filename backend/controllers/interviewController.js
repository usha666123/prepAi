import Interview from "../models/Interview.js";
import { evaluateAnswer } from "../utils/gemini.js";

import { generateQuestions } from "../utils/gemini.js";


export const startInterview = async (req, res) => {
  try {
    const { role, level } = req.body;

    if (!role || !level) {
      return res.status(400).json({ message: "Role and level are required" });
    }

    let questions = [];

    try {
      // AI QUESTION GENERATION
      questions = await generateQuestions(role, level);
    } catch (aiError) {
      console.error("AI QUESTION ERROR:", aiError.message);

      // 🔐 FALLBACK QUESTIONS (VERY IMPORTANT)
      questions = [
        `Explain your experience related to ${role}`,
        // `What are key concepts in ${role}?`,
        // `Describe a challenge you faced in ${role}`,
        // `How do you improve your skills in ${role}?`,
        // `Why should we hire you for this ${role} role?`,
      ];
    }

    const interview = await Interview.create({
      user: req.user.id,
      role,
      level,
      questions,
      answers: [],
      feedback: [],
      score: 0,
      completed: false, // 👈 important for summary
    });

    res.json({
      interviewId: interview._id,
      question: questions[0],
    });
  } catch (error) {
    console.error("START INTERVIEW ERROR:", error);
    res.status(500).json({ message: "Failed to start interview" });
  }
};



export const submitAnswer = async (req, res) => {
  try {
    const { interviewId, answer } = req.body;

    const interview = await Interview.findById(interviewId);
    if (!interview) {
      return res.status(404).json({ message: "Interview not found" });
    }

    const questionIndex = interview.answers.length;
    const currentQuestion = interview.questions[questionIndex];

    // AI evaluation (safe even if AI fails)
    let aiResult;
    try {
      aiResult = await evaluateAnswer(currentQuestion, answer);
    } catch {
      aiResult = {
        feedback: "Answer recorded",
        score: 5,
        improvements: "Add more clarity",
      };
    }

    interview.answers.push(answer);
    interview.feedback.push(aiResult.feedback);
    interview.score += aiResult.score;

    const isCompleted =
      interview.answers.length === interview.questions.length;

    if (isCompleted) {
      interview.completed = true;
      await interview.save();

      return res.json({
        completed: true,
        interviewId: interview._id.toString(),
        summary: {
          role: interview.role,
          level: interview.level,
          totalScore: interview.score,
          totalQuestions: interview.questions.length,
        },
      });
    }

    await interview.save();

    res.json({
      completed: false,
      nextQuestion: interview.questions[interview.answers.length],
      feedback: aiResult.feedback,
    });
  } catch (error) {
    console.error("SUBMIT ANSWER ERROR:", error);
    res.status(500).json({ message: "Answer submission failed" });
  }
};




export const getInterviewHistory = async (req, res) => {
  try {
    const interviews = await Interview.find({ user: req.user.id })
      .sort({ createdAt: -1 })
      .select("role score createdAt answers");

    res.json(interviews);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch history" });
  }
};

export const getInterviewStats = async (req, res) => {
  try {
    const interviews = await Interview.find({ user: req.user.id });

    const totalInterviews = interviews.length;

    const totalScore = interviews.reduce(
      (sum, i) => sum + (i.score || 0),
      0
    );

    const avgScore =
      totalInterviews === 0
        ? 0
        : Math.round(totalScore / totalInterviews);

    res.json({
      totalInterviews,
      avgScore,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch stats" });
  }
};


export const getInterviewById = async (req, res) => {
  try {
    const interview = await Interview.findById(req.params.id);

    if (!interview) {
      return res.status(404).json({ message: "Interview not found" });
    }

    // security: only owner can view
    if (interview.user.toString() !== req.user.id) {
      return res.status(401).json({ message: "Not authorized" });
    }

    res.json(interview);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch interview" });
  }
};


export const getSkillAnalytics = async (req, res) => {
  try {
    const interviews = await Interview.find({ user: req.user.id });

    // Role-wise performance
    const skillMap = {};

    interviews.forEach((i) => {
      if (!skillMap[i.role]) {
        skillMap[i.role] = { total: 0, count: 0 };
      }
      skillMap[i.role].total += i.score;
      skillMap[i.role].count += 1;
    });

    const skills = Object.keys(skillMap).map((role) => ({
      role,
      avgScore: Math.round(skillMap[role].total / skillMap[role].count),
      interviews: skillMap[role].count,
    }));

    res.json(skills);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Skill analytics failed" });
  }
};


export const getInterviewSummary = async (req, res) => {
  console.log("summary id:",req.params.id);
  try {
    const interview = await Interview.findById(req.params.id);

    if (!interview) {
      return res.status(404).json({ message: "Interview not found" });
    }

    // Security check
    if (interview.user.toString() !== req.user.id) {
      return res.status(401).json({ message: "Not authorized" });
    }

    const totalQuestions = interview.questions.length;
    const answered = interview.answers.length;

    const avgScore =
      totalQuestions > 0
        ? Math.round(interview.score / totalQuestions)
        : 0;

    // SAFE fallback summary (no AI)
    const summary = {
      role: interview.role,
      level: interview.level,
      totalQuestions,
      answered,
      totalScore: interview.score,
      avgScore,
      strengths:
        avgScore >= 7
          ? "Good overall understanding"
          : "Basic understanding",
      improvements:
        avgScore < 7
          ? "Practice structured answers"
          : "Focus on advanced concepts",
      createdAt: interview.createdAt,
    };

    res.json(summary);
  } catch (error) {
    console.error("SUMMARY ERROR:", error.message);
    res.status(500).json({ message: "Failed to load summary" });
  }
};


