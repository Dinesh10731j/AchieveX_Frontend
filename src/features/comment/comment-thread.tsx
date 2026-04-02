"use client";

import { useState } from "react";
import { MessageCircleReply, Trash2 } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useComments, useCreateComment, useDeleteComment } from "@/features/comment/hooks";
import { useAuth } from "@/store/auth-store";
import { formatRelativeDate } from "@/lib/utils/date";
import { getInitials, getNameAvatarUrl } from "@/lib/utils/avatar";
import type { Comment } from "@/types/domain";

function CommentNode({
  comment,
  depth = 0,
  currentUserId,
  manifestationOwnerId,
  onReply,
  onDelete,
  isDeleting,
}: {
  comment: Comment;
  depth?: number;
  currentUserId?: string;
  manifestationOwnerId?: string;
  onReply: (parentId: string, content: string) => Promise<void>;
  onDelete: (commentId: string) => Promise<void>;
  isDeleting: boolean;
}) {
  const [replyOpen, setReplyOpen] = useState(false);
  const [replyValue, setReplyValue] = useState("");
  const canDelete = Boolean(currentUserId) && currentUserId === comment.userId;
  const isOwner = Boolean(manifestationOwnerId) && manifestationOwnerId === comment.userId;

  const submitReply = async () => {
    const value = replyValue.trim();
    if (!value) return;

    await onReply(comment.id, value);
    setReplyValue("");
    setReplyOpen(false);
  };

  return (
    <div className="space-y-2" style={{ marginLeft: `${depth * 16}px` }}>
      <div className="rounded-xl border border-border bg-surface p-3 text-sm">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <Avatar className="size-8">
              <AvatarImage src={comment.userAvatarUrl ?? getNameAvatarUrl(comment.userName)} alt={comment.userName} />
              <AvatarFallback>{getInitials(comment.userName) || "AX"}</AvatarFallback>
            </Avatar>
            <div>
              <div className="flex items-center gap-2">
                <p className="font-medium text-text">{comment.userName}</p>
                {isOwner && <span className="rounded-full bg-primary/15 px-2 py-0.5 text-[10px] font-semibold text-primary">Creator</span>}
                {currentUserId === comment.userId && (
                  <span className="rounded-full bg-surface-muted px-2 py-0.5 text-[10px] font-semibold text-text-dim">You</span>
                )}
              </div>
              <p className="mt-1 text-text-dim">{comment.content}</p>
              <p className="mt-1 text-xs text-text-dim">{formatRelativeDate(comment.createdAt)}</p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <Button size="sm" variant="ghost" onClick={() => setReplyOpen((prev) => !prev)}>
              <MessageCircleReply className="mr-1 size-4" /> Reply
            </Button>
            {canDelete && (
              <Button size="sm" variant="ghost" disabled={isDeleting} onClick={() => void onDelete(comment.id)}>
                <Trash2 className="mr-1 size-4" /> Delete
              </Button>
            )}
          </div>
        </div>

        {replyOpen && (
          <div className="mt-3 flex gap-2">
            <Input value={replyValue} onChange={(event) => setReplyValue(event.target.value)} placeholder="Write a reply" />
            <Button type="button" onClick={() => void submitReply()}>
              Reply
            </Button>
          </div>
        )}
      </div>

      {comment.replies?.map((reply) => (
        <CommentNode
          key={reply.id}
          comment={reply}
          depth={depth + 1}
          currentUserId={currentUserId}
          manifestationOwnerId={manifestationOwnerId}
          onReply={onReply}
          onDelete={onDelete}
          isDeleting={isDeleting}
        />
      ))}
    </div>
  );
}

export function CommentThread({ manifestationId, manifestationOwnerId }: { manifestationId: string; manifestationOwnerId?: string }) {
  const [value, setValue] = useState("");
  const [page, setPage] = useState(1);
  const limit = 20;

  const auth = useAuth();
  const comments = useComments(manifestationId, page, limit);
  const create = useCreateComment(manifestationId);
  const remove = useDeleteComment(manifestationId);

  const submitRoot = async () => {
    const content = value.trim();
    if (!content) return;

    await create.mutateAsync({ content });
    setValue("");
  };

  const submitReply = async (parentId: string, content: string) => {
    await create.mutateAsync({ content, parentId });
  };

  const deleteOne = async (commentId: string) => {
    await remove.mutateAsync(commentId);
  };

  return (
    <div className="space-y-3">
      <div>
        <h3 className="text-lg font-semibold">Comments</h3>
        <p className="text-sm text-text-dim">People can comment and react on your manifestation.</p>
      </div>

      <div className="flex gap-2">
        <Input value={value} onChange={(event) => setValue(event.target.value)} placeholder="Write a comment" />
        <Button type="button" onClick={() => void submitRoot()} disabled={create.isPending}>
          Post
        </Button>
      </div>

      <div className="space-y-2">
        {comments.data?.data?.map((comment) => (
          <CommentNode
            key={comment.id}
            comment={comment}
            currentUserId={auth.user?.id}
            manifestationOwnerId={manifestationOwnerId}
            onReply={submitReply}
            onDelete={deleteOne}
            isDeleting={remove.isPending}
          />
        ))}
      </div>

      {typeof comments.data?.total === "number" && comments.data.total > limit && (
        <div className="flex items-center justify-between pt-2">
          <Button variant="outline" size="sm" disabled={page === 1} onClick={() => setPage((prev) => Math.max(1, prev - 1))}>
            Previous
          </Button>
          <p className="text-xs text-text-dim">
            Page {comments.data.page} of {Math.ceil(comments.data.total / comments.data.limit)}
          </p>
          <Button
            variant="outline"
            size="sm"
            disabled={comments.data.page >= Math.ceil(comments.data.total / comments.data.limit)}
            onClick={() => setPage((prev) => prev + 1)}
          >
            Next
          </Button>
        </div>
      )}
    </div>
  );
}
