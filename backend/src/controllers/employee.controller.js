import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";
import mongoose from "mongoose";
import xlsx from "xlsx";
import { clearDraftCookieOptions } from "../config/cookie.config.js";
import { createEmployee } from "../services/employee.service.js";
import { deleteEmployeeDraft } from "../services/employeeDraft.service.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import asyncHandler from "../utils/asyncHandler.js";
import { deleteUploadedFile } from "../utils/deleteUploadedFile.js";
import { decodeCursor, encodeCursor } from "../utils/employeeCursor.js";
import { buildEmployeeFilter } from "../utils/buildEmployeeFilter.js";
import { buildEmployeeSort } from "../utils/buildEmployeeSort.js";
import { convertToCsvRow } from "../utils/csv.utils.js";
import Employee from "../models/Employee.model.js";
export const registerEmployee = asyncHandler(async (req, res) => {
  const draftToken = req.cookies?.employeeDraftToken;
  try {
    const resume = req.file
      ? {
          originalName: req.file.originalname,
          storageKey: req.file.filename,
          mimeType: req.file.mimetype,
          size: req.file.size,
        }
      : undefined;

    const employee = await createEmployee({
      ...req.body,
      ...(resume && { resume }),
    });
    // Delete the draft after successful registration.
    if (draftToken) {
      try {
        await deleteEmployeeDraft(draftToken);

        res.clearCookie("employeeDraftToken", clearDraftCookieOptions);
      } catch (draftError) {
        // Registration succeeded, so don't fail the response.
        console.error("Employee draft cleanup failed:", draftError);
      }
    }
    return res.status(201).json(
      new ApiResponse(201, "Employee registered successfully", {
        id: employee._id,
        firstName: employee.firstName,
        lastName: employee.lastName,
        email: employee.email,
      }),
    );
  } catch (error) {
    await deleteUploadedFile(req.file);

    if (error.code === 11000) {
      throw new ApiError(409, "Email already exists");
    }

    throw error;
  }
});

// #region Get employees using find
export const getEmployees = asyncHandler(async (req, res) => {
  const { page, limit, sortBy, order } = req.validatedQuery;

  const filter = buildEmployeeFilter(req.validatedQuery);
  const sort = buildEmployeeSort(sortBy, order);
  const skip = (page - 1) * limit;
  const publicFields =
    "firstName lastName email phone gender employmentStatus department totalExperience createdAt";

  const [employees, totalEmployees] = await Promise.all([
    Employee.find(filter)
      .select(publicFields)
      .sort(sort)
      .skip(skip)
      .limit(limit)
      .lean(),
    Employee.countDocuments(filter),
  ]);

  const totalPages = Math.ceil(totalEmployees / limit);
  return res.status(200).json(
    new ApiResponse(200, "Employees fetched successfully", {
      employees,
      pagination: {
        totalEmployees,
        currentPage: page,
        totalPages,
        limit,
        hasNextPage: page < totalPages,
        hasPreviousPage: page > 1 && page <= totalPages,
      },
    }),
  );
});

// #region Get employees using aggregation
// export const getEmployees = asyncHandler(async (req, res) => {
//   const { page, limit, sortBy, order } = req.validatedQuery;

//   const filter = buildEmployeeFilter(req.validatedQuery);
//   const sort = buildEmployeeSort(sortBy, order);
//   const skip = (page - 1) * limit;
//   const [employees, countResult] = await Promise.all([
//     Employee.aggregate([
//       { $match: filter },
//       { $sort: sort },
//       { $skip: skip },
//       { $limit: limit },
//       {
//         $project: {
//           firstName: 1,
//           lastName: 1,
//           email: 1,
//           phone: 1,
//           gender: 1,
//           employmentStatus: 1,
//           department: 1,
//           totalExperience: 1,
//           createdAt: 1,
//         },
//       },
//     ]),
//     Employee.aggregate([{ $match: filter }, { $count: "totalEmployees" }]),
//   ]);

//   const totalEmployees = countResult[0]?.totalEmployees ?? 0;
//   const totalPages = Math.ceil(totalEmployees / limit);

//   return res.status(200).json(
//     new ApiResponse(200, "Employees fetched successfully", {
//       employees,
//       pagination: {
//         totalEmployees,
//         currentPage: page,
//         totalPages,
//         limit,
//         hasNextPage: page < totalPages,
//         hasPreviousPage: page > 1 && page <= totalPages,
//       },
//     }),
//   );
// });

export const getEmployeeById = asyncHandler(async (req, res) => {
  const { id } = req.validatedParams;
  // explicit allowlist projection prevents newly added sensitive database fields from accidentally appearing in API responses
  const employeeFields = `
  firstName lastName email phone dob gender
  address country state city pincode
  employmentStatus department totalExperience
  education experience skills portfolioUrl bio
  resume.originalName resume.mimeType resume.size
  emailNotifications createdAt updatedAt
  `;
  const employee = await Employee.findById(id).select(employeeFields).lean();
  if (!employee) {
    throw new ApiError(404, "Employee not found");
  }
  return res
    .status(200)
    .json(new ApiResponse(200, "Employee fetched successfully", employee));
});

export const getEmployeesWithCursor = asyncHandler(async (req, res) => {
  const { limit, cursor } = req.validatedQuery;

  const filter = buildEmployeeFilter(req.validatedQuery);

  if (cursor) {
    const decodedCursor = decodeCursor(cursor);

    if (!decodedCursor) {
      throw new ApiError(400, "Invalid pagination cursor");
    }

    const cursorCondition = {
      $or: [
        {
          createdAt: {
            $lt: decodedCursor.createdAt,
          },
        },
        {
          createdAt: decodedCursor.createdAt,
          _id: {
            $lt: decodedCursor.id,
          },
        },
      ],
    };

    filter.$and = [...(filter.$and || []), cursorCondition];
  }

  const publicFields =
    "firstName lastName email phone gender employmentStatus department totalExperience createdAt";

  const employees = await Employee.find(filter)
    .select(publicFields)
    .sort({ createdAt: -1, _id: -1 })
    .limit(limit + 1)
    .lean();

  const hasNextPage = employees.length > limit;

  if (hasNextPage) {
    employees.pop();
  }

  const lastEmployee = employees.at(-1);

  const nextCursor =
    hasNextPage && lastEmployee ? encodeCursor(lastEmployee) : null;

  return res.status(200).json(
    new ApiResponse(200, "Employees fetched successfully", {
      employees,
      pagination: {
        limit,
        hasNextPage,
        nextCursor,
      },
    }),
  );
});

export const exportEmployees = asyncHandler(async (req, res) => {
  const { sortBy, order } = req.validatedQuery;

  const filter = buildEmployeeFilter(req.validatedQuery);
  const sort = buildEmployeeSort(sortBy, order);

  const publicFields =
    "firstName lastName email phone gender employmentStatus department totalExperience createdAt";

  const employees = await Employee.find(filter)
    .select(publicFields)
    .sort(sort)
    .lean();

  const excelData = employees.map((emp) => ({
    "First Name": String(emp.firstName ?? ""),
    "Last Name": String(emp.lastName ?? ""),
    Email: String(emp.email ?? ""),
    Phone: String(emp.phone ?? ""),
    Gender: String(emp.gender ?? ""),
    Department: String(emp.department ?? ""),
    "Employment Status": String(emp.employmentStatus ?? ""),
    "Total Experience": emp.totalExperience ?? 0,
    "Created At": emp.createdAt,
  }));

  const headers = [
    "First Name",
    "Last Name",
    "Email",
    "Phone",
    "Gender",
    "Department",
    "Employment Status",
    "Total Experience",
    "Created At",
  ];

  const workbook = xlsx.utils.book_new();

  const worksheet = xlsx.utils.json_to_sheet(excelData, {
    header: headers,
  });

  worksheet["!cols"] = [
    { wch: 18 },
    { wch: 18 },
    { wch: 30 },
    { wch: 15 },
    { wch: 12 },
    { wch: 20 },
    { wch: 20 },
    { wch: 18 },
    { wch: 25 },
  ];

  xlsx.utils.book_append_sheet(workbook, worksheet, "Employees");

  const buffer = xlsx.write(workbook, {
    type: "buffer",
    bookType: "xlsx",
  });

  res.setHeader("Content-Disposition", 'attachment; filename="employees.xlsx"');

  res.setHeader(
    "Content-Type",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  );

  res.setHeader("Content-Length", buffer.length);
  res.setHeader("Cache-Control", "no-store");

  res.send(buffer);
});

export const exportEmployeesCsv = asyncHandler(async (req, res) => {
  const { sortBy, order } = req.validatedQuery;

  const filter = buildEmployeeFilter(req.validatedQuery);
  const sort = buildEmployeeSort({ sortBy, order });

  const publicFields =
    "firstName lastName email phone gender employmentStatus department totalExperience createdAt";

  const employeeCursor = Employee.find(filter)
    .select(publicFields)
    .sort(sort)
    .lean()
    .cursor({ batchSize: 1000 });

  const headers = [
    "First Name",
    "Last Name",
    "Email",
    "Phone",
    "Gender",
    "Department",
    "Employment Status",
    "Total Experience",
    "Created At",
  ];

  async function* generateCsv() {
    try {
      yield "\uFEFF";

      yield convertToCsvRow(headers);

      for await (const employee of employeeCursor) {
        const row = [
          employee.firstName,
          employee.lastName,
          employee.email,
          employee.phone,
          employee.gender,
          employee.department,
          employee.employmentStatus,
          employee.totalExperience,
          employee.createdAt,
        ];

        yield convertToCsvRow(row);
      }
    } finally {
      await employeeCursor.close();
    }
  }

  res.setHeader("Content-Type", "text/csv; charset=utf-8");

  res.setHeader("Content-Disposition", 'attachment; filename="employees.csv"');

  res.setHeader("Cache-Control", "no-store");

  try {
    await pipeline(Readable.from(generateCsv()), res);
  } catch (error) {
    if (res.headersSent) {
      res.destroy(error);
      return;
    }

    throw error;
  }
});
