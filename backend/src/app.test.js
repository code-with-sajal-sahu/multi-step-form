
import request from "supertest";
import app from "./app.js";

describe("Health Check API", () => {
  it("should return 200 when server is running", async () => {
    const response = await request(app).get("/api/health");

    expect(response.status).toBe(200);

    expect(response.body).toEqual({
      success: true,
      message: "Multi-Step Form API is running!",
    });
  });
});
