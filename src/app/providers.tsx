"use client";

import { QueryProvider } from "@/lib/hooks/query-provider";
import { AppStartupLoader } from "@/components/shared/app-startup-loader";
import { ToastProvider } from "@/components/shared/toast-provider";
import { AuthProvider } from "@/store/auth-store";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <QueryProvider>
      <AuthProvider>
        <AppStartupLoader />
        {children}
        <ToastProvider />
      </AuthProvider>
    </QueryProvider>
  );
}
