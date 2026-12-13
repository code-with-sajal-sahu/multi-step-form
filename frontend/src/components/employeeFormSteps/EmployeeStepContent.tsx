import {
  PersonalInfo,
  AccountPreferences,
  AdditionalInfo,
  AddressInfo,
  Documents,
  ProfessionalInfo,
  ReviewEmployeeFormData,
} from "./steps";

interface EmployeeStepContentProps {
  activeStep: number;
  onEditStep: (stepIndex: number) => void;
}

const EmployeeStepContent = ({
  activeStep,
  onEditStep,
}: EmployeeStepContentProps) => {
  const steps = [
    <PersonalInfo />,
    <AddressInfo />,
    <ProfessionalInfo />,
    <AdditionalInfo />,
    <Documents />,
    <AccountPreferences />,
    <ReviewEmployeeFormData onEditStep={onEditStep} />,
  ];

  return <div className="min-h-[400px]">{steps[activeStep] ?? null}</div>;
};

export default EmployeeStepContent;
