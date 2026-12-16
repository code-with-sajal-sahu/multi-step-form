import bcrypt from "bcryptjs";
import Employee from "../models/Employee.model.js";

export const createEmployee = async (employeeData) => {
  const { confirmPassword, password, ...employeeDetails } = employeeData;

  const hashedPassword = await bcrypt.hash(password, 12);

  const employee = await Employee.create({
    ...employeeDetails,
    password: hashedPassword,
  });

  return employee;
};
