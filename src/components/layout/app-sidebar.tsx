"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, Bookmark, Compass, LayoutDashboard, Target, UserRound } from "lucide-react";

import { cn } from "@/lib/utils/cn";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/manifestations", label: "Goals", icon: Target },
  { href: "/manifestations/trending", label: "Trending", icon: Compass },
  { href: "/notifications", label: "Notifications", icon: Bell },
  { href: "/profile/demo", label: "Profile", icon: UserRound },
  { href: "/proof/new", label: "Proof", icon: Bookmark },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-64 shrink-0 border-r border-border bg-surface/40 p-5 lg:block">
      <h1 className="text-2xl font-semibold text-text">AchieveX</h1>
      <p className="mt-1 text-sm text-text-dim">Manifest your milestones</p>

      <nav className="mt-8 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-2 rounded-xl px-3 py-2 text-sm transition",
                isActive ? "bg-primary text-slate-50" : "text-text-dim hover:bg-surface hover:text-text",
              )}
            >
              <Icon className="size-4" /> {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
