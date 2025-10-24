export const endpoints = {
  users: {
    list: "/api/v1/users",
    show: (id: string) => `/api/v1/users/${id}`,
    create: "/api/v1/users",
    update: (id: string) => `/api/v1/users/${id}`,
  },
  events: {
    list: "/api/v1/events",
    show: (id: string) => `/api/v1/events/${id}`,
    create: "/api/v1/events",
    update: (id: string) => `/api/v1/events/${id}`,
  },
};
