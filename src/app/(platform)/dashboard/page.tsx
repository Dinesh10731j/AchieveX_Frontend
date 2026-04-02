"use client";

import { AnimatedStatCard } from "@/components/shared/animated-stat-card";
import { EmptyState } from "@/components/shared/empty-state";
import { PageTitle } from "@/components/shared/page-title";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useManifestations } from "@/features/manifestation/hooks";
import { useNotifications } from "@/features/notification/hooks";

export default function DashboardPage() {
  const manifestations = useManifestations({ status: "active" });
  const notifications = useNotifications();

  return (
    <div className="space-y-6">
      <PageTitle title="Dashboard" subtitle="Track streaks, active manifestations, and social momentum in one view." />

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <AnimatedStatCard label="Active Goals" value={String(manifestations.data?.data.length ?? 0)} />
        <AnimatedStatCard label="Current Streak" value="14 days" />
        <AnimatedStatCard label="Proofs This Week" value="9" />
        <AnimatedStatCard label="Unread Alerts" value={String(notifications.data?.filter((item) => !item.read).length ?? 0)} />
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <Card className="space-y-3">
          <h2 className="text-xl font-semibold">Active goals</h2>
          {manifestations.isLoading && (
            <div className="space-y-2">
              <Skeleton className="h-12" />
              <Skeleton className="h-12" />
            </div>
          )}
          {manifestations.data?.data.length ? (
            manifestations.data.data.slice(0, 4).map((item) => (
              <div key={item.id} className="rounded-xl border border-border bg-surface-muted p-3">
                <p className="font-medium">{item.title}</p>
                <p className="text-sm text-text-dim">{item.progress}% complete</p>
              </div>
            ))
          ) : (
            <EmptyState title="No active goals yet" description="Create your first manifestation to unlock progress tracking." />
          )}
        </Card>

        <Card className="space-y-3">
          <h2 className="text-xl font-semibold">Notifications preview</h2>
          {notifications.data?.length ? (
            notifications.data.slice(0, 4).map((item) => (
              <div key={item.id} className="rounded-xl border border-border bg-surface-muted p-3">
                <p className="font-medium">{item.title}</p>
                <p className="text-sm text-text-dim">{item.message}</p>
              </div>
            ))
          ) : (
            <EmptyState title="All caught up" description="New reminders and reactions will appear here in real time." />
          )}
        </Card>
      </section>
    </div>
  );
}
