"use client";

import { useParams } from "next/navigation";

import { EmptyState } from "@/components/shared/empty-state";
import { PageTitle } from "@/components/shared/page-title";
import { Card } from "@/components/ui/card";
import { CommentThread } from "@/features/comment/comment-thread";
import { useManifestation } from "@/features/manifestation/hooks";
import { ReactionBar } from "@/features/reaction/reaction-bar";

export default function ManifestationDetailsPage() {
  const params = useParams<{ id: string }>();
  const id = params?.id;

  const manifestation = useManifestation(id ?? "");

  if (!id) {
    return <EmptyState title="Goal not found" description="We could not locate this manifestation." />;
  }

  return (
    <div className="space-y-6">
      <PageTitle title={manifestation.data?.title ?? "Goal details"} subtitle={manifestation.data?.description} />

      {manifestation.data ? (
        <Card className="space-y-5">
          <div>
            <h3 className="text-lg font-semibold">Reactions</h3>
            <p className="text-sm text-text-dim">Support this manifestation with like, fire, or clap.</p>
          </div>
          <ReactionBar manifestationId={manifestation.data.id} reactions={manifestation.data.reactions} />
          <CommentThread manifestationId={manifestation.data.id} manifestationOwnerId={manifestation.data.userId} />
        </Card>
      ) : (
        <EmptyState title="Loading goal" description="Please wait while we fetch the full manifestation details." />
      )}
    </div>
  );
}
