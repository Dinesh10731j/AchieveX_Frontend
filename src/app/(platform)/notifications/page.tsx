"use client";

import { useMemo, useState } from "react";

import { PageTitle } from "@/components/shared/page-title";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { NotificationItem } from "@/features/notification/notification-item";
import {
  useNotificationPreferences,
  useNotifications,
  useUpdateNotificationPreference,
} from "@/features/notification/hooks";
import type { NotificationPreferences } from "@/types/domain";

const defaultPreferences: NotificationPreferences = {
  goalCompleted: true,
  reactions: true,
  reminders: true,
};

export default function NotificationsPage() {
  const notifications = useNotifications();
  const preferences = useNotificationPreferences();
  const updatePreferences = useUpdateNotificationPreference();
  const [overrides, setOverrides] = useState<Partial<NotificationPreferences>>({});

  const prefs = useMemo(
    () => ({ ...(preferences.data ?? defaultPreferences), ...overrides }),
    [preferences.data, overrides],
  );

  return (
    <div className="space-y-6">
      <PageTitle title="Notifications" subtitle="Live updates powered by Socket.io events." />

      <Card className="space-y-3">
        <h2 className="text-lg font-semibold">Preferences</h2>
        <div className="grid gap-3 md:grid-cols-3">
          <Label className="flex items-center gap-2 rounded-xl border border-border bg-surface-muted p-3">
            <input
              type="checkbox"
              checked={prefs.goalCompleted}
              onChange={(event) => setOverrides((prev) => ({ ...prev, goalCompleted: event.target.checked }))}
            />
            Goal completed
          </Label>
          <Label className="flex items-center gap-2 rounded-xl border border-border bg-surface-muted p-3">
            <input
              type="checkbox"
              checked={prefs.reactions}
              onChange={(event) => setOverrides((prev) => ({ ...prev, reactions: event.target.checked }))}
            />
            Reactions
          </Label>
          <Label className="flex items-center gap-2 rounded-xl border border-border bg-surface-muted p-3">
            <input
              type="checkbox"
              checked={prefs.reminders}
              onChange={(event) => setOverrides((prev) => ({ ...prev, reminders: event.target.checked }))}
            />
            Reminders
          </Label>
        </div>
        <Button
          onClick={() => {
            updatePreferences.mutate(prefs, {
              onSuccess: () => setOverrides({}),
            });
          }}
          disabled={updatePreferences.isPending}
        >
          Save preferences
        </Button>
      </Card>

      <div className="space-y-3">
        {notifications.data?.map((item) => (
          <NotificationItem key={item.id} notification={item} />
        ))}
      </div>
    </div>
  );
}
