import ApiResponse from "../utils/ApiResponse.js";
import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import {
  createEmployeeDraft,
  getEmployeeDraft,
  updateEmployeeDraft,
  deleteEmployeeDraft,
  getEmployeeDraftRevision,
} from "../services/employeeDraft.service.js";

export const createDraft = asyncHandler(async (req, res) => {
  const { draft, draftToken } = await createEmployeeDraft(req.body);

  res.cookie("employeeDraftToken", draftToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/api/employee-drafts",
    maxAge: 30 * 24 * 60 * 60 * 1000,
  });

  return res.status(201).json(
    new ApiResponse(201, "Employee draft created successfully", {
      draftId: draft._id,
      currentStep: draft.currentStep,
      revision: draft.revision,
      expiresAt: draft.expiresAt,
    }),
  );
});

export const getDraft = asyncHandler(async (req, res) => {
  const draftToken = req.cookies?.employeeDraftToken;

  if (!draftToken) {
    throw new ApiError(401, "Draft access token is missing");
  }

  const draft = await getEmployeeDraft(draftToken);

  if (!draft) {
    res.clearCookie("employeeDraftToken", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/api/employee-drafts",
    });

    throw new ApiError(404, "Draft not found or expired");
  }

  return res.status(200).json(
    new ApiResponse(200, "Draft retrieved successfully", {
      draftId: draft._id,
      formData: draft.formData,
      currentStep: draft.currentStep,
      revision: draft.revision,
      expiresAt: draft.expiresAt,
    }),
  );
});

export const updateDraft = asyncHandler(async (req, res) => {
  const draftToken = req.cookies?.employeeDraftToken;

  if (!draftToken) {
    throw new ApiError(401, "Draft access token is missing");
  }

  const draft = await updateEmployeeDraft(draftToken, req.body);

  if (!draft) {
    const existingDraft = await getEmployeeDraftRevision(draftToken);

    if (existingDraft) {
      throw new ApiError(
        409,
        "Draft has been updated by another request. Please refresh your data.",
      );
    }

    res.clearCookie("employeeDraftToken", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/api/employee-drafts",
    });

    throw new ApiError(404, "Draft not found or expired");
  }
  res.cookie("employeeDraftToken", draftToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/api/employee-drafts",
    maxAge: 30 * 24 * 60 * 60 * 1000,
  });
  return res.status(200).json(
    new ApiResponse(200, "Draft updated successfully", {
      draftId: draft._id,
      currentStep: draft.currentStep,
      revision: draft.revision,
      updatedAt: draft.updatedAt,
    }),
  );
});

export const deleteDraft = asyncHandler(async (req, res) => {
  const draftToken = req.cookies?.employeeDraftToken;

  if (!draftToken) {
    throw new ApiError(401, "Draft access token is missing");
  }

  await deleteEmployeeDraft(draftToken);

  res.clearCookie("employeeDraftToken", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/api/employee-drafts",
  });

  return res
    .status(200)
    .json(new ApiResponse(200, "Draft deleted successfully", null));
});
