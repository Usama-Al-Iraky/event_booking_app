import {
  IControlledInput,
  ICustomInput,
  IEncryptedPassword,
} from "@/types/interfaces";
import Feather from "@expo/vector-icons/Feather";
import React, { FC, useState } from "react";
import { Controller, FieldValues } from "react-hook-form";
import { Pressable, Text, TextInput, View } from "react-native";

const inputIconsProps = {
  size: 23,
  color: "gray",
};

// Manage password visibility
const EncryptedPassword: FC<IEncryptedPassword> = ({
  isVisible,
  toggleVisibility,
}) => (
  <Pressable onPress={toggleVisibility} className="px-2">
    {isVisible ? (
      <Feather name="eye" {...inputIconsProps} />
    ) : (
      <Feather name="eye-off" {...inputIconsProps} />
    )}
  </Pressable>
);

// Custom Input
export const CustomInput: FC<ICustomInput> = ({
  containerClassName,
  label,
  labelClassName,
  inputGroupClassName,
  className,
  error,
  icon,
  secureTextEntry,
  staticInput,
  value,
  onChangeText,
  onClear,
  editable,
  ...props
}) => {
  const [isVisible, setIsVisible] = useState(!!secureTextEntry);

  return (
    <View className={`gap-4 ${containerClassName}`}>
      {label ? (
        <Text
          className={`font-[600] ${error ? "text-red-500" : ""} ${labelClassName}`}
        >
          {label}
        </Text>
      ) : null}
      <View
        className={`flex-row items-center justify-between bg-gray-200 p-2 border rounded-3xl ${error ? "border-red-500" : "border-gray-200"} ${inputGroupClassName}`}
      >
        {icon ? <Text className="px-2 text-gray-300">{icon}</Text> : null}
        <TextInput
          className={`flex-1 min-h-[50] px-2 placeholder:font-bold placeholder:text-gray-300 ${className}`}
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={isVisible}
          editable={staticInput ? false : editable}
          {...props}
        />
        {secureTextEntry && (
          <EncryptedPassword
            isVisible={isVisible}
            toggleVisibility={() => setIsVisible(!isVisible)}
          />
        )}
        {staticInput ? null : value ? (
          <Pressable
            onPress={(e) => {
              e.stopPropagation();
              if (onClear) {
                onClear();
              } else if (onChangeText) {
                onChangeText("");
              }
            }}
            className="px-2"
          >
            <Feather name="x" {...inputIconsProps} />
          </Pressable>
        ) : null}
      </View>
      {error ? <Text className="text-red-500"> {error} </Text> : null}
    </View>
  );
};

export const ControlledInput = <T extends FieldValues>({
  name,
  control,
  rules,
  defaultValue,
  error: commingError,
  value: commingValue,
  ...inputProps
}: IControlledInput<T>) => (
  <Controller
    name={name}
    control={control}
    rules={rules}
    defaultValue={defaultValue}
    render={({
      field: { onChange, onBlur, value = commingValue },
      fieldState: { error },
    }) => (
      <CustomInput
        {...inputProps}
        onBlur={onBlur}
        onChangeText={onChange}
        value={value}
        error={commingError ? commingError : error?.message}
        onClear={() => onChange("")}
      />
    )}
  />
);
