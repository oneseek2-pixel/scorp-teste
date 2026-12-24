// Scorp TESTE no Cloudflare: /api/* -> Worker scorp-teste-api (Durable Object).
export async function onRequest({ request }) {
  const url = new URL(request.url);
  const target = 'https://scorp-teste-api.oneseek2.workers.dev' + url.pathname + url.search;
  const init = { method: request.method, headers: request.headers, redirect: 'manual' };
  if (!['GET', 'HEAD'].includes(request.method)) init.body = request.body;
  return fetch(target, init);
}
