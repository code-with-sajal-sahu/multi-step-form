import mongoose from "mongoose";
import EmployeeDraft from "../models/EmployeeDraft.model.js";
import { generateDraftToken, hashDraftToken } from "../utils/draftToken.js";

export const createEmployeeDraft = async ({ formData, currentStep }) => {
  const draftToken = generateDraftToken();
  const draftTokenHash = hashDraftToken(draftToken);

  const draft = await EmployeeDraft.create({
    formData,
    currentStep,
    draftTokenHash,
  });

  return { draft, draftToken };
};

export const getEmployeeDraft = async (draftToken) => {
  const draftTokenHash = hashDraftToken(draftToken);

  const draft = await EmployeeDraft.findOne({
    draftTokenHash,
    expiresAt: mongoose.trusted({ $gt: new Date() }),
  });

  if (!draft) {
    return null;
  }

  return draft;
};

export const updateEmployeeDraft = async (
  draftToken,
  { formData, currentStep, revision },
) => {
  const draftTokenHash = hashDraftToken(draftToken);

  const draft = await EmployeeDraft.findOneAndUpdate(
    {
      draftTokenHash,
      revision,
      expiresAt: mongoose.trusted({ $gt: new Date() }),
    },
    {
      $set: {
        formData,
        currentStep,
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      },
      $inc: {
        revision: 1,
      },
    },
    {
      returnDocument: 'after',
      runValidators: true,
    },
  );

  return draft;
};

export const deleteEmployeeDraft = async (draftToken) => {
  const draftTokenHash = hashDraftToken(draftToken);

  const result = await EmployeeDraft.deleteOne({
    draftTokenHash,
  });

  return result.deletedCount > 0;
};

export const getEmployeeDraftRevision = async (draftToken) => {
  const draftTokenHash = hashDraftToken(draftToken);

  return EmployeeDraft.findOne({
    draftTokenHash,
    expiresAt: mongoose.trusted({ $gt: new Date() }),
  }).select("revision");
};