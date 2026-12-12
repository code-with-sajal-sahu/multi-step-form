import { useFormContext } from "react-hook-form";
import type { BaseFieldProps, SelectOption } from "./types";

interface FormSelectProps extends BaseFieldProps {
  options: SelectOption[];
  placeholder?: string;
}

const FormSelect = ({
  name,
  label,
  options,
  placeholder = "Select an option",
  required = false,
  disabled = false,
}: FormSelectProps) => {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  const error = errors[name];

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={name} className="text-sm font-medium">
        {label}
        {required && <span className="text-red-500"> *</span>}
      </label>

      <select
        id={name}
        disabled={disabled}
        {...register(name)}
        className={`w-full rounded-lg border bg-white p-3 text-sm outline-none focus:ring-2 ${
          error
            ? "border-red-500 focus:ring-red-100"
            : "border-slate-300 focus:ring-blue-100"
        }`}
      >
        <option value="">{placeholder}</option>

        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      {error && (
        <p className="text-xs text-red-500">{error.message as string}</p>
      )}
    </div>
  );
};

export default FormSelect;
