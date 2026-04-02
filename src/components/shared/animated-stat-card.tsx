"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

import { Card } from "@/components/ui/card";

export function AnimatedStatCard({ label, value }: { label: string; value: string }) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!ref.current) return;
    gsap.fromTo(ref.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" });
  }, []);

  return (
    <Card ref={ref} className="space-y-2">
      <p className="text-sm text-text-dim">{label}</p>
      <p className="text-2xl font-semibold">{value}</p>
    </Card>
  );
}
