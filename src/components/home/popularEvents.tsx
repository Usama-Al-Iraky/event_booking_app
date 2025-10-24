import { IPopularEvents } from "@/types/interfaces";
import { useRouter } from "expo-router";
import React, { FC } from "react";
import { FlatList, Text, View } from "react-native";
import PopularEventCard from "../events/popularEventCard";

const PopularEvents: FC<IPopularEvents> = ({ events }) => {
  const { push } = useRouter();
  const nav = () =>
    push({
      pathname: "/(tabs)/events",
      params: { value: "popular" },
    });
  return (
    <View className="gap-5 mt-5">
      <View className="px-5 flex-row justify-between items-center">
        <Text className="text-xl font-bold ">Popular Events</Text>
        <Text onPress={nav} className="text-gray-400">
          View all
        </Text>
      </View>
      <FlatList
        data={events}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item: event }) => <PopularEventCard event={event} />}
        horizontal
        pagingEnabled
        contentContainerClassName="justify-between items-center"
      />
    </View>
  );
};

export default PopularEvents;
