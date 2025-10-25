import MainEventCard from "@/components/events/mainEventCard";
import BackButton from "@/components/reusable/backButton";
import FilterTab from "@/components/reusable/filterTab";
import Loading from "@/components/reusable/loading";
import { useProvider } from "@/context/provider";
import { useGetEventsList } from "@/hooks/use.handle.events";
import { useFocusEffect } from "expo-router";
import React, { useCallback, useState } from "react";
import { FlatList, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Events = () => {
  const { eventsFilterValue, SetEventFilterValue } = useProvider();
  const filterKeys = [
    { displayName: "All", value: "" },
    { displayName: "New", value: "new" },
    { displayName: "Popular", value: "popular" },
  ];
  const [activeValue, setActiveValue] = useState<string | number>("");

  const {
    data: events,
    isLoading,
    refetch,
    isRefetching,
  } = useGetEventsList(activeValue ? { state: activeValue } : {});

  useFocusEffect(
    useCallback(() => {
      setActiveValue(eventsFilterValue);
      return () => {
        SetEventFilterValue("");
      };
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [eventsFilterValue])
  );

  return (
    <SafeAreaView className="flex-1">
      <BackButton className="m-5" />
      {/* filter */}
      <View>
        <FlatList
          data={filterKeys}
          keyExtractor={(item) => item.displayName}
          horizontal
          contentContainerClassName="gap-3 px-5"
          renderItem={({ item }) => (
            <FilterTab
              name={item.displayName}
              value={item.value}
              onActive={(v) => setActiveValue(v)}
              active={activeValue === item.value}
            />
          )}
        />
      </View>
      {/* main events list */}
      {isLoading ? (
        <Loading />
      ) : (
        <FlatList
          data={events}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item: event }) => <MainEventCard event={event} />}
          contentContainerClassName="p-5 gap-5 pb-[100]"
          ListEmptyComponent={
            <View className="h-[400] justify-center items-center">
              <Text> There is no Favorite Events </Text>
            </View>
          }
          onRefresh={refetch}
          refreshing={isRefetching}
        />
      )}
    </SafeAreaView>
  );
};

export default Events;
