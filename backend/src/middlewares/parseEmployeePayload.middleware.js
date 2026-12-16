import { deleteUploadedFile } from "../utils/deleteUploadedFile.js";

export const parseEmployeePayload = async (req, res, next) => {
  try {
    if (!req.body.payload) {
      await deleteUploadedFile(req.file);
      return res.status(400).json({
        success: false,
        message: "Employee payload is required",
      });
    }

    const employeeData = JSON.parse(req.body.payload);

    if (
      !employeeData ||
      typeof employeeData !== "object" ||
      Array.isArray(employeeData)
    ) {
      await deleteUploadedFile(req.file);
      return res.status(400).json({
        success: false,
        message: "Invalid employee payload",
      });
    }

    req.body = employeeData;

    next();
  } catch (error) {
    await deleteUploadedFile(req.file);
    return res.status(400).json({
      success: false,
      message: "Invalid JSON payload",
    });
  }
};
