import type { EmployeeListQuery } from "@/types/employee.types";

const departmentOptions = [
  { label: "Engineering", value: "engineering" },
  { label: "Human Resources", value: "hr" },
  { label: "Finance", value: "finance" },
  { label: "Marketing", value: "marketing" },
  { label: "Sales", value: "sales" },
];

interface EmployeeFiltersProps {
  search: string;
  filters: EmployeeListQuery;
  onSearchChange: (value: string) => void;
  onFilterChange: (filters: Partial<EmployeeListQuery>) => void;
  onReset: () => void;
}

const EmployeeFilters = ({
  search,
  filters,
  onSearchChange,
  onFilterChange,
  onReset,
}: EmployeeFiltersProps) => {
  return (
    <section className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-gray-800">
          Search & Filters
        </h2>

        <button
          type="button"
          onClick={onReset}
          className="text-sm font-medium text-blue-600 hover:text-blue-800"
        >
          Reset filters
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        <div>
          <label
            htmlFor="employee-search"
            className="mb-1 block text-sm font-medium"
          >
            Search employees
          </label>
          <input
            id="employee-search"
            type="search"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Name or email..."
            className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div>
          <label
            htmlFor="department"
            className="mb-1 block text-sm font-medium"
          >
            Department
          </label>
          <select
            id="department"
            value={filters.department ?? ""}
            onChange={(event) =>
              onFilterChange({
                department:
                  (event.target.value as EmployeeListQuery["department"]) ||
                  undefined,
              })
            }
            className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
          >
            <option value="">All departments</option>
            {departmentOptions.map((dept) => (
              <option key={dept.value} value={dept.value}>
                {dept.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label
            htmlFor="employment-status"
            className="mb-1 block text-sm font-medium"
          >
            Employment status
          </label>
          <select
            id="employment-status"
            value={filters.employmentStatus ?? ""}
            onChange={(event) =>
              onFilterChange({
                employmentStatus:
                  (event.target
                    .value as EmployeeListQuery["employmentStatus"]) ||
                  undefined,
              })
            }
            className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
          >
            <option value="">All statuses</option>
            <option value="fresher">Fresher</option>
            <option value="experienced">Experienced</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="min-experience"
            className="mb-1 block text-sm font-medium"
          >
            Minimum experience
          </label>
          <input
            id="min-experience"
            type="number"
            min="0"
            value={filters.minExperience ?? ""}
            onChange={(event) =>
              onFilterChange({
                minExperience:
                  event.target.value === ""
                    ? undefined
                    : Number(event.target.value),
              })
            }
            placeholder="Years"
            className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label
            htmlFor="max-experience"
            className="mb-1 block text-sm font-medium"
          >
            Maximum experience
          </label>
          <input
            id="max-experience"
            type="number"
            min="0"
            value={filters.maxExperience ?? ""}
            onChange={(event) =>
              onFilterChange({
                maxExperience:
                  event.target.value === ""
                    ? undefined
                    : Number(event.target.value),
              })
            }
            placeholder="Years"
            className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label
            htmlFor="created-from"
            className="mb-1 block text-sm font-medium"
          >
            Registered from
          </label>
          <input
            id="created-from"
            type="date"
            value={filters.createdFrom ?? ""}
            onChange={(event) =>
              onFilterChange({ createdFrom: event.target.value || undefined })
            }
            className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label
            htmlFor="created-to"
            className="mb-1 block text-sm font-medium"
          >
            Registered to
          </label>
          <input
            id="created-to"
            type="date"
            value={filters.createdTo ?? ""}
            onChange={(event) =>
              onFilterChange({ createdTo: event.target.value || undefined })
            }
            className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label htmlFor="sort-by" className="mb-1 block text-sm font-medium">
            Sort by
          </label>
          <select
            id="sort-by"
            value={filters.sortBy ?? "createdAt"}
            onChange={(event) => onFilterChange({ sortBy: event.target.value })}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
          >
            <option value="createdAt">Registration date</option>
            <option value="firstName">First name</option>
            <option value="lastName">Last name</option>
            <option value="email">Email</option>
            <option value="department">Department</option>
            <option value="employmentStatus">Employment status</option>
            <option value="totalExperience">Experience</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="sort-order"
            className="mb-1 block text-sm font-medium"
          >
            Sort order
          </label>
          <select
            id="sort-order"
            value={filters.order ?? "desc"}
            onChange={(event) =>
              onFilterChange({
                order: event.target.value as "asc" | "desc",
              })
            }
            className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
          >
            <option value="desc">Descending</option>
            <option value="asc">Ascending</option>
          </select>
        </div>
      </div>
    </section>
  );
};

export default EmployeeFilters;
