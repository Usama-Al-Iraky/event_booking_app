import { TEvent } from "@/types/event";
import { IUpcomingEvent } from "@/types/interfaces";
import React, { FC } from "react";
import { Text, View } from "react-native";
import MainEventCard from "../events/mainEventCard";

const UpcomingEvent: FC<IUpcomingEvent> = ({ events }) => {
  const upcoming = () => {
    const now = new Date();

    return events
      .map((event) => ({
        ...event,
        dateObj: new Date(event.date),
      }))
      .filter((event) => event.dateObj >= now)
      .sort((a, b) => a.dateObj.getTime() - b.dateObj.getTime())
      .at(0) as TEvent;
  };

  return (
    <View className="gap-5">
      <Text className="text-xl font-bold">Upcoming Event</Text>
      <MainEventCard event={upcoming()} />
    </View>
  );
};

export default UpcomingEvent;
