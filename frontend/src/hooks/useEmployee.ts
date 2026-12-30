import { useQuery } from "@tanstack/react-query";

import { getEmployeeById } from "@/services/employee.service";

export const useEmployee = (id: string | undefined) => {
  return useQuery({
    queryKey: ["employee", id],
    queryFn: async () => {
      if (!id) throw new Error("Employee ID is missing");

      const response = await getEmployeeById(id);
      return response.data;
    },
    enabled: Boolean(id),
  });
};
