"use client";

import { useEffect, useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type CommentInputProps = {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  disabled?: boolean;
};

export function CommentInput({ value, onChange, onSubmit, disabled = false }: CommentInputProps) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedValue(value), 250);
    return () => window.clearTimeout(timer);
  }, [value]);

  const charCount = useMemo(() => debouncedValue.trim().length, [debouncedValue]);

  return (
    <div className="space-y-3 rounded-3xl border border-border bg-surface p-4">
      <div className="flex flex-col gap-2">
        <label htmlFor="comment-input" className="text-sm font-semibold text-text">
          Add a comment
        </label>
        <Textarea
          id="comment-input"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Share your progress or ask a question"
          className="h-28"
        />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <span className="text-xs text-text-dim">{charCount} / 400 characters</span>
        <Button type="button" onClick={onSubmit} disabled={disabled || !value.trim()}>
          Post comment
        </Button>
      </div>
    </div>
  );
}
