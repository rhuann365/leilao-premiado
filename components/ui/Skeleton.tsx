import { cn } from "@/lib/utils";

/** Bloco cinza animado usado enquanto um conteúdo carrega. */
export function Skeleton({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("relative overflow-hidden rounded-lg bg-navy-800", className)}>
      <span className="absolute inset-0 animate-shimmer bg-gradient-to-r from-transparent via-white/5 to-transparent" />
    </div>
  );
}
