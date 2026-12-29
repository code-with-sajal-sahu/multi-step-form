import mongoose from "mongoose";
import bcrypt from "bcryptjs";

import { educationSchema } from "./employee/Education.model.js";
import { experienceSchema } from "./employee/Experience.model.js";

const employeeSchema = new mongoose.Schema(
  {
    // Personal Information
    firstName: {
      type: String,
      required: true,
      trim: true,
    },
    lastName: {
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
    phone: {
      type: String,
      required: true,
    },
    dob: {
      type: Date,
      required: true,
    },
    gender: {
      type: String,
      enum: ["male", "female", "other"],
      required: true,
    },

    // Address Details
    address: {
      type: String,
      required: true,
      trim: true,
    },
    country: {
      type: String,
      required: true,
    },
    state: {
      type: String,
      required: true,
    },
    city: {
      type: String,
      required: true,
    },
    pincode: {
      type: String,
      required: true,
    },

    // Professional Details
    employmentStatus: {
      type: String,
      enum: ["fresher", "experienced"],
      required: true,
    },
    department: {
      type: String,
      required: true,
    },
    totalExperience: {
      type: Number,
      default: 0,
      min: 0,
    },
    education: {
      type: [educationSchema],
      default: [],
    },
    experience: {
      type: [experienceSchema],
      default: [],
    },

    // Additional Information
    skills: {
      type: [String],
      default: [],
    },
    portfolioUrl: {
      type: String,
      default: "",
    },
    bio: {
      type: String,
      default: "",
    },

    // Documents
    resume: {
      type: new mongoose.Schema(
        {
          originalName: String,
          storageKey: String,
          mimeType: String,
          size: Number,
        },
        { _id: false },
      ),
      default: undefined,
    },

    // Account & Preferences
    password: {
      type: String,
      required: true,
      select: false,
    },
    emailNotifications: {
      type: Boolean,
      default: false,
    },
    terms: {
      type: Boolean,
      required: true,
      validate: {
        validator: (value) => value === true,
        message: "Terms must be accepted",
      },
    },
  },
  {
    timestamps: true,
  },
);

employeeSchema.index({ department: 1 });
employeeSchema.index({ employmentStatus: 1 });
employeeSchema.index({ createdAt: -1 });

// Hash password before saving
// employeeSchema.pre("save", async function () {
//   if (!this.isModified("password")) return;

//   const salt = await bcrypt.genSalt(12);
//   this.password = await bcrypt.hash(this.password, salt);
// });

// Compare password during authentication
employeeSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

const Employee = mongoose.model("Employee", employeeSchema);

export default Employee;
