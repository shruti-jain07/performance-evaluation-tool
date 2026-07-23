import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import authRepository from "../repositories/auth.repository.js";

class AuthService {
  async login(email, password) {
    const employee = await authRepository.findByEmail(email);

    if (!employee) {
      throw new Error("Invalid email or password");
    }

    const isPasswordValid = await bcrypt.compare(password, employee.password);

    if (!isPasswordValid) {
      throw new Error("Invalid email or password");
    }
    const employeeObject = employee.toObject();
    delete employeeObject.password;
    const token = jwt.sign(
      {
        id: employee._id,
        companyId: employee.companyId,
        role: employee.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      },
    );

    return {
      token,
      employee: employeeObject,
    };
  }
}

export default new AuthService();
