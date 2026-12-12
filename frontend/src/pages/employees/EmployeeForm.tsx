import { useState } from "react";

import { employeeFormSteps } from "@/config/employeeFormSteps";

import Stepper from "@/components/stepper/Stepper";
import StepperProgress from "@/components/stepper/StepperProgress";
import StepperNavigation from "@/components/stepper/StepperNavigation";

const EmployeeForm = () => {
  const [activeStep, setActiveStep] = useState(0);

  const totalSteps = employeeFormSteps.length;

  const handleNext = () => {
    setActiveStep((prev) => Math.min(prev + 1, totalSteps - 1));
  };

  const handlePrevious = () => {
    setActiveStep((prev) => Math.max(prev - 1, 0));
  };

  const handleStepClick = (index: number) => {
    if (index < activeStep) {
      setActiveStep(index);
    }
  };

  const handleReset = () => {
    setActiveStep(0);
  };

  const currentStep = employeeFormSteps[activeStep];

  return (
    <div className="min-h-screen bg-slate-100 p-4 md:p-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">
              Employee Onboarding
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Complete all steps to finish your onboarding.
            </p>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm hover:bg-slate-50"
          >
            Reset Stepper
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-xl bg-white p-6 shadow-sm lg:col-span-4">
            <h2 className="mb-6 text-lg font-semibold text-slate-800">
              Onboarding Steps
            </h2>
            <Stepper
              steps={employeeFormSteps}
              activeStep={activeStep}
              onStepClick={handleStepClick}
            />
          </div>
          <div className="flex flex-col rounded-xl bg-white p-6 shadow-sm md:p-8 lg:col-span-8">
            <StepperProgress activeStep={activeStep} totalSteps={totalSteps} />
            <div className="my-8">
              <h2 className="text-xl font-bold text-slate-800">
                {currentStep.title}
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                {currentStep.description}
              </p>
              <div className="mt-8 flex min-h-60 items-center justify-center rounded-lg border-2 border-dashed border-slate-200 bg-slate-50">
                <p className="text-center text-sm text-slate-400">
                  {currentStep.title} form fields will appear here.
                </p>
              </div>
            </div>

            <div className="mt-auto">
              <StepperNavigation
                activeStep={activeStep}
                totalSteps={totalSteps}
                onNext={handleNext}
                onPrevious={handlePrevious}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeForm;
