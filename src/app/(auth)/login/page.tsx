import Link from "next/link";

import { GuestRoute } from "@/features/auth/route-guards";
import { Card } from "@/components/ui/card";
import { LoginForm } from "@/features/auth/login-form";

export default function LoginPage() {
  return (
    <GuestRoute>
      <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-8">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(99,102,241,0.2),transparent_35%),radial-gradient(circle_at_85%_10%,rgba(34,197,94,0.15),transparent_35%)]" />
        <Card className="relative w-full max-w-md space-y-6 border-border/80 bg-surface/90 backdrop-blur">
          <div>
            <h1 className="text-2xl font-semibold">Welcome back</h1>
            <p className="text-sm text-text-dim">Continue your manifestation journey.</p>
          </div>
          <LoginForm />
          <p className="text-sm text-text-dim">
            New here? <Link href="/register" className="text-primary">Create account</Link>
          </p>
        </Card>
      </main>
    </GuestRoute>
  );
}
