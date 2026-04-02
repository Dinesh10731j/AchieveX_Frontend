import Link from "next/link";

import { Card } from "@/components/ui/card";
import { ForgotPasswordForm } from "@/features/auth/forgot-password-form";

export default function ForgotPasswordPage() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-8">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(99,102,241,0.2),transparent_35%),radial-gradient(circle_at_85%_10%,rgba(34,197,94,0.15),transparent_35%)]" />
      <Card className="relative w-full max-w-md space-y-6 border-border/80 bg-surface/90 backdrop-blur">
        <div>
          <h1 className="text-2xl font-semibold">Reset your password</h1>
          <p className="text-sm text-text-dim">Enter your email to receive reset instructions.</p>
        </div>
        <ForgotPasswordForm />
        <p className="text-sm text-text-dim">
          Back to <Link href="/login" className="text-primary">Login</Link>
        </p>
      </Card>
    </main>
  );
}
