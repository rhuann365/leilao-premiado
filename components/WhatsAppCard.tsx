import { ExternalLink, MessageCircle } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

/** Valida que o link é mesmo um convite do WhatsApp antes de exibir. */
export function isValidWhatsAppUrl(url: string | null): url is string {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return (
      parsed.protocol === "https:" &&
      ["chat.whatsapp.com", "wa.me", "api.whatsapp.com", "whatsapp.com", "www.whatsapp.com"].includes(parsed.hostname)
    );
  } catch {
    return false;
  }
}

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <span className={cn("grid shrink-0 place-items-center rounded-xl bg-[#25D366]/15 text-[#25D366] ring-1 ring-[#25D366]/30", className)}>
      <MessageCircle aria-hidden className="size-1/2" />
    </span>
  );
}

/** Linha compacta para a primeira tela do celular. */
export function WhatsAppQuickLink({ url }: { url: string | null }) {
  const valid = isValidWhatsAppUrl(url);
  const content = (
    <>
      <WhatsAppIcon className="size-9" />
      <span className="flex-1 text-left">
        <span className="block text-sm font-semibold text-text-primary">Entre no nosso grupo</span>
        <span className="block text-xs text-text-muted">
          {valid ? "Acompanhe as informações e tire suas dúvidas." : "Link do grupo em configuração."}
        </span>
      </span>
      {valid && <ExternalLink aria-hidden className="size-4 text-text-muted" />}
    </>
  );

  const classes =
    "flex items-center gap-3 rounded-xl border border-line bg-navy-850/70 px-3 py-2 transition-colors hover:border-[#25D366]/40";

  return valid ? (
    <a href={url} target="_blank" rel="noopener noreferrer" className={classes}>
      {content}
    </a>
  ) : (
    <a href="#whatsapp" className={classes}>
      {content}
    </a>
  );
}

/** Card completo de contato pelo WhatsApp. */
export function WhatsAppCard({ url }: { url: string | null }) {
  const valid = isValidWhatsAppUrl(url);

  return (
    <section id="whatsapp" aria-labelledby="whatsapp-titulo" className="scroll-mt-20">
      <Card padding="lg">
        <div className="flex items-start gap-4">
          <WhatsAppIcon className="size-12" />
          <div className="space-y-1">
            <h2 id="whatsapp-titulo" className="text-xl font-bold">
              Entre no nosso grupo
            </h2>
            <p className="text-sm text-text-secondary">Acompanhe as informações e tire suas dúvidas.</p>
          </div>
        </div>
        <div className="mt-5">
          {valid ? (
            <ButtonLink
              href={url}
              external
              size="lg"
              fullWidth
              className="from-[#1faa52] to-[#25D366] shadow-none"
            >
              Abrir grupo no WhatsApp <ExternalLink aria-hidden className="size-4" />
            </ButtonLink>
          ) : (
            <p className="rounded-xl border border-line bg-ink-950/50 px-4 py-3 text-sm text-text-secondary">
              <strong className="text-text-primary">Configuração pendente.</strong> O link de convite do grupo
              ainda não foi cadastrado pelo administrador.
            </p>
          )}
        </div>
      </Card>
    </section>
  );
}
