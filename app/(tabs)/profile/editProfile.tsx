import BackButton from "@/components/reusable/backButton";
import Button from "@/components/reusable/button";
import { ControlledInput } from "@/components/reusable/inputs";
import Loading from "@/components/reusable/loading";
import {
  useGetLoggedInUserDetails,
  useUpdateUser,
} from "@/hooks/use.handle.login";
import { TUser } from "@/types/user";
import { checkIsValidUsername } from "@/utils/helpFunctions";
import Entypo from "@expo/vector-icons/Entypo";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Text, View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { SafeAreaView } from "react-native-safe-area-context";

const EditProfile = () => {
  const { data: user, isLoading } = useGetLoggedInUserDetails();
  const form = useForm<TUser>();

  const { control, watch, handleSubmit, setValue } = form;
  const [usedUsername, setUsedUsername] = useState(false);
  const { doUpdateUser, isPending } = useUpdateUser();
  const first = watch("firstName");
  const last = watch("lastName");
  const username = watch("username");
  const email = watch("email");
  const password = watch("password");
  useEffect(() => {
    if (!first) setValue("firstName", user?.firstName || "");
    if (!last) setValue("lastName", user?.lastName || "");
    if (!username) setValue("username", user?.username || "");
    if (!email) setValue("email", user?.email || "");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const submit = async (data: TUser) => {
    const check = await checkIsValidUsername(username);

    if (username !== user?.username && check) {
      setUsedUsername(check);
      return;
    }

    doUpdateUser({
      ...data,
      password: password ? password : user?.password,
      displayName: `${first} ${last}`,
    });
  };

  if (isLoading) return <Loading />;
  return (
    <SafeAreaView className="flex-1 p-5">
      <BackButton />
      <KeyboardAwareScrollView
        enableOnAndroid
        extraScrollHeight={20}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerClassName="gap-[90] pt-[50]"
      >
        <Text className="font-bold text-xl text-center">Edit your profile</Text>
        <View className="gap-5">
          <View className="flex-row gap-5">
            <ControlledInput
              control={control}
              name="firstName"
              value={user?.firstName}
              placeholder="First Name"
              icon={<FontAwesome6 name="user-large" size={22} />}
              containerClassName="flex-1"
            />
            <ControlledInput
              control={control}
              name="lastName"
              value={user?.lastName}
              placeholder="Last name"
              icon={<FontAwesome6 name="user-large" size={22} />}
              containerClassName="flex-1"
            />
          </View>

          <ControlledInput
            control={control}
            name="email"
            value={user?.email}
            placeholder="Email"
            icon={<Entypo name="mail" size={24} />}
            autoCapitalize="none"
          />
          <ControlledInput
            control={control}
            name="username"
            error={usedUsername ? "Username already in use" : ""}
            value={user?.username}
            placeholder="Username"
            onFocus={() => setUsedUsername(false)}
            icon={<FontAwesome6 name="user-large" size={22} />}
            autoCapitalize="none"
          />
          <ControlledInput
            control={control}
            name="password"
            placeholder="Password"
            icon={<FontAwesome6 name="lock" size={24} />}
            autoCapitalize="none"
          />
        </View>
        <Button
          title="Submit"
          onPress={handleSubmit(submit)}
          isPressed={isPending}
          className="bg-primary h-[60]"
          textClassName="text-white"
          disabledClassName="bg-secondary"
        />
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};

export default EditProfile;
