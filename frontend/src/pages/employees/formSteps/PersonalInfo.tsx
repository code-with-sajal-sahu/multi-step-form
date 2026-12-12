import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import FormInput from "@/components/common/fields/FormInput";
import FormWrapper from "@/components/common/FormFieldWrapper";

import {
  personalInfoSchema,
  type PersonalInfoFormData,
} from "@/schemas/employee.schema";

const PersonalInfo = () => {
  const methods = useForm<PersonalInfoFormData>({
    resolver: zodResolver(personalInfoSchema),

    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
    },

    mode: "onTouched",
  });

  const onSubmit = (data: PersonalInfoFormData) => {
    console.log("Submitted data:", data);
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="mx-auto max-w-2xl rounded-xl bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-800">
          Personal Information
        </h1>

        <p className="mb-8 mt-2 text-sm text-slate-500">
          Enter your personal details below.
        </p>

        <FormWrapper methods={methods} onSubmit={onSubmit}>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <FormInput
              name="firstName"
              label="First Name"
              placeholder="Enter first name"
              required
            />

            <FormInput
              name="lastName"
              label="Last Name"
              placeholder="Enter last name"
              required
            />

            <FormInput
              name="email"
              label="Email Address"
              type="email"
              placeholder="example@gmail.com"
              required
            />

            <FormInput
              name="phone"
              label="Mobile Number"
              placeholder="10-digit mobile number"
              required
            />
          </div>

          <button
            type="submit"
            className="mt-8 w-full rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Submit Information
          </button>
        </FormWrapper>
      </div>
    </div>
  );
};

export default PersonalInfo;
