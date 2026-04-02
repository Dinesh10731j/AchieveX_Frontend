"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";

import { PageTitle } from "@/components/shared/page-title";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useCreateManifestation } from "@/features/manifestation/hooks";
import { manifestationSchema, type ManifestationValues } from "@/lib/validators/manifestation";

export default function NewManifestationPage() {
  const router = useRouter();
  const create = useCreateManifestation();
  const form = useForm<ManifestationValues>({
    resolver: zodResolver(manifestationSchema),
    defaultValues: {
      title: "",
      description: "",
      visibility: "public",
      category: "",
      deadline: "",
    },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    await create.mutateAsync(values);
    router.push("/manifestations");
  });

  return (
    <div className="space-y-6">
      <PageTitle title="Create a goal" subtitle="Set a clear manifestation with a measurable deadline." />
      <Card>
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input id="title" {...form.register("title")} />
            {form.formState.errors.title && <p className="text-sm text-accent">{form.formState.errors.title.message}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea id="description" {...form.register("description")} />
            {form.formState.errors.description && (
              <p className="text-sm text-accent">{form.formState.errors.description.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="visibility">Visibility</Label>
            <select
              id="visibility"
              className="flex h-11 w-full rounded-xl border border-border bg-surface px-3 text-sm text-text outline-none ring-offset-background transition placeholder:text-text-dim focus-visible:ring-2 focus-visible:ring-primary"
              {...form.register("visibility")}
            >
              <option value="public">Public</option>
              <option value="private">Private</option>
            </select>
            {form.formState.errors.visibility && (
              <p className="text-sm text-accent">{form.formState.errors.visibility.message}</p>
            )}
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Input id="category" {...form.register("category")} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="deadline">Deadline</Label>
              <Input id="deadline" type="date" {...form.register("deadline")} />
            </div>
          </div>
          <Button type="submit" disabled={create.isPending}>
            {create.isPending ? "Creating..." : "Create manifestation"}
          </Button>
        </form>
      </Card>
    </div>
  );
}
