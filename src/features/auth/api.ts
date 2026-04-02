import { api } from "@/lib/api/axios";
import type { ApiResponse } from "@/types/api";
import type { User, AuthTokens } from "@/types/user";
import type { LoginValues, RegisterValues } from "@/lib/validators/auth";

type AuthPayload = {
  user?: User;
  tokens?: AuthTokens;
};

type MeResponse = ApiResponse<User> | User;

function isUser(value: unknown): value is User {
  return Boolean(value) && typeof value === "object" && "id" in (value as Record<string, unknown>);
}

export async function loginRequest(payload: LoginValues) {
  const { data } = await api.post<ApiResponse<AuthPayload> | { data?: AuthPayload }>("/auth/login", payload, {
    timeout: 30000,
  });

  return data?.data;
}

export async function registerRequest(payload: RegisterValues) {
  const { data } = await api.post<ApiResponse<AuthPayload> | { data?: AuthPayload }>("/auth/register", payload, {
    timeout: 30000,
  });

  return data?.data;
}

export async function refreshRequest(refreshToken?: string) {
  const { data } = await api.post<ApiResponse<AuthTokens> | AuthTokens>("/auth/refresh", refreshToken ? { refreshToken } : undefined);

  if ("data" in data) {
    return data.data;
  }

  return data;
}

export async function logoutRequest() {
  await api.post("/auth/logout");
}

export async function getMeRequest() {
  const response = await api.get<MeResponse>("/users/me", {
    headers: {
      "Cache-Control": "no-cache, no-store, must-revalidate",
      Pragma: "no-cache",
      Expires: "0",
    },
    params: {
      _t: Date.now(),
    },
  });

  const payload = response.data;
  const user = isUser(payload) ? payload : isUser((payload as ApiResponse<User>)?.data) ? (payload as ApiResponse<User>).data : null;

  if (!user) {
    throw new Error("Invalid /users/me response payload");
  }

  return user;
}
