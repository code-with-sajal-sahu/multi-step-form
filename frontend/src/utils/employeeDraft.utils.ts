import type { EmployeeFormData } from "@/schemas/employee.schema";

export type EmployeeDraftFormData = Partial<
  Omit<EmployeeFormData, "resume" | "password" | "confirmPassword" | "terms">
>;

export const getEmployeeDraftData = (
  values: EmployeeFormData,
): EmployeeDraftFormData => {
  const {
    resume,
    password,
    confirmPassword,
    terms,
    totalExperience,
    ...safeData
  } = values;

  return {
    ...safeData,
    ...(typeof totalExperience === "number" ? { totalExperience } : {}),
  };
};
