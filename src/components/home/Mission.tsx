"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Target, Repeat, Trophy } from "lucide-react";

import { Card } from "@/components/ui/card";

const missions = [
  {
    title: "Track Goals",
    description: "Break big ambitions into daily manifestations and measurable milestones.",
    icon: Target,
  },
  {
    title: "Stay Consistent",
    description: "Maintain your streak with reminders, progress logs, and accountability.",
    icon: Repeat,
  },
  {
    title: "Achieve Results",
    description: "Submit proof, get feedback, and celebrate meaningful progress publicly.",
    icon: Trophy,
  },
];

export function Mission() {
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    cardsRef.current.forEach((card) => {
      if (!card) return;
      const handleEnter = () => gsap.to(card, { y: -6, duration: 0.2, ease: "power1.out" });
      const handleLeave = () => gsap.to(card, { y: 0, duration: 0.2, ease: "power1.out" });

      card.addEventListener("mouseenter", handleEnter);
      card.addEventListener("mouseleave", handleLeave);

      return () => {
        card.removeEventListener("mouseenter", handleEnter);
        card.removeEventListener("mouseleave", handleLeave);
      };
    });
  }, []);

  return (
    <section id="mission" className="px-4 py-14 md:px-6">
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="space-y-2">
          <h2 className="text-3xl font-semibold">Our Mission</h2>
          <p className="max-w-2xl text-text-dim">
            Build a disciplined system where intention turns into action and action turns into outcomes.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {missions.map((item, index) => {
            const Icon = item.icon;
            return (
              <Card
                key={item.title}
                ref={(element) => {
                  cardsRef.current[index] = element;
                }}
                className="space-y-3 border-border/80"
              >
                <div className="inline-flex rounded-lg bg-primary/20 p-2 text-primary">
                  <Icon className="size-5" />
                </div>
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="text-sm text-text-dim">{item.description}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
