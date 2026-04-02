"use client";

import Link from "next/link";
import { useState } from "react";

import { EmptyState } from "@/components/shared/empty-state";
import { PageTitle } from "@/components/shared/page-title";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useManifestations, useToggleBookmark } from "@/features/manifestation/hooks";
import { ManifestationCard } from "@/features/manifestation/manifestation-card";

export default function ManifestationsPage() {
  const [query, setQuery] = useState("");
  const manifestations = useManifestations({ q: query });
  const bookmark = useToggleBookmark();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <PageTitle title="Manifestations" subtitle="Discover, track, and complete your goals." />
        <Button asChild>
          <Link href="/manifestations/new">Create Goal</Link>
        </Button>
      </div>

      <Input placeholder="Search goals..." value={query} onChange={(event) => setQuery(event.target.value)} />

      <div className="grid gap-4">
        {manifestations.data?.data.length ? (
          manifestations.data.data.map((item) => (
            <ManifestationCard key={item.id} item={item} onBookmark={(id) => bookmark.mutate(id)} />
          ))
        ) : (
          <EmptyState title="No results" description="Try another search term or create a new manifestation." />
        )}
      </div>
    </div>
  );
}
