import "server-only";
import { requireAdmin } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export type AdminProduct = {
  id: string;
  name: string;
  description: string | null;
  model: string | null;
  storage: string | null;
  condition_description: string | null;
  accessories: string[];
  image_url: string | null;
  additional_images: string[];
  updated_at: string;
};

export type AdminCampaign = {
  title: string;
  goal_amount: number;
  reference_participation_amount: number;
  demonstration_increment: number;
  description: string | null;
  demonstration_mode: boolean;
  updated_at: string;
};

export type AdminSite = {
  brand_name: string;
  whatsapp_url: string | null;
  contact_information: string | null;
  delivery_information: string | null;
  updated_at: string;
};

/**
 * Dados completos para o painel. Sempre confere o administrador antes
 * e nunca fica em cache (sempre a versão mais recente do banco).
 */
export async function getAdminData() {
  const admin = await requireAdmin();
  const supabase = await createSupabaseServerClient();

  const [product, campaign, site] = await Promise.all([
    supabase
      .from("products")
      .select(
        "id, name, description, model, storage, condition_description, accessories, image_url, additional_images, updated_at",
      )
      .order("created_at", { ascending: true })
      .limit(1)
      .maybeSingle<AdminProduct>(),
    supabase
      .from("campaign_settings")
      .select(
        "title, goal_amount, reference_participation_amount, demonstration_increment, description, demonstration_mode, updated_at",
      )
      .maybeSingle<AdminCampaign>(),
    supabase
      .from("site_settings")
      .select("brand_name, whatsapp_url, contact_information, delivery_information, updated_at")
      .maybeSingle<AdminSite>(),
  ]);

  const error = product.error ?? campaign.error ?? site.error;
  if (error) console.error("[admin] getAdminData", error);

  return {
    admin,
    product: product.data,
    campaign: campaign.data,
    site: site.data,
    loadError: Boolean(error),
  };
}
