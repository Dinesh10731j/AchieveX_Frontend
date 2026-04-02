"use client";

import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";

import { getSocket } from "@/lib/hooks/socket-client";
import { getAccessToken } from "@/lib/api/token-store";
import type { Notification } from "@/types/domain";

export function useNotificationSocket() {
  const queryClient = useQueryClient();

  useEffect(() => {
    const token = getAccessToken() ?? undefined;
    const socket = getSocket(token);

    const onNotification = (payload: Notification) => {
      queryClient.setQueryData<Notification[]>(["notifications"], (prev = []) => [payload, ...prev]);
    };

    socket.on("notification_received", onNotification);
    socket.on("goal_completed", onNotification);
    socket.on("reaction_added", onNotification);

    return () => {
      socket.off("notification_received", onNotification);
      socket.off("goal_completed", onNotification);
      socket.off("reaction_added", onNotification);
    };
  }, [queryClient]);
}
