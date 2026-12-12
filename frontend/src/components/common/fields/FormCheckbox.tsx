import { useFormContext } from "react-hook-form";
import type { BaseFieldProps } from "./types";

const FormCheckbox = ({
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
    <div>
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          disabled={disabled}
          {...register(name)}
          className="h-4 w-4 accent-blue-600"
        />

        {label}

        {required && <span className="text-red-500">*</span>}
      </label>

      {error && (
        <p className="mt-1 text-xs text-red-500">{error.message as string}</p>
      )}
    </div>
  );
};

export default FormCheckbox;
