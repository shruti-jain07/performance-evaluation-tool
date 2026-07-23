import mongoose from "mongoose";

const parameterSchema = new mongoose.Schema(
  {
    parameter: {
      type: String,
      enum: [
        "Ownership",
        "Communication",
        "Quality of Work",
        "Teamwork",
        "Problem Solving",
      ],
      required: true,
      trim: true,
    },

    score: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },

    comment: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    _id: false,
  },
);

const feedbackSchema = new mongoose.Schema(
  {
    companyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Company",
      required: true,
    },

    managerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Employee",
      required: true,
    },

    employeeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Employee",
      required: true,
    },

    month: {
      type: String,
      required: true,
    },

    parameters: {
      type: [parameterSchema],
      required: true,
      validate: {
        validator: (value) => value.length === 5,
        message: "Feedback must contain exactly 5 parameters.",
      },
    },
  },
  {
    timestamps: true,
  },
);

feedbackSchema.index(
  {
    companyId: 1,
    employeeId: 1,
    month: 1,
  },
  {
    unique: true,
  },
);

const Feedback = mongoose.model("Feedback", feedbackSchema);

export default Feedback;
