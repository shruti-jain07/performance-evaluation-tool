import express from "express";
import employeeController from "../controllers/employee.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";
const router = express.Router();
//get by employee id
router.get("/:id", authMiddleware, employeeController.getEmployee);
//Fetch direct reports of a manager
router.get(
  "/manager/:managerId",
  authMiddleware,
  employeeController.getTeamMembers,
);
//fetch all employees belong to a company
router.get(
  "/company/:companyId",
  authMiddleware,
  employeeController.getCompanyEmployees,
);

export default router;
