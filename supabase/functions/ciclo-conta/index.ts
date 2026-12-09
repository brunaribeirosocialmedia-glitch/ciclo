// Conta do Ciclo: excluir a conta da pessoa logada (RGPD, direito ao apagamento).
// Apagar o usuário em auth.users apaga em cascata dados, aparelhos, avisos e autorizações.
// Só a própria pessoa, com o login dela, consegue excluir a própria conta.
import { createClient } from "npm:@supabase/supabase-js@2";

const CORS = {
  "Access-Control-Allow-Origin": "https://brunaribeirosocialmedia-glitch.github.io",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const responder = (corpo: unknown, status = 200) =>
  new Response(JSON.stringify(corpo), { status, headers: { ...CORS, "Content-Type": "application/json" } });

const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
  auth: { persistSession: false, autoRefreshToken: false },
});

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return responder({ erro: "Use POST" }, 405);

  const token = (req.headers.get("Authorization") ?? "").replace(/^Bearer\s+/i, "");
  if (!token) return responder({ erro: "Sem login" }, 401);
  const { data, error } = await db.auth.getUser(token);
  if (error || !data?.user) return responder({ erro: "Login inválido ou vencido. Entre de novo." }, 401);

  let corpo: { acao?: string } = {};
  try { corpo = await req.json(); } catch (_) { /* corpo vazio */ }
  if (corpo.acao !== "excluir") return responder({ erro: "Ação desconhecida" }, 400);

  const { error: falha } = await db.auth.admin.deleteUser(data.user.id);
  if (falha) {
    console.error("[conta] falha ao excluir", falha.message);
    return responder({ erro: "Não consegui excluir a conta agora. Tente de novo em instantes." }, 500);
  }
  return responder({ ok: true });
});
