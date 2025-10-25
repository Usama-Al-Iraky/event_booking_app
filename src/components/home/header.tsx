import { useGetLoggedInUserDetails } from "@/hooks/use.handle.login";
import Feather from "@expo/vector-icons/Feather";
import React from "react";
import { Text, View } from "react-native";

const Header = () => {
  const { data: user } = useGetLoggedInUserDetails();
  return (
    <View className="flex-row justify-between items-center p-5">
      <View>
        <Text className="font-bold text-xl"> Welcome Back </Text>
        <Text className="text-center text-gray-400">{user?.displayName}</Text>
      </View>
      <Feather name="bell" size={24} />
    </View>
  );
};

export default Header;
