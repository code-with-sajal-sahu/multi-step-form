import { describe, it, expect, afterEach } from "vitest";
import request from "supertest";
import { mkdtemp, writeFile, rm } from "node:fs/promises";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import app from "../app.js";
import Employee from "../models/Employee.model.js";

import { validEmployeePayload } from "../tests/fixtures/employee.fixture.js";

const tempDirectories = [];

const createTestFile = async (filename, content = "%PDF-1.4\nTest resume") => {
  const directory = await mkdtemp(path.join(os.tmpdir(), "employee-test-"));

  tempDirectories.push(directory);

  const filePath = path.join(directory, filename);

  await writeFile(filePath, content);

  return filePath;
};

const registerEmployeeRequest = async (
  payload,
  resumePath,
  contentType = "application/pdf",
) => {
  return request(app)
    .post("/api/employees/register")
    .field("payload", JSON.stringify(payload))
    .attach("resume", resumePath, {
      filename: path.basename(resumePath),
      contentType,
    });
};

afterEach(async () => {
  await Promise.all(
    tempDirectories.map((directory) =>
      rm(directory, { recursive: true, force: true }),
    ),
  );

  tempDirectories.length = 0;
});

describe("Employee Registration API", () => {
  it("should register an employee successfully", async () => {
    const resumePath = await createTestFile("resume.pdf");
    const response = await registerEmployeeRequest(
      validEmployeePayload,
      resumePath,
    );

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);

    const employee = await Employee.findOne({
      email: validEmployeePayload.email,
    }).select("+password");
    expect(employee).not.toBeNull();
    expect(employee.firstName).toBe("John");

    // Password must be hashed, not stored as plain text.
    expect(employee.password).not.toBe(validEmployeePayload.password);

    // Resume metadata should be saved.
    expect(employee.resume).toBeDefined();
    expect(employee.resume.originalName).toBe("resume.pdf");
  });

  it("should reject registration when required fields are missing", async () => {
    const invalidPayload = {
      ...validEmployeePayload,
      firstName: "",
    };

    const resumePath = await createTestFile("resume.pdf");

    const response = await registerEmployeeRequest(invalidPayload, resumePath);

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
  });

  it("should reject registration with an existing email", async () => {
    const resumePath1 = await createTestFile("resume-1.pdf");
    const resumePath2 = await createTestFile("resume-2.pdf");

    // First registration
    const firstResponse = await registerEmployeeRequest(
      validEmployeePayload,
      resumePath1,
    );

    expect(firstResponse.status).toBe(201);

    // Second registration with the same email
    const secondResponse = await registerEmployeeRequest(
      validEmployeePayload,
      resumePath2,
    );

    expect(secondResponse.status).toBe(409);
    expect(secondResponse.body.success).toBe(false);
    expect(secondResponse.body.message).toMatch(/email|already exists/i);
  });

  it("should reject unsupported resume file types", async () => {
    const invalidFilePath = await createTestFile(
      "resume.txt",
      "This is not a PDF",
    );

    const response = await registerEmployeeRequest(
      validEmployeePayload,
      invalidFilePath,
      "text/plain",
    );

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
  });

  it("should reject malformed employee payload", async () => {
    const resumePath = await createTestFile("resume.pdf");

    const response = await request(app)
      .post("/api/employees/register")
      .field("payload", "{ invalid json")
      .attach("resume", resumePath, {
        filename: "resume.pdf",
        contentType: "application/pdf",
      });

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
  });

  it("should store the employee password as a hash", async () => {
    const resumePath = await createTestFile("resume.pdf");

    const response = await registerEmployeeRequest(
      validEmployeePayload,
      resumePath,
    );

    expect(response.status).toBe(201);

    const employee = await Employee.findOne({
      email: validEmployeePayload.email,
    }).select("+password");

    expect(employee.password).not.toBe(validEmployeePayload.password);

    expect(employee.password).toMatch(/^\$2[aby]\$/);
  });

  it("should not expose password information in the API response", async () => {
    const resumePath = await createTestFile("resume.pdf");

    const response = await registerEmployeeRequest(
      validEmployeePayload,
      resumePath,
    );
    expect(response.status).toBe(201);

    expect(response.body.data).not.toHaveProperty("password");
    expect(response.body.data).not.toHaveProperty("confirmPassword");
  });
});
