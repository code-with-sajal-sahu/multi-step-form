export interface EmployeeEducation {
  degree: string;
  university: string;
  passingYear: number;
}

export interface EmployeeExperience {
  company: string;
  designation: string;
  startDate: string;
  endDate?: string | null;
  isCurrentlyWorking: boolean;
}

export interface EmployeeResume {
  originalName: string;
  mimeType: string;
  size: number;
}

export interface Employee {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dob: string;
  gender: string;

  address: string;
  country: string;
  state: string;
  city: string;
  pincode: string;

  employmentStatus: "fresher" | "experienced";
  department: string;
  totalExperience: number;

  education: EmployeeEducation[];
  experience: EmployeeExperience[];

  skills: string[];
  portfolioUrl: string;
  bio: string;

  resume?: EmployeeResume;

  emailNotifications: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface EmployeeListQuery {
  page?: number;
  limit?: number;
  search?: string;
  department?: string;
  employmentStatus?: "fresher" | "experienced";
  minExperience?: number;
  maxExperience?: number;
  createdFrom?: string;
  createdTo?: string;
  sortBy?: string;
  order?: "asc" | "desc";
}

export interface EmployeeListItem {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  gender: string;
  employmentStatus: "fresher" | "experienced";
  department: string;
  totalExperience: number;
  createdAt: string;
}

export interface EmployeePagination {
  totalEmployees: number;
  currentPage: number;
  totalPages: number;
  limit: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface EmployeeListData {
  employees: EmployeeListItem[];
  pagination: EmployeePagination;
}

export interface EmployeeCursorQuery {
  limit?: number;
  cursor?: string;
  search?: string;
  department?: string;
  employmentStatus?: "fresher" | "experienced";
}

export interface EmployeeCursorData {
  employees: EmployeeListItem[];
  pagination: {
    limit: number;
    hasNextPage: boolean;
    nextCursor: string | null;
  };
}
