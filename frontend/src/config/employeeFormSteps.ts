import type { FieldPath } from "react-hook-form";

import type { Step } from "@/types/stepper.types";
import type { EmployeeFormData } from "@/schemas/employee.schema";

export interface FormStep extends Step {
  fields: FieldPath<EmployeeFormData>[];
}

export const employeeFormSteps: FormStep[] = [
  {
    id: "personal",
    title: "Personal Information",
    description: "Enter your personal details",
    fields: [
      "firstName",
      "lastName",
      "email",
      "phone",
      "dob",
      "gender",
    ],
  },
  {
    id: "address",
    title: "Address Details",
    description: "Provide your residential address",
    fields: [
      "address",
      "country",
      "state",
      "city",
      "pincode",
    ],
  },
  {
    id: "professional",
    title: "Professional Details",
    description: "Add your employment information",
    fields: [
      "employmentStatus",
      "department",
      "totalExperience",
      "education",
      "experience",
    ],
  },
  {
    id: "additional",
    title: "Additional Information",
    description: "Tell us more about yourself",
    fields: [
      "skills",
      "portfolioUrl",
      "bio",
    ],
  },
  {
    id: "documents",
    title: "Documents Upload",
    description: "Upload your required documents",
    fields: ["resume"],
  },
  {
    id: "account",
    title: "Account & Preferences",
    description: "Configure your account",
    fields: [
      "password",
      "confirmPassword",
      "emailNotifications",
      "terms",
    ],
  },
  {
    id: "review",
    title: "Review & Submit",
    description: "Review all your information",
    fields: [],
  },
];