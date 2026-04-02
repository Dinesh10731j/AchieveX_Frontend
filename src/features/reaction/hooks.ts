"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { addReaction, getCommentReactions, getReactions, removeReaction, type ReactionEntityType } from "@/features/reaction/api";
import type { ReactionState, ReactionType } from "@/types/domain";

export function useToggleReaction(entityType: ReactionEntityType, entityId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ type, reacted }: { type: ReactionType; reacted: boolean }) => {
      if (reacted) {
        return removeReaction(entityType, entityId, type);
      }
      return addReaction(entityType, entityId, type);
    },
    onMutate: async (payload) => {
      await queryClient.cancelQueries({ queryKey: [entityType === "comment" ? "commentReactions" : "reactions", entityId] });
      const previousReactions = queryClient.getQueryData<ReactionState[]>([entityType === "comment" ? "commentReactions" : "reactions", entityId]);

      if (previousReactions) {
        queryClient.setQueryData<ReactionState[]>([entityType === "comment" ? "commentReactions" : "reactions", entityId],
          previousReactions.map((reaction) =>
            reaction.type === payload.type
              ? { ...reaction, reacted: !payload.reacted, count: reaction.count + (payload.reacted ? -1 : 1) }
              : reaction,
          ),
        );
      }

      return { previousReactions };
    },
    onError: (_err, _payload, context) => {
      if (context?.previousReactions) {
        queryClient.setQueryData([entityType === "comment" ? "commentReactions" : "reactions", entityId], context.previousReactions);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: [entityType === "comment" ? "commentReactions" : "reactions", entityId] });
      if (entityType === "manifestation") {
        queryClient.invalidateQueries({ queryKey: ["manifestations", entityId] });
      }
    },
  });
}

export function useCommentReactions(commentId: string) {
  return useQuery({
    queryKey: ["commentReactions", commentId],
    queryFn: () => getCommentReactions(commentId),
    enabled: Boolean(commentId),
  });
}

export function useReactions(manifestationId: string) {
  return useQuery({
    queryKey: ["reactions", manifestationId],
    queryFn: () => getReactions(manifestationId),
    enabled: Boolean(manifestationId),
  });
}
