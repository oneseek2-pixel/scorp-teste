// SERVIDOR DE MÍDIA da Scorp (01/01/2027) — separado da API.
// A API (scorp-teste-api) cuida só de posts/contas/dados; TODA mídia
// pesada (vídeos/posters dos Curtos) sai por aqui: proxy dedicado
// pras releases públicas do GitHub com Content-Type certo
// (video/mp4 inline — GitHub manda octet-stream+attachment e o
// Safari/iPhone recusa), Range 206, CORS e cache de borda.
// Nenhum vídeo é apagado/movido: a URL muda, o arquivo é o mesmo.
const TYPES = {
  mp4: 'video/mp4', m4v: 'video/mp4', webm: 'video/webm',
  jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png',
  webp: 'image/webp', gif: 'image/gif',
};
const RELEASES = 'https://github.com/oneseek2-pixel/scorp-rn/releases/download/';

export async function onRequest({ request, params, waitUntil }) {
  const parts = (Array.isArray(params.path) ? params.path : [params.path])
    .map(p => decodeURIComponent(String(p || '')));
  if (parts.length === 1 && parts[0] === 'health')
    return Response.json({ ok: true, server: 'scorp-media', shard: new URL(request.url).hostname, role: 'videos-posters',
      api: 'posts-contas (separada)' },
      { headers: { 'Cache-Control': 'no-store', 'Access-Control-Allow-Origin': '*' } });
  const [release, file] = parts;
  const ext = (file || '').split('.').pop().toLowerCase();
  if (parts.length !== 2 || !/^[A-Za-z0-9._-]+$/.test(release || '') ||
      !/^[A-Za-z0-9._-]+$/.test(file || '') || !TYPES[ext])
    return new Response('Not found', { status: 404 });

  const isRange = !!request.headers.get('Range');
  const cache = typeof caches !== 'undefined' ? caches.default : null;
  const v = new URL(request.url).searchParams.get('v') || '';
  const cacheKey = new Request(new URL(request.url).origin +
    '/media/' + release + '/' + file + (v ? '?v=' + encodeURIComponent(v) : ''));
  if (cache && request.method === 'GET' && !isRange) {
    const hit = await cache.match(cacheKey);
    if (hit) return hit;
  }
  const headers = { 'User-Agent': 'ScorpMedia/2.0' };
  for (const h of ['Range', 'If-Range', 'If-None-Match', 'If-Modified-Since']) {
    const v = request.headers.get(h);
    if (v) headers[h] = v;
  }
  let res;
  try {
    res = await fetch(RELEASES + encodeURIComponent(release) + '/' +
      encodeURIComponent(file) + (v ? '?v=' + encodeURIComponent(v) : ''), {
      method: request.method === 'HEAD' ? 'HEAD' : 'GET',
      headers, redirect: 'follow',
      cf: { cacheEverything: true, cacheTtl: 31536000 },
    });
  } catch {
    return new Response('Bad gateway', { status: 502 });
  }
  const out = new Headers();
  out.set('Content-Type', TYPES[ext]);
  out.set('Content-Disposition', 'inline; filename="' + file + '"');
  out.set('Accept-Ranges', 'bytes');
  out.set('Access-Control-Allow-Origin', '*');
  out.set('Access-Control-Expose-Headers',
    'Content-Range,Accept-Ranges,Content-Length,ETag');
  out.set('Cache-Control', 'public, max-age=31536000, immutable');
  out.set('X-Content-Type-Options', 'nosniff');
  out.set('X-Scorp-Media', new URL(request.url).hostname);
  for (const h of ['Content-Range', 'Content-Length', 'ETag', 'Last-Modified']) {
    const v = res.headers.get(h);
    if (v) out.set(h, v);
  }
  const response = new Response(
    request.method === 'HEAD' || res.status === 304 ? null : res.body,
    { status: res.status, headers: out });
  if (cache && request.method === 'GET' && !isRange && res.status === 200 && waitUntil)
    waitUntil(cache.put(cacheKey, response.clone()));
  return response;
}
