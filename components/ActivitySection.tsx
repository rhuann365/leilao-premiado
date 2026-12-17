import { Activity, History, ListChecks, TrendingUp } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { DemoBadge } from "@/components/ui/DemoBadge";

const previews = [
  { icon: TrendingUp, label: "Atualização do progresso" },
  { icon: ListChecks, label: "Registro de atividade" },
  { icon: History, label: "Histórico" },
];

/**
 * Área de atividade. Não existe nenhum registro real autorizado,
 * então mostra apenas a mensagem padrão e o formato que os itens terão.
 * Nenhum nome, telefone ou participação é inventado.
 */
export function ActivitySection() {
  return (
    <section id="atividade" aria-labelledby="atividade-titulo" className="scroll-mt-20">
      <Card padding="lg" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-electric-500/15 text-cyan-400 ring-1 ring-electric-500/30">
              <Activity aria-hidden className="size-5" />
            </span>
            <h2 id="atividade-titulo" className="text-xl font-bold sm:text-2xl">
              Atividade
            </h2>
          </div>
          <DemoBadge />
        </div>

        <p className="rounded-xl border border-dashed border-line-strong bg-ink-950/40 px-4 py-6 text-center text-sm text-text-secondary">
          Os registros de atividade aparecerão aqui quando a plataforma estiver habilitada.
        </p>

        <div>
          <p className="mb-2 text-xs text-text-muted">Tipos de registro previstos (sem dados):</p>
          <ul className="grid gap-2 sm:grid-cols-3">
            {previews.map((item) => (
              <li
                key={item.label}
                className="flex items-center gap-2 rounded-xl border border-line bg-ink-950/30 px-3 py-2.5 text-sm text-text-secondary"
              >
                <item.icon aria-hidden className="size-4 shrink-0 text-text-muted" />
                Demonstração de {item.label.toLowerCase()}
              </li>
            ))}
          </ul>
        </div>
      </Card>
    </section>
  );
}
