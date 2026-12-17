"use client";

import Link from "next/link";
import { useId, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { formatBrazilianPhone, visitorSchema } from "@/lib/validations";

type Errors = Partial<Record<"name" | "phone" | "consent", string>>;

const inputClass =
  "h-12 w-full rounded-xl border bg-ink-950/60 px-4 text-base text-text-primary placeholder:text-text-muted transition-colors focus:border-electric-500 focus:outline-none focus:ring-2 focus:ring-electric-500/30";

/**
 * Cadastro (etapa 1): apelido + telefone + consentimento.
 * Valida no próprio aparelho. O telefone é descartado logo após a
 * validação; só o apelido segue, para a saudação na tela.
 */
export function VisitorForm({ onSuccess }: { onSuccess: (nickname: string) => void }) {
  const id = useId();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Errors>({});

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = visitorSchema.safeParse({ name, phone, consent });

    if (!result.success) {
      const next: Errors = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0] as keyof Errors;
        next[field] ??= issue.message;
      }
      setErrors(next);
      return;
    }

    setErrors({});
    setPhone("");
    onSuccess(result.data.name);
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-1.5">
        <label htmlFor={`${id}-name`} className="text-sm font-medium text-text-primary">
          Apelido
        </label>
        <input
          id={`${id}-name`}
          name="name"
          type="text"
          autoComplete="nickname"
          maxLength={40}
          value={name}
          onChange={(e) => setName(e.target.value)}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? `${id}-name-error` : undefined}
          placeholder="Como você quer ser chamado"
          className={cn(inputClass, errors.name ? "border-danger" : "border-line-strong")}
        />
        {errors.name && (
          <p id={`${id}-name-error`} className="text-sm text-danger">
            {errors.name}
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <label htmlFor={`${id}-phone`} className="text-sm font-medium text-text-primary">
          Número de telefone
        </label>
        <input
          id={`${id}-phone`}
          name="phone"
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          value={phone}
          onChange={(e) => setPhone(formatBrazilianPhone(e.target.value))}
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={errors.phone ? `${id}-phone-error` : `${id}-phone-hint`}
          placeholder="(11) 91234-5678"
          className={cn(inputClass, "numeric", errors.phone ? "border-danger" : "border-line-strong")}
        />
        {errors.phone ? (
          <p id={`${id}-phone-error`} className="text-sm text-danger">
            {errors.phone}
          </p>
        ) : (
          <p id={`${id}-phone-hint`} className="text-xs text-text-muted">
            O número nunca é exibido publicamente.
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-line bg-ink-950/40 p-3">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? `${id}-consent-error` : undefined}
            className="mt-0.5 size-5 shrink-0 accent-electric-500"
          />
          <span className="text-sm leading-relaxed text-text-secondary">
            Concordo com o uso do meu apelido e número apenas para contato sobre este projeto, conforme a{" "}
            <Link href="/privacidade" className="text-cyan-400 underline underline-offset-2">
              Política de privacidade
            </Link>
            .
          </span>
        </label>
        {errors.consent && (
          <p id={`${id}-consent-error`} className="text-sm text-danger">
            {errors.consent}
          </p>
        )}
      </div>

      <Button type="submit" size="lg" fullWidth>
        Continuar
      </Button>
      <p className="text-center text-xs text-text-muted">
        Demonstração: nada é enviado nem salvo. O número é apagado logo após a conferência.
      </p>
    </form>
  );
}
