"use client";

import { CircleAlert, Loader2, LogIn } from "lucide-react";
import { startTransition, useActionState } from "react";
import { signIn } from "@/app/admin/actions";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const input =
  "h-12 w-full rounded-xl border bg-ink-950/60 px-4 text-base text-text-primary placeholder:text-text-muted focus:border-electric-500 focus:outline-none focus:ring-2 focus:ring-electric-500/30";

export function LoginForm({ noPermission, configured }: { noPermission: boolean; configured: boolean }) {
  const [state, action, pending] = useActionState(signIn, null);
  const errors = state?.errors ?? {};
  const message = state?.message ?? (noPermission ? "Este usuário não tem permissão de administrador." : null);

  if (!configured) {
    return (
      <p className="text-sm text-warning">
        O banco de dados não está configurado neste ambiente, então o painel está desligado.
      </p>
    );
  }

  return (
    <form
      noValidate
      className="space-y-4"
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        startTransition(() => action(data));
      }}
    >
      <div className="space-y-1.5">
        <label htmlFor="email" className="text-sm font-medium">
          E-mail
        </label>
        <input
          id="email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="username"
          required
          aria-invalid={Boolean(errors.email)}
          className={cn(input, errors.email ? "border-danger" : "border-line-strong")}
        />
        {errors.email && <p className="text-sm text-danger">{errors.email}</p>}
      </div>

      <div className="space-y-1.5">
        <label htmlFor="password" className="text-sm font-medium">
          Senha
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          aria-invalid={Boolean(errors.password)}
          className={cn(input, errors.password ? "border-danger" : "border-line-strong")}
        />
        {errors.password && <p className="text-sm text-danger">{errors.password}</p>}
      </div>

      {message && !state?.errors && (
        <p role="alert" className="flex items-start gap-2 rounded-xl border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-danger">
          <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0" />
          {message}
        </p>
      )}

      <Button type="submit" size="lg" fullWidth disabled={pending}>
        {pending ? <Loader2 aria-hidden className="size-5 animate-spin" /> : <LogIn aria-hidden className="size-5" />}
        {pending ? "Entrando…" : "Entrar"}
      </Button>
    </form>
  );
}
