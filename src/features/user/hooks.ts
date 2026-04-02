"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { addBookmark, followUser, getBookmarks, getFollowers, getFollowing, getUserProfile, removeBookmark, unfollowUser } from "@/features/user/api";

export function useUserProfile(userId: string) {
  return useQuery({
    queryKey: ["profile", userId],
    queryFn: () => getUserProfile(userId),
    enabled: Boolean(userId),
  });
}

export function useFollowers(userId: string) {
  return useQuery({
    queryKey: ["profile", userId, "followers"],
    queryFn: () => getFollowers(userId),
    enabled: Boolean(userId),
  });
}

export function useFollowing(userId: string) {
  return useQuery({
    queryKey: ["profile", userId, "following"],
    queryFn: () => getFollowing(userId),
    enabled: Boolean(userId),
  });
}

export function useFollowUser(userId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (isFollowing: boolean) => (isFollowing ? unfollowUser(userId) : followUser(userId)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["profile", userId] });
      queryClient.invalidateQueries({ queryKey: ["profile", userId, "followers"] });
      queryClient.invalidateQueries({ queryKey: ["profile", userId, "following"] });
    },
  });
}

export function useBookmarks() {
  return useQuery({
    queryKey: ["bookmarks"],
    queryFn: getBookmarks,
  });
}

export function useBookmarkManifestation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ manifestationId, bookmarked }: { manifestationId: string; bookmarked: boolean }) =>
      bookmarked ? removeBookmark(manifestationId) : addBookmark(manifestationId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bookmarks"] });
      queryClient.invalidateQueries({ queryKey: ["manifestations"] });
    },
  });
}
