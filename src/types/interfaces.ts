import { ReactNode } from "react";
import { Control, ControllerProps, FieldValues, Path } from "react-hook-form";
import { PressableProps, TextInputProps } from "react-native";
import { TEvent } from "./event";

// reusable components interfaces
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
  smallText?: boolean;
}
export interface IFilterTab extends PressableProps {
  active?: boolean;
  value: string | number;
  name: string;
  onActive: (value: string | number) => void;
}

export interface IProfileItem extends PressableProps {
  rightSide?: ReactNode;
  mainText?: string;
  subText?: string;
  leftSide?: ReactNode;
  className?: string;
  mainTextClassName?: string;
  subTextClassName?: string;
}

// event components interfaces
export interface IPopularEvents {
  events: TEvent[];
}
export interface IUpcomingEvent {
  events: TEvent[];
}
export interface IPopularEventCard {
  event: TEvent;
}
export interface IMainEventCard {
  event: TEvent;
}
