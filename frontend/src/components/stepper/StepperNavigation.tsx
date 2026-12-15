interface StepperNavigationProps {
  activeStep: number;
  totalSteps: number;
  onNext: () => void;
  onPrevious: () => void;
  isSubmitting?: boolean;
}

const StepperNavigation = ({
  activeStep,
  totalSteps,
  onNext,
  onPrevious,
  isSubmitting = false,
}: StepperNavigationProps) => {
  const isFirstStep = activeStep === 0;
  const isLastStep = activeStep === totalSteps - 1;
  console.log("Outer log: ", {
    activeStep,
    totalSteps,
    isFirstStep,
    isLastStep,
  });
  return (
    <div className="flex items-center justify-between border-t border-slate-200 pt-5">
      <button
        type="button"
        onClick={onPrevious}
        disabled={isFirstStep || isSubmitting}
        className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-medium disabled:opacity-40"
      >
        Previous
      </button>

      <button
        type={isLastStep ? "submit" : "button"}
        onClick={isLastStep ? undefined : onNext}
        disabled={isSubmitting}
        className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white"
      >
        {isSubmitting
          ? "Submitting..."
          : isLastStep
            ? "Submit Application"
            : "Continue"}
      </button>
    </div>
  );
};

export default StepperNavigation;
