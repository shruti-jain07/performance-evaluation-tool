import Employee from "../models/employee.model.js";

class AuthRepository {
  async findByEmail(email) {
    return await Employee.findOne({ email });
  }
}

export default new AuthRepository();
