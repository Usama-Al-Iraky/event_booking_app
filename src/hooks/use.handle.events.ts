import { endpoints } from "@/constants/endpoints";
import { get } from "@/lib/api.config";
import { TEvent } from "@/types/event";
import { useQuery } from "@tanstack/react-query";

export const useGetEventsList = (params?: any) => {
  const query = useQuery({
    queryKey: ["events", params],
    queryFn: () => get(endpoints.events.list, params) as Promise<TEvent[]>,
  });
  return query;
};

export const useGetEventDetails = (id: string, params?: any) => {
  const query = useQuery({
    queryKey: ["eventDetails", id, params],
    queryFn: () => get(endpoints.events.show(id), params) as Promise<TEvent>,
  });
  return query;
};
