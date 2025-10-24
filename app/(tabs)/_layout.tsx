import { useProvider } from "@/context/provider";
import AntDesign from "@expo/vector-icons/AntDesign";
import { Redirect, Tabs } from "expo-router";
import React from "react";

export default function TabLayout() {
  const { loggedIn, loggedInUserId } = useProvider();

  if (!loggedIn || !loggedInUserId) return <Redirect href="./login" />;
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "orange",
        tabBarInactiveTintColor: "white",
        headerShown: false,
        tabBarStyle: {
          backgroundColor: "black",
          borderRadius: 30,
          marginBottom: 20,
          position: "absolute",
          height: 60,
          marginHorizontal: 30,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => (
            <AntDesign name="home" size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="events"
        options={{
          title: "Events",
          tabBarIcon: ({ color }) => (
            <AntDesign name="calendar" size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color }) => (
            <AntDesign name="user" size={24} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
