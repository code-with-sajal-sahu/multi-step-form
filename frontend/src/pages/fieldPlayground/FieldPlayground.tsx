import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import FormWrapper from "@/components/common/FormFieldWrapper";
import FormInput from "@/components/common/fields/FormInput";
import FormTextarea from "@/components/common/fields/FormTextarea";
import FormSelect from "@/components/common/fields/FormSelect";
import FormRadioGroup from "@/components/common/fields/FormRadioGroup";
import FormCheckbox from "@/components/common/fields/FormCheckbox";
import FormCheckboxGroup from "@/components/common/fields/FormCheckboxGroup";
import FormDatePicker from "@/components/common/fields/FormDatePicker";
import FormPassword from "@/components/common/fields/FormPassword";
import FormFileUpload from "@/components/common/fields/FormFileUpload";

const schema = z.object({
  fullName: z.string().min(3, "Minimum 3 characters"),
  email: z.string().email("Invalid email"),
  bio: z.string().min(10, "Minimum 10 characters"),
  department: z.string().min(1, "Select a department"),
  gender: z.string().min(1, "Select gender"),
  skills: z.array(z.string()).min(2, "Select at least two skills"),
  terms: z.boolean().refine((value) => value, {
    message: "You must accept the terms",
  }),
  dob: z.string().min(1, "Date of birth is required"),
  password: z.string().min(8, "Minimum 8 characters"),
  resume: z.any(),
});

type FormData = z.infer<typeof schema>;

const FieldPlayground = () => {
  const methods = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: "",
      email: "",
      bio: "",
      department: "",
      gender: "",
      skills: [],
      terms: false,
      dob: "",
      password: "",
      resume: undefined,
    },
    mode: "onTouched",
  });

  const onSubmit = (data: FormData) => {
    console.log("Form submitted:", data);
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="mx-auto max-w-3xl rounded-xl bg-white p-8 shadow-sm">
        <h1 className="mb-8 text-2xl font-bold">Reusable Field Playground</h1>

        <FormWrapper methods={methods} onSubmit={onSubmit}>
          <div className="flex flex-col gap-6">
            <FormInput name="fullName" label="Full Name" required />

            <FormInput name="email" label="Email" type="email" required />

            <FormTextarea name="bio" label="About Yourself" required />

            <FormSelect
              name="department"
              label="Department"
              required
              options={[
                { label: "Engineering", value: "engineering" },
                { label: "Marketing", value: "marketing" },
                { label: "Finance", value: "finance" },
              ]}
            />

            <FormRadioGroup
              name="gender"
              label="Gender"
              required
              options={[
                { label: "Male", value: "male" },
                { label: "Female", value: "female" },
                { label: "Other", value: "other" },
              ]}
            />

            <FormCheckboxGroup
              name="skills"
              label="Skills"
              required
              options={[
                { label: "React", value: "react" },
                { label: "Node.js", value: "node" },
                { label: "MongoDB", value: "mongodb" },
                { label: "TypeScript", value: "typescript" },
              ]}
            />

            <FormDatePicker name="dob" label="Date of Birth" required />

            <FormPassword name="password" label="Password" required />

            <FormFileUpload name="resume" label="Upload Resume" required />

            <FormCheckbox
              name="terms"
              label="I accept the terms and conditions"
              required
            />

            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 cursor-pointer"
            >
              Submit Form
            </button>
          </div>
        </FormWrapper>
      </div>
    </div>
  );
};

export default FieldPlayground;
