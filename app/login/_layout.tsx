import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";

const LogInLayout = () => {
  return (
    <SafeAreaView className="flex-1">
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerShown: false,
          animation: 'ios_from_right'
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="register" />
      </Stack>
    </SafeAreaView>
  );
};

export default LogInLayout;
