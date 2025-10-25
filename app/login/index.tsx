import Button from "@/components/reusable/button";
import { ControlledInput } from "@/components/reusable/inputs";
import { useLogin } from "@/hooks/use.handle.login";
import { TUser } from "@/types/user";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import { Link } from "expo-router";
import React from "react";
import { useForm } from "react-hook-form";
import { Text, View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";

const LogIn = () => {
  const form = useForm<TUser>();
  const { control, handleSubmit } = form;
  const { doLogin, isLoading } = useLogin();

  return (
    <KeyboardAwareScrollView
      enableOnAndroid
      extraScrollHeight={20}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
      contentContainerClassName="gap-[100] pt-[120] px-5"
    >
      <View className="items-center gap-3">
        <Text className="font-bold text-xl">Hello Again!</Text>
        <Text className="text-gray-300 font-bold">
          Welcome Back, you`ve been missed
        </Text>
      </View>

      <View className="gap-5">
        <View className="gap-[50]">
          <ControlledInput
            control={control}
            name="username"
            rules={{
              required: "Username is required",
            }}
            // label="Username"
            // placeholder="Enter your username"
            placeholder="Username"
            icon={<FontAwesome6 name="user-large" size={24} />}
            autoCapitalize="none"
          />
          <ControlledInput
            control={control}
            name="password"
            rules={{
              required: "Password is required",
            }}
            // label="Password"
            // placeholder="Enter your password"
            placeholder="Password"
            icon={<FontAwesome6 name="lock" size={24} />}
            secureTextEntry
          />
        </View>
        <Text className="pt-4">
          You don&apos;t have an account?
          <Link href="/login/register" className="text-blue-400">
            {" "}
            Register now{" "}
          </Link>
        </Text>
      </View>
      <Button
        title="Log In"
        onPress={handleSubmit(doLogin)}
        isPressed={isLoading}
        className="bg-primary h-[60]"
        textClassName="text-white"
        disabledClassName="bg-secondary"
      />
    </KeyboardAwareScrollView>
  );
};

export default LogIn;
