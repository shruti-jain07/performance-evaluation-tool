import Employee from "../models/employee.model.js";

class EmployeeRepository {
  async findByEmail(email) {
    return await Employee.findOne({ email });
  }

  async findById(employeeId) {
    return await Employee.findById(employeeId).select("-password");
  }

  async findByManagerId(managerId) {
    return await Employee.find({ managerId }).select("-password");
  }

  async findByCompanyId(companyId) {
    return await Employee.find({ companyId }).select("-password");
  }
}

export default new EmployeeRepository();
