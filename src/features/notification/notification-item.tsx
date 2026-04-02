"use client";

import { Bell } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useMarkNotificationRead } from "@/features/notification/hooks";
import { formatRelativeDate } from "@/lib/utils/date";
import type { Notification } from "@/types/domain";

export function NotificationItem({ notification }: { notification: Notification }) {
  const markRead = useMarkNotificationRead();

  return (
    <Card className="flex items-start justify-between gap-3 p-4">
      <div className="flex items-start gap-3">
        <div className="rounded-lg bg-primary/20 p-2">
          <Bell className="size-4 text-primary" />
        </div>
        <div>
          <p className="font-medium text-text">{notification.title}</p>
          <p className="text-sm text-text-dim">{notification.message}</p>
          <p className="mt-1 text-xs text-text-dim">{formatRelativeDate(notification.createdAt)}</p>
        </div>
      </div>
      {!notification.read && (
        <Button size="sm" variant="outline" onClick={() => markRead.mutate(notification.id)}>
          Mark read
        </Button>
      )}
    </Card>
  );
}
