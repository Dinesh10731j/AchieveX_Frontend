"use client";

import { useEffect, useRef, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/shared/empty-state";
import { CommentInput } from "@/features/manifestation/comment-input";
import { CommentItem } from "@/features/manifestation/comment-item";
import { useComments, useCreateComment, useDeleteComment } from "@/features/comment/hooks";
import { useAuth } from "@/store/auth-store";
import { useManifestationSocket } from "@/features/manifestation/use-manifestation-socket";
import type { Comment } from "@/types/domain";

type CommentListProps = {
  manifestationId: string;
  manifestationOwnerId?: string;
};

const PAGE_LIMIT = 5;

export function CommentList({ manifestationId, manifestationOwnerId }: CommentListProps) {
  const [page, setPage] = useState(1);
  const [draft, setDraft] = useState("");
  const lastCommentRef = useRef<HTMLDivElement | null>(null);
  const queryClient = useQueryClient();
  const auth = useAuth();

  const comments = useComments(manifestationId, page, PAGE_LIMIT);
  const createComment = useCreateComment(manifestationId);
  const deleteComment = useDeleteComment(manifestationId);

  useManifestationSocket(manifestationId);

  useEffect(() => {
    if (comments.isSuccess && page === 1) {
      lastCommentRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    }
  }, [comments.data?.rootIds.length, comments.isSuccess, page]);

  const commentData = comments.data;
  const rootIds = commentData?.rootIds ?? [];
  const byId = commentData?.byId ?? {};

  const handleSubmit = async () => {
    const content = draft.trim();
    if (!content) return;

    await createComment.mutateAsync({ content });
    setDraft("");
    setPage(1);
  };

  const handleReply = async (parentId: string, content: string) => {
    await createComment.mutateAsync({ content, parentId });
    if (page !== 1) setPage(1);
  };

  const handleDelete = async (commentId: string) => {
    await deleteComment.mutateAsync(commentId);
    queryClient.invalidateQueries({ queryKey: ["comments", manifestationId] });
  };

  return (
    <div className="space-y-4 rounded-3xl border border-border bg-surface p-4 shadow-sm">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-text">Comments</h3>
          <p className="text-sm text-text-dim">Live comments and reactions for this goal.</p>
        </div>
        <span className="text-sm text-text-dim">
          {comments.data?.total ?? 0} comment{comments.data?.total === 1 ? "" : "s"}
        </span>
      </div>

      <CommentInput value={draft} onChange={setDraft} onSubmit={handleSubmit} disabled={createComment.isPending} />

      <div className="space-y-4">
        {comments.isLoading ? (
          <div className="space-y-3">
            {[...Array(PAGE_LIMIT)].map((_, index) => (
              <Skeleton key={index} className="h-24 rounded-3xl" />
            ))}
          </div>
        ) : rootIds.length ? (
          rootIds.map((commentId) => {
            const comment = byId[commentId];
            if (!comment) return null;

            return (
              <CommentItem
                key={comment.id}
                comment={comment}
                byId={byId}
                repliesMap={commentData?.repliesMap ?? {}}
                currentUserId={auth.user?.id}
                manifestationOwnerId={manifestationOwnerId}
                onReply={handleReply}
                onDelete={handleDelete}
                isDeleting={deleteComment.isPending}
              />
            );
          })
        ) : (
          <EmptyState title="Be the first to comment" description="Add your thought and start the conversation." />
        )}
      </div>

      {typeof comments.data?.total === "number" && comments.data.total > PAGE_LIMIT && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-border bg-surface-muted p-3 text-sm text-text-dim">
          <div>
            Page {page} of {Math.ceil(comments.data.total / PAGE_LIMIT)}
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              className="rounded-full border border-border px-3 py-2 transition hover:border-primary hover:text-primary"
              disabled={page === 1}
              onClick={() => setPage((prev) => Math.max(1, prev - 1))}
            >
              Previous
            </button>
            <button
              className="rounded-full border border-border px-3 py-2 transition hover:border-primary hover:text-primary"
              disabled={page >= Math.ceil(comments.data.total / PAGE_LIMIT)}
              onClick={() => setPage((prev) => prev + 1)}
            >
              Next
            </button>
          </div>
        </div>
      )}

      <div ref={lastCommentRef} />
    </div>
  );
}
