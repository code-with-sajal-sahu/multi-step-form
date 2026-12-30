export const buildEmployeeFilter = ({
  search,
  department,
  employmentStatus,
  minExperience,
  maxExperience,
  createdFrom,
  createdTo,
}) => {
  const filter = {};
  if (department) {
    filter.department = department;
  }

  if (employmentStatus) {
    filter.employmentStatus = employmentStatus;
  }
  if (createdFrom || createdTo) {
    filter.createdAt = {};
    if (createdFrom) {
      filter.createdAt.$gte = new Date(`${createdFrom}T00:00:00.000Z`);
    }
    if (createdTo) {
      const dayAfterCreatedTo = new Date(`${createdTo}T00:00:00.000Z`);
      dayAfterCreatedTo.setUTCDate(dayAfterCreatedTo.getUTCDate() + 1);
      filter.createdAt.$lt = dayAfterCreatedTo;
    }
  }
  if (minExperience !== undefined || maxExperience !== undefined) {
    filter.totalExperience = {};
    if (minExperience !== undefined) {
      filter.totalExperience.$gte = minExperience;
    }
    if (maxExperience !== undefined) {
      filter.totalExperience.$lte = maxExperience;
    }
  }
  if (search) {
    const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const searchPattern = new RegExp(escapedSearch, "i");
    filter.$or = [
      { firstName: searchPattern },
      { lastName: searchPattern },
      { email: searchPattern },
    ];
  }

  return filter;
};
