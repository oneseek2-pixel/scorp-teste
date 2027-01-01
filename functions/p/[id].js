// Link limpo de compartilhar: scorpx.pages.dev/p/<id>
// (dono 30/12) Colado em qualquer lugar (Telegram, WhatsApp,
// Discord, X...), vira preview de video/foto com o icone da
// Scorp, igual link de Instagram no Telegram. Quem abre ve o
// video tocando e o icone/logo da Scorp: clicou, volta p/ o
// post dentro da Scorp. Sem camada por cima do app: esta
// pagina e so a porta de entrada do link compartilhado; o
// app segue na rota #/post/<id> de sempre.
//
// Como funciona: o robo do Telegram/WhatsApp nao executa o
// app nem manda o trecho depois do # pro servidor, entao o
// link antigo (#/post/<id>) nunca virava preview. Aqui o id
// vai no caminho, a Function busca SO aquele post no
// servidor (GET /api/share/post/<id>, publico so p/ post que
// deslogado ja ve) e devolve HTML com og:video/og:image.
import { POSTER_DIMS } from './posters.js';
const API = 'https://scorp-teste-api.oneseek2.workers.dev';
const esc = (v) => String(v ?? '')
  .replace(/&/g, '&amp;').replace(/</g, '&lt;')
  .replace(/>/g, '&gt;').replace(/"/g, '&quot;')
  .replace(/'/g, '&#39;');
const mediaProxy = (origin, u) => {
  const gh = String(u || '').match(/^https:\/\/github\.com\/oneseek2-pixel\/scorp-rn\/releases\/download\/([A-Za-z0-9._-]+)\/([A-Za-z0-9._-]+)$/);
  return gh ? origin + '/media/' + gh[1] + '/' + gh[2] + (/\.(mp4|m4v)$/i.test(gh[2]) ? '?v=hq1' : '') : u;
};
const oneLine = (v, max) => {
  const t = String(v || '').replace(/\s+/g, ' ').trim();
  return t.length > max ? t.slice(0, max - 1).trimEnd() + '…' : t;
};

export async function onRequestGet({ params, request }) {
  const id = String(params.id || '');
  const origin = new URL(request.url).origin;
  const pageUrl = origin + '/p/' + encodeURIComponent(id);
  const logo = origin + '/assets/og-card.png'; // fundo escuro: logo branca transparente virava branco no branco
  const appUrl = origin + '/#/post/' + encodeURIComponent(id);
  let post = null;
  if (/^[A-Za-z0-9_-]+$/.test(id)) {
    try {
      const res = await fetch(API + '/api/share/post/' +
        encodeURIComponent(id), { headers: { Accept: 'application/json' } });
      if (res.ok) post = (await res.json())?.post || null;
    } catch { post = null; }
  }
  const media = Array.isArray(post?.media) ? post.media : [];
  const video = media.find(m => m && m.type === 'video' && m.url);
  const videoUrl = video ? mediaProxy(origin, video.url) : '';
  const image = media.find(m => m && m.type === 'image' && m.url);
  const dims = POSTER_DIMS[id] || null;
  const poster = mediaProxy(origin, video?.poster) ||
    (video && dims ? origin + '/assets/posters/' + id + '.jpg' : null) ||
    mediaProxy(origin, image?.url) || logo;
  const author = post?.author;
  const title = oneLine(post?.content, 90) ||
    (author ? `${author.name} (@${author.username}) na Scorp`
      : 'Vídeo na Scorp');
  const desc = oneLine(post?.content, 200) ||
    (author ? `Post de @${author.username} na Scorp`
      : 'Assista na Scorp');
  const width = video?.width || dims?.[0] || 720;
  const height = video?.height || dims?.[1] || 1280;
  const pWidth = poster === logo ? 1200 : Math.min(width, 720);
  const pHeight = poster === logo ? 630 : Math.round(height * pWidth / width);
  const ogVideo = video ? `
<meta property="og:type" content="video.other">
<meta property="og:video" content="${esc(videoUrl)}">
<meta property="og:video:url" content="${esc(videoUrl)}">
<meta property="og:video:secure_url" content="${esc(videoUrl)}">
<meta property="og:video:type" content="video/mp4">
<meta property="og:video:width" content="${width}">
<meta property="og:video:height" content="${height}">
<meta name="twitter:card" content="player">
<meta name="twitter:player" content="${esc(pageUrl)}">
<meta name="twitter:player:width" content="${width}">
<meta name="twitter:player:height" content="${height}">
<meta name="twitter:player:stream" content="${esc(videoUrl)}">
<meta name="twitter:player:stream:content_type" content="video/mp4">`
    : `
<meta property="og:type" content="article">
<meta name="twitter:card" content="summary_large_image">`;
  const body = !post ? `
<main class="wrap">
  <a class="brand" href="${esc(origin)}/" aria-label="Abrir a Scorp">
    <img src="/assets/logo.png" alt="Scorp" width="44" height="44">
    <span>Scorp</span></a>
  <p class="msg">Esse post não está mais disponível.</p>
  <a class="cta" href="${esc(origin)}/">Abrir a Scorp</a>
</main>`
    : `
<main class="wrap">
  <a class="brand" href="${esc(appUrl)}"
     aria-label="Abrir este post na Scorp">
    <img src="/assets/logo.png" alt="Scorp" width="44" height="44">
    <span>Scorp</span></a>
  ${video ? `<video class="media" src="${esc(videoUrl)}"
    poster="${esc(poster)}"
    controls autoplay muted loop playsinline preload="metadata"></video>`
    : image ? `<img class="media" src="${esc(mediaProxy(origin, image.url))}" alt="">` : ''}
  ${post.content ? `<p class="text">${esc(post.content)}</p>` : ''}
  ${author ? `<p class="author">${esc(author.name)}
    <span>@${esc(author.username)}</span></p>` : ''}
  <a class="cta" href="${esc(appUrl)}">Abrir na Scorp</a>
</main>`;
  const html = `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#111214">
<title>${esc(title)} · Scorp</title>
<meta name="description" content="${esc(desc)}">
<link rel="icon" type="image/png" href="/assets/favicon.png">
<link rel="apple-touch-icon" href="/assets/favicon.png">
<link rel="canonical" href="${esc(pageUrl)}">
<meta property="og:site_name" content="Scorp">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${esc(pageUrl)}">
<meta property="og:image" content="${esc(poster)}">
<meta property="og:image:secure_url" content="${esc(poster)}">
<meta property="og:image:type" content="${poster.endsWith('.png') ? 'image/png' : 'image/jpeg'}">
<meta property="og:image:width" content="${pWidth}">
<meta property="og:image:height" content="${pHeight}">
<meta property="og:image:alt" content="${esc(title)}">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${esc(poster)}">${ogVideo}
<style>
  *{box-sizing:border-box}
  body{margin:0;background:#111214;color:#fff;
    font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
  .wrap{max-width:560px;margin:0 auto;padding:18px 16px 40px;
    display:flex;flex-direction:column;gap:16px}
  .brand{display:flex;align-items:center;gap:10px;color:#fff;
    text-decoration:none;font-weight:800;font-size:22px;width:max-content}
  .brand img{display:block}
  .media{width:100%;max-height:78vh;object-fit:contain;
    background:#000;border-radius:16px;display:block}
  .text{margin:0;font-size:17px;line-height:1.45;white-space:pre-wrap;
    overflow-wrap:anywhere}
  .author{margin:0;font-weight:700}
  .author span{color:#9aa0a6;font-weight:400}
  .msg{margin:24px 0 0;font-size:17px;color:#cfd3d8}
  .cta{display:block;text-align:center;background:#fff;color:#111214;
    font-weight:800;text-decoration:none;padding:14px 18px;
    border-radius:999px}
</style>
</head>
<body>${body}
</body>
</html>`;
  return new Response(html, {
    status: post ? 200 : 404,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'public, max-age=60, stale-while-revalidate=300',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'no-referrer',
    },
  });
}
