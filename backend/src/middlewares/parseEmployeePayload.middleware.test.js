import { describe, it, expect, vi, beforeEach } from "vitest";
import { parseEmployeePayload } from "./parseEmployeePayload.middleware.js";
import { deleteUploadedFile } from "../utils/deleteUploadedFile.js";

vi.mock("../utils/deleteUploadedFile.js", () => ({
  deleteUploadedFile: vi.fn().mockResolvedValue(undefined),
}));

describe("parseEmployeePayload middleware", () => {
  let req;
  let res;
  let next;

  beforeEach(() => {
    vi.clearAllMocks();

    req = {
      body: {},
      file: undefined,
    };

    res = {
      status: vi.fn().mockReturnThis(),
      json: vi.fn().mockReturnThis(),
    };

    next = vi.fn();
  });

  it("should return 400 when payload is missing", async () => {
    await parseEmployeePayload(req, res, next);

    expect(deleteUploadedFile).toHaveBeenCalledWith(undefined);
    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({
      success: false,
      message: "Employee payload is required",
    });
    expect(next).not.toHaveBeenCalled();
  });

  it("should return 400 when payload is an array", async () => {
    req.body.payload = JSON.stringify([]);

    await parseEmployeePayload(req, res, next);

    expect(deleteUploadedFile).toHaveBeenCalledWith(undefined);
    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({
      success: false,
      message: "Invalid employee payload",
    });
    expect(next).not.toHaveBeenCalled();
  });

  it("should return 400 when payload is null", async () => {
    req.body.payload = JSON.stringify(null);

    await parseEmployeePayload(req, res, next);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({
      success: false,
      message: "Invalid employee payload",
    });
    expect(next).not.toHaveBeenCalled();
  });

  it("should return 400 when payload is a primitive value", async () => {
    req.body.payload = JSON.stringify("invalid");

    await parseEmployeePayload(req, res, next);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({
      success: false,
      message: "Invalid employee payload",
    });
    expect(next).not.toHaveBeenCalled();
  });

  it("should return 400 when payload contains invalid JSON", async () => {
    req.body.payload = "{invalid json}";

    await parseEmployeePayload(req, res, next);

    expect(deleteUploadedFile).toHaveBeenCalledWith(undefined);
    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({
      success: false,
      message: "Invalid JSON payload",
    });
    expect(next).not.toHaveBeenCalled();
  });

  it("should parse a valid payload and call next", async () => {
    const employeeData = {
      firstName: "John",
      lastName: "Doe",
      email: "john@example.com",
    };

    req.body.payload = JSON.stringify(employeeData);

    await parseEmployeePayload(req, res, next);

    expect(req.body).toEqual(employeeData);
    expect(next).toHaveBeenCalledOnce();
    expect(res.status).not.toHaveBeenCalled();
    expect(deleteUploadedFile).not.toHaveBeenCalled();
  });
});
