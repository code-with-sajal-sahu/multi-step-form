import { useFormContext } from "react-hook-form";
import type { BaseFieldProps, SelectOption } from "./types";

interface FormRadioGroupProps extends BaseFieldProps {
  options: SelectOption[];
}

const FormRadioGroup = ({
  name,
  label,
  options,
  required = false,
  disabled = false,
}: FormRadioGroupProps) => {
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
      <div className="flex flex-wrap gap-4">
        {options.map((option) => (
          <label key={option.value} className="flex items-center gap-2 text-sm">
            <input
              type="radio"
              value={option.value}
              disabled={disabled}
              {...register(name)}
              className="accent-blue-600"
            />

            {option.label}
          </label>
        ))}
      </div>

      {error && (
        <p className="text-xs text-red-500">{error.message as string}</p>
      )}
    </div>
  );
};

export default FormRadioGroup;
