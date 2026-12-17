import { ArrowRight, ChevronRight } from "lucide-react";
import { CampaignProgress } from "@/components/CampaignProgress";
import { ProductImage } from "@/components/ProductImage";
import { WhatsAppQuickLink } from "@/components/WhatsAppCard";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { formatCents } from "@/lib/utils";
import type { SiteContent } from "@/types";

/**
 * PRIMEIRA TELA (pensada para o celular).
 * Mostra, sem rolar: marca (no cabeçalho), produto, meta, barra,
 * mecânica resumida (R$ 1,00 e R$ 0,02), botão principal e WhatsApp.
 */
export function Hero({ content }: { content: SiteContent }) {
  const { product, campaign, site } = content;

  return (
    <section id="inicio" aria-labelledby="inicio-h1" className="scroll-mt-20 pt-3 pb-6 sm:pt-8">
      {/* Título principal da página (para leitores de tela e buscadores). */}
      <h1 id="inicio-h1" className="sr-only">
        {site.brandName}: {product.name}, versão demonstrativa
      </h1>
      <Container className="grid grid-cols-1 gap-3 lg:grid-cols-2 lg:items-center lg:gap-10">
        <div className="min-w-0 space-y-3">
          {/* Produto anunciado */}
          <a
            href="#produto"
            className="reveal flex items-center gap-3 rounded-2xl border border-line bg-navy-850/70 p-2 pr-3 transition-colors hover:border-electric-500/40"
          >
            <ProductImage image={product.images[0]} size="compact" priority className="w-12 shrink-0 rounded-xl sm:w-20" />
            <span className="min-w-0 flex-1">
              <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-cyan-400">
                Produto anunciado
              </span>
              <span id="inicio-titulo" className="block font-display text-lg font-bold leading-tight text-text-primary sm:text-xl">
                {product.name}
              </span>
              <span className="block truncate text-xs text-text-muted">
                {product.images.length ? "Ver fotos e detalhes" : "Imagem demonstrativa · detalhes a confirmar"}
              </span>
            </span>
            <ChevronRight aria-hidden className="size-5 shrink-0 text-text-muted" />
          </a>

          <div className="reveal" style={{ animationDelay: "60ms" }}>
            <CampaignProgress
              goalCents={campaign.goalCents}
              incrementCents={campaign.demonstrationIncrementCents}
            />
          </div>
        </div>

        <div className="min-w-0 space-y-3">
          {/* Mecânica resumida */}
          <div className="reveal grid grid-cols-2 gap-2" style={{ animationDelay: "120ms" }}>
            <div className="rounded-xl border border-line bg-navy-850/70 px-3 py-2">
              <p className="numeric text-xl font-extrabold text-text-primary">
                {formatCents(campaign.referenceParticipationCents)}
              </p>
              <p className="text-[11px] leading-snug text-text-secondary">valor de referência por lance</p>
            </div>
            <div className="rounded-xl border border-line bg-navy-850/70 px-3 py-2">
              <p className="numeric text-xl font-extrabold text-cyan-400">
                + {formatCents(campaign.demonstrationIncrementCents)}
              </p>
              <p className="text-[11px] leading-snug text-text-secondary">no indicador a cada lance</p>
            </div>
          </div>
          <p className="hidden text-sm leading-relaxed text-text-secondary lg:block">{campaign.description}</p>

          <div className="reveal space-y-3" style={{ animationDelay: "180ms" }}>
            <ButtonLink href="#como-funciona" size="lg" fullWidth>
              CONHECER A CAMPANHA <ArrowRight aria-hidden className="size-5" />
            </ButtonLink>
            <WhatsAppQuickLink url={site.whatsappUrl} />
          </div>
        </div>
      </Container>
    </section>
  );
}
