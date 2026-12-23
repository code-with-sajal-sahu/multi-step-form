import { createEmployee } from "../services/employee.service.js";
import { deleteEmployeeDraft } from "../services/employeeDraft.service.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import asyncHandler from "../utils/asyncHandler.js";
import { deleteUploadedFile } from "../utils/deleteUploadedFile.js";

export const registerEmployee = asyncHandler(async (req, res) => {
  const draftToken = req.cookies?.employeeDraftToken;
  try {
    const resume = req.file
      ? {
          originalName: req.file.originalname,
          storageKey: req.file.filename,
          mimeType: req.file.mimetype,
          size: req.file.size,
        }
      : undefined;

    const employee = await createEmployee({
      ...req.body,
      ...(resume && { resume }),
    });
    // Delete the draft after successful registration.
    if (draftToken) {
      try {
        await deleteEmployeeDraft(draftToken);

        res.clearCookie("employeeDraftToken", {
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          sameSite: "lax",
          path: "/api",
        });
      } catch (draftError) {
        // Registration succeeded, so don't fail the response.
        console.error("Employee draft cleanup failed:", draftError);
      }
    }
    return res.status(201).json(
      new ApiResponse(201, "Employee registered successfully", {
        id: employee._id,
        firstName: employee.firstName,
        lastName: employee.lastName,
        email: employee.email,
      }),
    );
  } catch (error) {
    await deleteUploadedFile(req.file);

    if (error.code === 11000) {
      throw new ApiError(409, "Email already exists");
    }

    throw error;
  }
});
