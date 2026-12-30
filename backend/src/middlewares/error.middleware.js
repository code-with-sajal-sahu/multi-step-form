import multer from "multer";
import ApiError from "../utils/ApiError.js";
import { env } from "../config/env.config.js";
const isProduction = env.NODE_ENV === "production";
export const errorHandler = (err, req, res, next) => {
  let error = err;

  // Handle Multer errors
  if (err instanceof multer.MulterError) {
    const message =
      err.code === "LIMIT_FILE_SIZE"
        ? "Resume must not exceed 5 MB"
        : err.message;

    error = new ApiError(400, message);
  }

  // Handle invalid file type
  if (err.message === "Only PDF files are allowed") {
    error = new ApiError(400, err.message);
  }

  // Handle MongoDB duplicate key error
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue || {})[0];

    error = new ApiError(409, `${field || "Value"} already exists`);
  }

  const statusCode = error.statusCode || 500;

  if (statusCode >= 500) {
    console.error(err);
  }

  return res.status(statusCode).json({
    success: false,
    message:
      statusCode === 500 || isProduction
        ? "Internal server error"
        : error.message,
    errors: !isProduction ? error.errors || null : undefined,
  });
};
