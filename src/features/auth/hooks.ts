"use client";

import { useMutation, useQuery } from "@tanstack/react-query";

import { getApiErrorMessage } from "@/lib/api/axios";
import { useAuth } from "@/store/auth-store";
import { getMeRequest, loginRequest, logoutRequest, registerRequest } from "@/features/auth/api";
import type { LoginValues, RegisterValues } from "@/lib/validators/auth";

export function useLogin() {
  const auth = useAuth();

  return useMutation({
    mutationFn: (values: LoginValues) => loginRequest(values),
    onSuccess: (payload) => {
      if (payload?.user) {
        auth.login(payload.user, payload.tokens?.accessToken, payload.tokens?.refreshToken);
        return;
      }

      void auth.hydrateSession();
    },
    meta: { errorMessage: getApiErrorMessage },
  });
}

export function useRegister() {
  const auth = useAuth();

  return useMutation({
    mutationFn: (values: RegisterValues) => registerRequest(values),
    onSuccess: (payload) => {
      if (payload?.user) {
        auth.login(payload.user, payload.tokens?.accessToken, payload.tokens?.refreshToken);
        return;
      }

      void auth.hydrateSession();
    },
    meta: { errorMessage: getApiErrorMessage },
  });
}

export function useLogout() {
  const auth = useAuth();

  return useMutation({
    mutationFn: logoutRequest,
    onSettled: () => {
      auth.logout();
    },
    meta: { errorMessage: getApiErrorMessage },
  });
}

export function useMe() {
  return useQuery({
    queryKey: ["me"],
    queryFn: getMeRequest,
  });
}
