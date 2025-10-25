import React, { FC } from "react";
import { ActivityIndicator, Pressable, Text } from "react-native";
import { IButton } from "../../types/interfaces";

const Button: FC<IButton> = ({
  className,
  title,
  textClassName,
  isPressed,
  loaderSize = "small",
  disabledClassName,
  disabled,
  smallText,
  ...props
}) => {
  return (
    <Pressable
      {...props}
      disabled={isPressed || disabled}
      className={`items-center justify-center rounded-3xl transition-all duration-200 ${(isPressed || disabled) && disabledClassName} ${className}`}
    >
      {isPressed ? (
        <ActivityIndicator className={textClassName} size={loaderSize} />
      ) : (
        <Text
          className={`${smallText ? "text-base" : "text-xl"} font-bold ${textClassName}`}
        >
          {title}
        </Text>
      )}
    </Pressable>
  );
};

export default Button;
