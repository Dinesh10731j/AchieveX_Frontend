"use client";

import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";

import { getAccessToken } from "@/lib/api/token-store";
import { getSocket } from "@/lib/hooks/socket-client";
import type { ReactionState, Comment } from "@/types/domain";

type CommentSocketPayload = {
  manifestationId: string;
  comment: Comment;
};

type ReactionSocketPayload = {
  manifestationId: string;
  reactions: ReactionState[];
};

export function useManifestationSocket(manifestationId: string) {
  const queryClient = useQueryClient();

  useEffect(() => {
    const token = getAccessToken() ?? undefined;
    const socket = getSocket(token);

    const handleCommentAdd = (payload: CommentSocketPayload) => {
      if (payload.manifestationId !== manifestationId) return;
      queryClient.invalidateQueries({ queryKey: ["comments", manifestationId] });
      queryClient.setQueryData(["manifestations", manifestationId], (prev: any) =>
        prev ? { ...prev, commentCount: (prev.commentCount ?? 0) + 1 } : prev,
      );
    };

    const handleReactionUpdate = (payload: ReactionSocketPayload) => {
      if (payload.manifestationId !== manifestationId) return;
      queryClient.setQueryData(["manifestations", manifestationId], (prev: any) =>
        prev ? { ...prev, reactions: payload.reactions } : prev,
      );
      queryClient.invalidateQueries({ queryKey: ["manifestations"] });
    };

    socket.on("comment:add", handleCommentAdd);
    socket.on("reaction:update", handleReactionUpdate);

    return () => {
      socket.off("comment:add", handleCommentAdd);
      socket.off("reaction:update", handleReactionUpdate);
    };
  }, [manifestationId, queryClient]);
}
