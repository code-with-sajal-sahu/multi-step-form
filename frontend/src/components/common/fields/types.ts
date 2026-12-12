export interface BaseFieldProps {
  name: string;
  label: string;
  required?: boolean;
  disabled?: boolean;
}

export interface SelectOption {
  label: string;
  value: string;
}
