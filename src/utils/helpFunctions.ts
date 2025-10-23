import { endpoints } from "@/constants/endpoints";
import { get } from "@/lib/api.config";

export function buildQueryStringRaw(
  endpoint: string,
  params?: Record<string, any>
): string {
  if (params) {
    const query = Object.entries(params)
      .map(([key, value]) => {
        if (typeof value === "object") {
          return `${key}=${JSON.stringify(value)}`;
        }
        return `${key}=${value}`;
      })
      .join("&");

    return `${endpoint}?${query.replace(/true/g, "True").replace(/false/g, "False")}`;
  } else return endpoint;
}
export const checkIsValidUsername = async (username: string) => {
  try {
    const user = await get(endpoints.users.list, { username });
    if (user.length) {
      return true;
    } else {
      return false;
    }
  } catch (err) {
    console.error(err);
  }
};
