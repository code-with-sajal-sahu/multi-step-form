import { describe, it, expect } from "vitest";
import mongoose from "mongoose";

describe("Test Database Connection", () => {
  it("should connect to the temporary MongoDB database", () => {
    expect(mongoose.connection.readyState).toBe(1);
  });

  it("should use a separate temporary database", () => {
    expect(mongoose.connection.host).toBe("127.0.0.1");
  });
});
