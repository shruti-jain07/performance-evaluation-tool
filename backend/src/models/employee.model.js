import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema(
  {
    companyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Company",
      required: true,
    },

    managerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Employee",
      default: null,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
    },

    designation: {
      type: String,
      required: true,
      trim: true,
    },

    role: {
      type: String,
      enum: ["EMPLOYEE", "HR"],
      default: "EMPLOYEE",
    },
  },
  {
    timestamps: true,
  },
);

employeeSchema.index({
  companyId: 1,
  managerId: 1,
});

const Employee = mongoose.model("Employee", employeeSchema);

export default Employee;
