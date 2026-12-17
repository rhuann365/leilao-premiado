import "server-only";
import { io } from "next/cache";
import { redirect } from "next/navigation";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export type AdminCheck =
  | { status: "admin"; userId: string; email: string }
  | { status: "forbidden"; email: string }
  | { status: "anonymous" };

/**
 * Confere no SERVIDOR quem está logado e se é administrador.
 * getUser() valida a sessão no próprio Supabase (não confia só no cookie).
 */
export async function checkAdmin(): Promise<AdminCheck> {
  if (!isSupabaseConfigured) return { status: "anonymous" };

  // Sempre na hora do pedido (a sessão usa o relógio; não pode ir para o HTML estático).
  await io();
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) return { status: "anonymous" };

  const { data: profile } = await supabase
    .from("admin_profiles")
    .select("role")
    .eq("user_id", data.user.id)
    .maybeSingle();

  if (profile?.role !== "admin") return { status: "forbidden", email: data.user.email ?? "" };
  return { status: "admin", userId: data.user.id, email: data.user.email ?? "" };
}

/** Para páginas do painel: sem login ou sem permissão, volta para o login. */
export async function requireAdmin() {
  const result = await checkAdmin();
  if (result.status === "anonymous") redirect("/admin/login");
  if (result.status === "forbidden") redirect("/admin/login?motivo=sem-permissao");
  return result;
}
