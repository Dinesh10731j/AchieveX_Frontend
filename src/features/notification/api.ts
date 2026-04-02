import { api } from "@/lib/api/axios";
import type { ApiListResponse, ApiResponse } from "@/types/api";
import type { Notification, NotificationPreferences } from "@/types/domain";

export async function getNotifications() {
  const { data } = await api.get<ApiListResponse<Notification>>("/notifications");
  return data.data;
}

export async function markNotificationRead(id: string) {
  const { data } = await api.patch<ApiResponse<Notification>>(`/notifications/${id}/read`);
  return data.data;
}

export async function getNotificationPreferences() {
  const { data } = await api.get<ApiResponse<NotificationPreferences>>("/notifications/preferences/me");
  return data.data;
}

export async function updateNotificationPreference(payload: NotificationPreferences) {
  const { data } = await api.patch<ApiResponse<NotificationPreferences>>("/notifications/preferences/me", payload);
  return data.data;
}
