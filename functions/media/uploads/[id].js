// Uploads de usuário também saem pelo SERVIDOR DE MÍDIA, não pela
// API de posts/contas: o navegador nunca busca byte de mídia na
// API. O arquivo continua guardado onde está (nada apagado); aqui
// ele ganha cache de borda + Range, aliviando o Worker da API.
const API = 'https://scorp-teste-api.oneseek2.workers.dev';
export async function onRequest({ request, params, waitUntil }) {
  const id = decodeURIComponent(String(params.id || ''));
  if (!/^[A-Za-z0-9._-]+$/.test(id))
    return new Response('Not found', { status: 404 });
  const isRange = !!request.headers.get('Range');
  const cache = typeof caches !== 'undefined' ? caches.default : null;
  const cacheKey = new Request(new URL(request.url).origin + '/media/uploads/' + id);
  if (cache && request.method === 'GET' && !isRange) {
    const hit = await cache.match(cacheKey);
    if (hit) return hit;
  }
  const headers = { 'User-Agent': 'ScorpMedia/2.0' };
  for (const h of ['Range', 'If-Range', 'If-None-Match']) {
    const v = request.headers.get(h);
    if (v) headers[h] = v;
  }
  let res;
  try {
    res = await fetch(API + '/api/uploads/' + encodeURIComponent(id), {
      method: request.method === 'HEAD' ? 'HEAD' : 'GET', headers,
    });
  } catch {
    return new Response('Bad gateway', { status: 502 });
  }
  const out = new Headers(res.headers);
  out.set('Accept-Ranges', 'bytes');
  out.set('Access-Control-Allow-Origin', '*');
  out.set('Cache-Control', 'public, max-age=31536000, immutable');
  out.set('X-Scorp-Media', 'dedicated-uploads');
  out.delete('Set-Cookie');
  const response = new Response(
    request.method === 'HEAD' || res.status === 304 ? null : res.body,
    { status: res.status, headers: out });
  if (cache && request.method === 'GET' && !isRange && res.status === 200 && waitUntil)
    waitUntil(cache.put(cacheKey, response.clone()));
  return response;
}
