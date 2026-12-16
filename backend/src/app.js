import express from "express";
import cors from "cors";

import employeeRoutes from "./routes/employee.routes.js";
import { errorHandler } from "./middlewares/error.middleware.js";

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
  }),
);

app.use(express.json());

// app.use("/uploads", express.static("uploads"));

app.get("/api/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "Multi-Step Form API is running!",
  });
});

app.use("/api/employees", employeeRoutes);

app.use(errorHandler);

export default app;