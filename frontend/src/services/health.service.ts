import api from "@/api/api";

interface HealthResponse {
  success: boolean;
  message: string;
}

export const checkServerHealth = async (
  signal?: AbortSignal,
): Promise<HealthResponse> => {
  const response = await api.get<HealthResponse>("/health", {
    signal,
  });

  return response.data;
};