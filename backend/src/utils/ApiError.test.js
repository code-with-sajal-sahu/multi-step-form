import { describe, it, expect } from "vitest";
import ApiError from "./ApiError.js";

describe("ApiError", () => {
  it("should create an error with the provided properties", () => {
    const error = new ApiError(400, "Invalid request", [
      { field: "email", message: "Invalid email" },
    ]);

    expect(error).toBeInstanceOf(Error);
    expect(error.message).toBe("Invalid request");
    expect(error.statusCode).toBe(400);
    expect(error.success).toBe(false);
    expect(error.errors).toHaveLength(1);
  });

  it("should use default values", () => {
    const error = new ApiError(500);

    expect(error.message).toBe("Something went wrong");
    expect(error.errors).toBeNull();
  });
});
