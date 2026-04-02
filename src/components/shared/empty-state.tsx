import { Card } from "@/components/ui/card";

export function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <Card className="border-dashed border-border/80 bg-surface/30 text-center">
      <h3 className="text-lg font-semibold text-text">{title}</h3>
      <p className="mt-1 text-sm text-text-dim">{description}</p>
    </Card>
  );
}
