"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

import { clearTokens, setTokens } from "@/lib/api/token-store";
import { getMeRequest } from "@/features/auth/api";
import type { User } from "@/types/user";

type AuthContextType = {
  user: User | null;
  isAuthenticated: boolean;
  isBootstrapping: boolean;
  login: (user: User, accessToken?: string, refreshToken?: string) => void;
  logout: () => void;
  hydrateSession: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isBootstrapping, setIsBootstrapping] = useState(true);

  const logout = useCallback(() => {
    clearTokens();
    setUser(null);
  }, []);

  const hydrateSession = useCallback(async () => {
    setIsBootstrapping(true);

    try {
      const me = await getMeRequest();
      setUser(me);
    } catch {
      logout();
    } finally {
      setIsBootstrapping(false);
    }
  }, [logout]);

  useEffect(() => {
    void hydrateSession();
  }, [hydrateSession]);

  useEffect(() => {
    const handleSessionExpired = () => {
      logout();
      setIsBootstrapping(false);
    };

    window.addEventListener("auth:session-expired", handleSessionExpired);

    return () => {
      window.removeEventListener("auth:session-expired", handleSessionExpired);
    };
  }, [logout]);

  const value = useMemo<AuthContextType>(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isBootstrapping,
      login: (nextUser, accessToken, refreshToken) => {
        if (accessToken) {
          setTokens(accessToken, refreshToken);
        }
        setUser(nextUser);
      },
      logout,
      hydrateSession,
    }),
    [user, isBootstrapping, logout, hydrateSession],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
}
