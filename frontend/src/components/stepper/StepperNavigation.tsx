interface StepperNavigationProps {
  activeStep: number;
  totalSteps: number;
  onNext: () => void;
  onPrevious: () => void;
}

const StepperNavigation = ({
  activeStep,
  totalSteps,
  onNext,
  onPrevious,
}: StepperNavigationProps) => {

  const isFirstStep = activeStep === 0;
  const isLastStep = activeStep === totalSteps - 1;

  return (
    <div className="flex items-center justify-between border-t border-slate-200 pt-5">

      <button
        type="button"
        onClick={onPrevious}
        disabled={isFirstStep}
        className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Previous
      </button>

      <button
        type="button"
        onClick={onNext}
        className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
      >
        {isLastStep ? "Submit" : "Continue"}
      </button>

    </div>
  );
};

export default StepperNavigation;