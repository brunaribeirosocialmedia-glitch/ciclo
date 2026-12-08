-- =====================================================================
-- CICLO · 03 · Permissões das tabelas
-- =====================================================================
-- Projetos novos do Supabase não liberam mais as tabelas sozinhos.
-- • service_role (só a função da nuvem usa): lê e grava nas três tabelas.
-- • authenticated (a pessoa logada): só ler, criar, alterar e apagar o
--   que é dela (a RLS garante o "dela"); nada de truncate/trigger.
-- • anon (sem login): nada.
-- =====================================================================

grant select, insert, update, delete
  on public.ciclo_dados, public.ciclo_push_aparelhos, public.ciclo_push_envios
  to service_role;

revoke all on public.ciclo_dados, public.ciclo_push_aparelhos, public.ciclo_push_envios from anon, authenticated;
grant select, insert, update, delete on public.ciclo_dados, public.ciclo_push_aparelhos to authenticated;
