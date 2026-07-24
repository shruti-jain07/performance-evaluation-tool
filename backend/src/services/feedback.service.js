import feedbackRepository from "../repositories/feedback.repository.js";
import employeeRepository from "../repositories/employee.repository.js";

class FeedbackService {
  async getPendingFeedback(managerId, month) {
    const teamMembers = await employeeRepository.findByManagerId(managerId);

    const submittedFeedback = await feedbackRepository.findByManagerAndMonth(
      managerId,
      month,
    );

    const submittedEmployeeIds = submittedFeedback.map((feedback) =>
      feedback.employeeId.toString(),
    );

    return teamMembers.filter(
      (employee) => !submittedEmployeeIds.includes(employee._id.toString()),
    );
  }
  async submitFeedback(feedbackData, managerId) {
    const employee = await employeeRepository.findById(feedbackData.employeeId);

    if (!employee) {
      throw new Error("Employee not found");
    }

    if (employee.managerId?.toString() !== managerId) {
      throw new Error("You can only submit feedback for your direct reports.");
    }

    const existingFeedback = await feedbackRepository.findByEmployeeAndMonth(
      feedbackData.employeeId,
      feedbackData.month,
    );

    if (existingFeedback) {
      throw new Error("Feedback already submitted for this month");
    }

    return await feedbackRepository.create({
      ...feedbackData,
      managerId,
      companyId: employee.companyId,
    });
  }

  async getEmployeeFeedbackHistory(employeeId) {
    return await feedbackRepository.findEmployeeFeedbackHistory(employeeId);
  }
async getCompanyFeedback(companyId) {

    return await feedbackRepository.getCompanyFeedback(
      companyId
    );

  }
  async getPendingFeedback(managerId, month) {
    const teamMembers = await employeeRepository.findByManagerId(managerId);

    const submittedFeedback = await feedbackRepository.findByManagerAndMonth(
      managerId,
      month,
    );

    const submittedEmployeeIds = submittedFeedback.map((feedback) =>
      feedback.employeeId.toString(),
    );

    return teamMembers.filter(
      (employee) => !submittedEmployeeIds.includes(employee._id.toString()),
    );
  }
  async getFeedbackById(feedbackId) {

  const feedback =
    await feedbackRepository.findById(feedbackId);


  if(!feedback){
    throw new Error("Feedback not found");
  }


  return feedback;

}
}

export default new FeedbackService();
