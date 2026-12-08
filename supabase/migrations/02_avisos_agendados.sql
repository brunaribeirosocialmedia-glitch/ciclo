-- =====================================================================
-- CICLO · 02 · Avisos da Lua: agendamento
-- =====================================================================
-- De 15 em 15 minutos o agendador chama a função ciclo-lua-avisos, que
-- decide se há algo para avisar a cada pessoa.
-- A senha da chamada fica no Vault (nome: ciclo_cron_segredo), nunca
-- neste arquivo: o repositório é público. Sem ela, nada é chamado.
-- =====================================================================

create extension if not exists pg_cron;
create extension if not exists pg_net;

create or replace function public.ciclo_disparar_avisos()
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_segredo text;
begin
  select decrypted_secret into v_segredo from vault.decrypted_secrets where name = 'ciclo_cron_segredo';
  if v_segredo is null then
    return;
  end if;
  perform net.http_post(
    url := 'https://pvukoghmjvtxyxrrvldi.supabase.co/functions/v1/ciclo-lua-avisos',
    headers := jsonb_build_object('Content-Type', 'application/json', 'x-ciclo-segredo', v_segredo),
    body := '{}'::jsonb,
    timeout_milliseconds := 30000
  );
end;
$$;

revoke all on function public.ciclo_disparar_avisos() from public, anon, authenticated;

-- 13h às 2h45 em UTC = 10h às 23h45 em Brasília
select cron.schedule('ciclo-lua-avisos', '*/15 0-2,13-23 * * *', 'select public.ciclo_disparar_avisos()');
