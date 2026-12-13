import {
  FormInput,
  FormTextarea,
  FormCheckboxGroup,
} from "../../common/fields";

const skillOptions = [
  { label: "React.js", value: "react" },
  { label: "Node.js", value: "node" },
  { label: "Express.js", value: "express" },
  { label: "MongoDB", value: "mongodb" },
  { label: "TypeScript", value: "typescript" },
  { label: "AWS", value: "aws" },
  { label: "Docker", value: "docker" },
  { label: "MySQL", value: "mysql" },
];

const AdditionalInfo = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-gray-900">
          Additional Information
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Highlight your skills and tell us more about yourself.
        </p>
      </div>

      <div className="space-y-6">
        <FormCheckboxGroup
          name="skills"
          label="Technical Skills"
          options={skillOptions}
          required
        />

        <FormInput
          name="portfolioUrl"
          label="Portfolio URL"
          type="url"
          placeholder="https://yourportfolio.com"
        />

        <FormTextarea
          name="bio"
          label="Professional Bio"
          placeholder="Write a short introduction about yourself..."
          required
        />
      </div>
    </div>
  );
};

export default AdditionalInfo;
