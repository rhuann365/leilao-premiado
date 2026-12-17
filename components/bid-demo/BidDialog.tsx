"use client";

import { Ban, CheckCircle2, Gavel, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { useBidDemo } from "@/components/bid-demo/BidDemoProvider";
import { VisitorForm } from "@/components/bid-demo/VisitorForm";
import { Button } from "@/components/ui/Button";
import { DemoBadge } from "@/components/ui/DemoBadge";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { formatCents, formatInteger, percentOf } from "@/lib/utils";

type BidDialogProps = {
  goalCents: number;
  referenceCents: number;
  incrementCents: number;
};

function StepIndicator({ step }: { step: 1 | 2 }) {
  return (
    <ol className="flex items-center gap-2 text-xs font-semibold" aria-label={`Etapa ${step} de 2`}>
      {[
        { n: 1, label: "Cadastro" },
        { n: 2, label: "Lances" },
      ].map((item) => (
        <li
          key={item.n}
          aria-current={item.n === step ? "step" : undefined}
          className={
            item.n === step
              ? "rounded-full bg-electric-500/20 px-3 py-1 text-cyan-300 ring-1 ring-electric-500/40"
              : "rounded-full px-3 py-1 text-text-muted ring-1 ring-line"
          }
        >
          {item.n}. {item.label}
        </li>
      ))}
    </ol>
  );
}

/**
 * Janela de lances em 2 etapas (DEMONSTRAÇÃO):
 * 1. Cadastro com apelido e telefone.
 * 2. Depois do cadastro, a pessoa dá quantos lances quiser.
 * O PIX aparece apenas como etapa desativada. Nada é cobrado ou salvo.
 */
export function BidDialog({ goalCents, referenceCents, incrementCents }: BidDialogProps) {
  const { isOpen, close, nickname, register, bids, maxBids, addBids, reset } = useBidDemo();
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  const accumulatedCents = bids * incrementCents;
  const reachedGoal = bids >= maxBids;
  const step = nickname ? 2 : 1;

  return (
    <dialog
      ref={dialogRef}
      onClose={close}
      onClick={(event) => {
        if (event.target === dialogRef.current) close();
      }}
      aria-labelledby="lance-titulo"
      className="m-0 mt-auto max-h-[92dvh] w-full max-w-none overflow-y-auto rounded-t-3xl border border-line-strong bg-navy-850 p-0 text-text-primary shadow-card backdrop:bg-ink-950/75 backdrop:backdrop-blur-sm open:animate-fade-up sm:m-auto sm:max-w-md sm:rounded-3xl"
    >
      <div className="space-y-5 p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:p-6">
        <div className="mx-auto h-1 w-10 rounded-full bg-line-strong sm:hidden" aria-hidden />

        <div className="flex items-start justify-between gap-3">
          <div className="space-y-2">
            <h2 id="lance-titulo" className="flex items-center gap-2 text-xl font-bold">
              <Gavel aria-hidden className="size-5 text-cyan-400" /> Dar lance
            </h2>
            <StepIndicator step={step} />
          </div>
          <button
            type="button"
            onClick={close}
            aria-label="Fechar"
            className="grid size-10 shrink-0 place-items-center rounded-xl border border-line text-text-secondary hover:text-text-primary"
          >
            <X aria-hidden className="size-5" />
          </button>
        </div>

        <p className="flex items-center gap-2 rounded-xl bg-warning/10 px-3 py-2 text-xs leading-snug text-warning">
          <DemoBadge className="shrink-0" />
          Simulação: nenhum lance é real e nada é cobrado.
        </p>

        {step === 1 ? (
          <div className="space-y-4">
            <p className="text-sm leading-relaxed text-text-secondary">
              Antes do primeiro lance, cadastre seu <strong className="text-text-primary">apelido</strong> e{" "}
              <strong className="text-text-primary">telefone</strong>. Depois disso, você pode dar quantos lances
              quiser.
            </p>
            <VisitorForm onSuccess={register} />
          </div>
        ) : (
          <div className="space-y-4">
            <p className="flex items-center gap-2 text-sm text-success">
              <CheckCircle2 aria-hidden className="size-4 shrink-0" />
              <span className="min-w-0 truncate">
                Cadastro conferido. Olá, <strong>{nickname}</strong>!
              </span>
            </p>

            <div className="rounded-2xl border border-line bg-ink-950/50 p-4">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs uppercase tracking-wider text-text-muted">Seus lances simulados</span>
                <span className="numeric text-2xl font-extrabold" aria-live="polite">
                  {formatInteger(bids)}
                </span>
              </div>
              <ProgressBar
                value={percentOf(accumulatedCents, goalCents)}
                label="Indicador simulado em relação à meta"
                className="mt-3"
              />
              <p className="mt-2 text-xs text-text-secondary">
                Indicador simulado: <span className="numeric font-semibold">{formatCents(accumulatedCents)}</span> de{" "}
                {formatCents(goalCents)}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <Button size="lg" onClick={() => addBids(1)} disabled={reachedGoal}>
                Dar 1 lance
              </Button>
              <Button size="lg" variant="secondary" onClick={() => addBids(10)} disabled={reachedGoal}>
                + 10 lances
              </Button>
            </div>

            <p className="text-xs leading-relaxed text-text-muted">
              Cada lance teria valor de referência de {formatCents(referenceCents)} e somaria{" "}
              {formatCents(incrementCents)} ao indicador.
              {reachedGoal && " A meta foi atingida na simulação. Ninguém é contemplado: é apenas uma demonstração."}
            </p>

            <div className="flex items-start gap-3 rounded-xl border border-dashed border-line-strong px-4 py-3">
              <Ban aria-hidden className="mt-0.5 size-4 shrink-0 text-text-muted" />
              <p className="text-xs leading-relaxed text-text-secondary">
                <strong className="text-text-primary">Pagamento via PIX: desativado.</strong> Nesta versão nenhum
                valor é cobrado. O pagamento só poderá existir depois da análise jurídica e das autorizações
                exigidas.
              </p>
            </div>

            <button
              type="button"
              onClick={reset}
              className="w-full text-center text-xs text-text-muted underline underline-offset-2 hover:text-text-secondary"
            >
              Zerar simulação e sair do cadastro
            </button>
          </div>
        )}
      </div>
    </dialog>
  );
}
