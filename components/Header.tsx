import { Gamepad2, MessageCircle } from "lucide-react";
import { InfoMenu } from "@/components/InfoMenu";
import { isValidWhatsAppUrl } from "@/components/WhatsAppCard";
import { Container } from "@/components/ui/Container";

type HeaderProps = {
  brandName: string;
  whatsappUrl: string | null;
};

/** Cabeçalho compacto e fixo no topo. Ocupa pouca altura no celular. */
export function Header({ brandName, whatsappUrl }: HeaderProps) {
  const [first, ...rest] = brandName.split(" ");
  const validWhatsApp = isValidWhatsAppUrl(whatsappUrl);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink-950/80 backdrop-blur-md supports-[backdrop-filter]:bg-ink-950/65">
      <Container className="flex h-14 items-center justify-between gap-3">
        <a href="#inicio" className="flex min-w-0 items-center gap-2" aria-label={`${brandName}, voltar ao início`}>
          <span className="hidden size-8 shrink-0 place-items-center min-[360px]:grid rounded-lg bg-electric-500/15 text-cyan-400 ring-1 ring-electric-500/30">
            <Gamepad2 aria-hidden className="size-[18px]" />
          </span>
          <span className="truncate font-display text-[15px] font-extrabold tracking-wide min-[360px]:text-base">
            {first} {rest.length > 0 && <span className="text-cyan-400">{rest.join(" ")}</span>}
          </span>
        </a>

        <div className="flex items-center gap-2">
          <a
            href={validWhatsApp ? whatsappUrl : "#whatsapp"}
            {...(validWhatsApp ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            aria-label={validWhatsApp ? "Abrir grupo do WhatsApp" : "WhatsApp: link do grupo em configuração"}
            className="grid size-10 place-items-center rounded-xl border border-[#25D366]/30 bg-[#25D366]/10 text-[#25D366] transition-colors hover:bg-[#25D366]/20"
          >
            <MessageCircle aria-hidden className="size-5" />
          </a>
          <InfoMenu />
        </div>
      </Container>
    </header>
  );
}
