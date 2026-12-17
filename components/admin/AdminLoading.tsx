import { Container } from "@/components/ui/Container";
import { Skeleton } from "@/components/ui/Skeleton";

/** Esqueleto mostrado enquanto o painel confere o login e carrega os dados. */
export function AdminLoading() {
  return (
    <Container className="space-y-5 py-8" aria-busy="true">
      <span className="sr-only">Carregando o painel…</span>
      <div className="flex gap-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-10 w-24 rounded-xl" />
        ))}
      </div>
      <Skeleton className="h-8 w-48" />
      <Skeleton className="h-40 w-full rounded-2xl" />
      <Skeleton className="h-40 w-full rounded-2xl" />
    </Container>
  );
}
