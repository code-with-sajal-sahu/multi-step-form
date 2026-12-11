import type { StepperProps } from "@/types/stepper.types";
import StepperItem from "./StepperItem";

const Stepper = ({ steps, activeStep }: StepperProps) => {
  return (
    <div className="flex flex-col gap-6">

      {steps.map((step, index) => (
        <StepperItem
          key={step.id}
          step={step}
          index={index}
          activeStep={activeStep}
        />
      ))}

    </div>
  );
};

export default Stepper;