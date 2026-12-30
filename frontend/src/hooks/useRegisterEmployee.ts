import { useMutation, useQueryClient } from "@tanstack/react-query";

import { registerEmployee } from "@/services/employee.service";
import type { EmployeeFormData } from "@/schemas/employee.schema";

export const useRegisterEmployee = (
  onProgress?: (progress: number) => void,
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: EmployeeFormData) => registerEmployee(data, onProgress),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["employees"],
      });
    },
  });
};
