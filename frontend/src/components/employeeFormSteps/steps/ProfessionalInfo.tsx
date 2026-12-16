import { useEffect } from "react";
import { useFormContext, useFieldArray, useWatch } from "react-hook-form";

import type { EmployeeFormData } from "../../../schemas/employee.schema";

import { FormInput, FormSelect } from "../../common/fields";

const employmentOptions = [
  { label: "Fresher", value: "fresher" },
  { label: "Experienced", value: "experienced" },
  { label: "Self Employed", value: "self-employed" },
];

const departmentOptions = [
  { label: "Engineering", value: "engineering" },
  { label: "Human Resources", value: "hr" },
  { label: "Finance", value: "finance" },
  { label: "Marketing", value: "marketing" },
  { label: "Sales", value: "sales" },
];

const ProfessionalInfo = () => {
  const {
    control,
    setValue,
    formState: { errors },
  } = useFormContext<EmployeeFormData>();

  const employmentStatus = useWatch({
    control,
    name: "employmentStatus",
  });

  const {
    fields: educationFields,
    append: appendEducation,
    remove: removeEducation,
  } = useFieldArray({
    control,
    name: "education",
  });

  const {
    fields: experienceFields,
    append: appendExperience,
    remove: removeExperience,
  } = useFieldArray({
    control,
    name: "experience",
  });

  useEffect(() => {
    if (employmentStatus !== "experienced") {
      setValue("experience", [], {
        shouldDirty: true,
        shouldValidate: false,
      });
    }
  }, [employmentStatus, setValue]);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-semibold text-gray-900">
          Professional Details
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Tell us about your employment and educational background.
        </p>
      </div>

      {/* Employment Details */}
      <section className="space-y-5">
        <h3 className="text-lg font-medium">Employment Details</h3>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <FormSelect
            name="employmentStatus"
            label="Employment Status"
            placeholder="Select employment status"
            options={employmentOptions}
            required
          />

          <FormSelect
            name="department"
            label="Department"
            placeholder="Select department"
            options={departmentOptions}
            required
          />

          <FormInput
            name="totalExperience"
            label="Total Experience"
            placeholder="Enter total experience"
            type="number"
            required
          />
        </div>
      </section>

      {/* Education Details */}
      <section className="space-y-5">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-medium">Education Details</h3>

          <button
            type="button"
            onClick={() =>
              appendEducation({
                degree: "",
                university: "",
                passingYear: new Date().getFullYear(),
              })
            }
            className="text-sm font-medium text-blue-600 hover:text-blue-700"
          >
            + Add Education
          </button>
        </div>

        {educationFields.map((field, index) => (
          <div
            key={field.id}
            className="space-y-4 rounded-lg border border-gray-200 p-4"
          >
            <div className="flex items-center justify-between">
              <h4 className="font-medium">Education {index + 1}</h4>

              {educationFields.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeEducation(index)}
                  className="text-sm text-red-600 hover:text-red-700"
                >
                  Remove
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <FormInput
                name={`education.${index}.degree`}
                label="Degree"
                placeholder="e.g. MCA"
                required
              />

              <FormInput
                name={`education.${index}.university`}
                label="University"
                placeholder="Enter university name"
                required
              />

              <FormInput
                name={`education.${index}.passingYear`}
                label="Passing Year"
                type="number"
                required
              />
            </div>
          </div>
        ))}
      </section>

      {/* Work Experience */}
      {employmentStatus === "experienced" && (
        <section className="space-y-5">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium">Work Experience</h3>

            <button
              type="button"
              onClick={() =>
                appendExperience({
                  company: "",
                  designation: "",
                  startDate: "",
                  endDate: "",
                })
              }
              className="text-sm font-medium text-blue-600 hover:text-blue-700"
            >
              + Add Experience
            </button>
          </div>
          {(errors.experience?.root?.message || errors.experience?.message) && (
            <p className="text-sm text-red-600">
              {String(
                errors.experience.root?.message || errors.experience.message,
              )}
            </p>
          )}

          {experienceFields.map((field, index) => (
            <div
              key={field.id}
              className="space-y-4 rounded-lg border border-gray-200 p-4"
            >
              <div className="flex items-center justify-between">
                <h4 className="font-medium">Experience {index + 1}</h4>

                <button
                  type="button"
                  onClick={() => removeExperience(index)}
                  className="text-sm text-red-600 hover:text-red-700"
                >
                  Remove
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <FormInput
                  name={`experience.${index}.company`}
                  label="Company Name"
                  placeholder="Enter company name"
                  required
                />

                <FormInput
                  name={`experience.${index}.designation`}
                  label="Designation"
                  placeholder="Enter designation"
                  required
                />

                <FormInput
                  name={`experience.${index}.startDate`}
                  label="Start Date"
                  type="date"
                  required
                />

                <FormInput
                  name={`experience.${index}.endDate`}
                  label="End Date"
                  type="date"
                />
              </div>
            </div>
          ))}
        </section>
      )}
    </div>
  );
};

export default ProfessionalInfo;
