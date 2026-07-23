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
