-- =====================================================================
-- LEILÃO PREMIADO 💎 — Estrutura inicial do banco (Etapa 6)
--
-- O que este arquivo cria:
--   • products, campaign_settings, site_settings, admin_profiles
--   • Regras de segurança (RLS): o público só LÊ; só administrador EDITA
--   • Pasta de imagens (Storage) "product-images"
--   • Dados iniciais iguais aos que o site já mostra
--
-- O que este arquivo NÃO cria (de propósito):
--   • Nenhuma tabela de pagamentos, lances, participantes ou prêmios.
--
-- Pode ser executado mais de uma vez sem duplicar nada.
-- =====================================================================


-- ---------------------------------------------------------------------
-- 1. Função que atualiza "updated_at" automaticamente
-- ---------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;


-- ---------------------------------------------------------------------
-- 2. Tabelas
-- ---------------------------------------------------------------------

-- Produto anunciado
create table if not exists public.products (
  id                     uuid primary key default gen_random_uuid(),
  name                   text not null check (char_length(name) between 1 and 120),
  description            text check (char_length(description) <= 2000),
  model                  text check (char_length(model) <= 120),
  storage                text check (char_length(storage) <= 60),
  condition_description  text check (char_length(condition_description) <= 500),
  accessories            text[] not null default '{}',
  image_url              text check (image_url is null or image_url ~ '^(https://|/)'),
  additional_images      text[] not null default '{}',
  is_active              boolean not null default true,
  created_at             timestamptz not null default now(),
  updated_at             timestamptz not null default now()
);

-- Configuração da campanha (uma única linha)
create table if not exists public.campaign_settings (
  id                              uuid primary key default gen_random_uuid(),
  singleton                       boolean not null default true unique check (singleton),
  title                           text not null default 'Meta de referência',
  goal_amount                     numeric(10,2) not null check (goal_amount > 0),
  reference_participation_amount  numeric(10,2) not null check (reference_participation_amount > 0),
  demonstration_increment         numeric(10,2) not null check (demonstration_increment > 0),
  description                     text check (char_length(description) <= 2000),
  -- Nesta fase o modo demonstração NÃO pode ser desligado pelo banco.
  demonstration_mode              boolean not null default true check (demonstration_mode = true),
  created_at                      timestamptz not null default now(),
  updated_at                      timestamptz not null default now()
);

-- Configurações gerais do site (uma única linha)
create table if not exists public.site_settings (
  id                    uuid primary key default gen_random_uuid(),
  singleton             boolean not null default true unique check (singleton),
  brand_name            text not null check (char_length(brand_name) between 1 and 60),
  whatsapp_url          text check (whatsapp_url is null or whatsapp_url ~ '^https://(chat\.whatsapp\.com|wa\.me|api\.whatsapp\.com)/'),
  contact_information   text check (char_length(contact_information) <= 500),
  delivery_information  text check (char_length(delivery_information) <= 2000),
  privacy_policy        text,
  terms                 text,
  created_at            timestamptz not null default now(),
  updated_at            timestamptz not null default now()
);

-- Quem é administrador (ligado a um usuário do Supabase Auth)
create table if not exists public.admin_profiles (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null unique references auth.users (id) on delete cascade,
  role        text not null default 'admin' check (role in ('admin')),
  created_at  timestamptz not null default now()
);

-- Gatilhos de updated_at
drop trigger if exists products_updated_at on public.products;
create trigger products_updated_at before update on public.products
  for each row execute function public.set_updated_at();

drop trigger if exists campaign_settings_updated_at on public.campaign_settings;
create trigger campaign_settings_updated_at before update on public.campaign_settings
  for each row execute function public.set_updated_at();

drop trigger if exists site_settings_updated_at on public.site_settings;
create trigger site_settings_updated_at before update on public.site_settings
  for each row execute function public.set_updated_at();


-- ---------------------------------------------------------------------
-- 3. Função "é administrador?"
--    security definer: consegue consultar admin_profiles mesmo com RLS.
-- ---------------------------------------------------------------------
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.admin_profiles where user_id = (select auth.uid())
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;


-- ---------------------------------------------------------------------
-- 4. Segurança (Row Level Security)
-- ---------------------------------------------------------------------
alter table public.products          enable row level security;
alter table public.campaign_settings enable row level security;
alter table public.site_settings     enable row level security;
alter table public.admin_profiles    enable row level security;

-- Permissões de tabela (as políticas abaixo decidem linha a linha)
grant select on public.products, public.campaign_settings, public.site_settings to anon, authenticated;
grant insert, update, delete on public.products, public.campaign_settings, public.site_settings to authenticated;
revoke all on public.admin_profiles from anon;
grant select on public.admin_profiles to authenticated;

-- products: todos leem os ativos; administrador lê e edita tudo
drop policy if exists "Leitura pública de produtos ativos" on public.products;
create policy "Leitura pública de produtos ativos" on public.products
  for select to anon, authenticated
  using (is_active or (select public.is_admin()));

drop policy if exists "Administrador cria produtos" on public.products;
create policy "Administrador cria produtos" on public.products
  for insert to authenticated with check ((select public.is_admin()));

drop policy if exists "Administrador edita produtos" on public.products;
create policy "Administrador edita produtos" on public.products
  for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

drop policy if exists "Administrador apaga produtos" on public.products;
create policy "Administrador apaga produtos" on public.products
  for delete to authenticated using ((select public.is_admin()));

-- campaign_settings: todos leem; administrador edita
drop policy if exists "Leitura pública da campanha" on public.campaign_settings;
create policy "Leitura pública da campanha" on public.campaign_settings
  for select to anon, authenticated using (true);

drop policy if exists "Administrador cria campanha" on public.campaign_settings;
create policy "Administrador cria campanha" on public.campaign_settings
  for insert to authenticated with check ((select public.is_admin()));

drop policy if exists "Administrador edita campanha" on public.campaign_settings;
create policy "Administrador edita campanha" on public.campaign_settings
  for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

-- site_settings: todos leem; administrador edita
drop policy if exists "Leitura pública do site" on public.site_settings;
create policy "Leitura pública do site" on public.site_settings
  for select to anon, authenticated using (true);

drop policy if exists "Administrador cria configurações" on public.site_settings;
create policy "Administrador cria configurações" on public.site_settings
  for insert to authenticated with check ((select public.is_admin()));

drop policy if exists "Administrador edita configurações" on public.site_settings;
create policy "Administrador edita configurações" on public.site_settings
  for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

-- admin_profiles: cada usuário só vê o próprio registro.
-- Ninguém cria/edita pelo site: administradores são adicionados pelo painel do Supabase.
drop policy if exists "Usuário vê o próprio perfil de administrador" on public.admin_profiles;
create policy "Usuário vê o próprio perfil de administrador" on public.admin_profiles
  for select to authenticated using (user_id = (select auth.uid()));


-- ---------------------------------------------------------------------
-- 5. Storage: pasta pública de imagens do produto
--    Qualquer um vê as imagens; só administrador envia, troca ou apaga.
-- ---------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('product-images', 'product-images', true, 5242880, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Administrador envia imagens do produto" on storage.objects;
create policy "Administrador envia imagens do produto" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'product-images' and (select public.is_admin()));

drop policy if exists "Administrador troca imagens do produto" on storage.objects;
create policy "Administrador troca imagens do produto" on storage.objects
  for update to authenticated
  using (bucket_id = 'product-images' and (select public.is_admin()))
  with check (bucket_id = 'product-images' and (select public.is_admin()));

drop policy if exists "Administrador apaga imagens do produto" on storage.objects;
create policy "Administrador apaga imagens do produto" on storage.objects
  for delete to authenticated
  using (bucket_id = 'product-images' and (select public.is_admin()));


-- ---------------------------------------------------------------------
-- 6. Dados iniciais (iguais aos que o site já mostra)
-- ---------------------------------------------------------------------
insert into public.products (name, description, model, storage, condition_description, accessories, image_url)
select
  'PlayStation 4',
  'PlayStation 4 de 500 GB com 2 controles, 4 jogos e todos os cabos.',
  'PS4 modelo original (Fat)',
  '500 GB',
  'Ótimo estado, rodando tudo',
  array[
    '2 controles',
    '1 dos controles funciona só com cabo: não está quebrado, a bateria morreu porque ficou um tempo sem carga',
    '4 jogos: FIFA 19, Mafia 3, Rise of the Tomb Raider e Mortal Kombat X',
    'Todos os cabos'
  ],
  '/images/ps4-principal.jpg'
where not exists (select 1 from public.products);

insert into public.campaign_settings (title, goal_amount, reference_participation_amount, demonstration_increment, description)
values (
  'Meta de referência', 70.00, 1.00, 0.02,
  'Proposta em análise: cada lance de R$ 1,00 acrescentaria R$ 0,02 ao indicador, até a meta de R$ 70,00.'
)
on conflict (singleton) do nothing;

insert into public.site_settings (brand_name, whatsapp_url, contact_information, delivery_information)
values (
  'Leilão Premiado 💎',
  'https://chat.whatsapp.com/EHeunRDMUEB3nhrgrLA1hq',
  null,
  'A logística de entrega será combinada após a conclusão regular do processo e a confirmação de que todas as condições legais foram atendidas. Quando aplicável, serão fornecidas informações de postagem e rastreamento.'
)
on conflict (singleton) do nothing;
