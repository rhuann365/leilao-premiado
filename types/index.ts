/**
 * Tipos de dados do site.
 * Espelham as tabelas planejadas no Supabase (Etapa 6).
 * Campos `null` significam "ainda não confirmado pelo administrador".
 */

export type ProductImage = {
  url: string;
  alt: string;
};

export type Product = {
  name: string;
  description: string | null;
  model: string | null;
  storage: string | null;
  conditionDescription: string | null;
  accessories: string[] | null;
  /** Fotos oficiais enviadas pelo administrador. Vazio = usar espaço reservado. */
  images: ProductImage[];
};

export type CampaignSettings = {
  title: string;
  /** Valores em centavos, para evitar erros de arredondamento. 7000 = R$ 70,00 */
  goalCents: number;
  referenceParticipationCents: number;
  demonstrationIncrementCents: number;
  description: string;
  /** Enquanto for true, nenhuma participação ou pagamento real é aceito. */
  demonstrationMode: true;
};

export type SiteSettings = {
  brandName: string;
  /** Link de convite do grupo. null = configuração pendente. */
  whatsappUrl: string | null;
  contactInformation: string | null;
  /** Texto da seção de entrega. null = texto padrão. */
  deliveryInformation: string | null;
};

export type SiteContent = {
  site: SiteSettings;
  product: Product;
  campaign: CampaignSettings;
};
