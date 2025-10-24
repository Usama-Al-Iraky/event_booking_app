import MainEventCard from "@/components/events/mainEventCard";
import BackButton from "@/components/reusable/backButton";
import FilterTab from "@/components/reusable/filterTab";
import { useGetEventsList } from "@/hooks/use.handle.events";
import { useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import { FlatList, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Events = () => {
  const { value } = useLocalSearchParams();

  const filterKeys = [
    { displayName: "All", value: "" },
    { displayName: "New", value: "new" },
    { displayName: "Popular", value: "popular" },
  ];
  const [activeValue, setActiveValue] = useState<string | number>(
    value?.toString() || ""
  );

  const { data: events, isLoading } = useGetEventsList(
    activeValue ? { state: activeValue } : {}
  );

  console.log("value", value);
  console.log("active", activeValue);
  if (isLoading)
    return (
      <SafeAreaView className="flex-1">
        <View className="flex-1 justify-center items-center">
          <Text> Loading . . . </Text>
        </View>
      </SafeAreaView>
    );
  return (
    <SafeAreaView key={Date.now()} className="flex-1">
      <BackButton className="m-5" />
      <View>
        <FlatList
          data={filterKeys}
          keyExtractor={(item) => item.displayName}
          horizontal
          contentContainerClassName="gap-3 p-5"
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
      <FlatList
        data={events}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item: event }) => <MainEventCard event={event} />}
        contentContainerClassName="p-5 gap-5"
      />
    </SafeAreaView>
  );
};

export default Events;
