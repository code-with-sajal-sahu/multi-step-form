
import { employeeBaseSchema } from "./employee.schema";

export const stepSchemas = [
  // Step 1: Personal Information
  employeeBaseSchema.pick({
    firstName: true,
    lastName: true,
    email: true,
    phone: true,
    dob: true,
    gender: true,
  }),

  // Step 2: Address Information
  employeeBaseSchema.pick({
    address: true,
    country: true,
    state: true,
    city: true,
    pincode: true,
  }),

  // Step 3: Professional Details
  employeeBaseSchema.pick({
    employmentStatus: true,
    department: true,
    totalExperience: true,
    education: true,
    experience: true,
  }).superRefine((data, ctx) => {
    if (
      data.employmentStatus === "experienced" &&
      data.experience.length === 0
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["experience"],
        message: "Add at least one work experience",
      });
    }
  }),

  // Step 4: Additional Information
  employeeBaseSchema.pick({
    skills: true,
    portfolioUrl: true,
    bio: true,
  }),

  // Step 5: Documents
  employeeBaseSchema.pick({
    resume: true,
  }),

  // Step 6: Account & Preferences
  employeeBaseSchema
    .pick({
      password: true,
      confirmPassword: true,
      emailNotifications: true,
      terms: true,
    })
    .refine(
      (data) => data.password === data.confirmPassword,
      {
        message: "Passwords do not match",
        path: ["confirmPassword"],
      }
    ),
] as const;