import employeeRepository from "../repositories/employee.repository.js";

class EmployeeService {
  async getEmployeeById(employeeId) {
    const employee = await employeeRepository.findById(employeeId);

    if (!employee) {
      throw new Error("Employee not found");
    }

    return employee;
  }

  async getEmployeeByEmail(email) {
    const employee = await employeeRepository.findByEmail(email);

    if (!employee) {
      throw new Error("Employee not found");
    }

    return employee;
  }

  async getTeamMembers(managerId) {
    return await employeeRepository.findByManagerId(managerId);
  }

  async getCompanyEmployees(companyId) {
    return await employeeRepository.findByCompanyId(companyId);
  }
}

export default new EmployeeService();
