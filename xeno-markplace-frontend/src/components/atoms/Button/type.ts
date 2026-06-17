export type ButtonType = "primary" | "secondary" | "accent" | "logout";

export type ButtonSize = "small" | "medium" | "large";

export interface Props {
  type?: ButtonType;
  size?: ButtonSize;
  label: string;
  isDisabled?: boolean;
  onClick?: () => void;
}
