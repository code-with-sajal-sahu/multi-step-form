import { describe, it, expect } from "vitest";
import ApiResponse from "./ApiResponse.js";

describe("ApiResponse", () => {
  it("should create a successful response", () => {
    const response = new ApiResponse(201, "Employee created", {
      id: "123",
    });

    expect(response.success).toBe(true);
    expect(response.statusCode).toBe(201);
    expect(response.message).toBe("Employee created");
    expect(response.data).toEqual({ id: "123" });
  });

  it("should mark error status codes as unsuccessful", () => {
    const response = new ApiResponse(400, "Bad request");

    expect(response.success).toBe(false);
    expect(response.data).toBeNull();
  });
});
