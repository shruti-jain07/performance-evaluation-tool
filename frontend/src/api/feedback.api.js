import api from "./axios";
export const getEmployeeFeedbackHistory = async (employeeId) => {
  const response = await api.get(`/feedback/employee/${employeeId}`);

  return response.data;
};
export const submitFeedback = async (data) => {
  const response = await api.post("/feedback", data);

  return response.data;
};
