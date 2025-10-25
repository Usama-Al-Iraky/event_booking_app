import { useHandleUserEvents } from "@/hooks/use.handle.events";
import { IMainEventCard } from "@/types/interfaces";
import Entypo from "@expo/vector-icons/Entypo";
import { useRouter } from "expo-router";
import moment from "moment";
import React, { FC } from "react";
import { Image, Pressable, Text, View } from "react-native";
import Button from "../reusable/button";

const MainEventCard: FC<IMainEventCard> = ({ event }) => {
  const { push } = useRouter();
  const nav = () => push(`/eventDetails/${event?.id}`);

  const { doAddEventToUser, doRemoveFromUser } = useHandleUserEvents();

  const handleUserEvents = () => {
    if (event?.forThisUser) {
      doRemoveFromUser(event?.id || "");
    } else {
      doAddEventToUser(event?.id || "");
    }
  };
  return (
    <Pressable
      onPress={nav}
      className="flex-row bg-white rounded-xl overflow-hidden"
    >
      {/* image and date */}
      <View className="relative w-[120]">
        <Image
          className="w-[120] aspect-square"
          source={{
            uri: event?.cover,
          }}
        />

        {/* date */}
        <View className="absolute left-3 top-3 w-[40] bg-gray-200 p-1 rounded-lg items-center">
          <Text className="font-bold">{moment(event?.date).format("DD")}</Text>
          <Text className="">{moment(event?.date).format("ddd")}</Text>
        </View>
      </View>

      <View className="p-5 flex-1 justify-between">
        {/* event name */}
        <Text className="font-[600] line-clamp-1">{event?.name}</Text>
        {/* address and join btn */}
        <View className="flex-row justify-between">
          {/* address */}
          <View className="flex-row items-center">
            <Text className="text-gray-300">
              <Entypo name="location-pin" size={22} />
            </Text>
            <Text className="text-sm text-gray-300">Damanhour Theatre</Text>
          </View>

          <Button
            title={` ${event?.forThisUser ? "Leave" : "Join"} `}
            onPress={handleUserEvents}
            className="bg-primary w-[80]"
            smallText
            textClassName="text-white"
          />
        </View>
      </View>
    </Pressable>
  );
};

export default MainEventCard;
