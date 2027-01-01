// Proxy de mídia da Scorp (31/12): os vídeos/posters vivem em
// releases públicas do GitHub, mas o GitHub entrega .mp4 como
// application/octet-stream + attachment — o Safari/iPhone recusa
// tocar assim ("vídeos não carregam"). Aqui a MESMA mídia sai pela
// origem da Scorp com Content-Type certo, inline, CORS e Range
// repassado (206), sem apagar/mover nenhum vídeo da release.
const TYPES = {
  mp4: 'video/mp4', m4v: 'video/mp4', webm: 'video/webm',
  jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png',
  webp: 'image/webp', gif: 'image/gif',
};
export async function onRequest({ request, params }) {
  const parts = Array.isArray(params.path) ? params.path : [params.path];
  const [release, file] = parts.map(p => decodeURIComponent(String(p || '')));
  const ext = (file || '').split('.').pop().toLowerCase();
  if (parts.length !== 2 || !/^[A-Za-z0-9._-]+$/.test(release || '') ||
      !/^[A-Za-z0-9._-]+$/.test(file || '') || !TYPES[ext])
    return new Response('Not found', { status: 404 });
  const upstream = 'https://github.com/oneseek2-pixel/scorp-rn/releases/download/' +
    encodeURIComponent(release) + '/' + encodeURIComponent(file);
  const headers = { 'User-Agent': 'ScorpMedia/1.0' };
  const range = request.headers.get('Range');
  if (range) headers.Range = range;
  const ifRange = request.headers.get('If-Range');
  if (ifRange) headers['If-Range'] = ifRange;
  let res;
  try {
    res = await fetch(upstream, {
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
  for (const h of ['Content-Range', 'Content-Length', 'ETag', 'Last-Modified']) {
    const v = res.headers.get(h);
    if (v) out.set(h, v);
  }
  return new Response(request.method === 'HEAD' ? null : res.body,
    { status: res.status, headers: out });
}
