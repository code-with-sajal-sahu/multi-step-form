import { useState } from "react";
import { useForm, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Loader2, CheckCircle2, AlertCircle } from "lucide-react";

import FormWrapper from "@/components/common/FormFieldWrapper";
import Stepper from "@/components/stepper/Stepper";
import StepperProgress from "@/components/stepper/StepperProgress";
import StepperNavigation from "@/components/stepper/StepperNavigation";
import EmployeeStepContent from "@/components/employeeFormSteps/EmployeeStepContent";

import { employeeFormSteps } from "@/config/employeeFormSteps";
import { employeeDefaultValues } from "@/config/employeeDefaultValues";

import {
  employeeSchema,
  type EmployeeFormData,
} from "@/schemas/employee.schema";
import { stepSchemas } from "@/schemas/employeeFormSteps.schema";
import { useEmployeeDraft } from "@/hooks/useEmployeeDraft";
import { getApiErrorMessage } from "@/utils";
import { useRegisterEmployee } from "@/hooks/useRegisterEmployee";
const EmployeeForm = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [uploadProgress, setUploadProgress] = useState(0);
  const registerMutation = useRegisterEmployee((progress) => {
    setUploadProgress(progress);
  });
  const stepResolver: Resolver<EmployeeFormData> = async (
    values,
    context,
    options,
  ) => {
    const currentStep = activeStep;

    const schema =
      currentStep === 6 ? employeeSchema : stepSchemas[currentStep];

    const resolver = zodResolver(
      schema,
    ) as unknown as Resolver<EmployeeFormData>;

    const result = await resolver(values, context, options);
    if (currentStep === 6) {
      return result;
    }

    if (Object.keys(result.errors).length > 0) {
      return { values: {}, errors: result.errors };
    }

    return { values, errors: {} };
  };

  const methods = useForm<EmployeeFormData>({
    resolver: stepResolver,
    defaultValues: employeeDefaultValues,
    mode: "onTouched",
    shouldUnregister: false,
  });
  const { status, saveStatus } = useEmployeeDraft({
    methods,
    activeStep,
    setActiveStep,
  });
  const totalSteps = employeeFormSteps.length;

  const currentStep = employeeFormSteps[activeStep];

  // Validate current step before moving forward.
  const handleNext = async () => {
    const isValid = await methods.trigger(currentStep.fields);
    console.log(`Current step[${activeStep}] validation result:`, isValid);
    if (!isValid) {
      return;
    }

    setActiveStep((prev) => Math.min(prev + 1, totalSteps - 1));
  };

  // Navigate backward without losing entered data.
  const handlePrevious = () => {
    setActiveStep((prev) => Math.max(prev - 1, 0));
  };

  // Allow navigation only to previous steps.
  const handleStepClick = (index: number) => {
    if (index < activeStep) {
      setActiveStep(index);
    }
  };
  const handleEditStep = (stepIndex: number) => {
    setActiveStep(stepIndex);
  };
  // Final submission.
  const onSubmit = async (data: EmployeeFormData) => {
    try {
      setUploadProgress(0);
      // const response = await registerEmployee(data, (progress) => {
      //   setUploadProgress(progress);
      // });
      const response = await registerMutation.mutateAsync(data);
      toast.success(response.message);
    } catch (error) {
      toast.error(
        getApiErrorMessage(
          error,
          "Employee registration failed. Please try again.",
        ),
      );
    } finally {
      setUploadProgress(0);
    }
  };
  if (status === "loading") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-100">
        <div className="text-center">
          <div className="mb-3 text-lg font-semibold text-slate-700">
            Restoring your application...
          </div>

          <p className="text-sm text-slate-500">
            Please wait while we retrieve your saved progress.
          </p>
        </div>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-100">
        <div className="rounded-xl bg-white p-8 text-center shadow-sm">
          <h2 className="text-lg font-semibold text-red-600">
            Unable to load your application
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Please refresh the page and try again.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 p-4 md:p-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-800">
            Employee Onboarding
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Complete all steps to finish your onboarding.
          </p>
        </div>

        <FormWrapper methods={methods} onSubmit={onSubmit}>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Sidebar */}
            <div className="rounded-xl bg-white p-6 shadow-sm lg:col-span-4">
              <h2 className="mb-6 text-lg font-semibold">Onboarding Steps</h2>

              <Stepper
                steps={employeeFormSteps}
                activeStep={activeStep}
                onStepClick={handleStepClick}
              />
            </div>

            {/* Main Form */}
            <div className="flex flex-col rounded-xl bg-white p-6 shadow-sm md:p-8 lg:col-span-8">
              <div
                className="flex items-center justify-end gap-2 text-sm"
                role="status"
                aria-live="polite"
              >
                {saveStatus === "saving" && (
                  <>
                    <Loader2 size={16} className="animate-spin text-blue-600" />
                    <span className="text-blue-600">Saving draft...</span>
                  </>
                )}

                {saveStatus === "saved" && (
                  <>
                    <CheckCircle2 size={16} className="text-green-600" />
                    <span className="text-green-600">Draft saved</span>
                  </>
                )}

                {saveStatus === "error" && (
                  <>
                    <AlertCircle size={16} className="text-red-600" />
                    <span className="text-red-600">Unable to save draft</span>
                  </>
                )}
              </div>
              <StepperProgress
                activeStep={activeStep}
                totalSteps={totalSteps}
              />

              <div className="my-8">
                <EmployeeStepContent
                  activeStep={activeStep}
                  onEditStep={handleEditStep}
                />
              </div>
              {methods.formState.isSubmitting && (
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between text-sm">
                    <span>Progress...</span>
                    <span>{uploadProgress}%</span>
                  </div>

                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
                    <div
                      className="h-full rounded-full bg-blue-600 transition-all duration-300"
                      style={{ width: `${uploadProgress}%` }}
                    />
                  </div>
                </div>
              )}
              <div className="mt-auto">
                <StepperNavigation
                  activeStep={activeStep}
                  totalSteps={totalSteps}
                  onNext={handleNext}
                  onPrevious={handlePrevious}
                  // isSubmitting={methods.formState.isSubmitting}
                  isSubmitting={methods.formState.isSubmitting || registerMutation.isPending}
                />
              </div>
            </div>
          </div>
        </FormWrapper>
      </div>
    </div>
  );
};

export default EmployeeForm;
