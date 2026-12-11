import type { Step } from "@/types/stepper.types";

export const employeeFormSteps: Step[] = [
  {
    id: "personal",
    title: "Personal Information",
    description: "Enter your basic personal details",
  },
  {
    id: "address",
    title: "Address Details",
    description: "Provide your residential address",
  },
  {
    id: "professional",
    title: "Professional Details",
    description: "Add your employment information",
  },
  {
    id: "additional",
    title: "Additional Information",
    description: "Tell us more about yourself",
  },
  {
    id: "documents",
    title: "Documents Upload",
    description: "Upload your required documents",
  },
  {
    id: "account",
    title: "Account & Preferences",
    description: "Configure your account",
  },
  {
    id: "review",
    title: "Review & Submit",
    description: "Review all your information",
  },
];