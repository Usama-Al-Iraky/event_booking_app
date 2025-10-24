import { IFilterTab } from "@/types/interfaces";
import React, { FC } from "react";
import { Pressable, Text } from "react-native";

const FilterTab: FC<IFilterTab> = ({
  active,
  value,
  name,
  onActive,
  ...props
}) => {
  return (
    <Pressable
      {...props}
      onPress={() => onActive(value)}
      className={`border px-4 p-2 rounded-3xl ${active ? "bg-primary border-primary" : "border-gray-400"} transition-all duration-200`}
    >
      <Text
        className={`font-[500] ${active ? "text-white" : "text-black"} transition-all duration-200`}
      >
        {name}
      </Text>
    </Pressable>
  );
};

export default FilterTab;
