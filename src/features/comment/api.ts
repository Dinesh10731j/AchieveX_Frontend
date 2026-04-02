import { api } from "@/lib/api/axios";
import type { ApiListResponse, ApiResponse } from "@/types/api";
import type { Comment } from "@/types/domain";

type CommentListParams = {
  manifestationId: string;
  page?: number;
  limit?: number;
};

export async function getComments(params: CommentListParams) {
  const { data } = await api.get<ApiListResponse<Comment>>("/comments", {
    params,
  });

  return data;
}

export async function createComment(payload: { manifestationId: string; content: string; parentId?: string }) {
  const { data } = await api.post<ApiResponse<Comment>>("/comments", payload);
  return data.data;
}

export async function deleteComment(commentId: string) {
  await api.delete(`/comments/${commentId}`);
}
