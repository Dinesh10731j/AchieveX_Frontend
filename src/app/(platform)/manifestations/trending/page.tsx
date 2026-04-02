"use client";

import { PageTitle } from "@/components/shared/page-title";
import { useTrendingManifestations, useToggleBookmark } from "@/features/manifestation/hooks";
import { ManifestationCard } from "@/features/manifestation/manifestation-card";

export default function TrendingManifestationsPage() {
  const trending = useTrendingManifestations();
  const bookmark = useToggleBookmark();

  return (
    <div className="space-y-6">
      <PageTitle title="Trending manifestations" subtitle="See what the community is completing right now." />
      <div className="grid gap-4">
        {trending.data?.data.map((item) => (
          <ManifestationCard key={item.id} item={item} onBookmark={(id) => bookmark.mutate(id)} />
        ))}
      </div>
    </div>
  );
}
