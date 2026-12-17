"use client";

import { CheckCircle2, CircleAlert, Loader2, Save } from "lucide-react";
import { createContext, startTransition, useActionState, useContext, type ReactNode } from "react";
import type { FormState } from "@/app/admin/actions";
import { Button } from "@/components/ui/Button";

type Action = (prev: FormState, formData: FormData) => Promise<FormState>;

const ErrorsContext = createContext<Record<string, string>>({});
export const useFieldError = (name: string) => useContext(ErrorsContext)[name];

/**
 * Formulário do painel: envia para uma Server Action, mostra "Salvando…",
 * a mensagem de sucesso/erro e os erros de cada campo.
 * Não apaga o que foi digitado quando há erro.
 */
export function AdminForm({
  action,
  children,
  submitLabel = "Salvar alterações",
}: {
  action: Action;
  children: ReactNode;
  submitLabel?: string;
}) {
  const [state, formAction, pending] = useActionState(action, null);

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        startTransition(() => formAction(data));
      }}
      className="space-y-5"
    >
      <ErrorsContext.Provider value={state?.errors ?? {}}>{children}</ErrorsContext.Provider>

      <div className="sticky bottom-0 -mx-5 space-y-3 border-t border-line bg-navy-850/95 px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] backdrop-blur sm:static sm:mx-0 sm:border-0 sm:bg-transparent sm:p-0">
        {state && (
          <p
            role="status"
            className={
              state.ok
                ? "flex items-start gap-2 rounded-xl border border-success/30 bg-success/10 px-4 py-3 text-sm text-success"
                : "flex items-start gap-2 rounded-xl border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-danger"
            }
          >
            {state.ok ? (
              <CheckCircle2 aria-hidden className="mt-0.5 size-4 shrink-0" />
            ) : (
              <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0" />
            )}
            {state.message}
          </p>
        )}
        <Button type="submit" size="lg" fullWidth disabled={pending} className="sm:w-auto">
          {pending ? <Loader2 aria-hidden className="size-5 animate-spin" /> : <Save aria-hidden className="size-5" />}
          {pending ? "Salvando…" : submitLabel}
        </Button>
      </div>
    </form>
  );
}
