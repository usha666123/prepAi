import express from "express";
import protect from "../middleware/authMiddleware.js";
import {
  startInterview,
  submitAnswer,
  getInterviewHistory,
  getInterviewStats,
  getInterviewById,
  getSkillAnalytics,
  getInterviewSummary
} from "../controllers/interviewController.js";

const router = express.Router();

router.post("/start", protect, startInterview);
router.post("/answer", protect, submitAnswer);
router.get("/history", protect, getInterviewHistory);
router.get("/stats", protect, getInterviewStats);
router.get("/analytics/skills", protect, getSkillAnalytics);
router.get("/summary/:id", protect, getInterviewSummary);
router.get("/:id", protect, getInterviewById);



export default router;