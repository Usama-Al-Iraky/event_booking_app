export const endpoints = {
  users: {
    list: "/api/v1/users",
    show: (id: number) => `/api/v1/users/${id}`,
    create: "/api/v1/users",
    update: (id: string) => `/api/v1/users/${id}`,
  },
};
