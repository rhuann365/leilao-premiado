import { FlaskConical, Gamepad2 } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";

type FooterProps = {
  brandName: string;
  contactInformation: string | null;
};

export function Footer({ brandName, contactInformation }: FooterProps) {
  // Ano fixo de propósito: a página é gerada de forma estática.
  const year = 2026;

  return (
    <footer className="mt-auto border-t border-line bg-ink-900/80">
      <Container className="space-y-6 py-10">
        <div className="flex items-center gap-2">
          <span className="grid size-8 place-items-center rounded-lg bg-electric-500/15 text-cyan-400 ring-1 ring-electric-500/30">
            <Gamepad2 aria-hidden className="size-[18px]" />
          </span>
          <span className="font-display font-extrabold tracking-wide">{brandName}</span>
        </div>

        <div className="grid gap-6 text-sm sm:grid-cols-3">
          <div className="space-y-1">
            <h2 className="font-semibold text-text-primary">Contato</h2>
            <p className="text-text-secondary">{contactInformation ?? "Em configuração."}</p>
            <Link href="/#whatsapp" className="text-cyan-400 underline underline-offset-2">
              Grupo do WhatsApp
            </Link>
          </div>
          <nav aria-label="Documentos" className="space-y-1">
            <h2 className="font-semibold text-text-primary">Documentos</h2>
            <ul className="space-y-1">
              <li>
                <Link href="/privacidade" className="text-text-secondary hover:text-text-primary">
                  Política de privacidade
                </Link>
              </li>
              <li>
                <Link href="/termos" className="text-text-secondary hover:text-text-primary">
                  Termos de uso
                </Link>
              </li>
            </ul>
          </nav>
          <div className="space-y-1">
            <h2 className="flex items-center gap-1.5 font-semibold text-warning">
              <FlaskConical aria-hidden className="size-4" /> Versão demonstrativa
            </h2>
            <p className="text-text-secondary">
              Este site apenas apresenta uma proposta. Não aceita lances reais, inscrições ou pagamentos, e não
              realiza sorteios nem premiações.
            </p>
          </div>
        </div>

        <p className="border-t border-line pt-6 text-xs text-text-muted">
          © {year} {brandName}. Todos os direitos reservados.
        </p>
      </Container>
    </footer>
  );
}
