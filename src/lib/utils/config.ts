export const APP_CONFIG = {
  name: "AchieveX",
  description: "Goal and manifestation tracking platform",
  apiBaseUrl: process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:4000/api/v1",
  socketUrl: process.env.NEXT_PUBLIC_SOCKET_URL ?? "http://localhost:4000",
};
