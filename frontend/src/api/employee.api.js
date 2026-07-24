import api from "./axios";
export const getTeamMembers = async (managerId) => {
  const response = await api.get(`/employees/manager/${managerId}`);

  return response.data.data;
};
export const getCompanyEmployees = async (companyId) => {
  const response = await api.get(`/employees/company/${companyId}`);

  return response.data.data;
};
