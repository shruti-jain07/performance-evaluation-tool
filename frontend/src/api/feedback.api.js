import api from "./axios";
export const getEmployeeFeedbackHistory = async (employeeId) => {
  const response = await api.get(`/feedback/employee/${employeeId}`);

  return response.data.data;
};
export const submitFeedback = async (data) => {
  const response = await api.post("/feedback", data);

  return response.data;
};
export const getFeedbackById = async (feedbackId) => {
  const response = await api.get(`/feedback/${feedbackId}`);

  return response.data.data;
};
