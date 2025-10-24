import { IPopularEventCard } from "@/types/interfaces";
import Entypo from "@expo/vector-icons/Entypo";
import { useRouter } from "expo-router";
import moment from "moment";
import React, { FC } from "react";
import { Dimensions, Image, Pressable, Text, View } from "react-native";
const { width } = Dimensions.get("screen");

const PopularEventCard: FC<IPopularEventCard> = ({ event }) => {
  const { push } = useRouter();
  const nav = () => push(`/(tabs)/events/details/${event?.id}`);
  return (
    <View style={{ width: width }}>
      <Pressable
        onPress={nav}
        className="w-[90%] mx-auto bg-white p-2 rounded-xl gap-2"
      >
        {/* image */}
        <View>
          <Image
            className="w-full aspect-[7/4] rounded-lg"
            source={{
              uri: event.cover,
            }}
          />
        </View>

        {/* date */}
        <Text className="text-gray-300">
          {moment(event.date).format("MMM DD,Y  hh:mm a")}
        </Text>
        {/* name */}
        <Text className="font-bold line-clamp-2">{event.name}</Text>
        {/* address and price */}
        <View className="flex-row justify-between">
          <View className="flex-row items-center">
            <Text className="text-gray-300">
              <Entypo name="location-pin" size={22} />
            </Text>
            <Text className="text-sm text-gray-300">Damanhour Theatre</Text>
          </View>
          <Text className="px-3 py-1 bg-secondary/30 text-primary font-[600] rounded-lg">
            {`${event.price} ${event.currency}`}
          </Text>
        </View>
      </Pressable>
    </View>
  );
};

export default PopularEventCard;
