import { useProvider } from "@/context/provider";
import { IPopularEvents } from "@/types/interfaces";
import { useRouter } from "expo-router";
import React, { FC } from "react";
import { FlatList, Text, View } from "react-native";
import PopularEventCard from "../events/popularEventCard";

const PopularEvents: FC<IPopularEvents> = ({ events }) => {
  const { SetEventFilterValue } = useProvider();
  const { push } = useRouter();
  const nav = () => {
    push("/(tabs)/events");
    SetEventFilterValue("popular");
  };
  const popularEvents = events?.filter((event) => event.state === "popular");
  return (
    <View className="gap-5 mt-5">
      <View className="px-5 flex-row justify-between items-center">
        <Text className="text-xl font-bold ">Popular Events</Text>
        <Text onPress={nav} className="text-gray-400">
          View all
        </Text>
      </View>
      <FlatList
        data={popularEvents}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item: event }) => <PopularEventCard event={event} />}
        horizontal
        pagingEnabled
        contentContainerClassName="justify-between items-center"
        showsHorizontalScrollIndicator={false}
      />
    </View>
  );
};

export default PopularEvents;
