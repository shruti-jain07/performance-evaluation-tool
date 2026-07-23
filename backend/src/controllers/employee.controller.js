import employeeService from "../services/employee.service.js";

class EmployeeController {
  async getEmployee(req, res) {
    try {
      const employee = await employeeService.getEmployeeById(req.params.id);

      res.status(200).json({
        success: true,
        data: employee,
      });
    } catch (error) {
      res.status(404).json({
        success: false,
        message: error.message,
      });
    }
  }

  async getTeamMembers(req, res) {
    try {
      const employees = await employeeService.getTeamMembers(
        req.params.managerId,
      );

      res.status(200).json({
        success: true,
        data: employees,
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  }

  async getCompanyEmployees(req, res) {
    try {
      const employees = await employeeService.getCompanyEmployees(
        req.params.companyId,
      );

      res.status(200).json({
        success: true,
        data: employees,
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  }
}

export default new EmployeeController();
