import { ArrowLeft, FlaskConical } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/Card";
import { siteContent } from "@/lib/site-content";
import { Container } from "@/components/ui/Container";

/** Moldura simples para as páginas de documentos (privacidade, termos). */
export function LegalPage({ title, updatedAt, children }: { title: string; updatedAt: string; children: ReactNode }) {
  return (
    <>
    <main className="flex-1 py-8 sm:py-12">
      <Container className="space-y-6">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary">
          <ArrowLeft aria-hidden className="size-4" /> Voltar ao início
        </Link>
        <header className="space-y-2">
          <h1 className="text-2xl font-bold sm:text-3xl">{title}</h1>
          <p className="text-xs text-text-muted">Atualizado em {updatedAt}</p>
        </header>
        <p className="flex items-start gap-2 rounded-xl border border-warning/25 bg-warning/[0.07] px-4 py-3 text-sm text-warning">
          <FlaskConical aria-hidden className="mt-0.5 size-4 shrink-0" />
          Texto preliminar da versão demonstrativa. Antes de qualquer operação real, este documento será revisado
          juridicamente e substituído pela versão definitiva.
        </p>
        <Card padding="lg">
          <div className="space-y-5 text-[15px] leading-relaxed text-text-secondary [&_h2]:mb-2 [&_h2]:text-lg [&_h2]:font-bold [&_h2]:text-text-primary [&_li]:ml-5 [&_li]:list-disc">
            {children}
          </div>
        </Card>
      </Container>
    </main>
    <Footer brandName={siteContent.site.brandName} contactInformation={siteContent.site.contactInformation} />
    </>
  );
}
