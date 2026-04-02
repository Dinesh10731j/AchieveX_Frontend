"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Bell, CheckCircle2, Flame, Goal, ImagePlus, Users } from "lucide-react";

import { Card } from "@/components/ui/card";

const features = [
  { title: "Goal Tracking", description: "Create manifestation timelines with deadlines.", icon: Goal },
  { title: "Proof Submission", description: "Upload text, image, or video evidence.", icon: ImagePlus },
  { title: "Streak System", description: "Visualize consistency and reward momentum.", icon: Flame },
  { title: "Real-time Notifications", description: "Stay informed the moment anything changes.", icon: Bell },
  { title: "Social Interaction", description: "Comment, react, and follow accountability partners.", icon: Users },
  { title: "Milestone Wins", description: "Celebrate completed goals with your community.", icon: CheckCircle2 },
];

export function Features() {
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    cardsRef.current.forEach((card) => {
      if (!card) return;
      const handleEnter = () => gsap.to(card, { y: -8, boxShadow: "0 20px 35px rgba(2, 6, 23, 0.35)", duration: 0.2 });
      const handleLeave = () => gsap.to(card, { y: 0, boxShadow: "0 10px 30px rgba(2, 6, 23, 0.35)", duration: 0.2 });

      card.addEventListener("mouseenter", handleEnter);
      card.addEventListener("mouseleave", handleLeave);

      return () => {
        card.removeEventListener("mouseenter", handleEnter);
        card.removeEventListener("mouseleave", handleLeave);
      };
    });
  }, []);

  return (
    <section id="features" className="px-4 py-14 md:px-6">
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="space-y-2">
          <h2 className="text-3xl font-semibold">Powerful Features</h2>
          <p className="max-w-2xl text-text-dim">Everything you need to stay accountable and consistently execute.</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={feature.title}
                ref={(element) => {
                  cardsRef.current[index] = element;
                }}
                className="space-y-3 border-border/80"
              >
                <div className="inline-flex rounded-lg bg-secondary/20 p-2 text-secondary">
                  <Icon className="size-5" />
                </div>
                <h3 className="text-lg font-semibold">{feature.title}</h3>
                <p className="text-sm text-text-dim">{feature.description}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
