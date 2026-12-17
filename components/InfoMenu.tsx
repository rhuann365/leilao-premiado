"use client";

import { Info, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const links = [
  { href: "#meta", label: "Meta e progresso" },
  { href: "#como-funciona", label: "Como funciona a proposta" },
  { href: "#sobre", label: "Sobre esta venda" },
  { href: "#produto", label: "Sobre o produto" },
  { href: "#como-dar-lance", label: "Como dar um lance" },
  { href: "#whatsapp", label: "Grupo do WhatsApp" },
  { href: "#entrega", label: "Entrega" },
  { href: "#perguntas", label: "Perguntas frequentes" },
];

/** Botão de informações do cabeçalho, com menu organizado para o celular. */
export function InfoMenu() {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    function onClick(event: MouseEvent) {
      const target = event.target as Node;
      if (!panelRef.current?.contains(target) && !buttonRef.current?.contains(target)) {
        setOpen(false);
      }
    }

    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  return (
    <div className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Fechar informações" : "Abrir informações"}
        onClick={() => setOpen((value) => !value)}
        className="grid size-10 place-items-center rounded-xl border border-line bg-navy-850/80 text-text-secondary transition-colors hover:border-electric-500/50 hover:text-text-primary"
      >
        {open ? <X aria-hidden className="size-5" /> : <Info aria-hidden className="size-5" />}
      </button>

      <div
        ref={panelRef}
        id={panelId}
        hidden={!open}
        className={cn(
          "absolute right-0 top-12 w-[min(20rem,calc(100vw-2rem))] rounded-2xl border border-line-strong bg-navy-850 p-2 shadow-card",
          open && "animate-fade-up",
        )}
      >
        <nav aria-label="Seções da página">
          <ul>
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-3 py-3 text-sm font-medium text-text-primary transition-colors hover:bg-white/5"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="mt-1 rounded-xl bg-warning/10 px-3 py-2.5 text-xs leading-relaxed text-warning">
          Versão demonstrativa: não aceita lances reais, inscrições nem pagamentos.
        </p>
      </div>
    </div>
  );
}
