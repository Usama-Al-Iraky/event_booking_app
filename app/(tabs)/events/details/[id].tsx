import BackButton from "@/components/reusable/backButton";
import Button from "@/components/reusable/button";
import { useGetEventDetails } from "@/hooks/use.handle.events";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import { useLocalSearchParams } from "expo-router";
import moment from "moment";
import React from "react";
import { Image, RefreshControl, ScrollView, Text, View } from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

const EventDetails = () => {
  const { id } = useLocalSearchParams();
  const {
    data: event,
    isLoading,
    refetch,
    isRefetching,
  } = useGetEventDetails(id.toString());

  if (isLoading)
    return (
      <SafeAreaView className="flex-1">
        <View className="flex-1 justify-center items-center">
          <Text> Loading . . . </Text>
        </View>
      </SafeAreaView>
    );
  return (
    <SafeAreaView className="flex-1 p-5 bg-white">
      {/* Header => back btn ,fav and share */}
      <View className="pb-5 flex-row justify-between items-center">
        <BackButton />
        <View className="flex-row items-center gap-6">
          <Text className="text-black/70">
            <FontAwesome5 name="heart" size={24} />
          </Text>
          <Text className="text-black/70">
            <FontAwesome5 name="share-alt" size={24} />
          </Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl onRefresh={refetch} refreshing={isRefetching} />
        }
      >
        {/* image */}
        <View>
          <Image
            source={{
              uri: event?.cover,
            }}
            className="w-full aspect-[9/6] rounded-xl"
          />
        </View>
        {/* name */}
        <Text className="text-xl font-bold mt-5"> {event?.name} </Text>
        {/* date */}
        <View className="flex-row justify-between items-center mt-5">
          <View className="flex-row py-5 gap-5">
            <View className="w-[50] aspect-square bg-gray-200 p-1 rounded-lg items-center">
              <Text className="font-bold">
                {moment(event?.date).format("DD")}
              </Text>
              <Text className="text-gray-400">
                {moment(event?.date).format("ddd")}
              </Text>
            </View>
            <View>
              <Text className="font-bold">
                {moment(event?.date).format("dddd")}
              </Text>
              <Text className="text-gray-400">
                {moment(event?.date).format("hh:mm a")}
              </Text>
            </View>
          </View>
          <View className="w-[50] aspect-square bg-secondary/20 border border-primary p-1 rounded-lg items-center justify-center">
            <Text className="text-primary">
              <FontAwesome5 name="calendar-alt" size={24} />
            </Text>
          </View>
        </View>
        {/* description */}
        <View className="py-5 gap-3">
          <Text className="font-bold">About this event</Text>
          <Text>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusamus,
            nobis aspernatur fuga nulla reiciendis quo eveniet reprehenderit
            necessitatibus odit suscipit consequatur eos quia amet ipsum enim
            dolore eum corporis sed? necessitatibus odit suscipit consequatur
            eos quia amet ipsum enim dolore eum corporis sed?
          </Text>
          <Text className="text-primary">Show more</Text>
        </View>
        {/* booking */}
        <View className="flex-row justify-between mt-5">
          <View>
            <Text className="font-bold text-xl">{`${event?.price} ${event?.currency}`}</Text>
            <Text className="text-gray-400">100 Spot left</Text>
          </View>
          <Button
            title="Get a Ticket"
            className="bg-primary px-4 h-[60]"
            textClassName="text-white"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default EventDetails;
