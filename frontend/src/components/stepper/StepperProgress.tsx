interface StepperProgressProps {
  activeStep: number;
  totalSteps: number;
}

const StepperProgress = ({
  activeStep,
  totalSteps,
}: StepperProgressProps) => {

  const progress = ((activeStep + 1) / totalSteps) * 100;

  return (
    <div className="flex flex-col gap-2">

      <div className="flex justify-between text-sm">

        <span className="font-medium text-slate-700">
          Step {activeStep + 1} of {totalSteps}
        </span>

        <span className="font-semibold text-blue-600">
          {Math.round(progress)}%
        </span>

      </div>

      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">

        <div
          className="h-full rounded-full bg-blue-600 transition-all duration-300"
          style={{ width: `${progress}%` }}
        />

      </div>

    </div>
  );
};

export default StepperProgress;