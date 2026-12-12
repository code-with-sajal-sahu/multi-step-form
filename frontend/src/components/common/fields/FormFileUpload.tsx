import { useFormContext } from "react-hook-form";
import type { BaseFieldProps } from "./types";
import type { FileType } from "@/types/fileUpload.types";

interface FormFileUploadProps extends BaseFieldProps {
  accept?: FileType[];
  multiple?: boolean;
  maxSize?: number;
}

const FormFileUpload = ({
  name,
  label,
  accept = [".pdf", ".doc", ".docx"],
  multiple = false,
  required = false,
  disabled = false,
}: FormFileUploadProps) => {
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
        type="file"
        accept={accept.join(",")}
        multiple={multiple}
        disabled={disabled}
        {...register(name)}
        className="w-full rounded-lg border border-slate-300 p-3 text-sm file:mr-3 file:rounded-md file:border-0 file:bg-blue-50 file:px-3 file:py-2 file:text-blue-700"
      />

      {error && (
        <p className="text-xs text-red-500">{error.message as string}</p>
      )}
    </div>
  );
};

export default FormFileUpload;
