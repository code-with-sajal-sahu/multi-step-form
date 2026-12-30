import { fileTypeFromFile } from "file-type";
import { deleteUploadedFile } from "../utils/deleteUploadedFile.js";
import ApiError from "../utils/ApiError.js";

export const validatePdf = async (req, res, next) => {
  if (!req.file) {
    return next();
  }

  try {
    const detectedType = await fileTypeFromFile(req.file.path);

    if (detectedType?.mime !== "application/pdf") {
      await deleteUploadedFile(req.file);

      return next(new ApiError(400, "Invalid PDF file. Please upload a valid PDF."));
    }

    next();
  } catch (error) {
    await deleteUploadedFile(req.file);
    next(error);
  }
};
