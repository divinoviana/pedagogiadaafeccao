-- =====================================================================
--  Esquema do banco — Pedagogia da Afecção (demonstração científica)
-- =====================================================================
--  Cada linha é uma COLETA: um preenchimento de um instrumento de
--  pesquisa (RV-3, rubrica, escalas, razão de perguntas, grupo focal,
--  diário de bordo). Um instrumento pode ter muitas coletas.
--
--  O contexto da coleta (ciclo, série, turma, sequência, pseudônimo,
--  momento etc.) e os valores dos campos ficam em `dados` (jsonb),
--  conforme definido em lib/fichas/config.ts.
--
--  Para aplicar: cole no SQL Editor do Supabase ou use a CLI/MCP
--  (apply_migration).
-- =====================================================================

create table if not exists public.coletas (
  id                uuid primary key default gen_random_uuid(),
  user_id           uuid not null references auth.users (id) on delete cascade,
  instrumento_slug  text not null,
  dados             jsonb not null default '{}'::jsonb,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);

create index if not exists coletas_user_idx
  on public.coletas (user_id);

create index if not exists coletas_instrumento_idx
  on public.coletas (user_id, instrumento_slug);

-- Consultas por ciclo/série (campos dentro do jsonb).
create index if not exists coletas_ciclo_idx
  on public.coletas ((dados->>'ciclo'));

-- ---------------------------------------------------------------------
--  Row Level Security: cada usuário acessa apenas as próprias coletas.
-- ---------------------------------------------------------------------
alter table public.coletas enable row level security;

drop policy if exists "ler proprias coletas" on public.coletas;
create policy "ler proprias coletas"
  on public.coletas for select
  using (auth.uid() = user_id);

drop policy if exists "inserir proprias coletas" on public.coletas;
create policy "inserir proprias coletas"
  on public.coletas for insert
  with check (auth.uid() = user_id);

drop policy if exists "atualizar proprias coletas" on public.coletas;
create policy "atualizar proprias coletas"
  on public.coletas for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "apagar proprias coletas" on public.coletas;
create policy "apagar proprias coletas"
  on public.coletas for delete
  using (auth.uid() = user_id);
