import { describe, it, expect } from "vitest";
import bcrypt from "bcryptjs";
import Employee from "./Employee.model.js";

describe("Employee Model - Password Verification", () => {
  it("should verify the correct password", async () => {
    const password = "Password@123";
    const hashedPassword = await bcrypt.hash(password, 10);

    const employee = new Employee({
      firstName: "John",
      lastName: "Doe",
      email: "john@example.com",
      password: hashedPassword,
    });

    const isValid = await employee.comparePassword(password);

    expect(isValid).toBe(true);
  });

  it("should reject an incorrect password", async () => {
    const hashedPassword = await bcrypt.hash(
      "Password@123",
      10
    );

    const employee = new Employee({
      firstName: "John",
      lastName: "Doe",
      email: "john@example.com",
      password: hashedPassword,
    });

    const isValid = await employee.comparePassword(
      "WrongPassword@123"
    );

    expect(isValid).toBe(false);
  });
});