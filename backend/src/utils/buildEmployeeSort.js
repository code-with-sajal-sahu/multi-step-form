export const buildEmployeeSort = (sortBy, order) => {
  const direction = order === "asc" ? 1 : -1;
  const sort = {
    [sortBy]: direction,
    _id: direction,
  };

  return sort;
};
