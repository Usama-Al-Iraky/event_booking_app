import { useProvider } from "@/context/provider";
import { useGetLoggedInUserDetails } from "@/hooks/use.handle.login";
import { StatusBar } from "expo-status-bar";
import React from "react";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Home = () => {
  const { loggedInUserId } = useProvider();
  const { data: user, isLoading } = useGetLoggedInUserDetails(loggedInUserId);
  
  if (isLoading)
    return (
      <View className="flex-1 justify-center items-center">
        <Text> Loading . . . </Text>
      </View>
    );
  return (
    <SafeAreaView className="flex-1 bg-blue-500">
      <StatusBar animated style="inverted" />
      <View className="flex-1 justify-center items-center gap-3">
        <Text className="text-white font-bold text-5xl">Welcom back</Text>
        <Text>{user?.displayName}</Text>
      </View>
    </SafeAreaView>
  );
};

export default Home;
