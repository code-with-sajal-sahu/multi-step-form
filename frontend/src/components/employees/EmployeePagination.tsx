interface EmployeePaginationProps {
  currentPage: number;
  totalPages: number;
  totalEmployees: number;
  limit: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  isFetching: boolean;
  onPageChange: (page: number) => void;
  onLimitChange: (limit: number) => void;
}

const EmployeePagination = ({
  currentPage,
  totalPages,
  totalEmployees,
  limit,
  hasNextPage,
  hasPreviousPage,
  isFetching,
  onPageChange,
  onLimitChange,
}: EmployeePaginationProps) => {
  const start = totalEmployees === 0 ? 0 : (currentPage - 1) * limit + 1;
  const end = Math.min(currentPage * limit, totalEmployees);

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-gray-200 bg-white p-4">
      <div className="text-sm text-gray-600">
        Showing{" "}
        <strong>
          {start}-{end}
        </strong>{" "}
        of <strong>{totalEmployees}</strong> employees
      </div>

      <div className="flex items-center gap-3">
        <label htmlFor="page-size" className="text-sm text-gray-600">
          Rows:
        </label>

        <select
          id="page-size"
          value={limit}
          onChange={(event) => onLimitChange(Number(event.target.value))}
          className="rounded-lg border border-gray-300 px-2 py-1.5 text-sm"
        >
          <option value={10}>10</option>
          <option value={20}>20</option>
          <option value={50}>50</option>
          <option value={100}>100</option>
        </select>

        <button
          type="button"
          disabled={!hasPreviousPage || isFetching}
          onClick={() => onPageChange(currentPage - 1)}
          className="rounded-lg border px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
        >
          Previous
        </button>

        <span className="text-sm text-gray-700">
          {currentPage} / {totalPages || 1}
        </span>

        <button
          type="button"
          disabled={!hasNextPage || isFetching}
          onClick={() => onPageChange(currentPage + 1)}
          className="rounded-lg border px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default EmployeePagination;
