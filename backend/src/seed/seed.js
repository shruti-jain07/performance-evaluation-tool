import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import bcrypt from "bcryptjs";

import connectDB from "../config/db.js";

import Company from "../models/company.model.js";
import Employee from "../models/employee.model.js";
import Feedback from "../models/feedback.model.js";

const MONTH = "2026-07";

const PARAMETERS = [
  {
    parameter: "Ownership",
    score: 5,
    comment: "Shows strong ownership and accountability.",
  },
  {
    parameter: "Communication",
    score: 4,
    comment: "Communicates clearly with the team.",
  },
  {
    parameter: "Quality of Work",
    score: 5,
    comment: "Consistently delivers high-quality work.",
  },
  {
    parameter: "Teamwork",
    score: 4,
    comment: "Collaborates effectively with teammates.",
  },
  {
    parameter: "Problem Solving",
    score: 5,
    comment: "Solves problems independently.",
  },
];

async function seed() {
  try {
    await connectDB();

    console.log("Connected to MongoDB");

    await Feedback.deleteMany({});
    await Employee.deleteMany({});
    await Company.deleteMany({});

    console.log("Existing data cleared");

    const password = await bcrypt.hash("password123", 10);

    // ============================
    // Companies
    // ============================

    const ashoka = await Company.create({
      name: "Ashoka Textiles",
    });

    const brightPath = await Company.create({
      name: "Bright Path Consulting",
    });

    // ============================
    // Ashoka Textiles
    // ============================

    const coo = await Employee.create({
      companyId: ashoka._id,
      managerId: null,
      name: "COO",
      email: "coo@ashoka.com",
      password,
      designation: "Chief Operating Officer",
    });

    const rohan = await Employee.create({
      companyId: ashoka._id,
      managerId: coo._id,
      name: "Rohan",
      email: "rohan@ashoka.com",
      password,
      designation: "Senior Manager",
    });

    const priya = await Employee.create({
      companyId: ashoka._id,
      managerId: rohan._id,
      name: "Priya",
      email: "priya@ashoka.com",
      password,
      designation: "Engineering Manager",
    });

    const kavita = await Employee.create({
      companyId: ashoka._id,
      managerId: null,
      name: "Kavita",
      email: "kavita@ashoka.com",
      password,
      designation: "HR Lead",
      role: "HR",
    });

    const ashokaEmployees = [];

    for (let i = 1; i <= 6; i++) {
      const employee = await Employee.create({
        companyId: ashoka._id,
        managerId: priya._id,
        name: `Ashoka Employee ${i}`,
        email: `employee${i}@ashoka.com`,
        password,
        designation: "Software Engineer",
      });

      ashokaEmployees.push(employee);
    }
    // ============================
    // Bright Path Consulting
    // ============================

    const founder = await Employee.create({
      companyId: brightPath._id,
      managerId: null,
      name: "Founder",
      email: "founder@brightpath.com",
      password,
      designation: "Founder",
    });

    const brightPathEmployees = [];

    for (let i = 1; i <= 8; i++) {
      const employee = await Employee.create({
        companyId: brightPath._id,
        managerId: founder._id,
        name: `Bright Path Employee ${i}`,
        email: `employee${i}@brightpath.com`,
        password,
        designation: "Consultant",
      });

      brightPathEmployees.push(employee);
    }

    console.log("Employees seeded");

    // ============================
    // Feedback
    // ============================

    // Rohan -> Priya
    await Feedback.create({
      companyId: ashoka._id,
      managerId: rohan._id,
      employeeId: priya._id,
      month: MONTH,
      parameters: PARAMETERS,
    });

    // Priya -> Team Members
    for (let i = 0; i < 4; i++) {
      await Feedback.create({
        companyId: ashoka._id,
        managerId: priya._id,
        employeeId: ashokaEmployees[i]._id,
        month: MONTH,
        parameters: PARAMETERS,
      });
    }

    // Founder -> Bright Path Employees
    for (let i = 0; i < 6; i++) {
      await Feedback.create({
        companyId: brightPath._id,
        managerId: founder._id,
        employeeId: brightPathEmployees[i]._id,
        month: MONTH,
        parameters: PARAMETERS,
      });
    }

    console.log("Feedback seeded");
    console.log("==================================");
    console.log("Seed completed successfully");
    console.log("==================================");

    console.log("\nCompanies:");
    console.log("- Ashoka Textiles");
    console.log("- Bright Path Consulting");

    console.log("\nEmployees:");
    console.log("- Ashoka Textiles: 10");
    console.log("- Bright Path Consulting: 9");

    console.log("\nFeedback Records:");
    console.log("- Ashoka Textiles: 7");
    console.log("- Bright Path Consulting: 8");
  } catch (error) {
    console.error("Seed failed");
    console.error(error);
  } finally {
    await mongoose.connection.close();
    console.log("MongoDB connection closed");
  }
}

seed();
