
import { randomBytes, createHash } from "node:crypto";

// Generate a cryptographically secure draft token
export const generateDraftToken = () => {
  return randomBytes(32).toString("hex");
};

// Hash the token before storing it in MongoDB
export const hashDraftToken = (token) => {
  return createHash("sha256").update(token).digest("hex");
};
