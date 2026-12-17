"use client";

import { createBrowserClient } from "@supabase/ssr";
import { supabasePublishableKey, supabaseUrl } from "@/lib/supabase/config";

/**
 * Cliente do Supabase no NAVEGADOR, usando a mesma sessão (cookies) do login.
 * Usado só no painel, para enviar fotos direto ao Storage.
 * As regras do Storage só deixam administrador enviar.
 */
export function createSupabaseBrowserClient() {
  return createBrowserClient(supabaseUrl, supabasePublishableKey);
}
