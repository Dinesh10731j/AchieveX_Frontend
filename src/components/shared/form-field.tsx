import * as React from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils/cn";

type FormFieldProps = {
  id: string;
  label: string;
  error?: string;
  className?: string;
} & React.ComponentProps<typeof Input>;

export function FormField({ id, label, error, className, ...props }: FormFieldProps) {
  return (
    <div className={cn("space-y-2", className)}>
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} {...props} />
      {error && <p className="text-sm text-accent">{error}</p>}
    </div>
  );
}
