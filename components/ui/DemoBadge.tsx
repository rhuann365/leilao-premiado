import { FlaskConical } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Selo que identifica qualquer número ou conteúdo como DEMONSTRATIVO.
 * Use sempre ao lado de valores que não são reais.
 */
export function DemoBadge({ label = "Demonstrativo", className }: { label?: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-warning/30 bg-warning/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-warning",
        className,
      )}
    >
      <FlaskConical aria-hidden className="size-3.5" />
      {label}
    </span>
  );
}
