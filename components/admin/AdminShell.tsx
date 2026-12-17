import { ExternalLink, LogOut, ShieldCheck } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { signOut } from "@/app/admin/actions";
import { AdminNav } from "@/components/admin/AdminNav";
import { Container } from "@/components/ui/Container";

/** Moldura de todas as páginas do painel (já autenticadas). */
export function AdminShell({ email, title, children }: { email: string; title: string; children: ReactNode }) {
  return (
    <div className="flex min-h-full flex-1 flex-col">
      <header className="border-b border-line bg-ink-950/80 backdrop-blur">
        <Container className="flex h-14 items-center justify-between gap-3">
          <span className="flex min-w-0 items-center gap-2 font-display font-bold">
            <ShieldCheck aria-hidden className="size-5 shrink-0 text-cyan-400" />
            <span className="truncate">Painel</span>
          </span>
          <div className="flex items-center gap-2">
            <Link
              href="/"
              target="_blank"
              className="flex h-10 items-center gap-1.5 rounded-xl px-3 text-sm text-text-secondary ring-1 ring-line hover:text-text-primary"
            >
              <ExternalLink aria-hidden className="size-4" /> Ver site
            </Link>
            <form action={signOut}>
              <button
                type="submit"
                aria-label="Sair do painel"
                className="grid size-10 place-items-center rounded-xl text-text-secondary ring-1 ring-line hover:text-danger"
              >
                <LogOut aria-hidden className="size-4" />
              </button>
            </form>
          </div>
        </Container>
      </header>

      <main className="flex-1 py-5 sm:py-8">
        <Container className="space-y-5">
          <AdminNav />
          <div>
            <h1 className="text-2xl font-bold">{title}</h1>
            <p className="truncate text-xs text-text-muted">Conectado como {email}</p>
          </div>
          {children}
        </Container>
      </main>
    </div>
  );
}
