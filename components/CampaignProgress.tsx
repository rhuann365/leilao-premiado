"use client";

import { BidButton } from "@/components/bid-demo/BidButton";
import { useBidDemo } from "@/components/bid-demo/BidDemoProvider";
import { Card } from "@/components/ui/Card";
import { DemoBadge } from "@/components/ui/DemoBadge";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { formatCents, formatInteger, percentOf } from "@/lib/utils";

type CampaignProgressProps = {
  goalCents: number;
  incrementCents: number;
};

/**
 * Card principal: META DE REFERÊNCIA.
 *
 * Começa em zero, porque não existe nenhum lance real. Os lances da
 * demonstração (janela "Dar lance") só mudam a tela de quem está usando.
 */
export function CampaignProgress({ goalCents, incrementCents }: CampaignProgressProps) {
  const { bids } = useBidDemo();

  const accumulatedCents = Math.min(bids * incrementCents, goalCents);
  const remainingCents = Math.max(goalCents - accumulatedCents, 0);
  const percent = percentOf(accumulatedCents, goalCents);

  const stats = [
    { label: "Acumulado", value: formatCents(accumulatedCents) },
    { label: "Percentual", value: `${percent.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}%` },
    { label: "Restante", value: formatCents(remainingCents) },
  ];

  return (
    <Card tone="highlight" padding="md" className="overflow-hidden">
      <section id="meta" aria-labelledby="meta-titulo" className="scroll-mt-24">
        <div className="flex items-center justify-between gap-2">
          <h2 id="meta-titulo" className="whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.14em] text-cyan-300 sm:tracking-[0.2em]">
            Meta de referência
          </h2>
          <DemoBadge />
        </div>

        <p className="numeric mt-1 text-[2.9rem] font-extrabold leading-none text-text-primary sm:text-6xl">
          {formatCents(goalCents)}
        </p>

        <ProgressBar value={percent} label="Progresso demonstrativo em relação à meta" className="mt-3 sm:mt-4" />

        <dl className="mt-3 grid grid-cols-3 gap-2">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-xl bg-ink-950/50 px-2 py-2 text-center ring-1 ring-line">
              <dt className="text-[10px] font-medium uppercase tracking-wider text-text-muted">{stat.label}</dt>
              <dd className="numeric mt-0.5 text-sm font-bold text-text-primary sm:text-base">{stat.value}</dd>
            </div>
          ))}
        </dl>

        <BidButton fullWidth className="mt-3" />
        <p className="mt-1.5 text-[11px] leading-snug text-text-muted" aria-live="polite">
          {bids === 0
            ? "Valores zerados: não existe lance real."
            : `Simulação só na sua tela: ${formatInteger(bids)} lances hipotéticos. Nada é salvo ou cobrado.`}
        </p>
      </section>
    </Card>
  );
}
