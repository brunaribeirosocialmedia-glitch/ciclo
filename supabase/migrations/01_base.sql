-- =====================================================================
-- CICLO · 01 · Base: dados de cada pessoa e aparelhos dos avisos
-- =====================================================================
-- Projeto próprio do Ciclo (União Europeia), separado do Baluarte.
-- • ciclo_dados: uma linha por pessoa, com os perfis e registros do app.
--   Cada pessoa só acessa a própria linha.
-- • ciclo_push_aparelhos: aparelhos que ligaram os avisos da Lua.
-- • ciclo_push_envios: avisos já enviados no dia (só a função da nuvem usa).
-- Apagar a conta (auth.users) apaga tudo em cascata.
-- =====================================================================

create or replace function public.definir_atualizado_em()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.atualizado_em = now();
  return new;
end;
$$;

create table public.ciclo_dados (
  usuario_id     uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  dados          jsonb not null default '{}'::jsonb,
  atualizado_em  timestamptz not null default now()
);
comment on table public.ciclo_dados is 'Ciclo: perfis e registros de cada pessoa. Cada uma só acessa a própria linha.';

create trigger ciclo_dados_atualizado_em
  before update on public.ciclo_dados
  for each row execute function public.definir_atualizado_em();

alter table public.ciclo_dados enable row level security;

create policy "Cada pessoa lê os próprios dados"
  on public.ciclo_dados for select to authenticated
  using (usuario_id = (select auth.uid()));
create policy "Cada pessoa cria os próprios dados"
  on public.ciclo_dados for insert to authenticated
  with check (usuario_id = (select auth.uid()));
create policy "Cada pessoa altera os próprios dados"
  on public.ciclo_dados for update to authenticated
  using (usuario_id = (select auth.uid()))
  with check (usuario_id = (select auth.uid()));
create policy "Cada pessoa apaga os próprios dados"
  on public.ciclo_dados for delete to authenticated
  using (usuario_id = (select auth.uid()));

revoke all on public.ciclo_dados from anon;
grant select, insert, update, delete on public.ciclo_dados to authenticated;

create table public.ciclo_push_aparelhos (
  endpoint    text primary key,
  usuario_id  uuid not null default auth.uid() references auth.users (id) on delete cascade,
  p256dh      text not null,
  auth        text not null,
  criado_em   timestamptz not null default now()
);
comment on table public.ciclo_push_aparelhos is 'Ciclo: aparelhos que recebem os avisos da mascote. Cada pessoa só acessa os próprios.';

create index ciclo_push_aparelhos_usuario_idx on public.ciclo_push_aparelhos (usuario_id);

alter table public.ciclo_push_aparelhos enable row level security;

create policy "Cada pessoa cuida dos próprios aparelhos"
  on public.ciclo_push_aparelhos for all to authenticated
  using (usuario_id = (select auth.uid()))
  with check (usuario_id = (select auth.uid()));

revoke all on public.ciclo_push_aparelhos from anon;
grant select, insert, update, delete on public.ciclo_push_aparelhos to authenticated;

create table public.ciclo_push_envios (
  usuario_id  uuid not null references auth.users (id) on delete cascade,
  dia         date not null,
  avisos      text[] not null default '{}',
  primary key (usuario_id, dia)
);
comment on table public.ciclo_push_envios is 'Ciclo: avisos já enviados no dia. Sem política de acesso: só a função da nuvem usa.';

alter table public.ciclo_push_envios enable row level security;
revoke all on public.ciclo_push_envios from anon, authenticated;
