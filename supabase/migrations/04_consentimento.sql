-- =====================================================================
-- CICLO · 04 · Consentimento para dados de saúde (RGPD, art. 9)
-- =====================================================================
-- • ciclo_consentimentos: quando cada pessoa autorizou (e quando retirou)
--   o uso dos dados de saúde. Data e hora vêm do servidor, não do aparelho.
-- • A pessoa só lê os próprios registros. Gravar, só pelas duas funções
--   abaixo, para ninguém conseguir inventar uma data.
-- • Sem autorização ativa, o banco recusa gravar dados de saúde
--   (ciclo_dados) e aparelhos de avisos.
-- • Retirar a autorização apaga os dados de saúde e os avisos da pessoa.
--   A conta continua existindo, vazia, até ela autorizar de novo ou excluir.
-- • Excluir a conta (auth.users) apaga tudo em cascata, inclusive isto.
-- =====================================================================

create table public.ciclo_consentimentos (
  id            bigint generated always as identity primary key,
  usuario_id    uuid not null references auth.users (id) on delete cascade,
  tipo          text not null check (tipo in ('dados_saude')),
  versao        integer not null check (versao > 0),
  concedido_em  timestamptz not null default now(),
  revogado_em   timestamptz
);
comment on table public.ciclo_consentimentos is 'Ciclo: autorizações para tratar dados de saúde (RGPD art. 9), com data do servidor.';

create index ciclo_consentimentos_usuario_idx on public.ciclo_consentimentos (usuario_id);

alter table public.ciclo_consentimentos enable row level security;

create policy "Cada pessoa vê as próprias autorizações"
  on public.ciclo_consentimentos for select to authenticated
  using (usuario_id = (select auth.uid()));

revoke all on public.ciclo_consentimentos from anon, authenticated;
grant select on public.ciclo_consentimentos to authenticated;
grant select, insert, update, delete on public.ciclo_consentimentos to service_role;

-- Tem autorização ativa?
create or replace function public.ciclo_tem_consentimento(p_usuario uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.ciclo_consentimentos
    where usuario_id = p_usuario and tipo = 'dados_saude' and revogado_em is null
  );
$$;

-- Autorizar (a pessoa logada). Devolve a data e hora gravadas.
create or replace function public.ciclo_dar_consentimento(p_versao integer)
returns timestamptz
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_usuario uuid := auth.uid();
  v_em timestamptz;
begin
  if v_usuario is null then
    raise exception 'É preciso estar logada';
  end if;
  insert into public.ciclo_consentimentos (usuario_id, tipo, versao)
  values (v_usuario, 'dados_saude', p_versao)
  returning concedido_em into v_em;
  return v_em;
end;
$$;

-- Retirar a autorização (a pessoa logada): marca a data e apaga os dados de saúde e os avisos.
create or replace function public.ciclo_retirar_consentimento()
returns timestamptz
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_usuario uuid := auth.uid();
begin
  if v_usuario is null then
    raise exception 'É preciso estar logada';
  end if;
  update public.ciclo_consentimentos
     set revogado_em = now()
   where usuario_id = v_usuario and revogado_em is null;
  delete from public.ciclo_dados where usuario_id = v_usuario;
  delete from public.ciclo_push_aparelhos where usuario_id = v_usuario;
  delete from public.ciclo_push_envios where usuario_id = v_usuario;
  return now();
end;
$$;

revoke all on function public.ciclo_tem_consentimento(uuid) from public, anon;
revoke all on function public.ciclo_dar_consentimento(integer) from public, anon;
revoke all on function public.ciclo_retirar_consentimento() from public, anon;
grant execute on function public.ciclo_tem_consentimento(uuid) to authenticated, service_role;
grant execute on function public.ciclo_dar_consentimento(integer) to authenticated;
grant execute on function public.ciclo_retirar_consentimento() to authenticated;

-- Sem autorização ativa, nada de gravar dados de saúde nem aparelhos de avisos
drop policy "Cada pessoa cria os próprios dados" on public.ciclo_dados;
drop policy "Cada pessoa altera os próprios dados" on public.ciclo_dados;
create policy "Cada pessoa cria os próprios dados, com autorização"
  on public.ciclo_dados for insert to authenticated
  with check (usuario_id = (select auth.uid()) and public.ciclo_tem_consentimento((select auth.uid())));
create policy "Cada pessoa altera os próprios dados, com autorização"
  on public.ciclo_dados for update to authenticated
  using (usuario_id = (select auth.uid()))
  with check (usuario_id = (select auth.uid()) and public.ciclo_tem_consentimento((select auth.uid())));

drop policy "Cada pessoa cuida dos próprios aparelhos" on public.ciclo_push_aparelhos;
create policy "Cada pessoa vê os próprios aparelhos"
  on public.ciclo_push_aparelhos for select to authenticated
  using (usuario_id = (select auth.uid()));
create policy "Cada pessoa apaga os próprios aparelhos"
  on public.ciclo_push_aparelhos for delete to authenticated
  using (usuario_id = (select auth.uid()));
create policy "Cada pessoa cria os próprios aparelhos, com autorização"
  on public.ciclo_push_aparelhos for insert to authenticated
  with check (usuario_id = (select auth.uid()) and public.ciclo_tem_consentimento((select auth.uid())));
create policy "Cada pessoa altera os próprios aparelhos, com autorização"
  on public.ciclo_push_aparelhos for update to authenticated
  using (usuario_id = (select auth.uid()))
  with check (usuario_id = (select auth.uid()) and public.ciclo_tem_consentimento((select auth.uid())));
