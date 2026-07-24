import feedbackService from "../services/feedback.service.js";

class FeedbackController {
  async submitFeedback(req, res) {
    try {
      const feedback = await feedbackService.submitFeedback(
        req.body,
        req.user.id,
      );

      res.status(201).json({
        success: true,
        message: "Feedback submitted successfully",
        data: feedback,
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  }

  async getEmployeeFeedbackHistory(req, res) {
    try {
      const feedbackHistory = await feedbackService.getEmployeeFeedbackHistory(
        req.params.employeeId,
      );

      res.status(200).json({
        success: true,
        data: feedbackHistory,
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  }

  async getPendingFeedback(req, res) {
    try {
      const { managerId, month } = req.query;

      const pendingFeedback = await feedbackService.getPendingFeedback(
        managerId,
        month,
      );

      res.status(200).json({
        success: true,
        data: pendingFeedback,
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  }
  async getCompanyFeedback(req, res) {
    try {
      const feedback = await feedbackService.getCompanyFeedback(
        req.params.companyId,
      );

      res.status(200).json({
        success: true,
        data: feedback,
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  }
  async getFeedbackById(req, res) {
  try {
    const feedback = await feedbackService.getFeedbackById(
      req.params.feedbackId
    );

    res.status(200).json({
      success: true,
      data: feedback,
    });

  } catch(error) {

    res.status(404).json({
      success: false,
      message: error.message,
    });

  }
}
}

export default new FeedbackController();
