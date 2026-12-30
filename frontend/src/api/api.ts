import axios from "axios";
export interface ApiResponse<T> {
  success: boolean;
  statusCode: number;
  message: string;
  data: T;
}

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 30_000,
  withCredentials: true,
  // headers: {
  //     "Content-Type": "application/json",
  // }
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (axios.isAxiosError(error)) {
      if (!error.response) {
        console.error("Network error:", error.message);
      } else if (error.response.status >= 500) {
        console.error("Server error:", error.response.data);
      }
    }

    return Promise.reject(error);
  },
);

export default api;