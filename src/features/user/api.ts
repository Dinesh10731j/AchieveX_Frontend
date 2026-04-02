import { api } from "@/lib/api/axios";
import type { ApiListResponse, ApiResponse } from "@/types/api";
import type { Manifestation } from "@/types/domain";
import type { User } from "@/types/user";

export async function getUserProfile(userId: string) {
  const { data } = await api.get<ApiResponse<User>>(`/users/${userId}`);
  return data.data;
}

export async function followUser(userId: string) {
  const { data } = await api.post<ApiResponse<{ following: boolean }>>(`/users/${userId}/follow`);
  return data.data;
}

export async function unfollowUser(userId: string) {
  const { data } = await api.delete<ApiResponse<{ following: boolean }>>(`/users/${userId}/follow`);
  return data.data;
}

export async function getFollowers(userId: string) {
  const { data } = await api.get<ApiListResponse<User>>(`/users/${userId}/followers`);
  return data.data;
}

export async function getFollowing(userId: string) {
  const { data } = await api.get<ApiListResponse<User>>(`/users/${userId}/following`);
  return data.data;
}

export async function addBookmark(manifestationId: string) {
  const { data } = await api.post<ApiResponse<{ bookmarked: boolean }>>(`/users/bookmarks/${manifestationId}`);
  return data.data;
}

export async function removeBookmark(manifestationId: string) {
  const { data } = await api.delete<ApiResponse<{ bookmarked: boolean }>>(`/users/bookmarks/${manifestationId}`);
  return data.data;
}

export async function getBookmarks() {
  const { data } = await api.get<ApiListResponse<Manifestation>>("/users/bookmarks/me");
  return data.data;
}
