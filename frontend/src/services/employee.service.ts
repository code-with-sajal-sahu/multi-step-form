import api from "@/api/api";
import type { EmployeeFormData } from "@/schemas/employee.schema";

interface EmployeeRegistrationResponse {
  success: boolean;
  message: string;
  data: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
  };
}

export const registerEmployee = async (
  data: EmployeeFormData,
  onProgress?: (progress: number) => void,
): Promise<EmployeeRegistrationResponse> => {
  const { resume, ...employeeData } = data;

  const formData = new FormData();

  formData.append("payload", JSON.stringify(employeeData));

  if (resume?.length) {
    formData.append("resume", resume[0]);
  }

  const response = await api.post<EmployeeRegistrationResponse>(
    "/employees/register",
    formData,
    {
      onUploadProgress: (progressEvent) => {
        if (progressEvent.total) {
          const percentage = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total,
          );

          onProgress?.(percentage);
        }
      },
    },
  );

  return response.data;
};
