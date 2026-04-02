"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

import { PageTransition } from "@/components/shared/page-transition";
import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const desktopSidebarRef = useRef<HTMLDivElement | null>(null);
  const mobileSidebarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!desktopSidebarRef.current) return;

    gsap.to(desktopSidebarRef.current, {
      width: collapsed ? 84 : 264,
      duration: 0.25,
      ease: "power2.out",
    });
  }, [collapsed]);

  useEffect(() => {
    if (!mobileSidebarRef.current) return;

    gsap.to(mobileSidebarRef.current, {
      x: mobileOpen ? 0 : -300,
      duration: 0.25,
      ease: "power2.out",
    });
  }, [mobileOpen]);

  return (
    <div className="relative flex min-h-screen overflow-x-hidden">
      <div ref={desktopSidebarRef} className="hidden shrink-0 border-r border-border md:block" style={{ width: 264 }}>
        <Sidebar collapsed={collapsed} />
      </div>

      <div
        className={`fixed inset-0 z-40 bg-black/50 transition-opacity md:hidden ${mobileOpen ? "opacity-100" : "pointer-events-none opacity-0"}`}
        onClick={() => setMobileOpen(false)}
      >
        <div ref={mobileSidebarRef} className="h-full w-72 border-r border-border" style={{ transform: "translateX(-300px)" }}>
          <Sidebar mobile onNavigate={() => setMobileOpen(false)} />
        </div>
      </div>

      <div className="min-w-0 flex-1">
        <Header
          onMenuClick={() => {
            if (window.innerWidth < 768) {
              setMobileOpen((prev) => !prev);
              return;
            }
            setCollapsed((prev) => !prev);
          }}
        />
        <main className="mx-auto w-full max-w-7xl px-4 py-6 md:px-6">
          <PageTransition>{children}</PageTransition>
        </main>
      </div>
    </div>
  );
}
