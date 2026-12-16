import { Router } from "express";

import { registerEmployee } from "../controllers/employee.controller.js";
import { validate } from "../middlewares/validate.middleware.js";
import { employeeRegistrationSchema } from "../validations/employee.validation.js";
import { uploadResume } from "../middlewares/upload.middleware.js";
import { parseEmployeePayload } from "../middlewares/parseEmployeePayload.middleware.js";

const router = Router();

router.post(
  "/register",
  uploadResume,
  parseEmployeePayload,
  validate(employeeRegistrationSchema),
  registerEmployee,
);

export default router;
