import MainEventCard from "@/components/events/mainEventCard";
import BackButton from "@/components/reusable/backButton";
import Loading from "@/components/reusable/loading";
import { useGetUserFavEvents } from "@/hooks/use.handle.events";
import React from "react";
import { FlatList, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const FavEvents = () => {
  const {
    data: favorites,
    isLoading,
    refetch,
    isRefetching,
  } = useGetUserFavEvents();
  if (isLoading) return <Loading />;
  return (
    <SafeAreaView className="flex-1">
      <BackButton className="m-5" />
      <FlatList
        data={favorites}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item: favorite }) => (
          <MainEventCard event={favorite.event} />
        )}
        contentContainerClassName="p-5 gap-5"
        ListEmptyComponent={
          <View className="h-[400] justify-center items-center">
            <Text> There is no Favorite Events </Text>
          </View>
        }
        onRefresh={refetch}
        refreshing={isRefetching}
      />
    </SafeAreaView>
  );
};

export default FavEvents;
