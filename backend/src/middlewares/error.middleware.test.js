import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import multer from "multer";

import { errorHandler } from "./error.middleware.js";
import ApiError from "../utils/ApiError.js";

describe("Error Middleware", () => {
  let req;
  let res;

  const executeErrorHandler = (error) => {
    errorHandler(error, req, res, vi.fn());
  };

  beforeEach(() => {
    req = {};

    res = {
      status: vi.fn().mockReturnThis(),
      json: vi.fn().mockReturnThis(),
    };
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("should handle ApiError correctly", () => {
    const error = new ApiError(422, "Validation failed", [
      { field: "email", message: "Invalid email" },
    ]);

    executeErrorHandler(error);

    expect(res.status).toHaveBeenCalledWith(422);

    expect(res.json).toHaveBeenCalledWith({
      success: false,
      message: "Validation failed",
      errors: error.errors,
    });
  });

  it("should handle Multer file size errors", () => {
    const error = new multer.MulterError("LIMIT_FILE_SIZE");

    executeErrorHandler(error);

    expect(res.status).toHaveBeenCalledWith(400);

    expect(res.json).toHaveBeenCalledWith({
      success: false,
      message: "Resume must not exceed 5 MB",
      errors: null,
    });
  });

  it("should handle other Multer errors", () => {
    const error = new multer.MulterError("LIMIT_UNEXPECTED_FILE");

    executeErrorHandler(error);

    expect(res.status).toHaveBeenCalledWith(400);

    expect(res.json).toHaveBeenCalledWith({
      success: false,
      message: error.message,
      errors: null,
    });
  });

  it("should handle invalid file type errors", () => {
    const error = new Error("Only PDF files are allowed");

    executeErrorHandler(error);

    expect(res.status).toHaveBeenCalledWith(400);

    expect(res.json).toHaveBeenCalledWith({
      success: false,
      message: "Only PDF files are allowed",
      errors: null,
    });
  });

  it("should handle MongoDB duplicate key errors", () => {
    const error = {
      code: 11000,
      keyValue: {
        email: "john@example.com",
      },
    };

    executeErrorHandler(error);

    expect(res.status).toHaveBeenCalledWith(409);

    expect(res.json).toHaveBeenCalledWith({
      success: false,
      message: "email already exists",
      errors: null,
    });
  });

  it("should use a fallback message when duplicate key field is missing", () => {
    const error = {
      code: 11000,
      keyValue: {},
    };

    executeErrorHandler(error);

    expect(res.status).toHaveBeenCalledWith(409);

    expect(res.json).toHaveBeenCalledWith({
      success: false,
      message: "Value already exists",
      errors: null,
    });
  });

  it("should handle unexpected server errors", () => {
    const error = new Error("Database connection failed");

    const consoleSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    executeErrorHandler(error);

    expect(res.status).toHaveBeenCalledWith(500);

    expect(res.json).toHaveBeenCalledWith({
      success: false,
      message: "Internal server error",
      errors: null,
    });

    expect(consoleSpy).toHaveBeenCalledWith(error);
  });

  it("should preserve custom errors with status codes of 500 or higher", () => {
    const error = new ApiError(503, "Service unavailable");

    const consoleSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    executeErrorHandler(error);

    expect(res.status).toHaveBeenCalledWith(503);

    expect(res.json).toHaveBeenCalledWith({
      success: false,
      message: "Service unavailable",
      errors: null,
    });

    expect(consoleSpy).toHaveBeenCalledWith(error);
  });
});
