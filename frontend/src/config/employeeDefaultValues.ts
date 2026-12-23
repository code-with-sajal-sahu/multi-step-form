import type { DefaultValues } from "react-hook-form";
import type { EmployeeFormData } from "@/schemas/employee.schema";

export const employeeDefaultValues: DefaultValues<EmployeeFormData> = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  dob: "",
  gender: "",

  address: "",
  country: "",
  state: "",
  city: "",
  pincode: "",

  employmentStatus: "",
  department: "",
  totalExperience: undefined,

  education: [
    {
      degree: "",
      university: "",
      passingYear: new Date().getFullYear(),
    },
  ],

  experience: [],

  skills: [],
  portfolioUrl: "",
  bio: "",

  resume: undefined,

  password: "",
  confirmPassword: "",

  emailNotifications: true,
  terms: false,
};