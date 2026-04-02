"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

import { cn } from "@/lib/utils/cn";

type AchieveXLoaderProps = {
  label?: string;
  inline?: boolean;
  className?: string;
};

export function AchieveXLoader({ label = "Loading", inline = false, className }: AchieveXLoaderProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotARef = useRef<HTMLDivElement | null>(null);
  const dotBRef = useRef<HTMLDivElement | null>(null);
  const dotCRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!rootRef.current || !ringRef.current || !dotARef.current || !dotBRef.current || !dotCRef.current) {
      return;
    }

    const context = gsap.context(() => {
      gsap.to(ringRef.current, {
        rotate: 360,
        repeat: -1,
        duration: 2.8,
        ease: "none",
      });

      gsap.to([dotARef.current, dotBRef.current, dotCRef.current], {
        scale: 0.5,
        opacity: 0.35,
        duration: 0.7,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.16,
      });
    }, rootRef);

    return () => context.revert();
  }, []);

  return (
    <div
      ref={rootRef}
      className={cn(
        "flex flex-col items-center justify-center gap-3",
        inline ? "py-2" : "min-h-[260px] rounded-2xl border border-border/70 bg-surface/40",
        className,
      )}
    >
      <div className="relative flex size-20 items-center justify-center">
        <div className="brand-gradient-ring absolute inset-0 rounded-full opacity-45 blur-[1px]" />
        <div ref={ringRef} className="absolute inset-1 rounded-full border border-primary/35" />
        <div ref={dotARef} className="loader-orbit-dot absolute left-0 top-1/2 -translate-y-1/2" />
        <div ref={dotBRef} className="loader-orbit-dot absolute right-0 top-1/2 -translate-y-1/2" />
        <div ref={dotCRef} className="loader-orbit-dot absolute left-1/2 top-0 -translate-x-1/2" />
        <span className="font-display text-2xl font-bold text-text">
          A<span className="brand-gradient-x">X</span>
        </span>
      </div>
      <p className="text-sm text-text-dim">{label}</p>
    </div>
  );
}
