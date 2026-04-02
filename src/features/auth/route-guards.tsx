"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

import { useAuth } from "@/store/auth-store";

function FullPageLoader() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <p className="text-sm text-text-dim">Checking your session...</p>
    </main>
  );
}

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const auth = useAuth();

  useEffect(() => {
    if (auth.isBootstrapping) return;
    if (auth.isAuthenticated) return;

    const next = pathname ? `?next=${encodeURIComponent(pathname)}` : "";
    router.replace(`/login${next}`);
  }, [auth.isBootstrapping, auth.isAuthenticated, router, pathname]);

  if (auth.isBootstrapping) {
    return <FullPageLoader />;
  }

  if (!auth.isAuthenticated) {
    return <FullPageLoader />;
  }

  return <>{children}</>;
}

export function GuestRoute({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const auth = useAuth();

  useEffect(() => {
    if (auth.isBootstrapping) return;
    if (!auth.isAuthenticated) return;

    router.replace("/dashboard");
  }, [auth.isBootstrapping, auth.isAuthenticated, router]);

  if (auth.isBootstrapping) {
    return <FullPageLoader />;
  }

  if (auth.isAuthenticated) {
    return <FullPageLoader />;
  }

  return <>{children}</>;
}
