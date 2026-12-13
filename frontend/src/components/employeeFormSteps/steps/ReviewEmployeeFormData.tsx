import { useFormContext } from "react-hook-form";

import type { EmployeeFormData } from "@/schemas/employee.schema";

interface ReviewSectionProps {
  title: string;
  onEdit: () => void;
  children: React.ReactNode;
}

const ReviewSection = ({ title, onEdit, children }: ReviewSectionProps) => {
  return (
    <section className="rounded-lg border border-gray-200 p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-semibold text-gray-900">{title}</h3>

        <button
          type="button"
          onClick={onEdit}
          className="text-sm font-medium text-blue-600 hover:text-blue-700"
        >
          Edit
        </button>
      </div>

      <div className="space-y-2 text-sm text-gray-600">{children}</div>
    </section>
  );
};

interface ReviewEmployeeFormDataProps {
  onEditStep: (stepIndex: number) => void;
}

const ReviewEmployeeFormData = ({
  onEditStep,
}: ReviewEmployeeFormDataProps) => {
  const { getValues } = useFormContext<EmployeeFormData>();

  const data = getValues();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-gray-900">Review & Submit</h2>

        <p className="mt-1 text-sm text-gray-500">
          Review your information before submitting your application.
        </p>
      </div>

      {/* Personal Information */}
      <ReviewSection title="Personal Information" onEdit={() => onEditStep(0)}>
        <p>First Name: {data.firstName}</p>
        <p>Last Name: {data.lastName}</p>
        <p>Email: {data.email}</p>
        <p>Phone: {data.phone}</p>
        <p>Date of Birth: {data.dob}</p>
        <p>Gender: {data.gender}</p>
      </ReviewSection>

      {/* Address Information */}
      <ReviewSection title="Address Information" onEdit={() => onEditStep(1)}>
        <p>Address: {data.address}</p>
        <p>Country: {data.country}</p>
        <p>State: {data.state}</p>
        <p>City: {data.city}</p>
        <p>PIN Code: {data.pincode}</p>
      </ReviewSection>

      {/* Professional Information */}
      <ReviewSection title="Professional Details" onEdit={() => onEditStep(2)}>
        <p>Employment Status: {data.employmentStatus}</p>
        <p>Department: {data.department}</p>
        <p>Total Experience: {data.totalExperience}</p>

        <div className="pt-2">
          <p className="font-medium text-gray-800">Education:</p>

          {data.education.map((item, index) => (
            <div key={index} className="mt-2">
              <p>Degree: {item.degree}</p>
              <p>University: {item.university}</p>
              <p>Passing Year: {item.passingYear}</p>
            </div>
          ))}
        </div>

        {data.experience.length > 0 && (
          <div className="pt-2">
            <p className="font-medium text-gray-800">Work Experience:</p>

            {data.experience.map((item, index) => (
              <div key={index} className="mt-2">
                <p>Company: {item.company}</p>
                <p>Designation: {item.designation}</p>
                <p>Start Date: {item.startDate}</p>
                <p>End Date: {item.endDate || "Present"}</p>
              </div>
            ))}
          </div>
        )}
      </ReviewSection>

      {/* Additional Information */}
      <ReviewSection
        title="Additional Information"
        onEdit={() => onEditStep(3)}
      >
        <p>Skills: {data.skills.join(", ")}</p>
        <p>Portfolio: {data.portfolioUrl || "Not provided"}</p>
        <p>Bio: {data.bio}</p>
      </ReviewSection>

      {/* Documents */}
      <ReviewSection title="Documents" onEdit={() => onEditStep(4)}>
        <p>Resume: {data.resume?.[0]?.name || "Not uploaded"}</p>
      </ReviewSection>

      {/* Account Preferences */}
      <ReviewSection title="Account & Preferences" onEdit={() => onEditStep(5)}>
        <p>
          Email Notifications:{" "}
          {data.emailNotifications ? "Enabled" : "Disabled"}
        </p>

        <p>Terms Accepted: {data.terms ? "Yes" : "No"}</p>
      </ReviewSection>
    </div>
  );
};

export default ReviewEmployeeFormData;
