import { endpoints } from "@/constants/endpoints";
import { useProvider } from "@/context/provider";
import { get, post, put } from "@/lib/api.config";
import { TUser } from "@/types/user";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import { useState } from "react";
import Toast from "react-native-toast-message";

// Register new user
export const useRegister = () => {
  const { replace } = useRouter();
  const mutation = useMutation({
    mutationFn: (query: any) => post(endpoints.users.create, query),
    onSuccess: () => {
      Toast.show({
        type: "success",
        text1: "User created successfully",
      });
      replace("/login");
    },
  });

  const { mutate } = mutation;
  return { doRegisterUser: mutate, ...mutation };
};

// Handle Log in by getting user which match the data because there is no actual authentication in mockapi.io
export const useLogin = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { setLoggedIn, setLoggedInUserId } = useProvider();
  const { replace } = useRouter();
  const doLogin = async (data: TUser) => {
    try {
      setIsLoading(true);
      const user = await get(endpoints.users.list, data);
      if (user.length) {
        setLoggedIn(true);
        setLoggedInUserId(user[0].id);
        Toast.show({
          type: "success",
          text1: "Welcome Back",
        });
        replace("/(tabs)");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };
  return {
    doLogin,
    isLoading,
  };
};
export const useGetLoggedInUserDetails = () => {
  const { loggedInUserId: id } = useProvider();
  const query = useQuery({
    queryKey: ["userDetails", id],
    queryFn: () => get(endpoints.users.show(id)) as Promise<TUser>,
  });

  return query;
};

export const useUpdateUser = () => {
  const { loggedInUserId: id } = useProvider();
  const { back } = useRouter();
  const client = useQueryClient();
  const mutation = useMutation({
    mutationFn: (query: any) => put(endpoints.users.update(id), query),
    onSuccess: () => {
      Toast.show({
        type: "success",
        text1: "User updated successfully",
      });
      client.invalidateQueries({
        queryKey: ["userDetails"],
      });
      back();
    },
  });

  const { mutate } = mutation;
  return { doUpdateUser: mutate, ...mutation };
};

export const useLogout = () => {
  const { setLoggedIn, setLoggedInUserId } = useProvider();
  const { replace } = useRouter();
  const doLogout = () => {
    setLoggedIn(false);
    setLoggedInUserId("");
    replace("/login");
  };
  return { doLogout };
};
