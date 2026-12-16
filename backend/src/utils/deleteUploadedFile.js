
import { unlink } from "node:fs/promises";

export const deleteUploadedFile = async (file) => {
  if (!file?.path) return;

  try {
    await unlink(file.path);

    console.log("Temporary uploaded file deleted:", file.filename);
  } catch (error) {
    if (error.code !== "ENOENT") {
      console.error("Failed to delete uploaded file:", error);
    }
  }
};
