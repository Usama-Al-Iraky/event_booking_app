import Header from "@/components/home/header";
import PopularEvents from "@/components/home/popularEvents";
import UpcomingEvents from "@/components/home/upcomingEvent";
import { CustomInput } from "@/components/reusable/inputs";
import { useGetEventsList } from "@/hooks/use.handle.events";
import { TEvent } from "@/types/event";
import Feather from "@expo/vector-icons/Feather";
import { StatusBar } from "expo-status-bar";
import React from "react";
import { RefreshControl, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Home = () => {
  const { data: events, isLoading, refetch, isRefetching } = useGetEventsList();

  if (isLoading)
    return (
      <SafeAreaView className="flex-1">
        <View className="flex-1 justify-center items-center">
          <Text> Loading . . . </Text>
        </View>
      </SafeAreaView>
    );
  return (
    <SafeAreaView className="flex-1">
      <StatusBar style="dark" />
      <ScrollView
        refreshControl={
          <RefreshControl onRefresh={refetch} refreshing={isRefetching} />
        }
      >
        <Header />
        {/* Shearch Part */}
        <View className="p-5">
          <CustomInput
            placeholder="Search all events..."
            icon={<Feather name="search" size={24} />}
          />
        </View>
        <View className="p-5">
          <UpcomingEvents events={events ? events : ([] as TEvent[])} />
        </View>
        <View>
          <PopularEvents events={events ? events : ([] as TEvent[])} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Home;
