import { describe, it, expect, vi } from "vitest";
import asyncHandler from "./asyncHandler.js";

describe("asyncHandler", () => {
  it("should execute the provided request handler", async () => {
    const handler = vi.fn().mockResolvedValue(undefined);
    const next = vi.fn();

    const req = {};
    const res = {};

    const wrappedHandler = asyncHandler(handler);

    await wrappedHandler(req, res, next);

    expect(handler).toHaveBeenCalledWith(req, res, next);
    expect(next).not.toHaveBeenCalled();
  });

  it("should forward rejected errors to next()", async () => {
    const error = new Error("Something went wrong");

    const handler = vi.fn().mockRejectedValue(error);
    const next = vi.fn();

    const wrappedHandler = asyncHandler(handler);

    await wrappedHandler({}, {}, next);

    expect(next).toHaveBeenCalledWith(error);
  });
});
