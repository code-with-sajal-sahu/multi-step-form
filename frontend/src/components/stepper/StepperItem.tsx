import type { StepperItemProps } from "../../types/stepper.types";

interface ExtendedStepperItemProps extends StepperItemProps {
  onStepClick?: () => void;
  disabled?: boolean;
}

const StepperItem = ({
  step,
  index,
  activeStep,
  onStepClick,
  disabled = false,
}: ExtendedStepperItemProps) => {
  const isCompleted = index < activeStep;
  const isActive = index === activeStep;

  return (
    <button
      type="button"
      disabled={disabled || isActive}
      onClick={onStepClick}
      className="flex w-full items-start gap-3 text-left disabled:cursor-default"
    >
      <div
        className={`
          flex h-9 w-9 shrink-0 items-center justify-center
          rounded-full border-2 text-sm font-semibold

          ${
            isCompleted
              ? "border-green-600 bg-green-600 text-white"
              : isActive
                ? "border-blue-600 bg-blue-600 text-white"
                : "border-slate-300 bg-white text-slate-500"
          }
        `}
      >
        {isCompleted ? "✓" : index + 1}
      </div>

      <div className="flex flex-col gap-1">
        <p
          className={`text-sm font-semibold ${
            isActive
              ? "text-blue-600"
              : isCompleted
                ? "text-green-600"
                : "text-slate-500"
          }`}
        >
          {step.title}
        </p>

        <p className="text-xs text-slate-500">{step.description}</p>
      </div>
    </button>
  );
};

export default StepperItem;
