import { Package, Truck } from "lucide-react";
import { Card } from "@/components/ui/Card";

export const DEFAULT_DELIVERY_TEXT =
  "A logística de entrega será combinada após a conclusão regular do processo e a confirmação de que todas as condições legais foram atendidas. Quando aplicável, serão fornecidas informações de postagem e rastreamento.";

/** Entrega planejada pelos Correios, sem prometer prazo ou frete grátis. */
export function DeliveryInformation({ text }: { text: string | null }) {
  return (
    <section id="entrega" aria-labelledby="entrega-titulo" className="scroll-mt-20">
      <Card padding="lg" className="space-y-4">
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-xl bg-electric-500/15 text-cyan-400 ring-1 ring-electric-500/30">
            <Truck aria-hidden className="size-5" />
          </span>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-400">Entrega</p>
            <h2 id="entrega-titulo" className="text-xl font-bold sm:text-2xl">
              Envio planejado pelos Correios
            </h2>
          </div>
        </div>
        <p className="whitespace-pre-line text-[15px] leading-relaxed text-text-secondary">
          {text ?? DEFAULT_DELIVERY_TEXT}
        </p>
        <p className="flex items-start gap-2 rounded-xl border border-line bg-ink-950/40 px-4 py-3 text-sm text-text-secondary">
          <Package aria-hidden className="mt-0.5 size-4 shrink-0 text-text-muted" />
          Prazo e valor do frete ainda não foram definidos e serão informados antes de qualquer envio.
        </p>
      </Card>
    </section>
  );
}
