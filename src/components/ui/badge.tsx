import * as React from "react";

import { cn } from "@/lib/utils/cn";

type BadgeProps = React.HTMLAttributes<HTMLSpanElement> & {
  tone?: "neutral" | "success" | "warning";
};

export function Badge({ className, tone = "neutral", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold",
        {
          "bg-primary/20 text-primary": tone === "neutral",
          "bg-secondary/20 text-secondary": tone === "success",
          "bg-accent/20 text-accent": tone === "warning",
        },
        className,
      )}
      {...props}
    />
  );
}
