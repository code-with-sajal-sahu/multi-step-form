import { describe, it, expect } from "vitest";

import { employeeRegistrationSchema } from "./employee.validation.js";

import { validEmployeePayload } from "../tests/fixtures/employee.fixture.js";

describe("Employee Registration Schema", () => {
  it("should accept valid fresher employee data", () => {
    const result = employeeRegistrationSchema.safeParse(validEmployeePayload);

    expect(result.success).toBe(true);
  });

  it("should accept valid experienced employee data", () => {
    const payload = {
      ...validEmployeePayload,
      employmentStatus: "experienced",
      totalExperience: 3,
      experience: [
        {
          company: "ABC Technologies",
          designation: "MERN Developer",
          startDate: "2022-01-01",
          endDate: "2025-01-01",
          isCurrentlyWorking: false,
        },
      ],
    };

    const result = employeeRegistrationSchema.safeParse(payload);

    expect(result.success).toBe(true);
  });

  it("should reject mismatched passwords", () => {
    const payload = {
      ...validEmployeePayload,
      confirmPassword: "DifferentPassword@123",
    };

    const result = employeeRegistrationSchema.safeParse(payload);

    expect(result.success).toBe(false);

    expect(
      result.error.issues.some((issue) => issue.path[0] === "confirmPassword"),
    ).toBe(true);
  });

  it("should reject experienced employees without experience", () => {
    const payload = {
      ...validEmployeePayload,
      employmentStatus: "experienced",
      experience: [],
    };

    const result = employeeRegistrationSchema.safeParse(payload);

    expect(result.success).toBe(false);

    expect(
      result.error.issues.some((issue) => issue.path[0] === "experience"),
    ).toBe(true);
  });

  it("should reject currently working employees with an end date", () => {
    const payload = {
      ...validEmployeePayload,
      employmentStatus: "experienced",
      experience: [
        {
          company: "ABC Technologies",
          designation: "Developer",
          startDate: "2023-01-01",
          endDate: "2025-01-01",
          isCurrentlyWorking: true,
        },
      ],
    };

    const result = employeeRegistrationSchema.safeParse(payload);

    expect(result.success).toBe(false);

    expect(
      result.error.issues.some(
        (issue) => issue.path.join(".") === "experience.0.endDate",
      ),
    ).toBe(true);
  });

  it("should reject past employment without an end date", () => {
    const payload = {
      ...validEmployeePayload,
      employmentStatus: "experienced",
      experience: [
        {
          company: "ABC Technologies",
          designation: "Developer",
          startDate: "2023-01-01",
          isCurrentlyWorking: false,
        },
      ],
    };

    const result = employeeRegistrationSchema.safeParse(payload);

    expect(result.success).toBe(false);

    expect(
      result.error.issues.some(
        (issue) => issue.path.join(".") === "experience.0.endDate",
      ),
    ).toBe(true);
  });

  it("should reject an end date earlier than the start date", () => {
    const payload = {
      ...validEmployeePayload,
      employmentStatus: "experienced",
      experience: [
        {
          company: "ABC Technologies",
          designation: "Developer",
          startDate: "2025-01-01",
          endDate: "2024-01-01",
          isCurrentlyWorking: false,
        },
      ],
    };

    const result = employeeRegistrationSchema.safeParse(payload);

    expect(result.success).toBe(false);

    expect(
      result.error.issues.some(
        (issue) => issue.path.join(".") === "experience.0.endDate",
      ),
    ).toBe(true);
  });

  it("should reject invalid email addresses", () => {
    const payload = {
      ...validEmployeePayload,
      email: "invalid-email",
    };

    const result = employeeRegistrationSchema.safeParse(payload);

    expect(result.success).toBe(false);
  });

  it("should reject invalid phone numbers", () => {
    const payload = {
      ...validEmployeePayload,
      phone: "123456",
    };

    const result = employeeRegistrationSchema.safeParse(payload);

    expect(result.success).toBe(false);
  });

  it("should reject invalid pincode", () => {
    const payload = {
      ...validEmployeePayload,
      pincode: "123",
    };

    const result = employeeRegistrationSchema.safeParse(payload);

    expect(result.success).toBe(false);
  });

  it("should reject terms when not accepted", () => {
    const payload = {
      ...validEmployeePayload,
      terms: false,
    };

    const result = employeeRegistrationSchema.safeParse(payload);

    expect(result.success).toBe(false);
  });

  it("should reject education with an invalid passing year", () => {
    const payload = {
      ...validEmployeePayload,
      education: [
        {
          degree: "B.Tech",
          university: "ABC University",
          passingYear: 1940,
        },
      ],
    };

    const result = employeeRegistrationSchema.safeParse(payload);

    expect(result.success).toBe(false);
  });
});
