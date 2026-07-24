import api from "./axios";

export const getPendingFeedback = async (managerId, month) => {
  const response = await api.get(`/feedback/pending`, {
    params: {
      managerId,
      month,
    },
  });

  return response.data;
};
export const getSubmittedFeedback = async (companyId) => {
  const response = await api.get(`/feedback/company/${companyId}`);

  return response.data.data;
};
