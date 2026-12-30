import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { getEmployees } from "@/services/employee.service";
import type { EmployeeListQuery } from "@/types/employee.types";

export const useEmployees = (params: EmployeeListQuery) => {
  return useQuery({
    queryKey: ["employees", params],

    queryFn: async () => {
      const response = await getEmployees(params);
      return response.data;
    },

    placeholderData: keepPreviousData,
  });
};