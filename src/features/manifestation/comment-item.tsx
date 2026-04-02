"use client";

import { memo, useMemo, useState } from "react";
import { MessageCircleReply, Trash2 } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatRelativeDate } from "@/lib/utils/date";
import { getInitials, getNameAvatarUrl } from "@/lib/utils/avatar";
import { ReactionBar } from "@/features/manifestation/reaction-bar";
import type { Comment } from "@/types/domain";

type CommentItemProps = {
  comment: Comment;
  depth?: number;
  byId: Record<string, Comment>;
  repliesMap: Record<string, string[]>;
  currentUserId?: string;
  manifestationOwnerId?: string;
  onReply: (parentId: string, content: string) => Promise<void>;
  onDelete: (commentId: string) => Promise<void>;
  isDeleting: boolean;
};

function CommentItemComponent({
  comment,
  depth = 0,
  byId,
  repliesMap,
  currentUserId,
  manifestationOwnerId,
  onReply,
  onDelete,
  isDeleting,
}: CommentItemProps) {
  const [replyOpen, setReplyOpen] = useState(false);
  const [replyValue, setReplyValue] = useState("");
  const canDelete = Boolean(currentUserId) && currentUserId === comment.userId;
  const isOwner = Boolean(manifestationOwnerId) && manifestationOwnerId === comment.userId;
  const isDeleted = Boolean(comment.deletedAt);

  const authorName = useMemo(() => comment.userName?.trim() || "Unknown User", [comment.userName]);
  const avatarSrc = comment.userAvatarUrl ?? getNameAvatarUrl(authorName);

  const content = isDeleted ? "This comment was deleted" : comment.content?.trim() || "";

  const submitReply = async () => {
    const normalized = replyValue.trim();
    if (!normalized) return;

    await onReply(comment.id, normalized);
    setReplyValue("");
    setReplyOpen(false);
  };

  const childIds = repliesMap[comment.id] ?? [];
  const nextDepth = depth >= 3 ? 3 : depth + 1;

  return (
    <div className="space-y-3" style={{ marginLeft: `${depth * 16}px` }}>
      <div className={`rounded-3xl border bg-surface p-4 shadow-sm transition ${isDeleted ? "border-border/60 opacity-80" : "border-border hover:border-primary/30"}`}>
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <Avatar className="size-10 shrink-0">
              <AvatarImage src={avatarSrc} alt={authorName} />
              <AvatarFallback>{getInitials(authorName)}</AvatarFallback>
            </Avatar>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-semibold text-text">{authorName}</p>
                {isOwner && (
                  <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-semibold text-primary">Creator</span>
                )}
                {currentUserId === comment.userId && (
                  <span className="rounded-full bg-surface-muted px-2 py-0.5 text-[11px] font-semibold text-text-dim">You</span>
                )}
              </div>
              <p className="mt-2 text-sm leading-6 text-text">{content}</p>
              <p className="mt-3 text-xs text-text-dim">{formatRelativeDate(comment.createdAt)}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {!isDeleted && (
              <Button size="sm" variant="ghost" onClick={() => setReplyOpen((prev) => !prev)}>
                <MessageCircleReply className="mr-2 size-4" /> Reply
              </Button>
            )}
            {canDelete && (
              <Button size="sm" variant="ghost" disabled={isDeleting} onClick={() => void onDelete(comment.id)}>
                <Trash2 className="mr-2 size-4" /> Delete
              </Button>
            )}
          </div>
        </div>

        <div className="mt-4">
          <ReactionBar entityType="comment" entityId={comment.id} reactions={comment.reactions} compact />
        </div>

        {replyOpen && !isDeleted && (
          <div className="mt-4 space-y-2 rounded-3xl border border-border bg-surface-muted p-3">
            <Input
              value={replyValue}
              onChange={(event) => setReplyValue(event.target.value)}
              placeholder="Reply to this comment"
            />
            <div className="flex items-center justify-between gap-3">
              <Button size="sm" onClick={() => void submitReply()} disabled={!replyValue.trim()}>
                Send reply
              </Button>
              <Button size="sm" variant="ghost" onClick={() => setReplyOpen(false)}>
                Cancel
              </Button>
            </div>
          </div>
        )}
      </div>

      {childIds.map((childId) => {
        const child = byId[childId];
        if (!child) return null;
        return (
          <CommentItemComponent
            key={child.id}
            comment={child}
            depth={nextDepth}
            byId={byId}
            repliesMap={repliesMap}
            currentUserId={currentUserId}
            manifestationOwnerId={manifestationOwnerId}
            onReply={onReply}
            onDelete={onDelete}
            isDeleting={isDeleting}
          />
        );
      })}
    </div>
  );
}

export const CommentItem = memo(CommentItemComponent);
