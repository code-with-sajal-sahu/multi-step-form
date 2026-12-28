import { Router } from "express";

import {
  createDraft,
  getDraft,
  updateDraft,
  deleteDraft
} from "../controllers/employeeDraft.controller.js";
import { validate } from "../middlewares/validate.middleware.js";
import { employeeDraftSchema, employeeDraftUpdateSchema } from "../validations/employee.validation.js";
import { draftCreationLimiter } from "../middlewares/rateLimiter.middleware.js";

const router = Router();

router.post("/", draftCreationLimiter, validate(employeeDraftSchema), createDraft);
router.get("/", getDraft);
router.patch("/", validate(employeeDraftUpdateSchema), updateDraft);
router.delete("/", deleteDraft);

export default router;
