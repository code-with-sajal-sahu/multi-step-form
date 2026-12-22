import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { mkdtemp, writeFile, access, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { deleteUploadedFile } from "./deleteUploadedFile";

describe("deleteUploadedFile", () => {
  let tempDirectory;
  let filePath;

  beforeEach(async () => {
    tempDirectory = await mkdtemp(path.join(os.tmpdir(), "employee-test-"));

    filePath = path.join(tempDirectory, "resume.pdf");

    await writeFile(filePath, "test resume");
  });

  afterEach(async () => {
    await rm(tempDirectory, { recursive: true, force: true });
  });

  it("should delete an existing uploaded file", async () => {
    await deleteUploadedFile({ path: filePath });

    await expect(access(filePath)).rejects.toThrow();
  });

  it("should not throw if the file does not exist", async () => {
    const missingFilePath = path.join(tempDirectory, "missing.pdf");

    await expect(
      deleteUploadedFile({ path: missingFilePath }),
    ).resolves.toBeUndefined();
  });

  it("should do nothing when no file is provided", async () => {
    await expect(deleteUploadedFile(null)).resolves.toBeUndefined();
  });

  it("should log an error when file deletion fails unexpectedly", async () => {
    const consoleErrorSpy = vi
      .spyOn(console, "error")
      .mockImplementation(() => {});

    // Passing a directory path to unlink causes a filesystem error.
    await deleteUploadedFile({
      path: tempDirectory,
      filename: "resume.pdf",
    });

    expect(consoleErrorSpy).toHaveBeenCalledOnce();

    expect(consoleErrorSpy).toHaveBeenCalledWith(
      "Failed to delete uploaded file:",
      expect.objectContaining({
        code: expect.stringMatching(/EISDIR|EPERM/),
      }),
    );

    consoleErrorSpy.mockRestore();
  });
});
