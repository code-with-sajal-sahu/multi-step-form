import mongoose from "mongoose";

export const encodeCursor = (employee) => {
  const cursorData = {
    createdAt: employee.createdAt.toISOString(),
    id: employee._id.toString(),
  };

  return Buffer.from(JSON.stringify(cursorData)).toString("base64url");
};

export const decodeCursor = (cursor) => {
  try {
    const decoded = Buffer.from(cursor, "base64url").toString("utf8");
    const parsed = JSON.parse(decoded);

    if (
      !parsed ||
      typeof parsed !== "object" ||
      Array.isArray(parsed) ||
      typeof parsed.createdAt !== "string" ||
      Number.isNaN(Date.parse(parsed.createdAt)) ||
      !mongoose.isObjectIdOrHexString(parsed.id)
    ) {
      return null;
    }

    return {
      createdAt: new Date(parsed.createdAt),
      id: parsed.id,
    };
  } catch {
    return null;
  }
};