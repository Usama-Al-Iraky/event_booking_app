import { endpoints } from "@/constants/endpoints";
import { useProvider } from "@/context/provider";
import { apiDelete, get, post } from "@/lib/api.config";
import { TEvent } from "@/types/event";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useGetEventsList = (params?: any) => {
  const { data: favIds } = useGetUserFavEventsIds();
  const { data: userEventsIds } = useGetUserEventsIds();

  const query = useQuery({
    queryKey: ["events", params, favIds, userEventsIds],
    queryFn: () => get(endpoints.events.list, params) as Promise<TEvent[]>,
    select: (events) => {
      const withFavorites = events.map((event) => ({
        ...event,
        fave: !!favIds?.some((fav) => fav.eventId === event.id),
      }));

      const withUserEvents = withFavorites.map((event) => ({
        ...event,
        forThisUser: !!userEventsIds?.some((ue) => ue.eventId === event.id),
      }));

      return withUserEvents;
    },
  });

  return query;
};

export const useGetEventDetails = (id: string, params?: any) => {
  const { data: favIds } = useGetUserFavEventsIds();
  const { data: userEventsIds } = useGetUserEventsIds();
  const query = useQuery({
    queryKey: ["eventDetails", id, params],
    queryFn: () => get(endpoints.events.show(id), params) as Promise<TEvent>,
    select: (event) => {
      const withFavorites = {
        ...event,
        fav: !!favIds?.some((fav) => fav.eventId === event.id),
      };

      const withUserEvents = {
        ...withFavorites,
        forThisUser: !!userEventsIds?.some((ue) => ue.eventId === event.id),
      };

      return withUserEvents;
    },
  });
  return query;
};

// user Events
export const useGetUserEventsIds = (params?: any) => {
  const { loggedInUserId: id } = useProvider();
  const query = useQuery({
    queryKey: ["userEventsIds", id, params],
    queryFn: () =>
      get(endpoints.registeredEvents.ids(id), params) as Promise<
        { id: string; userId: string; eventId: string }[]
      >,
  });
  return query;
};

export const useGetUserEvents = (params?: any) => {
  const { data: favIds } = useGetUserFavEventsIds();
  const { data: userEventsIds } = useGetUserEventsIds();

  const { loggedInUserId: id } = useProvider();
  const query = useQuery({
    queryKey: ["userEvents", id, params],
    queryFn: () =>
      get(endpoints.registeredEvents.populate(id), params) as Promise<
        { id: string; userId: string; eventId: string; event: TEvent }[]
      >,
    select: (events) => {
      const withFavorites = events.map((event) => ({
        ...event,
        event: {
          ...event.event,
          fave: !!favIds?.some((fav) => fav.eventId === event.event.id),
        },
      }));

      const withUserEvents = withFavorites.map((favEvent) => ({
        ...favEvent,
        event: {
          ...favEvent.event,
          forThisUser: !!userEventsIds?.some(
            (ue) => ue.eventId === favEvent.event.id
          ),
        },
      }));

      return withUserEvents;
    },
  });
  return query;
};

export const useHandleUserEvents = () => {
  const client = useQueryClient();
  const { loggedInUserId: userId } = useProvider();

  const mutationAdd = useMutation({
    mutationFn: async (eventId: string) => {
      return post(endpoints.registeredEvents.list, { userId, eventId });
    },
    onSuccess: invalidateAll,
  });

  const mutationRemove = useMutation({
    mutationFn: async (eventId: string) => {
      const res = await get(endpoints.registeredEvents.list, {
        userId,
        eventId,
      });
      if (!res || res.length === 0) {
        throw new Error("Favorite not found");
      }
      const event = res[0].id;

      return apiDelete(endpoints.registeredEvents.delete(event));
    },
    onSuccess: invalidateAll,
    onError: (err) => console.log("Delete Error:", err),
  });

  function invalidateAll() {
    client.invalidateQueries({ queryKey: ["eventDetails"] });
    client.invalidateQueries({ queryKey: ["userEventsIds"] });
    client.invalidateQueries({ queryKey: ["userEvents"] });
    client.invalidateQueries({ queryKey: ["userFavEventsIds"] });
    client.invalidateQueries({ queryKey: ["userFavEvents"] });
  }

  return {
    doAddEventToUser: mutationAdd.mutate,
    doRemoveFromUser: mutationRemove.mutate,
  };
};

// favorites
export const useGetUserFavEventsIds = (params?: any) => {
  const { loggedInUserId: id } = useProvider();
  const query = useQuery({
    queryKey: ["userFavEventsIds", id, params],
    queryFn: () =>
      get(endpoints.favorites.ids(id), params) as Promise<
        { id: string; userId: string; eventId: string }[]
      >,
  });
  return query;
};
export const useGetUserFavEvents = (params?: any) => {
  const { data: favIds } = useGetUserFavEventsIds();
  const { data: userEventsIds } = useGetUserEventsIds();

  const { loggedInUserId: id } = useProvider();
  const query = useQuery({
    queryKey: ["userFavEvents", id, params],
    queryFn: () =>
      get(endpoints.favorites.populate(id), params) as Promise<
        { id: string; userId: string; eventId: string; event: TEvent }[]
      >,
    select: (events) => {
      const withFavorites = events.map((event) => ({
        ...event,
        event: {
          ...event.event,
          fave: !!favIds?.some((fav) => fav.eventId === event.event.id),
        },
      }));

      const withUserEvents = withFavorites.map((favEvent) => ({
        ...favEvent,
        event: {
          ...favEvent.event,
          forThisUser: !!userEventsIds?.some(
            (ue) => ue.eventId === favEvent.event.id
          ),
        },
      }));

      return withUserEvents;
    },
  });
  return query;
};

export const useHandleEventFav = () => {
  const client = useQueryClient();
  const { loggedInUserId: userId } = useProvider();

  const mutationAdd = useMutation({
    mutationFn: async (eventId: string) => {
      return post(endpoints.favorites.list, { userId, eventId });
    },
    onSuccess: invalidateAll,
  });

  const mutationRemove = useMutation({
    mutationFn: async (eventId: string) => {
      const res = await get(endpoints.favorites.list, { userId, eventId });
      if (!res || res.length === 0) {
        throw new Error("Favorite not found");
      }
      const favoriteId = res[0].id;

      return apiDelete(endpoints.favorites.delete(favoriteId));
    },
    onSuccess: invalidateAll,
    onError: (err) => console.log("Delete Error:", err),
  });

  function invalidateAll() {
    client.invalidateQueries({ queryKey: ["eventDetails"] });
    client.invalidateQueries({ queryKey: ["userFavEventsIds"] });
    client.invalidateQueries({ queryKey: ["userFavEvents"] });
    client.invalidateQueries({ queryKey: ["userEventsIds"] });
    client.invalidateQueries({ queryKey: ["userEvents"] });
  }

  return {
    doAddEventToFav: mutationAdd.mutate,
    doRemoveFromFav: mutationRemove.mutate,
  };
};
