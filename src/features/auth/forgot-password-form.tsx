"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { MailCheck } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { FormField } from "@/components/shared/form-field";
import { Button } from "@/components/ui/button";
import { forgotPasswordSchema, type ForgotPasswordValues } from "@/lib/validators/auth";

export function ForgotPasswordForm() {
  const [sent, setSent] = useState(false);
  const form = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: "" },
  });

  const onSubmit = form.handleSubmit(async () => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    setSent(true);
  });

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <FormField
        id="email"
        label="Account Email"
        type="email"
        placeholder="you@achievex.com"
        error={form.formState.errors.email?.message}
        {...form.register("email")}
      />
      <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
        {form.formState.isSubmitting ? "Sending..." : "Send reset link"}
      </Button>
      {sent && (
        <p className="inline-flex items-center gap-2 text-sm text-secondary">
          <MailCheck className="size-4" /> Reset instructions sent to your inbox.
        </p>
      )}
    </form>
  );
}
