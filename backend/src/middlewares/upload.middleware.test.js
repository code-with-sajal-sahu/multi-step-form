import { describe, it, expect } from "vitest";
import express from "express";
import multer from "multer";
import request from "supertest";
import fs from "fs/promises";
import path from "path";

import { uploadResume } from "./upload.middleware.js";

const app = express();

app.post("/upload", uploadResume, (req, res) => {
  return res.status(200).json({
    success: true,
    file: req.file
      ? {
          filename: req.file.filename,
          originalname: req.file.originalname,
          mimetype: req.file.mimetype,
          size: req.file.size,
        }
      : null,
  });
});

app.use((err, req, res, next) => {
  return res.status(400).json({
    success: false,
    message: err.message,
    code: err.code || null,
  });
});

const uploadDirectory =
  process.env.UPLOAD_DIR || path.resolve("uploads/resumes");

describe("Upload Resume Middleware", () => {
  it("should successfully upload a PDF file", async () => {
    const response = await request(app)
      .post("/upload")
      .attach("resume", Buffer.from("%PDF-1.4\nTest PDF content"), {
        filename: "resume.pdf",
        contentType: "application/pdf",
      });

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);

    expect(response.body.file.originalname).toBe("resume.pdf");
    expect(response.body.file.mimetype).toBe("application/pdf");

    expect(response.body.file.filename).toMatch(/^[0-9a-f-]+\.pdf$/i);

    const uploadedFilePath = path.join(
      uploadDirectory,
      response.body.file.filename,
    );

    await expect(fs.access(uploadedFilePath)).resolves.toBeUndefined();
  });

  it("should convert the uploaded filename extension to lowercase", async () => {
    const response = await request(app)
      .post("/upload")
      .attach("resume", Buffer.from("%PDF-1.4\nTest PDF content"), {
        filename: "RESUME.PDF",
        contentType: "application/pdf",
      });

    expect(response.status).toBe(200);
    expect(response.body.file.filename).toMatch(/\.pdf$/);
  });

  it("should reject files with an invalid MIME type", async () => {
    const response = await request(app)
      .post("/upload")
      .attach("resume", Buffer.from("This is not a PDF"), {
        filename: "resume.txt",
        contentType: "text/plain",
      });

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe("Only PDF files are allowed");
  });

  it("should reject files larger than 5 MB", async () => {
    const largeFile = Buffer.alloc(5 * 1024 * 1024 + 1);

    const response = await request(app)
      .post("/upload")
      .attach("resume", largeFile, {
        filename: "large-resume.pdf",
        contentType: "application/pdf",
      });

    expect(response.status).toBe(400);
    expect(response.body.code).toBe("LIMIT_FILE_SIZE");
  });

  it("should reject multiple files", async () => {
    const response = await request(app)
      .post("/upload")
      .attach("resume", Buffer.from("%PDF-1.4\nFirst PDF"), {
        filename: "resume1.pdf",
        contentType: "application/pdf",
      })
      .attach("resume", Buffer.from("%PDF-1.4\nSecond PDF"), {
        filename: "resume2.pdf",
        contentType: "application/pdf",
      });

    expect(response.status).toBe(400);
    expect(response.body.code).toBe("LIMIT_FILE_COUNT");
  });

  it("should continue when no resume is uploaded", async () => {
    const response = await request(app).post("/upload");

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.file).toBeNull();
  });
});
