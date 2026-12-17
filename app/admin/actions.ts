"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { checkAdmin } from "@/lib/auth";
import { SITE_CONTENT_TAG } from "@/lib/site-content";
import { supabaseUrl } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import {
  campaignSchema,
  contactSchema,
  fieldErrors,
  loginSchema,
  productSchema,
  siteSettingsSchema,
} from "@/lib/validations";

export type FormState = { ok: boolean; message: string; errors?: Record<string, string> } | null;

const NOT_ALLOWED: FormState = { ok: false, message: "Sua sessão expirou ou você não é administrador. Entre de novo." };
const SAVE_ERROR = "Não foi possível salvar agora. Tente de novo em instantes.";

/** Toda ação confere de novo, no servidor, se quem chamou é administrador. */
async function adminClientOrNull() {
  const check = await checkAdmin();
  if (check.status !== "admin") return null;
  return createSupabaseServerClient();
}

function formToObject(formData: FormData) {
  return Object.fromEntries(Array.from(formData.entries()).map(([key, value]) => [key, String(value)]));
}

/* ------------------------------ Login ------------------------------ */

export async function signIn(_prev: FormState, formData: FormData): Promise<FormState> {
  const parsed = loginSchema.safeParse(formToObject(formData));
  if (!parsed.success) return { ok: false, message: "Confira os campos.", errors: fieldErrors(parsed.error) };

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.signInWithPassword(parsed.data);
  if (error) return { ok: false, message: "E-mail ou senha incorretos." };

  const check = await checkAdmin();
  if (check.status !== "admin") {
    await supabase.auth.signOut();
    return { ok: false, message: "Este usuário não tem permissão de administrador." };
  }

  redirect("/admin");
}

export async function signOut() {
  const supabase = await createSupabaseServerClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

/* ----------------------------- Produto ----------------------------- */

async function activeProductId(supabase: Awaited<ReturnType<typeof createSupabaseServerClient>>) {
  const { data } = await supabase
    .from("products")
    .select("id")
    .order("created_at", { ascending: true })
    .limit(1)
    .maybeSingle();
  return data?.id as string | undefined;
}

export async function saveProduct(_prev: FormState, formData: FormData): Promise<FormState> {
  const supabase = await adminClientOrNull();
  if (!supabase) return NOT_ALLOWED;

  const parsed = productSchema.safeParse(formToObject(formData));
  if (!parsed.success) return { ok: false, message: "Confira os campos destacados.", errors: fieldErrors(parsed.error) };

  const id = await activeProductId(supabase);
  const { error } = id
    ? await supabase.from("products").update(parsed.data).eq("id", id)
    : await supabase.from("products").insert(parsed.data);
  if (error) {
    console.error("[admin] saveProduct", error);
    return { ok: false, message: SAVE_ERROR };
  }

  updateTag(SITE_CONTENT_TAG);
  return { ok: true, message: "Produto salvo. O site já foi atualizado." };
}

/** Só aceita fotos da pasta do próprio projeto no Supabase. */
function isOwnImageUrl(url: string) {
  return url.startsWith(`${supabaseUrl}/storage/v1/object/public/product-images/`) || url.startsWith("/images/");
}

export async function setProductImages(mainImage: string | null, additional: string[]): Promise<FormState> {
  const supabase = await adminClientOrNull();
  if (!supabase) return NOT_ALLOWED;

  const all = [mainImage, ...additional].filter((url): url is string => Boolean(url));
  if (all.some((url) => !isOwnImageUrl(url)) || additional.length > 8) {
    return { ok: false, message: "Imagem inválida." };
  }

  const id = await activeProductId(supabase);
  if (!id) return { ok: false, message: "Salve os dados do produto antes de enviar fotos." };

  const { error } = await supabase
    .from("products")
    .update({ image_url: mainImage, additional_images: additional })
    .eq("id", id);
  if (error) {
    console.error("[admin] setProductImages", error);
    return { ok: false, message: SAVE_ERROR };
  }

  updateTag(SITE_CONTENT_TAG);
  return { ok: true, message: "Fotos atualizadas. O site já foi atualizado." };
}

/* ----------------------------- Campanha ---------------------------- */

export async function saveCampaign(_prev: FormState, formData: FormData): Promise<FormState> {
  const supabase = await adminClientOrNull();
  if (!supabase) return NOT_ALLOWED;

  const parsed = campaignSchema.safeParse(formToObject(formData));
  if (!parsed.success) return { ok: false, message: "Confira os campos destacados.", errors: fieldErrors(parsed.error) };

  // O modo demonstração é sempre mantido (o banco também impede desligar).
  const { error } = await supabase
    .from("campaign_settings")
    .update({ ...parsed.data, demonstration_mode: true })
    .eq("singleton", true);
  if (error) {
    console.error("[admin] saveCampaign", error);
    return { ok: false, message: SAVE_ERROR };
  }

  updateTag(SITE_CONTENT_TAG);
  return { ok: true, message: "Campanha salva. O site já foi atualizado." };
}

/* ------------------------ Contato / Configurações ------------------------ */

export async function saveContact(_prev: FormState, formData: FormData): Promise<FormState> {
  const supabase = await adminClientOrNull();
  if (!supabase) return NOT_ALLOWED;

  const parsed = contactSchema.safeParse(formToObject(formData));
  if (!parsed.success) return { ok: false, message: "Confira os campos destacados.", errors: fieldErrors(parsed.error) };

  const { error } = await supabase.from("site_settings").update(parsed.data).eq("singleton", true);
  if (error) {
    console.error("[admin] saveContact", error);
    return { ok: false, message: SAVE_ERROR };
  }

  updateTag(SITE_CONTENT_TAG);
  return { ok: true, message: "Contato salvo. O site já foi atualizado." };
}

export async function saveSiteSettings(_prev: FormState, formData: FormData): Promise<FormState> {
  const supabase = await adminClientOrNull();
  if (!supabase) return NOT_ALLOWED;

  const parsed = siteSettingsSchema.safeParse(formToObject(formData));
  if (!parsed.success) return { ok: false, message: "Confira os campos destacados.", errors: fieldErrors(parsed.error) };

  const { error } = await supabase.from("site_settings").update(parsed.data).eq("singleton", true);
  if (error) {
    console.error("[admin] saveSiteSettings", error);
    return { ok: false, message: SAVE_ERROR };
  }

  updateTag(SITE_CONTENT_TAG);
  return { ok: true, message: "Configurações salvas. O site já foi atualizado." };
}
