import mongoose from "mongoose";

const employeeDraftSchema = new mongoose.Schema(
  {
    // Incomplete onboarding information
    formData: {
      type: mongoose.Schema.Types.Mixed,
      default: () => ({}),
    },

    // Current onboarding step (1–7)
    currentStep: {
      type: Number,
      min: 1,
      max: 7,
      default: 1,
    },

    // SHA-256 hash of the secure draft access token
    draftTokenHash: {
      type: String,
      required: true,
      unique: true,
      select: false,
    },

    revision: {
      type: Number,
      default: 0,
      min: 0,
    },

    // Automatically expire abandoned drafts
    expiresAt: {
      type: Date,
      required: true,
      default: () => new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    },
  },
  {
    timestamps: true,
  },
);

// MongoDB automatically removes expired drafts
employeeDraftSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

const EmployeeDraft = mongoose.model("EmployeeDraft", employeeDraftSchema);

export default EmployeeDraft;
