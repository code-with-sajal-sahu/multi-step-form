import { FormInput, FormDatePicker, FormRadioGroup } from "../../common/fields";

const genderOptions = [
  { label: "Male", value: "male" },
  { label: "Female", value: "female" },
  { label: "Other", value: "other" },
];

const PersonalInfo = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-gray-900">
          Personal Information
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Let's start with some basic information about you.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <FormInput
          name="firstName"
          label="First Name"
          placeholder="Enter your first name"
          required
        />

        <FormInput
          name="lastName"
          label="Last Name"
          placeholder="Enter your last name"
          required
        />

        <FormInput
          name="email"
          label="Email Address"
          type="email"
          placeholder="Enter your email"
          required
        />

        <FormInput
          name="phone"
          label="Phone Number"
          type="tel"
          placeholder="Enter your 10-digit mobile number"
          required
        />

        <FormDatePicker name="dob" label="Date of Birth" required />

        <div className="md:col-span-2">
          <FormRadioGroup
            name="gender"
            label="Gender"
            required
            options={genderOptions}
          />
        </div>
      </div>
    </div>
  );
};

export default PersonalInfo;
