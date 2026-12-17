"use client";

import { LayoutDashboard, Megaphone, MessageCircle, Package, Settings } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const items = [
  { href: "/admin", label: "Visão geral", icon: LayoutDashboard },
  { href: "/admin/produto", label: "Produto", icon: Package },
  { href: "/admin/campanha", label: "Campanha", icon: Megaphone },
  { href: "/admin/contato", label: "Contato", icon: MessageCircle },
  { href: "/admin/configuracoes", label: "Configurações", icon: Settings },
];

/** Abas do painel. No celular, rolam para o lado. */
export function AdminNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Seções do painel" className="-mx-4 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:px-0">
      <ul className="flex gap-2">
        {items.map((item) => {
          const active = pathname === item.href;
          return (
            <li key={item.href} className="shrink-0">
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex h-10 items-center gap-2 rounded-xl px-3 text-sm font-medium transition-colors",
                  active
                    ? "bg-electric-500/20 text-cyan-300 ring-1 ring-electric-500/40"
                    : "text-text-secondary ring-1 ring-line hover:text-text-primary",
                )}
              >
                <item.icon aria-hidden className="size-4" />
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
