/**
 * Endereço e chave PÚBLICA do Supabase.
 *
 * Estas duas variáveis podem aparecer no navegador sem risco: a segurança
 * dos dados é garantida pelas regras RLS do banco.
 *
 * NUNCA coloque aqui a chave "secret" / "service_role".
 */
export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const supabasePublishableKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

/** true quando as duas variáveis foram preenchidas no .env.local */
export const isSupabaseConfigured = Boolean(supabaseUrl && supabasePublishableKey);
