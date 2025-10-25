import { View, Text, Pressable } from "react-native";
import React, { FC } from "react";
import { IProfileItem } from "@/types/interfaces";

const ProfileItemComponent: FC<IProfileItem> = ({
  rightSide,
  mainText,
  subText,
  leftSide,
  className,
  mainTextClassName,
  subTextClassName,
  ...props
}) => {
  return (
    <Pressable
      style={{
        elevation: 2,
      }}
      className={`flex-row gap-5 p-4 rounded-xl items-center ${className}`}
      {...props}
    >
      {leftSide}

      <View className="flex-1 items-start gap-2">
        <Text
          numberOfLines={2}
          className={`font-[600] text-lg ${mainTextClassName}`}
        >
          {mainText}
        </Text>
        {subText ? (
          <Text
            numberOfLines={2}
            className={`font-[400] text-subText ${subTextClassName}`}
          >
            {subText}
          </Text>
        ) : null}
      </View>

      {rightSide}
    </Pressable>
  );
};

export default ProfileItemComponent;
