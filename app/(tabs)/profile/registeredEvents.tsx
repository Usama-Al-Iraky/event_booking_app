import MainEventCard from "@/components/events/mainEventCard";
import BackButton from "@/components/reusable/backButton";
import Loading from "@/components/reusable/loading";
import { useGetUserEvents } from "@/hooks/use.handle.events";
import React from "react";
import { FlatList, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const RegisterdEvents = () => {
  const {
    data: userEvents,
    isLoading,
    refetch,
    isRefetching,
  } = useGetUserEvents();

  if (isLoading) return <Loading />;
  return (
    <SafeAreaView className="flex-1">
      <BackButton className="m-5" />
      <FlatList
        data={userEvents}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item: event }) => <MainEventCard event={event.event} />}
        contentContainerClassName="p-5 gap-5"
        ListEmptyComponent={
          <View className="h-[400] justify-center items-center">
            <Text> There is no Events </Text>
          </View>
        }
        onRefresh={refetch}
        refreshing={isRefetching}
      />
    </SafeAreaView>
  );
};

export default RegisterdEvents;
