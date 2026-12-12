import { useFormContext } from "react-hook-form";
import type { BaseFieldProps, SelectOption } from "./types";

interface FormCheckboxGroupProps extends BaseFieldProps {
  options: SelectOption[];
}

const FormCheckboxGroup = ({
  name,
  label,
  options,
  required = false,
  disabled = false,
}: FormCheckboxGroupProps) => {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  const error = errors[name];

  return (
    <div className="flex flex-col gap-3">
      <p className="text-sm font-medium">
        {label}
        {required && <span className="text-red-500"> *</span>}
      </p>

      {options.map((option) => (
        <label key={option.value} className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            value={option.value}
            disabled={disabled}
            {...register(name)}
            className="h-4 w-4 accent-blue-600"
          />

          {option.label}
        </label>
      ))}

      {error && (
        <p className="text-xs text-red-500">{error.message as string}</p>
      )}
    </div>
  );
};

export default FormCheckboxGroup;
