import { cn } from "@/lib/utils/cn";

export function PageTitle({
  title,
  subtitle,
  className,
}: {
  title: string;
  subtitle?: string;
  className?: string;
}) {
  return (
    <div className={cn("space-y-1", className)}>
      <h1 className="text-2xl font-semibold md:text-3xl">{title}</h1>
      {subtitle && <p className="text-sm text-text-dim md:text-base">{subtitle}</p>}
    </div>
  );
}
