import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import EmployeeFilters from "@/components/employees/EmployeeFilters";
import EmployeeTable from "@/components/employees/EmployeeTable";
import EmployeePagination from "@/components/employees/EmployeePagination";

import { useEmployees } from "@/hooks/useEmployees";

import type { EmployeeListQuery } from "@/types/employee.types";
import { Funnel } from "lucide-react";

const defaultParams: EmployeeListQuery = {
  page: 1,
  limit: 10,
  search: "",
  sortBy: "createdAt",
  order: "desc",
};

const EmployeeList = () => {
  const [params, setParams] = useState<EmployeeListQuery>(defaultParams);
  const [searchInput, setSearchInput] = useState("");
  const [filterVisibility, setFilterVisibility] = useState(false);
  const navigate = useNavigate();

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setParams((current) => ({
        ...current,
        search: searchInput.trim(),
        page: 1,
      }));
    }, 400);

    return () => clearTimeout(timer);
  }, [searchInput]);

  const { data, isLoading, isFetching, isError, error, refetch } =
    useEmployees(params);

  const handleFilterChange = (updates: Partial<EmployeeListQuery>) => {
    setParams((current) => ({
      ...current,
      ...updates,
      page: 1,
    }));
  };

  const handleReset = () => {
    setSearchInput("");
    setParams(defaultParams);
  };

  const handlePageChange = (page: number) => {
    setParams((current) => ({
      ...current,
      page,
    }));
  };

  const handleLimitChange = (limit: number) => {
    setParams((current) => ({
      ...current,
      limit,
      page: 1,
    }));
  };
  const handleViewEmployee = (id: string) => {
    navigate(`/employees/${id}`);
  };

  return (
    <main className="min-h-screen space-y-6 bg-gray-50 p-4 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Employees</h1>

          <p className="mt-1 text-sm text-gray-500">
            Manage and view registered employees.
          </p>
        </div>

        <div className="flex gap-2">
          {data && (
            <div className="rounded-lg bg-blue-50 px-4 py-2">
              <span className="text-sm text-blue-700">
                Total employees:{" "}
                <strong>{data.pagination.totalEmployees}</strong>
              </span>
            </div>
          )}
          <button
            className="flex items-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-blue-50 px-4 py-2 cursor-pointer"
            onClick={() => {
              setFilterVisibility((prev) => !prev);
            }}
          >
            Filter <Funnel size={15} />
          </button>
        </div>
      </div>
      {filterVisibility && (
        <EmployeeFilters
          search={searchInput}
          filters={params}
          onSearchChange={setSearchInput}
          onFilterChange={handleFilterChange}
          onReset={handleReset}
        />
      )}

      {isError && !data && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-5">
          <p className="font-medium text-red-700">Failed to fetch employees.</p>

          <p className="mt-1 text-sm text-red-600">
            {error instanceof Error ? error.message : "Something went wrong."}
          </p>

          <button
            type="button"
            onClick={() => refetch()}
            className="mt-3 rounded-lg bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700"
          >
            Try again
          </button>
        </div>
      )}

      {isError && data && (
        <p role="alert" className="text-sm text-red-600">
          Refresh failed. Showing previously loaded results.
        </p>
      )}

      {isFetching && data && (
        <p className="text-xs text-gray-500">Updating employee results...</p>
      )}

      {!isError || data ? (
        <>
          <EmployeeTable
            employees={data?.employees ?? []}
            isLoading={isLoading}
            onViewEmployee={handleViewEmployee}
          />

          {data && (
            <EmployeePagination
              currentPage={data.pagination.currentPage}
              totalPages={data.pagination.totalPages}
              totalEmployees={data.pagination.totalEmployees}
              limit={data.pagination.limit}
              hasNextPage={data.pagination.hasNextPage}
              hasPreviousPage={data.pagination.hasPreviousPage}
              isFetching={isFetching}
              onPageChange={handlePageChange}
              onLimitChange={handleLimitChange}
            />
          )}
        </>
      ) : null}
    </main>
  );
};

export default EmployeeList;
