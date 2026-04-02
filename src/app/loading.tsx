"use client";

import { AchieveXLoader } from "@/components/shared/achievex-loader";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 px-4 py-6">
      <div className="w-full max-w-md rounded-3xl border border-border/75 bg-surface/90 p-8 shadow-2xl shadow-black/10 backdrop-blur-sm">
        <AchieveXLoader label="Loading AchieveX" />
      </div>
    </div>
  );
}
