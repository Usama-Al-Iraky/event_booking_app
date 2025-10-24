import { useProvider } from "@/context/provider";
import { useGetLoggedInUserDetails } from "@/hooks/use.handle.login";
import Feather from "@expo/vector-icons/Feather";
import React from "react";
import { Text, View } from "react-native";

const Header = () => {
  const { loggedInUserId } = useProvider();
  const { data: user } = useGetLoggedInUserDetails(loggedInUserId);
  return (
    <View className="flex-row justify-between items-center p-5">
      <View>
        <Text className="font-[600] text-xl"> Wlcome Back </Text>
        <Text className="text-center">{user?.displayName}</Text>
      </View>
      <Feather name="bell" size={24} />
    </View>
  );
};

export default Header;
