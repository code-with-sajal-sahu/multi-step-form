import { describe, it, expect, vi, beforeEach } from "vitest";

import { registerEmployee } from "./employee.controller.js";
import { createEmployee } from "../services/employee.service.js";
import { deleteUploadedFile } from "../utils/deleteUploadedFile.js";
import ApiResponse from "../utils/ApiResponse.js";

vi.mock("../services/employee.service.js", () => ({
  createEmployee: vi.fn(),
}));

vi.mock("../utils/deleteUploadedFile.js", () => ({
  deleteUploadedFile: vi.fn().mockResolvedValue(undefined),
}));

describe("registerEmployee controller", () => {
  let req;
  let res;
  let next;

  beforeEach(() => {
    vi.clearAllMocks();

    req = {
      body: {
        firstName: "John",
        lastName: "Doe",
        email: "john@example.com",
      },
      file: undefined,
    };

    res = {
      status: vi.fn().mockReturnThis(),
      json: vi.fn().mockReturnThis(),
    };

    next = vi.fn();
  });

  it("should register an employee without a resume", async () => {
    const employee = {
      _id: "employee123",
      firstName: "John",
      lastName: "Doe",
      email: "john@example.com",
    };

    createEmployee.mockResolvedValue(employee);

    await registerEmployee(req, res, next);

    expect(createEmployee).toHaveBeenCalledWith(req.body);

    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledOnce();

    expect(res.json.mock.calls[0][0]).toBeInstanceOf(ApiResponse);

    expect(deleteUploadedFile).not.toHaveBeenCalled();
    expect(next).not.toHaveBeenCalled();
  });

  it("should register an employee with resume metadata", async () => {
    const employee = {
      _id: "employee123",
      firstName: "John",
      lastName: "Doe",
      email: "john@example.com",
    };

    req.file = {
      originalname: "resume.pdf",
      filename: "unique-resume.pdf",
      mimetype: "application/pdf",
      size: 1024,
    };

    createEmployee.mockResolvedValue(employee);

    await registerEmployee(req, res, next);

    expect(createEmployee).toHaveBeenCalledWith({
      ...req.body,
      resume: {
        originalName: "resume.pdf",
        storageKey: "unique-resume.pdf",
        mimeType: "application/pdf",
        size: 1024,
      },
    });

    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledOnce();
    expect(next).not.toHaveBeenCalled();
  });

  it("should return a duplicate email error and delete the uploaded file", async () => {
    const duplicateError = {
      code: 11000,
      message: "Duplicate email",
    };

    req.file = {
      originalname: "resume.pdf",
      filename: "unique-resume.pdf",
      mimetype: "application/pdf",
      size: 1024,
    };

    createEmployee.mockRejectedValue(duplicateError);

    await new Promise((resolve) => {
      registerEmployee(req, res, (error) => {
        next(error);
        resolve();
      });
    });

    expect(deleteUploadedFile).toHaveBeenCalledWith(req.file);
    expect(next).toHaveBeenCalledOnce();

    const forwardedError = next.mock.calls[0][0];

    expect(forwardedError).toMatchObject({
      statusCode: 409,
      message: "Email already exists",
    });

    expect(res.status).not.toHaveBeenCalled();
  });

  it("should forward other errors and delete the uploaded file", async () => {
    const serverError = new Error("Database connection failed");

    req.file = {
      originalname: "resume.pdf",
      filename: "unique-resume.pdf",
      mimetype: "application/pdf",
      size: 1024,
    };

    createEmployee.mockRejectedValue(serverError);

    await new Promise((resolve) => {
      registerEmployee(req, res, (error) => {
        next(error);
        resolve();
      });
    });

    expect(deleteUploadedFile).toHaveBeenCalledWith(req.file);
    expect(next).toHaveBeenCalledWith(serverError);
    expect(res.status).not.toHaveBeenCalled();
  });
});
