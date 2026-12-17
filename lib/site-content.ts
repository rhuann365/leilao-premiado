import { cacheLife, cacheTag } from "next/cache";
import { createPublicClient } from "@/lib/supabase/public";
import type { ProductImage, SiteContent } from "@/types";

/** Etiqueta usada para atualizar o site na hora quando o admin salvar algo. */
export const SITE_CONTENT_TAG = "site-content";

/**
 * CONTEÚDO RESERVA
 *
 * Usado quando o Supabase ainda não está configurado ou está fora do ar,
 * para o site nunca ficar em branco. Mantido igual aos dados iniciais do
 * banco (supabase/migrations/...estrutura_inicial.sql).
 */
export const siteContent: SiteContent = {
  site: {
    brandName: "Leilão Premiado 💎",
    whatsappUrl: "https://chat.whatsapp.com/EHeunRDMUEB3nhrgrLA1hq",
    contactInformation: null,
    deliveryInformation: null,
  },
  // Dados informados e confirmados pelo dono do aparelho em 16/12/2026.
  product: {
    name: "PlayStation 4",
    description: "PlayStation 4 de 500 GB com 2 controles, 4 jogos e todos os cabos.",
    model: "PS4 modelo original (Fat)",
    storage: "500 GB",
    conditionDescription: "Ótimo estado, rodando tudo",
    accessories: [
      "2 controles",
      "1 dos controles funciona só com cabo: não está quebrado, a bateria morreu porque ficou um tempo sem carga",
      "4 jogos: FIFA 19, Mafia 3, Rise of the Tomb Raider e Mortal Kombat X",
      "Todos os cabos",
    ],
    images: [
      {
        url: "/images/ps4-principal.jpg",
        alt: "Foto real do PlayStation 4 à venda, com 2 controles e 4 jogos",
      },
    ],
  },
  campaign: {
    title: "Meta de referência",
    goalCents: 7000,
    referenceParticipationCents: 100,
    demonstrationIncrementCents: 2,
    description:
      "Proposta em análise: cada lance de R$ 1,00 acrescentaria R$ 0,02 ao indicador, até a meta de R$ 70,00.",
    demonstrationMode: true,
  },
};

/** Converte "70.00" (numeric do banco) em 7000 centavos. */
function toCents(value: number | string): number {
  return Math.round(Number(value) * 100);
}

/**
 * Lê o conteúdo do site no Supabase.
 * Fica em cache e é renovado quando o administrador salvar algo
 * (ou, no máximo, a cada poucas horas).
 */
export async function getSiteContent(): Promise<SiteContent> {
  "use cache";
  cacheTag(SITE_CONTENT_TAG);
  cacheLife("hours");

  const supabase = createPublicClient();
  if (!supabase) return siteContent;

  try {
    const [productRes, campaignRes, siteRes] = await Promise.all([
      supabase
        .from("products")
        .select("name, description, model, storage, condition_description, accessories, image_url, additional_images")
        .eq("is_active", true)
        .order("created_at", { ascending: true })
        .limit(1)
        .maybeSingle(),
      supabase
        .from("campaign_settings")
        .select("title, goal_amount, reference_participation_amount, demonstration_increment, description")
        .maybeSingle(),
      supabase
        .from("site_settings")
        .select("brand_name, whatsapp_url, contact_information, delivery_information")
        .maybeSingle(),
    ]);

    const error = productRes.error ?? campaignRes.error ?? siteRes.error;
    if (error) throw error;

    const product = productRes.data;
    const campaign = campaignRes.data;
    const site = siteRes.data;

    const images: ProductImage[] = product
      ? [product.image_url, ...(product.additional_images ?? [])]
          .filter((url): url is string => Boolean(url))
          .map((url, index) => ({
            url,
            alt: index === 0 ? `Foto real do ${product.name} à venda` : `Foto adicional ${index} do ${product.name}`,
          }))
      : siteContent.product.images;

    return {
      site: site
        ? {
            brandName: site.brand_name,
            whatsappUrl: site.whatsapp_url,
            contactInformation: site.contact_information,
            deliveryInformation: site.delivery_information,
          }
        : siteContent.site,
      product: product
        ? {
            name: product.name,
            description: product.description,
            model: product.model,
            storage: product.storage,
            conditionDescription: product.condition_description,
            accessories: product.accessories?.length ? product.accessories : null,
            images,
          }
        : siteContent.product,
      campaign: campaign
        ? {
            title: campaign.title,
            goalCents: toCents(campaign.goal_amount),
            referenceParticipationCents: toCents(campaign.reference_participation_amount),
            demonstrationIncrementCents: toCents(campaign.demonstration_increment),
            description: campaign.description ?? siteContent.campaign.description,
            demonstrationMode: true,
          }
        : siteContent.campaign,
    };
  } catch (error) {
    console.error("[site-content] Falha ao ler o Supabase. Usando conteúdo reserva.", error);
    return siteContent;
  }
}
