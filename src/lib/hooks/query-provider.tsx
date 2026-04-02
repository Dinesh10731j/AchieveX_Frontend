"use client";

import { QueryClient, QueryClientProvider, MutationCache, QueryCache } from "@tanstack/react-query";
import { useState } from "react";

import { getApiErrorMessage } from "@/lib/api/axios";
import { toast } from "@/lib/utils/toast";

export function QueryProvider({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 30 * 1000,
            refetchOnWindowFocus: false,
          },
        },
        mutationCache: new MutationCache({
          onError: (error) => {
            toast.error("Action failed", getApiErrorMessage(error));
          },
        }),
        queryCache: new QueryCache({
          onError: (error, query) => {
            if (query.state.data !== undefined) {
              return;
            }

            toast.error("Could not load data", getApiErrorMessage(error));
          },
        }),
      }),
  );

  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}
