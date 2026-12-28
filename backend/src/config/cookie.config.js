import { env } from "./env.config.js";

export const draftCookieOptions = {
  httpOnly: true,
  secure: env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/api",
  maxAge: 30 * 24 * 60 * 60 * 1000,
};

export const clearDraftCookieOptions = {
  ...draftCookieOptions,
  maxAge: undefined,
};