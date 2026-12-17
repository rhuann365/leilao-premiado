"use client";

import { CheckCircle2, Lock, Phone, ListOrdered } from "lucide-react";
import { BidButton } from "@/components/bid-demo/BidButton";
import { useBidDemo } from "@/components/bid-demo/BidDemoProvider";
import { Card } from "@/components/ui/Card";
import { DemoBadge } from "@/components/ui/DemoBadge";

/**
 * "Como dar um lance": explica as 2 etapas e abre a janela de demonstração.
 */
export function VisitorIdentification() {
  const { nickname } = useBidDemo();

  const steps = [
    {
      icon: Phone,
      title: "Cadastro",
      text: "Na hora do primeiro lance, aparece o pedido de apelido e número de telefone.",
      done: Boolean(nickname),
    },
    {
      icon: ListOrdered,
      title: "Lances",
      text: "Depois do cadastro, você pode dar quantos lances quiser.",
      done: false,
    },
  ];

  return (
    <section id="como-dar-lance" aria-labelledby="como-dar-lance-titulo" className="scroll-mt-20">
      <Card padding="lg" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="como-dar-lance-titulo" className="text-xl font-bold sm:text-2xl">
            Como dar um lance
          </h2>
          <DemoBadge />
        </div>

        <ol className="space-y-3">
          {steps.map((step, index) => (
            <li key={step.title} className="flex gap-3 rounded-xl border border-line bg-ink-950/40 p-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-electric-500/15 text-cyan-400 ring-1 ring-electric-500/30">
                {step.done ? <CheckCircle2 aria-hidden className="size-5 text-success" /> : <step.icon aria-hidden className="size-5" />}
              </span>
              <div>
                <p className="text-sm font-semibold text-text-primary">
                  Etapa {index + 1}: {step.title}
                  {step.done && <span className="ml-2 text-xs font-medium text-success">feito</span>}
                </p>
                <p className="text-sm leading-relaxed text-text-secondary">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <BidButton variant="primary" size="lg" fullWidth />

        <p className="flex items-start gap-2 text-xs leading-relaxed text-text-muted">
          <Lock aria-hidden className="mt-0.5 size-3.5 shrink-0" />
          Nesta versão demonstrativa, nenhum dado sai do seu aparelho, nenhum lance é registrado e nenhum PIX é
          cobrado. Quando houver armazenamento, ele só acontecerá com seu consentimento e finalidade definida.
        </p>
      </Card>
    </section>
  );
}
