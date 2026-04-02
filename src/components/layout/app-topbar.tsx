"use client";

import Link from "next/link";
import { Plus, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function AppTopbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-border bg-background/80 px-4 py-3 backdrop-blur md:px-6">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
        <div className="relative hidden w-full max-w-sm md:block">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-text-dim" />
          <Input className="pl-9" placeholder="Search goals, tags, friends..." />
        </div>
        <Button asChild>
          <Link href="/manifestations/new">
            <Plus className="mr-2 size-4" /> New Goal
          </Link>
        </Button>
      </div>
    </header>
  );
}
