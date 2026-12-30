import type { EmployeeListQuery } from "@/types/employee.types";

const allowedSortFields = [
  "firstName",
  "lastName",
  "email",
  "department",
  "employmentStatus",
  "totalExperience",
  "createdAt",
];

const parseNumber = (value: string | null): number | undefined => {
  if (!value || !/^\d+$/.test(value)) return undefined;

  const number = Number(value);

  return Number.isSafeInteger(number) ? number : undefined;
};

export const parseEmployeeQuery = (
  searchParams: URLSearchParams,
): EmployeeListQuery => {
  const page = parseNumber(searchParams.get("page"));
  const limit = parseNumber(searchParams.get("limit"));
  const minExperience = parseNumber(searchParams.get("minExperience"));
  const maxExperience = parseNumber(searchParams.get("maxExperience"));

  const sortBy = searchParams.get("sortBy");
  const order = searchParams.get("order");
  const employmentStatus = searchParams.get("employmentStatus");

  return {
    page: page && page <= 10000 ? page : 1,
    limit: limit && limit <= 100 ? limit : 10,

    search: searchParams.get("search")?.trim() ?? "",

    department: searchParams.get("department")?.trim() || undefined,

    employmentStatus:
      employmentStatus === "fresher" || employmentStatus === "experienced"
        ? employmentStatus
        : undefined,

    minExperience:
      minExperience !== undefined && minExperience <= 50
        ? minExperience
        : undefined,

    maxExperience:
      maxExperience !== undefined && maxExperience <= 50
        ? maxExperience
        : undefined,

    createdFrom: searchParams.get("createdFrom") || undefined,
    createdTo: searchParams.get("createdTo") || undefined,

    sortBy: sortBy && allowedSortFields.includes(sortBy) ? sortBy : "createdAt",

    order: order === "asc" ? "asc" : "desc",
  };
};

export const serializeEmployeeQuery = (
  params: EmployeeListQuery,
): URLSearchParams => {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      searchParams.set(key, String(value));
    }
  });
  return searchParams;
};
