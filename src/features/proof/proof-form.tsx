"use client";

import { useMemo, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { proofSchema, proofTypeEnum, type ProofType, type ProofValues } from "@/lib/validators/proof";
import { useSubmitProof } from "@/features/proof/hooks";

const proofTypeOptions: Array<{ value: ProofType; label: string }> = [
  { value: "text", label: "Text proof" },
  { value: "image", label: "Image proof" },
  { value: "video", label: "Video proof" },
];

export function ProofForm() {
  const [file, setFile] = useState<File | null>(null);
  const submitProof = useSubmitProof();

  const form = useForm<ProofValues>({
    resolver: zodResolver(proofSchema),
    defaultValues: {
      manifestationId: "",
      type: proofTypeEnum.options[0],
      textContent: "",
    },
  });

  const previewUrl = useMemo(() => (file ? URL.createObjectURL(file) : null), [file]);

  const onSubmit = form.handleSubmit(async (values) => {
    const formData = new FormData();
    formData.append("manifestationId", values.manifestationId);
    formData.append("type", values.type);

    if (values.textContent) formData.append("textContent", values.textContent);
    if (file) formData.append("file", file);

    await submitProof.mutateAsync(formData);
    form.reset();
    setFile(null);
  });

  return (
    <form className="space-y-4" onSubmit={onSubmit}>
      <div className="space-y-2">
        <Label htmlFor="manifestationId">Goal ID</Label>
        <Input id="manifestationId" placeholder="goal_123" {...form.register("manifestationId")} />
        {form.formState.errors.manifestationId && (
          <p className="text-sm text-accent">{form.formState.errors.manifestationId.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="proof-type">Proof type</Label>
        <select
          id="proof-type"
          className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm text-text outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          {...form.register("type")}
        >
          {proofTypeOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {form.formState.errors.type && (
          <p className="text-sm text-accent">{form.formState.errors.type.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="proof-text">Proof text</Label>
        <Textarea id="proof-text" placeholder="What progress did you make today?" {...form.register("textContent")} />
      </div>

      <div className="space-y-2">
        <Label htmlFor="proof-file">Upload image/video</Label>
        <Input
          id="proof-file"
          type="file"
          accept="image/*,video/*"
          onChange={(event) => {
            const selected = event.target.files?.[0] ?? null;
            setFile(selected);
            form.setValue("file", selected ?? undefined);
            if (selected) {
              const inferredType = selected.type.startsWith("image/")
                ? "image"
                : selected.type.startsWith("video/")
                ? "video"
                : "text";
              form.setValue("type", inferredType as ProofType);
            }
          }}
        />
        {previewUrl && (
          <div className="rounded-xl border border-border bg-surface-muted p-3 text-sm text-text-dim">
            Preview ready: {file?.name}
          </div>
        )}
      </div>

      <Button type="submit" className="w-full" disabled={submitProof.isPending}>
        {submitProof.isPending ? "Submitting..." : "Submit proof"}
      </Button>
    </form>
  );
}
