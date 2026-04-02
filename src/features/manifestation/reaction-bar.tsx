"use client";

import { useEffect, useState } from "react";
import { Flame, Heart, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useCommentReactions, useReactions, useToggleReaction } from "@/features/reaction/hooks";
import type { ReactionState, ReactionType } from "@/types/domain";
import type { ReactionEntityType } from "@/features/reaction/api";

const reactionConfig: Record<ReactionType, { label: string; icon: typeof Heart; tone: string }> = {
  like: { label: "Like", icon: Heart, tone: "text-rose-500" },
  fire: { label: "Motivated", icon: Flame, tone: "text-amber-500" },
  clap: { label: "Clap", icon: Sparkles, tone: "text-sky-500" },
};

const defaultReactions: ReactionState[] = [
  { type: "like", count: 0, reacted: false },
  { type: "fire", count: 0, reacted: false },
  { type: "clap", count: 0, reacted: false },
];

type ReactionBarProps = {
  entityType: ReactionEntityType;
  entityId: string;
  reactions?: ReactionState[];
  compact?: boolean;
};

export function ReactionBar({ entityType, entityId, reactions, compact = false }: ReactionBarProps) {
    const [localReactions, setLocalReactions] = useState<ReactionState[]>(reactions ?? defaultReactions);
  const commentReactionsQuery = entityType === "comment" ? useCommentReactions(entityId) : undefined;
  const manifestationReactionsQuery = entityType === "manifestation" ? useReactions(entityId) : undefined;
  const toggleReaction = useToggleReaction(entityType, entityId);

  useEffect(() => {
    if (commentReactionsQuery?.data) {
      setLocalReactions(commentReactionsQuery.data);
      return;
    }
    if (manifestationReactionsQuery?.data) {
      setLocalReactions(manifestationReactionsQuery.data);
      return;
    }
    if (reactions) {
      setLocalReactions(reactions);
    }
  }, [commentReactionsQuery?.data, manifestationReactionsQuery?.data, reactions]);

  const isPending = toggleReaction.isPending;

  const overlayStyle = compact ? "rounded-3xl border border-border bg-surface p-3" : "space-y-3 rounded-3xl border border-border bg-surface p-4";

  const handleToggle = async (type: ReactionType, reacted: boolean) => {
    setLocalReactions((prev) =>
      prev.map((reaction) =>
        reaction.type === type
          ? {
              ...reaction,
              reacted: !reacted,
              count: reaction.count + (reacted ? -1 : 1),
            }
          : reaction,
      ),
    );

    await toggleReaction.mutateAsync({ type, reacted });
  };

  return (
    <div className={overlayStyle}>
      {!compact && (
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-text">Reactions</p>
            <p className="text-xs text-text-dim">Tap a reaction to show support instantly.</p>
          </div>
          {isPending && <span className="text-xs text-text-dim">Updating...</span>}
        </div>
      )}

      <div className={`grid ${compact ? "grid-cols-3" : "grid-cols-3"} gap-3`}>
        {localReactions.map((reaction) => {
          const config = reactionConfig[reaction.type];
          const Icon = config.icon;

          return (
            <Button
              key={reaction.type}
              variant={reaction.reacted ? "secondary" : "outline"}
              className={`flex items-center justify-center gap-2 rounded-2xl px-3 py-3 text-sm transition-transform duration-150 ${reaction.reacted ? "scale-100" : "hover:scale-[1.01]"}`}
              onClick={() => void handleToggle(reaction.type, reaction.reacted)}
              disabled={isPending}
            >
              <Icon className={`${config.tone} size-4`} />
              <span>{compact ? reaction.count : config.label}</span>
              {!compact && <span className="text-text-dim">{reaction.count}</span>}
            </Button>
          );
        })}
      </div>
    </div>
  );
}
