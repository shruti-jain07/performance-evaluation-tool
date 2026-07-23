import express from "express";
import employeeController from "../controllers/employee.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";
const router = express.Router();

router.get("/:id", authMiddleware, employeeController.getEmployee);

router.get(
  "/manager/:managerId",
  authMiddleware,
  employeeController.getTeamMembers,
);

router.get(
  "/company/:companyId",
  authMiddleware,
  employeeController.getCompanyEmployees,
);

export default router;
