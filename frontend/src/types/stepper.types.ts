export interface Step {
  id: string;
  title: string;
  description: string;
  isOptional?: boolean;
}

export interface StepperProps {
  steps: Step[];
  activeStep: number;
  onStepClick?: (index: number) => void;
  orientation?: "vertical" | "horizontal";
}

export interface StepperItemProps {
  step: Step;
  index: number;
  activeStep: number;
}