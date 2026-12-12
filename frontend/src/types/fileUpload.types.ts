export const FileType = {
  PDF: ".pdf",
  DOC: ".doc",
  DOCX: ".docx",
  PNG: ".png",
  JPG: ".jpg",
  JPEG: ".jpeg",
  WEBP: ".webp",
  XLS: ".xls",
  XLSX: ".xlsx",
  CSV: ".csv",
  ALL_IMAGES: "image/*",
  ALL_PDF: "application/pdf",
} as const;

export type FileType = (typeof FileType)[keyof typeof FileType];
