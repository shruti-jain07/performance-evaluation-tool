import Feedback from "../models/feedback.model.js";

class FeedbackRepository {
  async create(feedbackData) {
    return await Feedback.create(feedbackData);
  }

  async findByEmployeeAndMonth(employeeId, month) {
    return await Feedback.findOne({
      employeeId,
      month,
    });
  }

  async findEmployeeFeedbackHistory(employeeId) {
    return await Feedback.find({ employeeId }).sort({ month: -1 });
  }

  async findByManagerAndMonth(managerId, month) {
    return await Feedback.find({
      managerId,
      month,
    });
  }
}

export default new FeedbackRepository();
