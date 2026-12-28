import { env } from "../config/env.config.js";
import ApiError from "../utils/ApiError.js";

const allowedOrigins = [env.CLIENT_URL || "http://localhost:5180"];

const safeMethods = ["GET", "HEAD", "OPTIONS"];

export const csrfProtection = (req, res, next) => {
  if (safeMethods.includes(req.method)) {
    return next();
  }

  const origin = req.get("Origin");
  if (!origin || !allowedOrigins.includes(origin)) {
    return next(new ApiError(403, "Invalid request origin"));
  }

  next();
};
