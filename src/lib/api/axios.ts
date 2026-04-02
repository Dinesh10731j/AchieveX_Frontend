import axios, { type AxiosError, type InternalAxiosRequestConfig } from "axios";

import { APP_CONFIG } from "@/lib/utils/config";
import { clearTokens, getAccessToken, getRefreshToken, setTokens } from "@/lib/api/token-store";
import type { ApiResponse } from "@/types/api";

type FailedRequest = {
  resolve: (value: string | null) => void;
  reject: (reason?: unknown) => void;
};

type RefreshResponse = {
  accessToken?: string;
  refreshToken?: string;
};

export const api = axios.create({
  baseURL: APP_CONFIG.apiBaseUrl,
  withCredentials: true,
  timeout: 30000,
});

let isRefreshing = false;
let requestQueue: FailedRequest[] = [];

function emitSessionExpired() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("auth:session-expired"));
  }
}

function resolveQueue(error: unknown, token: string | null = null) {
  requestQueue.forEach((request) => {
    if (error) {
      request.reject(error);
      return;
    }

    request.resolve(token);
  });
  requestQueue = [];
}

function extractRefreshPayload(data: RefreshResponse | ApiResponse<RefreshResponse>) {
  if ("data" in data) {
    return data.data;
  }

  return data;
}

async function refreshAccessToken() {
  const refreshToken = getRefreshToken();
  const payload = refreshToken ? { refreshToken } : undefined;

  const response = await axios.post<RefreshResponse | ApiResponse<RefreshResponse>>(
    `${APP_CONFIG.apiBaseUrl}/auth/refresh`,
    payload,
    { withCredentials: true, timeout: 30000 },
  );

  const tokens = extractRefreshPayload(response.data);

  if (tokens.accessToken) {
    setTokens(tokens.accessToken, tokens.refreshToken);
    return tokens.accessToken;
  }

  return null;
}

api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const accessToken = getAccessToken();

  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError<{ message?: string }>) => {
    const originalRequest = error.config as (InternalAxiosRequestConfig & { _retry?: boolean }) | undefined;

    if (!originalRequest) {
      return Promise.reject(error);
    }

    if (error.response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          requestQueue.push({
            resolve: (token: string | null) => {
              if (token) {
                originalRequest.headers.Authorization = `Bearer ${token}`;
              }
              resolve(api(originalRequest));
            },
            reject,
          });
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const token = await refreshAccessToken();
        resolveQueue(null, token);

        if (token) {
          originalRequest.headers.Authorization = `Bearer ${token}`;
        }

        return api(originalRequest);
      } catch (refreshError) {
        resolveQueue(refreshError, null);
        clearTokens();
        emitSessionExpired();
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    if (error.response?.status === 401) {
      clearTokens();
      emitSessionExpired();
    }

    return Promise.reject(error);
  },
);

export function getApiErrorMessage(error: unknown) {
  if (axios.isAxiosError(error)) {
    return error.response?.data?.message ?? "Unexpected API error";
  }

  return "Unexpected error";
}
