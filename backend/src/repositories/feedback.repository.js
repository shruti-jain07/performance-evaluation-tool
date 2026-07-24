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
    return await Feedback.find({ employeeId }).populate("managerId", "name designation email").sort({ month: -1 });
  }
async getCompanyFeedback(companyId) {
  return await Feedback.find({
    companyId,
  })
    .populate("employeeId", "name designation")
    .populate("managerId", "name")
    .sort({
      month: -1,
    });
}
  async findByManagerAndMonth(managerId, month) {
    return await Feedback.find({
      managerId,
      month,
    });
  }
async findById(id){

  return await Feedback.findById(id)
    .populate("employeeId", "name designation")
    .populate("managerId", "name");

}
}

export default new FeedbackRepository();
