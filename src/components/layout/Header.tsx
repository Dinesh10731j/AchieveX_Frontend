"use client";

import { useRouter } from "next/navigation";
import { Bell, LogOut, Menu } from "lucide-react";

import { useLogout } from "@/features/auth/hooks";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

type HeaderProps = {
  onMenuClick: () => void;
};

export function Header({ onMenuClick }: HeaderProps) {
  const router = useRouter();
  const logout = useLogout();

  const handleLogout = async () => {
    try {
      await logout.mutateAsync();
    } catch {
      // Local logout still happens in onSettled.
    } finally {
      router.replace("/login");
    }
  };

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-border bg-background/85 px-4 backdrop-blur md:px-6">
      <button
        type="button"
        onClick={onMenuClick}
        className="rounded-lg p-2 text-text-dim transition hover:bg-surface hover:text-text"
        aria-label="Toggle sidebar"
      >
        <Menu className="size-5" />
      </button>

      <div className="flex items-center gap-3">
        <button
          type="button"
          className="rounded-lg p-2 text-text-dim transition hover:bg-surface hover:text-text"
          aria-label="Open notifications"
        >
          <Bell className="size-5" />
        </button>

        <button
          type="button"
          onClick={() => {
            void handleLogout();
          }}
          className="inline-flex items-center gap-1 rounded-lg p-2 text-text-dim transition hover:bg-surface hover:text-text"
          aria-label="Log out"
          disabled={logout.isPending}
        >
          <LogOut className="size-5" />
        </button>

        <Avatar className="size-9">
          <AvatarFallback>AX</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}
