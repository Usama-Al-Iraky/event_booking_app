import BackButton from "@/components/reusable/backButton";
import Button from "@/components/reusable/button";
import { ControlledInput } from "@/components/reusable/inputs";
import { useRegister } from "@/hooks/use.handle.login";
import { TUser } from "@/types/user";
import { checkIsValidUsername } from "@/utils/helpFunctions";
import Entypo from "@expo/vector-icons/Entypo";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Text, View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";

const Register = () => {
  const form = useForm<TUser>();

  const { control, watch, handleSubmit } = form;
  const [usedUsername, setUsedUsername] = useState(false);
  const { doRegisterUser, isPending } = useRegister();

  const first = watch("firstName");
  const last = watch("lastName");
  const username = watch("username");

  const submit = async (data: TUser) => {
    const check = await checkIsValidUsername(username);

    if (check) {
      setUsedUsername(check);
      return;
    }

    doRegisterUser({
      ...data,
      displayName: `${first} ${last}`,
    });
  };

  return (
    <View className="px-5">
      <BackButton />
      <KeyboardAwareScrollView
        enableOnAndroid
        extraScrollHeight={20}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerClassName="gap-[90] pt-[50]"
      >
        <Text className="font-bold text-xl text-center">
          Get started with Event Booking
        </Text>
        <View className="gap-5">
          <View className="flex-row gap-5">
            <ControlledInput
              control={control}
              name="firstName"
              rules={{
                required: "First name is required",
              }}
              // label="First Name"
              // placeholder="Enter your first name"
              placeholder="First Name"
              icon={<FontAwesome6 name="user-large" size={22} />}
              containerClassName='flex-1'
            />
            <ControlledInput
              control={control}
              name="lastName"
              rules={{
                required: "Last name is required",
              }}
              // label="Last name"
              // placeholder="Enter your last name"
              placeholder="Last name"
              icon={<FontAwesome6 name="user-large" size={22} />}
              containerClassName='flex-1'
            />
          </View>

          <ControlledInput
            control={control}
            name="email"
            // label="Email"
            // placeholder="Enter your email"
            placeholder="Email"
            icon={<Entypo name="mail" size={24} />}
            autoCapitalize="none"
          />
          <ControlledInput
            control={control}
            name="username"
            rules={{
              required: "Username is required",
            }}
            error={usedUsername ? "Username already in use" : ""}
            // label="Username"
            // placeholder="Enter user name"
            placeholder="Username"
            onFocus={() => setUsedUsername(false)}
            icon={<FontAwesome6 name="user-large" size={22} />}
            autoCapitalize="none"
          />
          <ControlledInput
            control={control}
            name="password"
            rules={{
              required: "Password is required",
            }}
            // label="Password"
            // placeholder="Enter password"
            placeholder="Password"
            icon={<FontAwesome6 name="lock" size={24} />}
            autoCapitalize="none"
          />
        </View>
        <Button
          title="Register"
          onPress={handleSubmit(submit)}
          isPressed={isPending}
          className="bg-primary h-[60]"
          textClassName="text-white"
          disabledClassName="bg-secondary"
        />
      </KeyboardAwareScrollView>
    </View>
  );
};

export default Register;
