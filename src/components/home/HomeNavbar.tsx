"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";

type NavLink = {
  href: string;
  label: string;
};

const navLinks: NavLink[] = [
  { href: "#home", label: "Home" },
  { href: "#mission", label: "Mission" },
  { href: "#about", label: "About" },
  { href: "/manifestations", label: "Manifestations" },
];

function NavItem({ item, onClick }: { item: NavLink; onClick?: () => void }) {
  if (item.href.startsWith("/")) {
    return (
      <Link href={item.href} className="text-sm text-text-dim transition hover:text-text" onClick={onClick}>
        {item.label}
      </Link>
    );
  }

  return (
    <a href={item.href} className="text-sm text-text-dim transition hover:text-text" onClick={onClick}>
      {item.label}
    </a>
  );
}

export function HomeNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 md:px-6">
        <Link href="/" className="text-xl font-semibold tracking-tight text-text">
          Achieve<span className="text-primary">X</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((item) => (
            <NavItem key={item.href} item={item} />
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Button variant="ghost" asChild>
            <Link href="/login">Login</Link>
          </Button>
          <Button asChild>
            <Link href="/register">Register</Link>
          </Button>
        </div>

        <button
          type="button"
          className="rounded-lg p-2 text-text-dim transition hover:bg-surface hover:text-text md:hidden"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation"
        >
          <Menu className="size-5" />
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-border/70 bg-surface/95 px-4 py-3 md:hidden">
          <div className="space-y-2">
            {navLinks.map((item) => (
              <div key={item.href} className="block rounded-lg px-3 py-2 text-text-dim hover:bg-surface-muted hover:text-text">
                <NavItem item={item} onClick={() => setMobileOpen(false)} />
              </div>
            ))}
            <div className="mt-2 flex gap-2">
              <Button variant="ghost" asChild className="flex-1">
                <Link href="/login">Login</Link>
              </Button>
              <Button asChild className="flex-1">
                <Link href="/register">Register</Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
