// Ambiente temporário de TESTE da Scørp (fora da Vercel).
// Banco real inacessível (Prisma bloqueado / Vercel pausada): a API responde
// honestamente que está em modo teste. Nada de dado inventado nem login falso.
export async function onRequest({ request }) {
  const url = new URL(request.url);
  const body = url.pathname === '/api/health'
    ? { ok: false, status: 'test-environment', message: 'Scørp em hospedagem temporária de teste. Banco real fora do ar; login e dados reais indisponíveis aqui.' }
    : { ok: false, error: 'test_environment', message: 'API real indisponível no ambiente de teste temporário.' };
  return new Response(JSON.stringify(body), {
    status: url.pathname === '/api/health' ? 200 : 503,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });
}
