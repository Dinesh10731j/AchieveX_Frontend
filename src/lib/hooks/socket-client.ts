"use client";

import { io, type Socket } from "socket.io-client";

import { APP_CONFIG } from "@/lib/utils/config";

let socket: Socket | null = null;

export function getSocket(token?: string) {
  if (socket?.connected) return socket;

  socket = io(APP_CONFIG.socketUrl, {
    autoConnect: true,
    transports: ["websocket"],
    auth: token ? { token } : undefined,
  });

  return socket;
}

export function disconnectSocket() {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
}
