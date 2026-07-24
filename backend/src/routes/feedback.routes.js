import express from "express";
import feedbackController from "../controllers/feedback.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";
const router = express.Router();
//post feedback
router.post("/", authMiddleware, feedbackController.submitFeedback);
//Fetch previous feedback of an employee.
router.get("/employee/:employeeId",authMiddleware,feedbackController.getEmployeeFeedbackHistory,
);
//Returns employees who have not received feedback for a selected month.
router.get("/pending", authMiddleware, feedbackController.getPendingFeedback);
//submit feedback fetch
router.get(
  "/company/:companyId",
  authMiddleware,
  feedbackController.getCompanyFeedback
);
router.get(
  "/:feedbackId",
  authMiddleware,
  feedbackController.getFeedbackById
);
export default router;
