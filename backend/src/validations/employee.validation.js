import mongoose from "mongoose";
import { z } from "zod";

function isValidIsoDate(value) {
  const date = new Date(`${value}T00:00:00.000Z`);
  return (
    !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value
  );
}


const educationSchema = z.object({
  degree: z.string().trim().min(1, "Degree is required").max(100),
  university: z.string().trim().min(1, "University is required").max(150),
  passingYear: z.number().int().min(1950).max(new Date().getFullYear()),
});

const experienceSchema = z
  .object({
    company: z.string().trim().min(1).max(100),
    designation: z.string().trim().min(1).max(100),
    startDate: z.coerce.date(),
    endDate: z.coerce.date().nullable().optional(),
    isCurrentlyWorking: z.boolean().default(false),
  })
  .superRefine((data, ctx) => {
    if (data.isCurrentlyWorking && data.endDate) {
      ctx.addIssue({
        code: "custom",
        path: ["endDate"],
        message: "End date must be empty for current employment",
      });
    }

    if (!data.isCurrentlyWorking && !data.endDate) {
      ctx.addIssue({
        code: "custom",
        path: ["endDate"],
        message: "End date is required",
      });
    }

    if (data.endDate && data.endDate < data.startDate) {
      ctx.addIssue({
        code: "custom",
        path: ["endDate"],
        message: "End date cannot be before start date",
      });
    }
  });

export const employeeRegistrationSchema = z
  .object({
    firstName: z.string().trim().min(3).max(100),
    lastName: z.string().trim().min(1).max(100),
    email: z.string().trim().max(150).pipe(z.email()),
    phone: z
      .string()
      .trim()
      .regex(/^[6-9]\d{9}$/),
    dob: z.coerce.date(),
    gender: z.enum(["male", "female", "other"]),

    address: z.string().trim().min(1).max(500),
    country: z.string().trim().min(1).max(100),
    state: z.string().trim().min(1).max(100),
    city: z.string().trim().min(1).max(100),
    pincode: z
      .string()
      .trim()
      .regex(/^\d{6}$/),

    employmentStatus: z.enum(["fresher", "experienced"]),
    department: z.string().trim().min(1).max(150),
    totalExperience: z.number().min(0).max(50),
    education: z.array(educationSchema).min(1),
    experience: z.array(experienceSchema),

    skills: z.array(z.string().trim()).min(2),
    portfolioUrl: z
      .string()
      .trim()
      .pipe(z.union([z.url(), z.literal("")])),
    bio: z.string().trim().max(1000),

    password: z.string().min(8),
    confirmPassword: z.string(),
    emailNotifications: z.boolean(),
    terms: z.literal(true),
  })
  .superRefine((data, ctx) => {
    if (data.password !== data.confirmPassword) {
      ctx.addIssue({
        code: "custom",
        path: ["confirmPassword"],
        message: "Passwords do not match",
      });
    }

    if (
      data.employmentStatus === "experienced" &&
      data.experience.length === 0
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["experience"],
        message: "Experienced employees must add work experience",
      });
    }
  });

const draftEducationSchema = z
  .object({
    degree: z.string().optional(),
    university: z.string().optional(),
    passingYear: z.number().optional(),
  })
  .strict();

const draftExperienceSchema = z
  .object({
    company: z.string().optional(),
    designation: z.string().optional(),
    startDate: z.union([z.string(), z.date()]).optional(),
    endDate: z.union([z.string(), z.date(), z.null()]).optional(),
    isCurrentlyWorking: z.boolean().optional(),
  })
  .strict();

// Incomplete form data is allowed.
// Only the data types and supported fields are checked.
export const employeeDraftDataSchema = z
  .object({
    // Personal Information
    firstName: z.string().optional(),
    lastName: z.string().optional(),
    email: z.string().optional(),
    phone: z.string().optional(),
    dob: z.union([z.string(), z.date()]).optional(),
    gender: z.string().optional(),

    // Address Details
    address: z.string().optional(),
    country: z.string().optional(),
    state: z.string().optional(),
    city: z.string().optional(),
    pincode: z.string().optional(),

    // Professional Details
    employmentStatus: z.string().optional(),
    department: z.string().optional(),
    totalExperience: z.number().optional(),
    education: z.array(draftEducationSchema).optional(),
    experience: z.array(draftExperienceSchema).optional(),

    // Additional Information
    skills: z.array(z.string()).optional(),
    portfolioUrl: z.string().optional(),
    bio: z.string().optional(),

    // Account & Preferences
    emailNotifications: z.boolean().optional(),
    terms: z.boolean().optional(),
  })
  .strict();

// Validate the complete draft API request
export const employeeDraftSchema = z
  .object({
    formData: employeeDraftDataSchema,
    currentStep: z.number().int().min(1).max(7),
  })
  .strict();

export const employeeDraftUpdateSchema = z
  .object({
    formData: employeeDraftDataSchema,
    currentStep: z.number().int().min(1).max(7),
    revision: z.number().int().min(0),
  })
  .strict();

// const paginationLimits = [10, 25, 50, 100];

// const paginationLimitSchema = z.coerce
//   .number()
//   .pipe(z.union(paginationLimits.map((limit) => z.literal(limit))))
//   .default(10);

const positiveInteger = (fallback, max = Number.MAX_SAFE_INTEGER) =>
  z.coerce.number().int().positive().max(max).default(fallback);
const nonNegativeNumber = z
  .string()
  .trim()
  .min(1)
  .pipe(z.coerce.number().nonnegative());

export const employeeQuerySchema = z
  .object({
    page: positiveInteger(1, 10000),
    limit: positiveInteger(10, 100),
    search: z.string().trim().max(150).default(""),
    department: z.string().trim().min(1).max(150).optional(),
    employmentStatus: z.enum(["fresher", "experienced"]).optional(),
    minExperience: nonNegativeNumber.optional(),
    maxExperience: nonNegativeNumber.optional(),
    createdFrom: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Date must use YYYY-MM-DD format")
      .refine(isValidIsoDate, "Date must be a valid calendar date")
      .optional(),
    createdTo: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Date must use YYYY-MM-DD format")
      .refine(isValidIsoDate, "Date must be a valid calendar date")
      .optional(),
    sortBy: z
      .enum([
        "firstName",
        "lastName",
        "email",
        "department",
        "employmentStatus",
        "totalExperience",
        "createdAt",
      ])
      .default("createdAt"),
    order: z.enum(["asc", "desc"]).default("desc"),
  })
  .superRefine((data, ctx) => {
    if (
      data.minExperience !== undefined &&
      data.maxExperience !== undefined &&
      data.minExperience > data.maxExperience
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["minExperience"],
        message: "minExperience must not exceed maxExperience",
      });
    }
    if (
      data.createdFrom &&
      data.createdTo &&
      data.createdFrom > data.createdTo
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["createdFrom"],
        message: "createdFrom must not be later than createdTo",
      });
    }
  })
  .strict();

export const employeeIdSchema = z
  .object({
    id: z
      .string()
      .refine((value) => mongoose.isObjectIdOrHexString(value), {
      message: "Invalid employee ID",
    }),
  })
  .strict();

export const employeeCursorQuerySchema = z
  .object({
    limit: positiveInteger(10, 100),
    cursor: z.string().min(1).max(500).optional(),
    search: z.string().trim().max(150).default(""),
    department: z.string().trim().min(1).max(150).optional(),
    employmentStatus: z.enum(["fresher", "experienced"]).optional(),
  })
  .strict();
