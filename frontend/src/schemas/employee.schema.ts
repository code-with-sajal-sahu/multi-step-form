import { z } from "zod";

const allowedMimeTypes = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

const allowedExtensions = [".pdf", ".doc", ".docx"];

const isValidFileType = (file: File) => {
  const extension = file.name.slice(file.name.lastIndexOf(".")).toLowerCase();

  return (
    allowedMimeTypes.includes(file.type) &&
    allowedExtensions.includes(extension)
  );
};

const educationSchema = z.object({
  degree: z
    .string()
    .min(1, "Degree is required")
    .max(100, "Degree must not exceed 100 characters"),

  university: z
    .string()
    .min(1, "University is required")
    .max(150, "University must not exceed 150 characters"),

  passingYear: z
    .number({
      error: "Passing year is required",
    })
    .min(1950, "Passing year must be after 1950")
    .max(new Date().getFullYear(), "Invalid passing year"),
});

const experienceSchema = z.object({
  company: z
    .string()
    .min(1, "Company name is required")
    .max(150, "Company name must not exceed 150 characters"),

  designation: z
    .string()
    .min(1, "Designation is required")
    .max(100, "Designation must not exceed 100 characters"),

  startDate: z.string().min(1, "Start date is required"),

  endDate: z.string().optional(),

  isCurrentlyWorking: z.boolean().default(false),
});

export const employeeBaseSchema = z.object({
  // STEP 1: Personal Information
  firstName: z
    .string()
    .min(3, "Minimum 3 characters required")
    .max(100, "First name must not exceed 100 characters"),

  lastName: z
    .string()
    .min(1, "Last name is required")
    .max(100, "Last name must not exceed 100 characters"),

  email: z.email("Enter a valid email"),

  phone: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number"),

  dob: z.string().min(1, "Date of birth is required"),

  gender: z.string().min(1, "Please select gender"),

  // STEP 2: Address Information
  address: z
    .string()
    .min(1, "Address is required")
    .max(500, "Address must not exceed 500 characters"),

  country: z
    .string()
    .min(1, "Country is required")
    .max(100, "Country must not exceed 100 characters"),

  state: z
    .string()
    .min(1, "State is required")
    .max(100, "State must not exceed 100 characters"),

  city: z
    .string()
    .min(1, "City is required")
    .max(100, "City must not exceed 100 characters"),

  pincode: z.string().regex(/^\d{6}$/, "Enter a valid 6-digit PIN code"),

  // STEP 3: Professional Information
  employmentStatus: z.string().min(1, "Select employment status"),

  department: z
    .string()
    .min(1, "Select department")
    .max(150, "Department must not exceed 150 characters"),

  // totalExperience: z.string().min(1, "Experience is required"),
  totalExperience: z
    .number({
      error: "Total experience is required",
    })
    .min(0, "Total experience must be greater than zero")
    .max(50, "Total experience must be less than 50"),

  education: z
    .array(educationSchema)
    .min(1, "Add at least one education qualification"),

  experience: z.array(experienceSchema),

  // STEP 4: Additional Information
  skills: z.array(z.string()).min(2, "Select at least two skills"),

  portfolioUrl: z.string().url("Enter a valid URL").or(z.literal("")),

  bio: z.string().min(10, "Minimum 10 characters required"),

  // STEP 5: Documents
  // resume: z.custom<FileList>().optional(),

  resume: z
    .custom<FileList>()
    .refine(
      (files) => files instanceof FileList && files.length > 0,
      "Resume is required",
    )
    .refine(
      (files) => files[0]?.size <= 5 * 1024 * 1024,
      "Maximum file size is 5 MB",
    )
    .refine(
      (files) => !files?.length || isValidFileType(files[0]),
      "Only PDF, DOC and DOCX files are allowed",
    ),

  // STEP 6: Account & Preferences
  password: z.string().min(8, "Minimum 8 characters"),

  confirmPassword: z.string(),

  emailNotifications: z.boolean(),

  terms: z
    .boolean()
    .refine((value) => value === true, "You must accept the terms"),
});

// export const employeeSchema = employeeBaseSchema.refine(
//   (data) => data.password === data.confirmPassword,
//   {
//     message: "Passwords do not match",
//     path: ["confirmPassword"],
//   },
// );
export const employeeSchema = employeeBaseSchema.superRefine((data, ctx) => {
  if (data.employmentStatus === "experienced" && data.experience.length === 0) {
    ctx.addIssue({
      code: "custom",
      path: ["experience"],
      message: "Add at least one work experience",
    });
  }
  if (data.password !== data.confirmPassword) {
    ctx.addIssue({
      code: "custom",
      path: ["confirmPassword"],
      message: "Passwords do not match",
    });
  }
});

export type EmployeeFormData = z.infer<typeof employeeSchema>;
