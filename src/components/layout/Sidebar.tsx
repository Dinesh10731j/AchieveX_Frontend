"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, Bookmark, Compass, LayoutDashboard, Target, UserRound } from "lucide-react";

import { cn } from "@/lib/utils/cn";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/manifestations", label: "Manifestations", icon: Target },
  { href: "/manifestations/trending", label: "Trending", icon: Compass },
  { href: "/proof/new", label: "Proof", icon: Bookmark },
  { href: "/notifications", label: "Notifications", icon: Bell },
  { href: "/profile/me", label: "Profile", icon: UserRound },
];

type SidebarProps = {
  collapsed?: boolean;
  mobile?: boolean;
  onNavigate?: () => void;
};

export function Sidebar({ collapsed = false, mobile = false, onNavigate }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="flex h-full flex-col bg-surface/90 p-4">
      <div className={cn("mb-6 flex items-center", collapsed && !mobile ? "justify-center" : "justify-start")}>
        <span className="rounded-lg bg-primary/20 px-2 py-1 text-sm font-semibold text-primary">AX</span>
        {(!collapsed || mobile) && <span className="ml-2 text-lg font-semibold">AchieveX</span>}
      </div>

      <nav className="space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                "flex items-center rounded-xl px-3 py-2 text-sm transition",
                collapsed && !mobile ? "justify-center" : "gap-2",
                isActive ? "bg-primary text-slate-50" : "text-text-dim hover:bg-surface-muted hover:text-text",
              )}
            >
              <Icon className="size-4 shrink-0" />
              {(!collapsed || mobile) && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
