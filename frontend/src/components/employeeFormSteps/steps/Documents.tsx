// import { useFormContext } from "react-hook-form";
// import type { EmployeeFormData } from "@/schemas/employee.schema";

import { FormFileUpload } from "../../common/fields";
const maxFileSize = 2;
const Documents = () => {
  // const { watch } = useFormContext<EmployeeFormData>();

  // const resume = watch("resume");

  // const selectedFile = resume?.[0];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-gray-900">
          Documents Upload
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Upload your resume to complete your application.
        </p>
      </div>

      <div className="space-y-3">
        <FormFileUpload
          name="resume"
          label="Upload Resume"
          accept={[".pdf", ".doc", ".docx"]}
          maxSize={maxFileSize}
          required
        />

        {/* {selectedFile && (
          <div className="flex items-center gap-3 rounded-lg border border-gray-200 p-3">
            <div className="rounded-md bg-blue-50 p-2">
              <span className="text-blue-600">PDF</span>
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-gray-900">
                {selectedFile.name}
              </p>

              <p className="text-xs text-gray-500">
                {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
              </p>
            </div>
          </div>
        )} */}
      </div>

      <p className="text-xs text-gray-500">
        Accepted formats: PDF, DOC, DOCX. Maximum size: {maxFileSize} MB.
      </p>
    </div>
  );
};

export default Documents;
