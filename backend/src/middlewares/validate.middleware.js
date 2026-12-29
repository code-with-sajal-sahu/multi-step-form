import { deleteUploadedFile } from "../utils/deleteUploadedFile.js";

export const validate = (schema, source = "body") => {
  return async (req, res, next) => {
    const result = schema.safeParse(req[source]);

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

    if (source === "body") {
      req.body = result.data;
    } else if(source === "query") {
      req.validatedQuery = result.data;
    } else if (source === "params") {
      req.validatedParams = result.data;
    }
    next();
  };
};
