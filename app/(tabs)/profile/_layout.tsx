import { Stack } from "expo-router";
import React from "react";

const ProfileLayout = () => {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation:'slide_from_left'
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen name="registeredEvents" />
      <Stack.Screen name="favEvents" />
    </Stack>
  );
};

export default ProfileLayout;
