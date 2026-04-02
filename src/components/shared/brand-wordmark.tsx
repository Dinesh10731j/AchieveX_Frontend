import { cn } from "@/lib/utils/cn";

type BrandWordmarkProps = {
  className?: string;
  sizeClassName?: string;
};

export function BrandWordmark({ className, sizeClassName = "text-xl" }: BrandWordmarkProps) {
  return (
    <span className={cn("inline-flex items-center font-display font-semibold tracking-tight text-text", sizeClassName, className)}>
      Achieve
      <span className="brand-gradient-x ml-0.5">X</span>
    </span>
  );
}
