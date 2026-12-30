import { useCallback, useMemo } from "react";
import { useSearchParams } from "react-router-dom";

import type { EmployeeListQuery } from "@/types/employee.types";

import { parseEmployeeQuery, serializeEmployeeQuery } from "@/utils";

const defaultParams: EmployeeListQuery = {
  page: 1,
  limit: 10,
  search: "",
  sortBy: "createdAt",
  order: "desc",
};

export const useEmployeeSearchParams = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const params = useMemo(
    () => ({
      ...defaultParams,
      ...parseEmployeeQuery(searchParams),
    }),
    [searchParams],
  );

  const updateParams = useCallback(
    (updates: Partial<EmployeeListQuery>, replace = true) => {
      setSearchParams(
        (currentParams) => {
          const current = {
            ...defaultParams,
            ...parseEmployeeQuery(currentParams),
          };

          const updated = {
            ...current,
            ...updates,
          };

          return serializeEmployeeQuery(updated);
        },
        { replace },
      );
    },
    [setSearchParams],
  );

  const updateFilters = useCallback(
    (updates: Partial<EmployeeListQuery>) => {
      updateParams({
        ...updates,
        page: 1,
      });
    },
    [updateParams],
  );

  const resetFilters = useCallback(() => {
    setSearchParams(new URLSearchParams(), {
      replace: true,
    });
  }, [setSearchParams]);

  return {
    params,
    updateParams,
    updateFilters,
    resetFilters,
  };
};
