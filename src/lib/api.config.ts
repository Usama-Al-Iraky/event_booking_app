import { buildQueryStringRaw } from "@/utils/helpFunctions";
// eslint-disable-next-line import/no-unresolved
import { url } from "@env";

console.log('url', url)
export const apiClient = async (
  endpoint: string,
  options: RequestInit = {}
) => {
  const res = await fetch(`${url}${endpoint}`, {
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    ...options,
  });

  if (!res.ok) {
    throw new Error(`API error: ${res.status}`);
  }

  return res.json();
};

export const get = (endpoint: string, params?: any) => {
  return apiClient(buildQueryStringRaw(endpoint, params));
};

export const post = (endpoint: string, payload: any) => {
  return apiClient(endpoint, { method: "POST", body: JSON.stringify(payload) });
};
export const put = (endpoint: string, payload: any) => {
  return apiClient(endpoint, { method: "PUT", body: JSON.stringify(payload) });
};
export const apiDelete = (endpoint: string) => {
  return apiClient(endpoint, { method: "DELETE" });
};
