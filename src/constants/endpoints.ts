export const endpoints = {
  users: {
    list: "/users",
    show: (id: string) => `/users/${id}`,
    create: "/users",
    update: (id: string) => `/users/${id}`,
  },
  events: {
    list: "/events",
    show: (id: string) => `/events/${id}`,
    create: "/events",
    update: (id: string) => `/events/${id}`,
  },
  favorites: {
    list: "/favorites",
    ids: (userId: string) => `/favorites?userId=${userId}`,
    populate: (userId: string) => `/favorites?userId=${userId}&_expand=event`,
    delete: (id: string) => `/favorites/${id}`,
  },
  registeredEvents: {
    list: "/registeredEvents",
    ids: (userId: string) => `/registeredEvents?userId=${userId}`,
    populate: (userId: string) =>
      `/registeredEvents?userId=${userId}&_expand=event`,
    delete: (id: string) => `/registeredEvents/${id}`,
  },
};
