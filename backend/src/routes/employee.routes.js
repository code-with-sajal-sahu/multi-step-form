import { Router } from "express";

import {
  exportEmployees,
  exportEmployeesCsv,
  getEmployeeById,
  getEmployees,
  getEmployeesWithCursor,
  registerEmployee,
} from "../controllers/employee.controller.js";
import { validate } from "../middlewares/validate.middleware.js";
import {
  employeeRegistrationSchema,
  employeeQuerySchema,
  employeeIdSchema,
  employeeCursorQuerySchema,
} from "../validations/employee.validation.js";
import { uploadResume } from "../middlewares/upload.middleware.js";
import { parseEmployeePayload } from "../middlewares/parseEmployeePayload.middleware.js";
import { registrationLimiter } from "../middlewares/rateLimiter.middleware.js";
import { validatePdf } from "../middlewares/validPdf.middleware.js";
const router = Router();

router.post(
  "/register",
  registrationLimiter,
  uploadResume,
  validatePdf,
  parseEmployeePayload,
  validate(employeeRegistrationSchema),
  registerEmployee,
);

router.get("/", validate(employeeQuerySchema, "query"), getEmployees);
router.get(
  "/cursor",
  validate(employeeCursorQuerySchema, "query"),
  getEmployeesWithCursor,
);
router.get(
  "/export-excel",
  validate(employeeQuerySchema, "query"),
  exportEmployees,
);
router.get(
  "/export-csv",
  validate(employeeQuerySchema, "query"),
  exportEmployeesCsv,
);
router.get("/:id", validate(employeeIdSchema, "params"), getEmployeeById);

export default router;
