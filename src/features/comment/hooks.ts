"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { createComment, deleteComment, getComments } from "@/features/comment/api";
import type { Comment } from "@/types/domain";

export type NormalizedComments = {
  byId: Record<string, Comment>;
  rootIds: string[];
  repliesMap: Record<string, string[]>;
  total: number;
  page: number;
  limit: number;
};

function normalizeComments(comments: Comment[], page: number, limit: number): NormalizedComments {
  const byId: Record<string, Comment> = {};
  const repliesMap: Record<string, string[]> = {};

  comments.forEach((comment) => {
    byId[comment.id] = {
      ...comment,
      content: comment.content ?? "",
      userName: comment.userName ?? "Unknown User",
      replies: comment.replies ?? [],
    };
    repliesMap[comment.id] = [];
  });

  const rootIds: string[] = [];

  comments.forEach((comment) => {
    if (comment.parentId && byId[comment.parentId]) {
      repliesMap[comment.parentId].push(comment.id);
    } else {
      rootIds.push(comment.id);
    }
  });

  return { byId, rootIds, repliesMap, total: comments.length, page, limit };
}

export function useComments(manifestationId: string, page = 1, limit = 20) {
  return useQuery({
    queryKey: ["comments", manifestationId, page, limit],
    queryFn: async () => {
      const comments = await getComments({ manifestationId, page, limit });
      return normalizeComments(comments.data, page, limit);
    },
    enabled: Boolean(manifestationId),
  });
}

export function useCreateComment(manifestationId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ content, parentId }: { content: string; parentId?: string }) =>
      createComment({ manifestationId, content, parentId }),
    onMutate: async (newComment) => {
      await queryClient.cancelQueries({ queryKey: ["comments", manifestationId] });

      const previous = queryClient.getQueryData<NormalizedComments>(["comments", manifestationId, 1, 20]);

      if (previous) {
        const tempId = `temp-${Date.now()}`;
        const optimisticComment: Comment = {
          id: tempId,
          content: newComment.content,
          createdAt: new Date().toISOString(),
          userId: "unknown",
          userName: "You",
          parentId: newComment.parentId,
          reactions: [],
        };

        queryClient.setQueryData<NormalizedComments>(["comments", manifestationId, 1, 20], {
          ...previous,
          byId: { ...previous.byId, [tempId]: optimisticComment },
          rootIds: newComment.parentId ? previous.rootIds : [tempId, ...previous.rootIds],
          repliesMap: {
            ...previous.repliesMap,
            [tempId]: [],
            ...(newComment.parentId
              ? {
                  [newComment.parentId]: [...(previous.repliesMap[newComment.parentId] ?? []), tempId],
                }
              : {}),
          },
          total: previous.total + 1,
        });
      }

      return { previous };
    },
    onError: (_err, _newComment, context) => {
      if (context?.previous) {
        queryClient.setQueryData(["comments", manifestationId, 1, 20], context.previous);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["comments", manifestationId] });
    },
  });
}

export function useDeleteComment(manifestationId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (commentId: string) => deleteComment(commentId),
    onMutate: async (commentId: string) => {
      await queryClient.cancelQueries({ queryKey: ["comments", manifestationId] });
      const previous = queryClient.getQueryData<NormalizedComments>(["comments", manifestationId, 1, 20]);

      if (previous && previous.byId[commentId]) {
        queryClient.setQueryData<NormalizedComments>(["comments", manifestationId, 1, 20], {
          ...previous,
          byId: {
            ...previous.byId,
            [commentId]: {
              ...previous.byId[commentId],
              content: "This comment was deleted",
              deletedAt: new Date().toISOString(),
            },
          },
        });
      }

      return { previous };
    },
    onError: (_err, _commentId, context) => {
      if (context?.previous) {
        queryClient.setQueryData(["comments", manifestationId, 1, 20], context.previous);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["comments", manifestationId] });
      queryClient.invalidateQueries({ queryKey: ["manifestations", manifestationId] });
    },
  });
}
