import api, { type ApiResponse } from "@/api/api";
import type { EmployeeFormData } from "@/schemas/employee.schema";
import type {
  Employee,
  EmployeeCursorData,
  EmployeeCursorQuery,
  EmployeeListData,
  EmployeeListQuery,
} from "@/types/employee.types";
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

export const getEmployees = async (
  params: EmployeeListQuery,
): Promise<ApiResponse<EmployeeListData>> => {
  const response = await api.get<ApiResponse<EmployeeListData>>("/employees", {
    params,
  });

  return response.data;
};

export const getEmployeeById = async (
  id: string,
): Promise<ApiResponse<Employee>> => {
  const response = await api.get<ApiResponse<Employee>>(`/employees/${id}`);

  return response.data;
};

export const getEmployeesCursor = async (
  params: EmployeeCursorQuery,
): Promise<ApiResponse<EmployeeCursorData>> => {
  const response = await api.get<ApiResponse<EmployeeCursorData>>(
    "/employees/cursor",
    { params },
  );

  return response.data;
};

export const exportEmployeesXlsx = async (
  params: EmployeeListQuery,
): Promise<Blob> => {
  const response = await api.get("/employees/export-xlsx", {
    params,
    responseType: "blob",
  });

  return response.data;
};

export const exportEmployeesCsv = async (
  params: EmployeeListQuery,
): Promise<Blob> => {
  const response = await api.get("/employees/export-csv", {
    params,
    responseType: "blob",
  });

  return response.data;
};