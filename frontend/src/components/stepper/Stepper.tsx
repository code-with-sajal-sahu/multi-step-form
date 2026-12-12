import type { StepperProps } from "../../types/stepper.types";
import StepperItem from "./StepperItem";

const Stepper = ({ steps, activeStep, onStepClick }: StepperProps) => {
  return (
    <div className="flex flex-col gap-6">
      {steps.map((step, index) => (
        <StepperItem
          key={step.id}
          step={step}
          index={index}
          activeStep={activeStep}
          disabled={index > activeStep}
          onStepClick={() => onStepClick?.(index)}
        />
      ))}
    </div>
  );
};

export default Stepper;
