import Button from "@/components/reusable/button";
import { useLogout } from "@/hooks/use.handle.login";
import { StatusBar } from "expo-status-bar";
import React from "react";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Profile = () => {
  const { doLogout } = useLogout();
  return (
    <SafeAreaView className="flex-1 bg-blue-500">
      <StatusBar animated style="inverted" />
      <View className="flex-1 justify-center items-center gap-4">
        <Text className="text-white font-bold text-5xl">Profile</Text>
        <Button
          title="Log Out"
          onPress={doLogout}
          className="bg-red-400 h-[55]"
          textClassName="text-white"
        />
      </View>
    </SafeAreaView>
  );
};

export default Profile;
