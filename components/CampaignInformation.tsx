import { Coins, Target, TrendingUp } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { DemoBadge } from "@/components/ui/DemoBadge";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { formatCents, formatInteger } from "@/lib/utils";

type CampaignInformationProps = {
  goalCents: number;
  referenceParticipationCents: number;
  incrementCents: number;
};

/** "Como funciona a proposta": três blocos explicativos. */
export function CampaignInformation({
  goalCents,
  referenceParticipationCents,
  incrementCents,
}: CampaignInformationProps) {
  const participationsToGoal = Math.ceil(goalCents / incrementCents);

  const blocks = [
    {
      icon: Coins,
      title: "Valor de referência",
      highlight: formatCents(referenceParticipationCents),
      text: "Valor de referência por lance previsto na proposta.",
    },
    {
      icon: TrendingUp,
      title: "Indicador de progresso",
      highlight: `+ ${formatCents(incrementCents)}`,
      text: `Cada lance acrescentaria ${formatCents(incrementCents)} ao indicador, conforme a mecânica proposta. Seriam necessários ${formatInteger(participationsToGoal)} lances para chegar a ${formatCents(goalCents)}.`,
    },
    {
      icon: Target,
      title: "Conclusão da meta",
      highlight: formatCents(goalCents),
      text: "A proposta original prevê que a conclusão da meta determine a pessoa contemplada com o produto.",
    },
  ];

  return (
    <section id="como-funciona" aria-labelledby="como-funciona-titulo" className="scroll-mt-20 space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <SectionTitle
          id="como-funciona-titulo"
          eyebrow="Mecânica proposta"
          title="Como funcionaria a proposta"
        />
        <DemoBadge label="Ainda não habilitada" />
      </div>

      <ol className="grid gap-3 lg:grid-cols-3">
        {blocks.map((block, index) => (
          <li key={block.title}>
            <Card className="h-full">
              <div className="flex items-center gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-electric-500/15 text-cyan-400 ring-1 ring-electric-500/30">
                  <block.icon aria-hidden className="size-5" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
                    {index + 1}. {block.title}
                  </p>
                  <p className="numeric text-2xl font-extrabold text-text-primary">{block.highlight}</p>
                </div>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-text-secondary">{block.text}</p>
            </Card>
          </li>
        ))}
      </ol>

      <p className="rounded-xl border border-warning/25 bg-warning/[0.07] px-4 py-3 text-sm leading-relaxed text-warning">
        Esta é apenas a descrição de uma proposta. No momento não é possível dar lances reais, pagar ou se inscrever.
        Qualquer operação real depende de análise jurídica e das autorizações exigidas por lei.
      </p>
    </section>
  );
}
