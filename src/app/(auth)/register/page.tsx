import Link from "next/link";

import { GuestRoute } from "@/features/auth/route-guards";
import { Card } from "@/components/ui/card";
import { RegisterForm } from "@/features/auth/register-form";

export default function RegisterPage() {
  return (
    <GuestRoute>
      <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-8">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(99,102,241,0.2),transparent_35%),radial-gradient(circle_at_85%_10%,rgba(245,158,11,0.15),transparent_35%)]" />
        <Card className="relative w-full max-w-xl space-y-6 border-border/80 bg-surface/90 backdrop-blur">
          <div>
            <h1 className="text-2xl font-semibold">Create your AchieveX account</h1>
            <p className="text-sm text-text-dim">Track goals, prove progress, and celebrate milestones.</p>
          </div>
          <RegisterForm />
          <p className="text-sm text-text-dim">
            Already have an account? <Link href="/login" className="text-primary">Sign in</Link>
          </p>
        </Card>
      </main>
    </GuestRoute>
  );
}
