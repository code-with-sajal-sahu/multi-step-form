import { useFormContext } from "react-hook-form";
import type { BaseFieldProps } from "./types";

const FormDatePicker = ({
  name,
  label,
  required = false,
  disabled = false,
}: BaseFieldProps) => {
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

      <input
        id={name}
        type="date"
        disabled={disabled}
        {...register(name)}
        className={`w-full rounded-lg border p-3 text-sm outline-none focus:ring-2 ${
          error
            ? "border-red-500 focus:ring-red-100"
            : "border-slate-300 focus:ring-blue-100"
        }`}
      />

      {error && (
        <p className="text-xs text-red-500">{error.message as string}</p>
      )}
    </div>
  );
};

export default FormDatePicker;
