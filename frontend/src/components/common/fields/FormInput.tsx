import type React from "react";
import { useFormContext } from "react-hook-form";

interface FormInputProps {
  name: string;
  label: string;
  placeholder?: string;
  type?: React.HTMLInputTypeAttribute;
  required?: boolean;
  disabled?: boolean;
}

const FormInput = ({
  name,
  label,
  placeholder,
  type = "text",
  required = false,
  disabled = false,
}: FormInputProps) => {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  const error = name
    .split(".")
    .reduce<any>((current, key) => current?.[key], errors);

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={name} className="text-sm font-medium text-slate-700">
        {label}

        {required && <span className="ml-1 text-red-500">*</span>}
      </label>

      <input
        id={name}
        type={type}
        placeholder={placeholder}
        disabled={disabled}
        {...register(name, {
          setValueAs: (value) => {
            if (type === "number") {
              return value === "" ? undefined : Number(value);
            }

            return value;
          },
        })}
        className={`
          w-full rounded-lg border px-3 py-2.5
          text-sm outline-none transition
          disabled:cursor-not-allowed disabled:bg-slate-100

          ${
            error
              ? "border-red-500 focus:ring-2 focus:ring-red-100"
              : "border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          }
        `}
      />

      {error && (
        <p className="text-xs text-red-500">{error.message as string}</p>
      )}
    </div>
  );
};

export default FormInput;
