"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";

import { Button } from "@/components/ui/button";

export function Hero() {
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const subtextRef = useRef<HTMLParagraphElement | null>(null);
  const ctaRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!headingRef.current || !subtextRef.current || !ctaRef.current) return;

    const timeline = gsap.timeline();
    timeline
      .fromTo(headingRef.current, { opacity: 0, y: 36 }, { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" })
      .fromTo(subtextRef.current, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.55, ease: "power2.out" }, "-=0.35")
      .fromTo(ctaRef.current, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" }, "-=0.25");
  }, []);

  return (
    <section id="home" className="relative overflow-hidden px-4 pb-16 pt-20 md:px-6 md:pt-28">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl space-y-6">
          <h1 ref={headingRef} className="text-4xl font-semibold leading-tight tracking-tight text-text sm:text-5xl md:text-6xl">
            Turn Your Goals Into Reality
          </h1>
          <p ref={subtextRef} className="max-w-2xl text-base text-text-dim sm:text-lg">
            AchieveX helps you commit, stay consistent, and prove daily progress with a social accountability system.
          </p>
          <div ref={ctaRef} className="flex flex-wrap items-center gap-3">
            <Button asChild size="lg">
              <Link href="/register">Get Started</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="#features">Explore Features</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
