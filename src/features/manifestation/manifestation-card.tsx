"use client";

import { useState } from "react";
import { CalendarClock, ChevronDown, ChevronUp, Flame, MessageSquare, Bookmark } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { formatRelativeDate } from "@/lib/utils/date";
import { CommentList } from "@/features/manifestation/comment-list";
import { ReactionBar } from "@/features/manifestation/reaction-bar";
import type { Manifestation } from "@/types/domain";

type ManifestationCardProps = {
  item: Manifestation;
  onBookmark: (id: string) => void;
};

export function ManifestationCard({ item, onBookmark }: ManifestationCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <Card className="space-y-5">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
        <div className="min-w-0 flex-1">
          <CardTitle>{item.title}</CardTitle>
          <CardDescription>{item.description}</CardDescription>
        </div>
        <Badge tone={item.isActive ? "success" : "neutral"}>{item.statusLabel}</Badge>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 text-sm text-text-dim">
        <div className="inline-flex items-center gap-2">
          <CalendarClock className="size-4" /> {formatRelativeDate(item.deadline)}
        </div>
        <div className="inline-flex items-center gap-2">
          <Flame className="size-4 text-accent" /> {item.dayStreak} day streak
        </div>
        <div className="inline-flex items-center gap-2">
          <MessageSquare className="size-4" /> {item.commentCount} comments
        </div>
        <div className="text-right sm:text-left">
          <p className="text-xs text-text-dim">Progress</p>
          <p className="font-semibold text-text">{item.progressPercent}%</p>
        </div>
      </div>

      <div className="space-y-2">
        <div className="h-2 overflow-hidden rounded-full bg-surface-muted">
          <div className="h-full rounded-full bg-secondary transition-all" style={{ width: `${item.progressPercent}%` }} />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs text-text-dim">by {item.createdBy.username}</span>
        <Button size="sm" variant="outline" onClick={() => onBookmark(item.id)}>
          <Bookmark className="mr-2 size-4" /> {item.isSaved ? "Saved" : "Save"}
        </Button>
      </div>

      <ReactionBar entityType="manifestation" entityId={item.id} reactions={item.reactions} />

      <div className="rounded-3xl border border-border bg-surface p-4">
        <button
          type="button"
          className="flex w-full items-center justify-between gap-3 text-left text-sm font-semibold text-text transition hover:text-primary"
          onClick={() => setExpanded((prev) => !prev)}
        >
          <span>{expanded ? "Hide comments" : `View comments (${item.commentCount})`}</span>
          {expanded ? <ChevronUp className="size-4" /> : <ChevronDown className="size-4" />}
        </button>
      </div>

      {expanded && <CommentList manifestationId={item.id} manifestationOwnerId={item.createdBy.id} />}
    </Card>
  );
}
