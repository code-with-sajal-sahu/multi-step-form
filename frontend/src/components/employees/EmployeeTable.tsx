import type { EmployeeListItem } from "@/types/employee.types";
import { format } from "date-fns";

interface EmployeeTableProps {
  employees: EmployeeListItem[];
  isLoading: boolean;
  onViewEmployee: (id: string) => void;
}

const EmployeeTable = ({
  employees,
  isLoading,
  onViewEmployee,
}: EmployeeTableProps) => {
  if (isLoading) {
    return (
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="flex animate-pulse gap-4 border-b border-gray-100 p-5"
          >
            <div className="h-4 w-1/4 rounded bg-gray-200" />
            <div className="h-4 w-1/4 rounded bg-gray-200" />
            <div className="h-4 w-1/4 rounded bg-gray-200" />
            <div className="h-4 w-1/6 rounded bg-gray-200" />
          </div>
        ))}
      </div>
    );
  }

  if (!employees.length) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white p-12 text-center">
        <h3 className="text-lg font-semibold text-gray-800">
          No employees found
        </h3>
        <p className="mt-2 text-sm text-gray-500">
          Try changing your search or filters.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
      <table className="w-full min-w-[850px] text-left text-sm">
        <thead className="bg-gray-50 text-xs uppercase text-gray-600">
          <tr>
            <th className="px-5 py-4">Employee</th>
            <th className="px-5 py-4">Email</th>
            <th className="px-5 py-4">Department</th>
            <th className="px-5 py-4">Status</th>
            <th className="px-5 py-4">Experience</th>
            <th className="px-5 py-4">Registered</th>
            <th className="px-5 py-4">Action</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-100">
          {employees.map((employee) => (
            <tr key={employee._id} className="hover:bg-gray-50">
              <td className="px-5 py-4 font-medium text-gray-900">
                {employee.firstName} {employee.lastName}
              </td>

              <td className="px-5 py-4 text-gray-600">{employee.email}</td>

              <td className="px-5 py-4 text-gray-600">{employee.department}</td>

              <td className="px-5 py-4">
                <span
                  className={`capitalize rounded-full px-3 py-1 text-xs font-medium ${
                    employee.employmentStatus === "experienced"
                      ? "bg-blue-100 text-blue-700"
                      : "bg-green-100 text-green-700"
                  }`}
                >
                  {employee.employmentStatus}
                </span>
              </td>

              <td className="px-5 py-4 text-gray-600">
                {employee.totalExperience} years
              </td>

              <td className="px-5 py-4 text-gray-600">
                {format(new Date(employee.createdAt), "dd-MM-yyyy")}
              </td>

              <td className="px-5 py-4">
                <button
                  type="button"
                  onClick={() => onViewEmployee(employee._id)}
                  className="font-medium text-blue-600 hover:text-blue-800"
                >
                  View details
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EmployeeTable;
