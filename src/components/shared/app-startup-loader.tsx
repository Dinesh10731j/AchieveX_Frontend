"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

import { AchieveXLoader } from "@/components/shared/achievex-loader";

export function AppStartupLoader() {
  const [visible, setVisible] = useState(true);
  const overlayRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (!overlayRef.current) {
        setVisible(false);
        return;
      }

      gsap.to(overlayRef.current, {
        opacity: 0,
        duration: 0.45,
        ease: "power2.out",
        onComplete: () => setVisible(false),
      });
    }, 1150);

    return () => window.clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div ref={overlayRef} className="fixed inset-0 z-[120] bg-background/96 px-4">
      <div className="mx-auto flex h-full max-w-4xl items-center justify-center">
        <AchieveXLoader label="Preparing AchieveX experience" inline />
      </div>
    </div>
  );
}
