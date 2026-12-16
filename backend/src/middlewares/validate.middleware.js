import { deleteUploadedFile } from "../utils/deleteUploadedFile.js";

export const validate = (schema) => {
  return async (req, res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      await deleteUploadedFile(req.file);
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: result.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      });
    }

    req.body = result.data;
    next();
  };
};
