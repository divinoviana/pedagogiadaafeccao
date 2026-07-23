-- =====================================================================
--  Esquema do banco de dados — Pedagogia da Afeição
-- =====================================================================
--  Armazena as respostas das fichas preenchidas por cada usuário.
--  Cada usuário só pode ver e editar as próprias respostas (RLS).
--
--  Para aplicar: cole no SQL Editor do Supabase ou use a CLI/MCP
--  (apply_migration).
-- =====================================================================

create table if not exists public.respostas_fichas (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references auth.users (id) on delete cascade,
  etapa_slug  text not null,
  ficha_slug  text not null,
  dados       jsonb not null default '{}'::jsonb,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  -- Uma resposta por (usuário, ficha) — habilita o upsert.
  unique (user_id, ficha_slug)
);

create index if not exists respostas_fichas_user_idx
  on public.respostas_fichas (user_id);

-- ---------------------------------------------------------------------
--  Row Level Security: cada usuário acessa apenas as próprias respostas.
-- ---------------------------------------------------------------------
alter table public.respostas_fichas enable row level security;

drop policy if exists "ler proprias respostas" on public.respostas_fichas;
create policy "ler proprias respostas"
  on public.respostas_fichas for select
  using (auth.uid() = user_id);

drop policy if exists "inserir proprias respostas" on public.respostas_fichas;
create policy "inserir proprias respostas"
  on public.respostas_fichas for insert
  with check (auth.uid() = user_id);

drop policy if exists "atualizar proprias respostas" on public.respostas_fichas;
create policy "atualizar proprias respostas"
  on public.respostas_fichas for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "apagar proprias respostas" on public.respostas_fichas;
create policy "apagar proprias respostas"
  on public.respostas_fichas for delete
  using (auth.uid() = user_id);
