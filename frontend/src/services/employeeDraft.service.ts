import api from "@/api/api";
import type { EmployeeDraftFormData } from "@/utils/employeeDraft.utils";

export interface EmployeeDraftPayload {
  formData: EmployeeDraftFormData;
  currentStep: number;
}

export interface EmployeeDraftUpdatePayload extends EmployeeDraftPayload {
  revision: number;
}

export interface EmployeeDraftResponse {
  draftId: string;
  currentStep: number;
  revision: number;
  expiresAt: string;
}

export interface EmployeeDraftDetails extends EmployeeDraftResponse {
  formData: EmployeeDraftFormData;
}

export interface ApiResponse<T> {
  statusCode: number;
  message: string;
  data: T;
}

// Create a new draft
export const createEmployeeDraft = async (payload: EmployeeDraftPayload) => {
  const response = await api.post<ApiResponse<EmployeeDraftResponse>>(
    "/employee-drafts",
    payload,
  );

  return response.data;
};

// Retrieve an existing draft
export const getEmployeeDraft = async () => {
  const response =
    await api.get<ApiResponse<EmployeeDraftDetails>>("/employee-drafts");

  return response.data;
};

// Update an existing draft
export const updateEmployeeDraft = async (
  payload: EmployeeDraftUpdatePayload,
) => {
  const response = await api.patch<ApiResponse<EmployeeDraftResponse>>(
    "/employee-drafts",
    payload,
  );

  return response.data;
};

// Delete an existing draft
export const deleteEmployeeDraft = async () => {
  const response = await api.delete<ApiResponse<null>>("/employee-drafts");

  return response.data;
};
