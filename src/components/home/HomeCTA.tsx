import Link from "next/link";

import { Button } from "@/components/ui/button";

export function HomeCTA() {
  return (
    <section className="px-4 py-16 md:px-6">
      <div className="mx-auto max-w-6xl rounded-3xl border border-primary/50 bg-gradient-to-r from-primary/30 via-primary/20 to-secondary/20 p-8 text-center shadow-soft md:p-12">
        <h2 className="text-3xl font-semibold">Start your journey today</h2>
        <p className="mx-auto mt-3 max-w-2xl text-text-dim">
          Join AchieveX and build a daily system that turns your ideas into finished outcomes.
        </p>
        <Button asChild size="lg" className="mt-6">
          <Link href="/register">Create Free Account</Link>
        </Button>
      </div>
    </section>
  );
}
