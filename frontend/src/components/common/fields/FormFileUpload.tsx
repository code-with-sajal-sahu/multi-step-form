import { useEffect, useRef } from "react";
import { useFormContext, useWatch } from "react-hook-form";
import type { BaseFieldProps } from "./types";
import type { FileType } from "@/types/fileUpload.types";
import { X, FileText, Upload } from "lucide-react";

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
  const inputRef = useRef<HTMLInputElement | null>(null);

  const {
    register,
    control,
    setValue,
    formState: { errors },
  } = useFormContext();

  const error = errors[name];

  const selectedFiles = useWatch({
    control,
    name,
  }) as FileList | undefined;

  const registration = register(name);

  const handleRemoveFile = (index: number) => {
    if (!selectedFiles) return;

    const remainingFiles = Array.from(selectedFiles).filter(
      (_, fileIndex) => fileIndex !== index,
    );

    const dataTransfer = new DataTransfer();

    remainingFiles.forEach((file) => {
      dataTransfer.items.add(file);
    });

    const updatedFiles = dataTransfer.files;

    setValue(name, updatedFiles, {
      shouldDirty: true,
      shouldValidate: true,
    });

    if (inputRef.current) {
      inputRef.current.files = updatedFiles;
    }
  };

  const formatFileSize = (size: number) => {
    return size < 1024 * 1024
      ? `${(size / 1024).toFixed(1)} KB`
      : `${(size / (1024 * 1024)).toFixed(2)} MB`;
  };
  useEffect(() => {
    if (!selectedFiles?.length && inputRef.current) {
      inputRef.current.value = "";
    }
  }, [selectedFiles]);
  return (
    <div className="flex flex-col gap-3">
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
        {...registration}
        ref={(element) => {
          registration.ref(element);
          inputRef.current = element;
        }}
        className="sr-only"
      />

      <button
        type="button"
        disabled={disabled}
        onClick={() => inputRef.current?.click()}
        className="flex min-h-32 w-full flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-slate-300 bg-slate-50 px-4 py-6 text-center transition hover:border-blue-400 hover:bg-blue-50/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <span className="rounded-full bg-blue-100 p-3 text-blue-700">
          <Upload size={20} aria-hidden="true" />
        </span>
        <span className="text-sm font-medium text-slate-800">
          {multiple ? "Choose files to upload" : "Choose a file to upload"}
        </span>
        <span className="text-xs text-slate-500">
          {accept.join(", ")} {multiple ? "· Select multiple files" : ""}
        </span>
      </button>

      {selectedFiles && selectedFiles.length > 0 && (
        <div className="flex flex-col gap-2">
          {Array.from(selectedFiles).map((file, index) => (
            <div
              key={`${file.name}-${index}`}
              className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 p-3"
            >
              <div className="flex min-w-0 items-center gap-2">
                <FileText size={20} className="shrink-0 text-blue-600" />

                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{file.name}</p>

                  <p className="text-xs text-slate-500">
                    {formatFileSize(file.size)}
                  </p>
                </div>
              </div>

              <button
                type="button"
                disabled={disabled}
                onClick={() => handleRemoveFile(index)}
                className="rounded-md p-2 text-red-500 hover:bg-red-50 disabled:opacity-50"
                aria-label={`Remove ${file.name}`}
              >
                <X size={18} />
              </button>
            </div>
          ))}
        </div>
      )}

      {error && (
        <p className="text-xs text-red-500">{error.message as string}</p>
      )}
    </div>
  );
};

export default FormFileUpload;
