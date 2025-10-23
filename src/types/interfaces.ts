import { ReactNode } from "react";
import { Control, ControllerProps, FieldValues, Path } from "react-hook-form";
import { PressableProps, TextInputProps } from "react-native";

export interface IEncryptedPassword {
  isVisible: boolean;
  toggleVisibility: () => void;
}
export interface ICustomInput extends Omit<TextInputProps, "defaultValue"> {
  containerClassName?: string;
  label?: string;
  labelClassName?: string;
  inputGroupClassName?: string;
  error?: string;
  icon?: ReactNode;
  onClear?: () => void;
  staticInput?: boolean;
}
export interface IControlledInput<T extends FieldValues = FieldValues>
  extends ICustomInput {
  control?: Control<T>;
  name: Path<T>;
  rules?: ControllerProps<T>["rules"];
  defaultValue?: any;
}
export interface IButton extends PressableProps {
  title?: string;
  textClassName?: string;
  isPressed?: boolean;
  loaderSize?: number | "small" | "large" | undefined;
  disabledClassName?: string;
}
