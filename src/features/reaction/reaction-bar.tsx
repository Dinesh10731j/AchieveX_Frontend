"use client";

import { Hand, Flame, ThumbsUp } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useAddReaction } from "@/features/reaction/hooks";
import type { ReactionSummary } from "@/types/domain";

export function ReactionBar({ manifestationId, reactions }: { manifestationId: string; reactions: ReactionSummary }) {
  const addReaction = useAddReaction(manifestationId);

  return (
    <div className="flex flex-wrap gap-2">
      <Button size="sm" variant="outline" onClick={() => addReaction.mutate("like")}>
        <ThumbsUp className="mr-1 size-4" /> {reactions.like}
      </Button>
      <Button size="sm" variant="outline" onClick={() => addReaction.mutate("fire")}>
        <Flame className="mr-1 size-4 text-accent" /> {reactions.fire}
      </Button>
      <Button size="sm" variant="outline" onClick={() => addReaction.mutate("clap")}>
        <Hand className="mr-1 size-4" /> {reactions.clap}
      </Button>
    </div>
  );
}
