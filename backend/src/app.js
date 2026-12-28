import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import helmet from "helmet"
import { errorHandler } from "./middlewares/error.middleware.js";
import { generalLimiter } from "./middlewares/rateLimiter.middleware.js";

import employeeRoutes from "./routes/employee.routes.js";
import employeeDraftRoutes from "./routes/employeeDraft.routes.js";

const app = express();
app.use(helmet());
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  }),
);
app.use(express.json());
app.use(cookieParser());

// app.use("/uploads", express.static("uploads"));
app.use(generalLimiter);
app.get("/api/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "Multi-Step Form API is running!",
  });
});

app.use("/api/employees", employeeRoutes);
app.use("/api/employee-drafts", employeeDraftRoutes);

app.use(errorHandler);

export default app;