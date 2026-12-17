import { ShieldCheck } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { LoginForm } from "@/components/admin/LoginForm";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Skeleton } from "@/components/ui/Skeleton";
import { checkAdmin } from "@/lib/auth";
import { isSupabaseConfigured } from "@/lib/supabase/config";

/** Se já estiver logado como administrador, vai direto para o painel. */
async function LoginContent({ searchParams }: { searchParams: Promise<{ motivo?: string }> }) {
  const [check, params] = await Promise.all([checkAdmin(), searchParams]);
  if (check.status === "admin") redirect("/admin");

  const noPermission = params.motivo === "sem-permissao" || check.status === "forbidden";
  return <LoginForm noPermission={noPermission} configured={isSupabaseConfigured} />;
}

export default function AdminLoginPage({ searchParams }: { searchParams: Promise<{ motivo?: string }> }) {
  return (
    <main className="flex flex-1 items-center py-10">
      <Container className="max-w-md md:max-w-md lg:max-w-md">
        <div className="mb-6 text-center">
          <span className="mx-auto mb-3 grid size-12 place-items-center rounded-2xl bg-electric-500/15 text-cyan-300 ring-1 ring-electric-500/30">
            <ShieldCheck aria-hidden className="size-6" />
          </span>
          <h1 className="text-2xl font-bold">Painel administrativo</h1>
          <p className="mt-1 text-sm text-text-secondary">Acesso restrito ao administrador do site.</p>
        </div>

        <Card>
          <Suspense
            fallback={
              <div className="space-y-4" aria-busy="true">
                <Skeleton className="h-12 w-full rounded-xl" />
                <Skeleton className="h-12 w-full rounded-xl" />
                <Skeleton className="h-14 w-full rounded-xl" />
              </div>
            }
          >
            <LoginContent searchParams={searchParams} />
          </Suspense>
        </Card>

        <p className="mt-6 text-center text-sm">
          <Link href="/" className="text-text-secondary underline-offset-4 hover:text-text-primary hover:underline">
            Voltar para o site
          </Link>
        </p>
      </Container>
    </main>
  );
}
