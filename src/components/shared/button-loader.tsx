"use client";

import { LoaderCircle } from "lucide-react";

import { cn } from "@/lib/utils/cn";

type ButtonLoaderProps = {
  className?: string;
};

export function ButtonLoader({ className }: ButtonLoaderProps) {
  return <LoaderCircle className={cn("size-4 animate-spin", className)} aria-hidden="true" />;
}
