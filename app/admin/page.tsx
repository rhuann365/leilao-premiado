import { ChevronRight, CircleAlert, Lock, Megaphone, MessageCircle, Package, Settings } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { AdminLoading } from "@/components/admin/AdminLoading";
import { AdminShell } from "@/components/admin/AdminShell";
import { Card } from "@/components/ui/Card";
import { getAdminData } from "@/lib/admin-data";
import { formatBRL } from "@/lib/utils";

const dateFormat = new Intl.DateTimeFormat("pt-BR", {
  dateStyle: "short",
  timeStyle: "short",
  timeZone: "America/Sao_Paulo",
});

function when(value?: string) {
  return value ? dateFormat.format(new Date(value)) : "—";
}

async function Overview() {
  const { admin, product, campaign, site, loadError } = await getAdminData();

  const sections = [
    {
      href: "/admin/produto",
      icon: Package,
      title: "Produto",
      summary: product ? product.name : "Sem produto cadastrado",
      updated: product?.updated_at,
    },
    {
      href: "/admin/campanha",
      icon: Megaphone,
      title: "Campanha",
      summary: campaign ? `Meta de referência ${formatBRL(Number(campaign.goal_amount))}` : "Sem campanha",
      updated: campaign?.updated_at,
    },
    {
      href: "/admin/contato",
      icon: MessageCircle,
      title: "Contato",
      summary: site?.whatsapp_url ? "Link do grupo cadastrado" : "Sem link do WhatsApp",
      updated: site?.updated_at,
    },
    {
      href: "/admin/configuracoes",
      icon: Settings,
      title: "Configurações",
      summary: site ? `Nome: ${site.brand_name}` : "—",
      updated: site?.updated_at,
    },
  ];

  return (
    <AdminShell email={admin.email} title="Visão geral">
      {loadError && (
        <p role="alert" className="flex gap-2 rounded-xl border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-danger">
          <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0" />
          Não foi possível carregar todos os dados do banco. Recarregue a página.
        </p>
      )}

      <Card className="space-y-2">
        <p className="flex items-center gap-2 font-semibold text-warning">
          <Lock aria-hidden className="size-4" /> Modo demonstração ligado
        </p>
        <p className="text-sm text-text-secondary">
          Pagamentos, PIX e participação real estão desativados nesta versão. Os lances do site são apenas
          simulação no celular de quem visita e não são gravados.
        </p>
      </Card>

      <ul className="grid gap-3 sm:grid-cols-2">
        {sections.map((section) => (
          <li key={section.href}>
            <Link
              href={section.href}
              className="flex items-center gap-3 rounded-2xl border border-line bg-navy-850/80 p-4 transition-colors hover:border-electric-500/50"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-electric-500/15 text-cyan-300">
                <section.icon aria-hidden className="size-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-semibold">{section.title}</span>
                <span className="block truncate text-sm text-text-secondary">{section.summary}</span>
                <span className="block text-xs text-text-muted">Atualizado em {when(section.updated)}</span>
              </span>
              <ChevronRight aria-hidden className="size-5 shrink-0 text-text-muted" />
            </Link>
          </li>
        ))}
      </ul>

      <p className="text-xs text-text-muted">
        Logo e cores do site ficam no código e não são alterados por aqui.
      </p>
    </AdminShell>
  );
}

export default function AdminPage() {
  return (
    <Suspense fallback={<AdminLoading />}>
      <Overview />
    </Suspense>
  );
}
