import ProfileItemComponent from "@/components/profile/profileItemComponent";
import { useGetLoggedInUserDetails, useLogout } from "@/hooks/use.handle.login";
import Feather from "@expo/vector-icons/Feather";
import { Link, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React from "react";
import { Image, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Profile = () => {
  const { doLogout } = useLogout();
  const { push } = useRouter();
  const { data: user } = useGetLoggedInUserDetails();
  
  return (
    <SafeAreaView className="flex-1">
      <StatusBar animated style="dark" />
      <View className="flex-1 p-5 gap-5">

        {/* image and user name and edit btn */}
        <View className="items-center gap-5 mb-5">
          <View className="bg-gray-200 w-[150] aspect-square rounded-full overflow-hidden">
            <Image
              className="w-[100%] h-[100%]"
              source={{
                uri: user?.image,
              }}
            />
          </View>

          <View>
            <Text className="text-xl font-bold"> {user?.displayName} </Text>
          </View>

          <Link
            href="/(tabs)/profile/editProfile"
            className="bg-secondary/20 px-4 py-2 text-primary font-[600] rounded-xl"
          >
            Edit
          </Link>
        </View>

        <ProfileItemComponent
          mainText="My Events"
          className="bg-primary"
          mainTextClassName="text-white"
          onPress={() => push("/(tabs)/profile/registeredEvents")}
          rightSide={<Feather name="chevron-right" size={24} color="white" />}
        />

        <ProfileItemComponent
          mainText="Favorite Events"
          className="bg-primary"
          mainTextClassName="text-white"
          onPress={() => push("/(tabs)/profile/favEvents")}
          rightSide={<Feather name="chevron-right" size={24} color="white" />}
        />

        <ProfileItemComponent
          mainText="Log Out"
          className="bg-white"
          mainTextClassName="text-red-500"
          onPress={doLogout}
          rightSide={<Feather name="log-out" size={24} color="#ef4444" />}
        />
      </View>
    </SafeAreaView>
  );
};

export default Profile;
