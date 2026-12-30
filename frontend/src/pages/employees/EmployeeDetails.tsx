import type { ReactNode } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import {
  AlertCircle,
  ArrowLeft,
  LoaderCircle,
  BriefcaseBusiness,
  Mail,
  Phone,
  FileText,
  GraduationCap,
} from "lucide-react";
import { format } from "date-fns";

import { useEmployee } from "@/hooks/useEmployee";

const formatDate = (value?: string | null) => {
  if (!value) return "Present";

  const date = new Date(value);

  return Number.isNaN(date.getTime()) ? "—" : format(date, "MMM yyyy");
};

interface DetailsSectionProps {
  title: string;
  children: ReactNode;
}

const DetailsSection = ({ title, children }: DetailsSectionProps) => {
  return (
    <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <h2 className="mb-5 text-lg font-semibold text-gray-900">{title}</h2>
      {children}
    </section>
  );
};

const EmployeeDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const location = useLocation();

  const {
    data: employee,
    isLoading,
    isError,
    error,
    refetch,
  } = useEmployee(id);

  // Listing query parameters remain on the details URL.
  const handleBack = () => {
    navigate(`/employees-query-based${location.search}`);
  };

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3">
        <LoaderCircle className="animate-spin text-blue-600" size={36} />
        <p className="text-sm text-gray-500">Loading employee details...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center text-center">
        <AlertCircle size={42} className="text-red-500" />

        <h2 className="mt-4 text-xl font-semibold text-gray-900">
          Unable to load employee
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          {error instanceof Error
            ? error.message
            : "Something went wrong while fetching employee details."}
        </p>

        <div className="mt-5 flex gap-3">
          <button
            type="button"
            onClick={handleBack}
            className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            Back
          </button>

          <button
            type="button"
            onClick={() => refetch()}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            Try again
          </button>
        </div>
      </div>
    );
  }

  if (!employee) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
        <h2 className="text-xl font-semibold text-gray-900">
          Employee not found
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          The employee you're looking for doesn't exist.
        </p>

        <button
          type="button"
          onClick={handleBack}
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          <ArrowLeft size={16} />
          Back to employees
        </button>
      </div>
    );
  }

  const personalInfoFields = [
    { label: "First Name", value: employee.firstName },
    { label: "Last Name", value: employee.lastName },
    { label: "Email", value: employee.email },
    { label: "Phone", value: employee.phone },
    {
      label: "Date of Birth",
      value: format(new Date(employee.dob), "dd MMM yyyy"),
    },
    {
      label: "Gender",
      value: employee.gender
        ? employee.gender.charAt(0).toUpperCase() + employee.gender.slice(1)
        : "—",
    },
  ];
  const addressFields = [
    { label: "Address", value: employee.address },
    { label: "City", value: employee.city },
    { label: "State", value: employee.state },
    { label: "Country", value: employee.country },
    { label: "Pincode", value: employee.pincode },
  ];

  return (
    <div className="mx-auto max-w-7xl space-y-6 py-10">
      {/* EmployeeProfileHeader */}
      <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <button
          type="button"
          onClick={handleBack}
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-gray-600 transition hover:text-blue-600"
        >
          <ArrowLeft size={18} />
          Back to employees
        </button>

        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-blue-100 text-2xl font-bold text-blue-700">
            {employee.firstName.charAt(0).toUpperCase()}
            {employee.lastName.charAt(0).toUpperCase()}
          </div>

          <div className="min-w-0 flex-1">
            <h1 className="text-2xl font-bold text-gray-900">{`${employee.firstName} ${employee.lastName}`}</h1>

            <p className="mt-1 flex items-center gap-2 text-sm text-gray-500">
              <BriefcaseBusiness size={16} />
              {employee.department}
            </p>

            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-gray-600">
              <span className="flex items-center gap-2">
                <Mail size={15} />
                {employee.email}
              </span>

              <span className="flex items-center gap-2">
                <Phone size={15} />
                {employee.phone}
              </span>
            </div>
          </div>

          <span
            className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${
              employee.employmentStatus === "experienced"
                ? "bg-green-100 text-green-700"
                : "bg-blue-100 text-blue-700"
            }`}
          >
            {employee.employmentStatus === "experienced"
              ? "Experienced"
              : "Fresher"}
          </span>
        </div>
      </section>

      {/* PersonalInformation */}
      <DetailsSection title="Personal Information">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {personalInfoFields.map((field) => (
            <div key={field.label}>
              <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                {field.label}
              </p>
              <p className="mt-1 break-words text-sm font-medium text-gray-800">
                {field.value || "—"}
              </p>
            </div>
          ))}
        </div>
      </DetailsSection>

      {/* AddressInformation */}
      <DetailsSection title="Address Information">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {addressFields.map((field) => (
            <div key={field.label}>
              <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                {field.label}
              </p>
              <p className="mt-1 break-words text-sm font-medium text-gray-800">
                {field.value || "—"}
              </p>
            </div>
          ))}
        </div>
      </DetailsSection>

      {/* ProfessionalInformation */}
      <DetailsSection title="Professional Information">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
              Department
            </p>
            <p className="mt-1 text-sm font-medium text-gray-800">
              {employee.department || "—"}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
              Employment Status
            </p>
            <p className="mt-1 text-sm font-medium capitalize text-gray-800">
              {employee.employmentStatus || "—"}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
              Total Experience
            </p>
            <p className="mt-1 text-sm font-medium text-gray-800">
              {employee.totalExperience} years
            </p>
          </div>
        </div>

        <div className="mt-6">
          <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
            Skills
          </p>

          <div className="mt-3 flex flex-wrap gap-2">
            {employee.skills?.length ? (
              employee.skills.map((skill, index) => (
                <span
                  key={`${skill}-${index}`}
                  className="rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700"
                >
                  {skill}
                </span>
              ))
            ) : (
              <p className="text-sm text-gray-500">No skills added.</p>
            )}
          </div>
        </div>

        <div className="mt-6">
          <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
            Portfolio
          </p>

          {employee.portfolioUrl ? (
            <a
              href={employee.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-block break-all text-sm text-blue-600 hover:underline"
            >
              {employee.portfolioUrl}
            </a>
          ) : (
            <p className="mt-1 text-sm text-gray-500">Not provided</p>
          )}
        </div>

        <div className="mt-6">
          <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
            Bio
          </p>
          <p className="mt-1 whitespace-pre-wrap text-sm leading-6 text-gray-700">
            {employee.bio || "No bio provided."}
          </p>
        </div>
      </DetailsSection>

      {/* EducationHistory */}
      <DetailsSection title="Education History">
        {!employee.education?.length ? (
          <p className="text-sm text-gray-500">
            No education records available.
          </p>
        ) : (
          <div className="space-y-5">
            {employee.education.map((education, index) => (
              <div key={index} className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                  <GraduationCap size={20} />
                </div>

                <div>
                  <h3 className="font-semibold text-gray-800">
                    {education.degree}
                  </h3>
                  <p className="mt-1 text-sm text-gray-600">
                    {education.university}
                  </p>
                  <p className="mt-1 text-xs text-gray-400">
                    Passing year: {education.passingYear}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </DetailsSection>

      {/* ExperienceHistory */}
      <DetailsSection title="Work Experience">
        {!employee.experience?.length ? (
          <p className="text-sm text-gray-500">No work experience available.</p>
        ) : (
          <div className="space-y-6">
            {employee.experience.map((experience, index) => (
              <div key={index} className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-purple-50 text-purple-600">
                  <BriefcaseBusiness size={19} />
                </div>

                <div className="min-w-0">
                  <h3 className="font-semibold text-gray-800">
                    {experience.designation}
                  </h3>

                  <p className="mt-1 text-sm text-gray-600">
                    {experience.company}
                  </p>

                  <p className="mt-2 text-xs text-gray-400">
                    {formatDate(experience.startDate)} –{" "}
                    {experience.isCurrentlyWorking
                      ? "Present"
                      : formatDate(experience.endDate)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </DetailsSection>

      {/* ResumeInformation */}
      <DetailsSection title="Resume">
        {!employee.resume ? (
          <p className="text-sm text-gray-500">No resume uploaded.</p>
        ) : (
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-600">
              <FileText size={24} />
            </div>

            <div className="min-w-0">
              <p className="break-all text-sm font-semibold text-gray-800">
                {employee.resume.originalName}
              </p>

              <p className="mt-1 text-xs text-gray-500">
                {employee.resume.mimeType} ·{" "}
                {(employee.resume.size / (1024 * 1024)).toFixed(2)} MB
              </p>
            </div>
          </div>
        )}
      </DetailsSection>
    </div>
  );
};

export default EmployeeDetails;
