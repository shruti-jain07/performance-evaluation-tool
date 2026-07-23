import express from "express";
import feedbackController from "../controllers/feedback.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";
const router = express.Router();

router.post("/", authMiddleware, feedbackController.submitFeedback);

router.get(
  "/employee/:employeeId",
  authMiddleware,
  feedbackController.getEmployeeFeedbackHistory,
);

router.get("/pending", authMiddleware, feedbackController.getPendingFeedback);

export default router;
