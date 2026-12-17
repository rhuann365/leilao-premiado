// Testa a conexão com o Supabase e as regras de segurança.
// Como rodar:  npm run testar:supabase
import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

let falhas = 0;
const ok = (msg) => console.log(`  ✔ ${msg}`);
const erro = (msg) => {
  falhas++;
  console.log(`  ✘ ${msg}`);
};

if (!url || !key) {
  console.log("✘ Faltam NEXT_PUBLIC_SUPABASE_URL e/ou NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY no .env.local");
  process.exit(1);
}
if (/service_role|sb_secret_/.test(key)) {
  console.log("✘ PERIGO: a chave no .env.local é a chave SECRETA. Troque pela chave pública (publishable/anon).");
  process.exit(1);
}

const supabase = createClient(url, key, { auth: { persistSession: false } });

console.log(`\nConectando em ${url} ...\n`);
console.log("1) Leitura pública");
for (const tabela of ["products", "campaign_settings", "site_settings"]) {
  const { data, error } = await supabase.from(tabela).select("*");
  if (error) erro(`${tabela}: ${error.message}`);
  else if (!data.length) erro(`${tabela}: tabela vazia (rodou o SQL dos dados iniciais?)`);
  else ok(`${tabela}: ${data.length} registro(s)`);
}

console.log("\n2) Bloqueios para visitantes (devem falhar)");
const { data: alterado } = await supabase
  .from("site_settings")
  .update({ brand_name: "TESTE INDEVIDO" })
  .not("id", "is", null)
  .select();
if (alterado?.length) erro("Visitante conseguiu ALTERAR site_settings! Revise as políticas RLS.");
else ok("Visitante não consegue alterar as configurações");

const { error: erroInsert } = await supabase.from("products").insert({ name: "TESTE INDEVIDO" });
if (!erroInsert) erro("Visitante conseguiu CRIAR produto! Revise as políticas RLS.");
else ok("Visitante não consegue criar produtos");

const { data: admins } = await supabase.from("admin_profiles").select("*");
if (admins?.length) erro("Visitante conseguiu LER admin_profiles!");
else ok("Lista de administradores não é pública");

const { error: erroUpload } = await supabase.storage
  .from("product-images")
  .upload(`teste-${Date.now()}.txt`, new Blob(["x"], { type: "image/png" }));
if (!erroUpload) erro("Visitante conseguiu ENVIAR imagem! Revise as políticas do Storage.");
else ok("Visitante não consegue enviar imagens");

console.log(falhas ? `\n✘ ${falhas} problema(s) encontrado(s).\n` : "\n✔ Tudo certo: conexão funcionando e dados protegidos.\n");
process.exit(falhas ? 1 : 0);
