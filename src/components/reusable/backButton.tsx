import Feather from "@expo/vector-icons/Feather";
import { useRouter } from "expo-router";
import React, { FC } from "react";
import { Pressable } from "react-native";

const BackButton:FC<{className?: string}> = ({className}) => {
  const { back } = useRouter();
  return (
    <Pressable
      onPress={back}
      className={`border w-[40] aspect-square border-gray-500 rounded-xl justify-center items-center mt-2 ${className}`}
    >
      <Feather name="chevron-left" size={24} color="black" />
    </Pressable>
  );
};

export default BackButton;
