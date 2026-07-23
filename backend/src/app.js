import express from "express";
import cors from "cors";

import employeeRoutes from "./routes/employee.routes.js";
import authRoutes from "./routes/auth.routes.js";
import feedbackRoutes from "./routes/feedback.routes.js";
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Health Check Route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Performance Evaluation Tool API is running.",
  });
});

//routes
app.use("/api/employees", employeeRoutes);
app.use("/api/feedback", feedbackRoutes);
app.use("/api/auth", authRoutes);
export default app;
