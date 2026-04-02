import { api } from "@/lib/api/axios";
import type { ApiListResponse, ApiResponse } from "@/types/api";
import type { ReactionState, ReactionType } from "@/types/domain";

export type ReactionEntityType = "manifestation" | "comment";

export async function getReactions(manifestationId: string) {
  const { data } = await api.get<ApiListResponse<ReactionState>>("/reactions", {
    params: { manifestationId },
  });
  return data.data;
}

export async function getCommentReactions(commentId: string) {
  const { data } = await api.get<ApiListResponse<ReactionState>>("/reactions", {
    params: { commentId },
  });
  return data.data;
}

export async function addReaction(entityType: ReactionEntityType, entityId: string, type: ReactionType) {
  const { data } = await api.post<ApiResponse<ReactionState[]>>("/reactions", {
    entityType,
    entityId,
    type,
  });
  return data.data;
}

export async function removeReaction(entityType: ReactionEntityType, entityId: string, type: ReactionType) {
  const { data } = await api.delete<ApiResponse<ReactionState[]>>("/reactions", {
    data: {
      entityType,
      entityId,
      type,
    },
  });
  return data.data;
}
