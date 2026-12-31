// Componentes + UM overlay (sheet/modal/drawer substituem, nunca empilham).
import { icon, seal, logo, SEAL_PATH } from './icons.js?v=20261231buscacarrossel';
import { videoPlayerHtml } from './player.js?v=20261231buscacarrossel';
import { mediaUrl, api } from './api.js?v=20261231buscacarrossel';
import { S, userById, postById, loadState, lists, spaceLive, spaceEnded, isCategoryPost, isOfficialCategoryAccount, postCategory, sourceCreditOf } from './store.js?v=20261231buscacarrossel';

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g,
  c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const fmt = (n) => {
  n = Number(n) || 0;
  if (n >= 1e6) return (n / 1e6).toFixed(1).replace('.0', '').replace('.', ',') + ' mi';
  if (n >= 1e3) return (n / 1e3).toFixed(1).replace('.0', '').replace('.', ',') + ' mil';
  return String(n);
};
export const timeAgo = (iso) => {
  const t = Date.parse(iso || ''); if (!t) return '';
  const s = Math.max(0, (Date.now() - t) / 1000);
  if (s < 60) return 'agora';
  if (s < 3600) return Math.floor(s / 60) + 'min';
  if (s < 86400) return Math.floor(s / 3600) + 'h';
  if (s < 86400 * 7) return Math.floor(s / 86400) + 'd';
  return new Date(t).toLocaleDateString('pt-BR', { day: 'numeric', month: 'short' });
};
export const fullDate = (iso) => {
  const t = Date.parse(iso || ''); if (!t) return '';
  const d = new Date(t);
  return d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) + ' · ' +
    d.toLocaleDateString('pt-BR', { day: 'numeric', month: 'short', year: 'numeric' });
};
// Pílula de dia/hora no meio da conversa (vídeo DM: "Hoje 22:35"
// em pílula de vidro centrada, só quando o dia muda).
export function chatDayPill(prevIso, iso) {
  const t = Date.parse(iso || ''); if (!t) return '';
  const d = new Date(t), prev = Date.parse(prevIso || '');
  if (prev && new Date(prev).toDateString() === d.toDateString()) return '';
  const hm = d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  const label = d.toDateString() === new Date().toDateString() ? 'Hoje ' + hm
    : d.toLocaleDateString('pt-BR', { day: 'numeric', month: 'short' }) + ' ' + hm;
  return `<div class="dm-day num">${label}</div>`;
}
// Texto do post: escapa tudo, depois linkifica @menção e #tag (sem azul).
export function richText(text) {
  // Paragrafos (linha em branco) viram <p> com respiro curto no CSS
  // (.rt-p+.rt-p = 6px), em vez de linha vazia de altura cheia —
  // publicacao longa (ex.: Scorp Empresas) nao estica a toa.
  // Quebra simples dentro do paragrafo continua quebra de linha.
  const seg = (t) => esc(t)
    // Selo de divulgação: "Parceria paga" bem negrito, como escrito (Ítalo).
    .replace(/(^|\n)Parceria paga(?=$|\n| ·)/g, '$1<strong class="parceria-selo">Parceria paga</strong>')
    .replace(/(^|\s)@([A-Za-z0-9_.-]{1,30})/g, '$1<a href="#/perfil/$2">@$2</a>')
    .replace(/(^|\s)#([\p{L}\p{N}_]+)/gu, '$1<a href="#/explorar?q=%23$2">#$2</a>');
  const paras = String(text ?? '').replace(/\r\n?/g, '\n')
    .split(/\n[ \t]*\n+/).map(p => p.replace(/^\n+|\n+$/g, ''))
    .filter(p => p.trim() !== '');
  if (!paras.length) return '';
  if (paras.length === 1) return seg(paras[0]);
  return paras.map(p => `<p class="rt-p">${seg(p)}</p>`).join('');
}
export const handleOf = (u) =>
  String(u?.username || u?.handle || '').replace(/^@/, '').toLowerCase();
// Avatar que e a LOGO da Scorp (asset do site antigo/servidor, ex.:
// ./assets/logo-new.png): mediaUrl descarta asset local e a logo branca
// sumiria no tema Branco — desenha a logo inline (preta no Branco,
// branca no Preto) sobre fundo preto, como a marca do @s.
export const isLogoAvatar = (u) => {
  const a = String(u?.avatar || '');
  // Perfis oficiais (@s, @empresas e pais/tema afiliados): foto de
  // perfil e a logo nova, mesmo se o servidor ainda mandar a antiga.
  if (['s', 'empresas'].includes(handleOf(u)) || isOfficialCategoryAccount(u))
    return true;
  return /(^|\/)assets\/(logo|scorpe_avatar)\.(svg|png)/i.test(a);
};
export function avatar(u, cls = '') {
  // Empresa verificada (dourado): foto levemente quadrada em todo lugar.
  if (sealKind(u) === 'gold') cls = (cls + ' avatar-gold').trim();
  const letter = esc((u?.name || u?.username || '?').trim().charAt(0) || '?');
  if (isLogoAvatar(u))
    return `<span class="avatar-fallback avatar-logo ${cls}" role="img" aria-label="Scorp">${logo(24)}</span>`;
  const url = u ? mediaUrl(u.avatar) : '';
  if (url) return `<img class="avatar ${cls}" src="${esc(url)}" alt="" loading="lazy" data-letter="${letter}" onload="window.__solidBlue&&__solidBlue(this)" onerror="this.outerHTML='<span class=\\'avatar-fallback ${cls}\\'>${letter}</span>'">`;
  return `<span class="avatar-fallback ${cls}">${letter}</span>`;
}
// Afiliacao oficial (servidor v38+: campo affiliatedTo/affiliateHandle,
// string "@s" ou objeto {username}); defensivo p/ variantes. So mostra
// quando o servidor mandar — nada inventado no cliente.
export function affiliatedHandle(u) {
  const raw = u?.affiliatedTo ?? u?.affiliateHandle ?? u?.affiliatedHandle ??
    u?.affiliation ?? u?.affiliated_to ?? null;
  const v = raw && typeof raw === 'object'
    ? (raw.username || raw.handle || '') : raw;
  const h = String(v || '').replace(/^@/, '').trim().toLowerCase();
  if (!/^[a-z0-9_.-]{1,30}$/.test(h) || h === handleOf(u)) return '';
  return h;
}
export function affiliationHtml(u) {
  const h = affiliatedHandle(u);
  return h ? `<a class="affiliation-chip" href="#/perfil/${esc(h)}">Afiliado a <b>@${esc(h)}</b></a>` : '';
}
// Selos (Ítalo): dourado = empresa, branco = político, azul = Premium.
// Servidor manda verified gold/white/blue/none (v38: @empresas gold
// gravado na conta). Oficiais da Scorp tambem douradas mesmo com
// estado antigo em cache; foto levemente quadrada via avatar-gold.
export function sealKind(u) {
  if (!u) return '';
  if (['s', 'oscix', 'empresas'].includes(
    (u.username || '').replace(/^@/, '').toLowerCase())) return 'gold';
  const norm = (v) => String(v ?? '').toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
  const tags = [u.verified, u.accountType, u.category, u.type, u.kind]
    .map(norm).filter(Boolean);
  const has = (list) => tags.some(t => list.includes(t));
  if (u.isCompany || u.company === true || has(['gold', 'dourado', 'company', 'empresa',
    'empresas', 'business', 'organization', 'organizacao', 'organisation', 'brand',
    'marca', 'verified_company', 'empresa_verificada'])) return 'gold';
  if (u.isPolitician || u.politician === true || has(['white', 'branco', 'gray', 'grey',
    'cinza', 'politician', 'politico', 'politica', 'government', 'governo',
    'public_official', 'autoridade'])) return 'white';
  if (u.premiumTier === 'premium' || has(['blue', 'azul', 'purple', 'roxo', 'premium',
    'verified', 'verificado', 'true']) ||
    (u.verified && norm(u.verified) !== 'none')) return 'blue';
  return '';
}
export const SEAL_LABEL = { gold: 'Empresa verificada', white: 'Político verificado',
  blue: 'Premium verificado' };
export function sealFor(u) {
  const kind = sealKind(u);
  return kind ? seal(kind, 18, SEAL_LABEL[kind]) : '';
}
export const nameHtml = (u) => `${esc(u?.name || u?.username || 'Scorp')}${sealFor(u)}`;

// Link de vídeo da Scorp colado num post/comentário (URL nova scorpx ou
// antiga scorp-teste, #/curtos/<id> ou #/post/<id>): o servidor (v41)
// anexa o vídeo original ao post novo (media + originalPostId +
// originalAuthorId, content mantido). O cliente só detecta p/ prévia e
// esconde a URL crua na exibição quando o original veio anexado.
const SCORP_VIDEO_LINK = /(?:https?:\/\/)?(?:www\.)?(?:scorpx|scorp-teste)\.pages\.dev(?:\/p\/([A-Za-z0-9_-]+)|(?:\/[^\s#]*)?#\/(?:curtos|post)\/([A-Za-z0-9_-]+))/gi;
export function scorpVideoLinkPostId(text) {
  SCORP_VIDEO_LINK.lastIndex = 0;
  const m = SCORP_VIDEO_LINK.exec(String(text || ''));
  return m ? (m[1] || m[2]) : '';
}
export const stripScorpVideoLinks = (text) => String(text || '')
  .replace(SCORP_VIDEO_LINK, '').replace(/[ \t]+\n/g, '\n')
  .replace(/\n{3,}/g, '\n\n').trim();
// Texto exibido: com vídeo original anexado, a URL da Scorp some do
// texto (o chip abaixo diz de onde veio); sem anexo, texto como veio.
const SCORP_SPACE_LINK = /(?:https?:\/\/)?(?:www\.)?(?:scorpx|scorp-teste)\.pages\.dev(?:\/[^\s#]*)?#\/space\/([A-Za-z0-9_-]+)|(?<![\w.\-/])#\/space\/([A-Za-z0-9_-]+)/gi;
export function scorpSpaceLinkId(text) {
  SCORP_SPACE_LINK.lastIndex = 0;
  const m = SCORP_SPACE_LINK.exec(String(text || ''));
  return m ? (m[1] || m[2]) : '';
}
export const stripScorpSpaceLinks = (text) => String(text || '')
  .replace(SCORP_SPACE_LINK, '').replace(/[ \t]+\n/g, '\n')
  .replace(/\n{3,}/g, '\n\n').trim();
export const postDisplayText = (post) => {
  let t = String(post?.content || '');
  if (post?.originalPostId) t = stripScorpVideoLinks(t);
  if (post?.spaceId) t = stripScorpSpaceLinks(t);
  return t;
};
// Card do Space em post/feed/detalhe (video 185s item 9): tocar abre
// a folha de previa. Numeros reais do estado; sem Space, sem card.
export function spaceCardHtml(post) {
  const sid = post?.spaceId || scorpSpaceLinkId(post?.content);
  if (!sid) return '';
  const sp = (S.spaces || []).find(x => x.id === sid);
  if (!sp) return '';
  const host = userById(sp.hostId);
  const live = spaceLive(sp);
  const parts = sp.participants || [];
  const others = Math.max(0, parts.length - 1) + (sp.anonymousCount || 0);
  return `<button type="button" class="space-post-card" data-action="space-preview" data-space="${esc(sp.id)}">
    <span class="space-post-live">${icon('radio', 15)} ${live
      ? `Ao vivo · <span class="num">${fmt(parts.length + (sp.anonymousCount || 0))}</span> ouvindo`
      : spaceEnded(sp) ? 'Space encerrado' : 'Space agendado'}</span>
    <span class="space-post-title">${esc(sp.title || 'Space')}</span>
    <span class="space-post-foot">
      ${host ? `${avatar(host, 'avatar-20')}<span class="space-post-host"><b>${esc(host.name)}</b> <span class="muted">Host</span></span>` : ''}
      ${others ? `<span class="muted">e <span class="num">${fmt(others)}</span> outro${others > 1 ? 's' : ''}</span>` : ''}
      <span class="space-post-cta">${live ? 'Ouça ao vivo' : 'Ver Space'}</span>
    </span></button>`;
}
// Folha ao tocar no selo (item 4): tipo real + data real se houver.
export function sealSheet(u) {
  const kind = sealKind(u);
  if (!kind) return;
  const label = { gold: 'Empresa verificada', white: 'Político verificado',
    blue: 'Premium verificado' }[kind];
  const desc = { gold: 'Esta conta é uma empresa verificada na Scorp.',
    white: 'Esta conta é de um político verificado na Scorp.',
    blue: 'Esta conta é verificada com o Premium da Scorp.' }[kind];
  openSheet(`<div class="seal-sheet">
    <h2>Conta verificada</h2>
    <p>${seal(kind, 20, label)} ${desc}</p>
    ${u.verifiedSince ? `<p class="muted">Verificado desde ${esc(u.verifiedSince)}.</p>` : ''}
    ${kind === 'blue' && S.me?.premiumTier !== 'premium'
      ? '<a class="btn btn-primary btn-block" href="#/premium">Fazer upgrade para ganhar verificação</a>' : ''}
  </div>`);
}
// Prévia no composer/resposta rápida ao colar o link: só quando o post
// original está no estado e tem vídeo (é o que o servidor anexa).
export function videoLinkPreviewHtml(text) {
  const id = scorpVideoLinkPostId(text);
  if (!id) return '';
  const orig = postById(id);
  if (!orig || !(orig.media || []).some(m => m?.type === 'video' && mediaUrl(m.url))) return '';
  const author = userById(orig.authorId);
  if (!author) return '';
  return `<div class="video-link-preview">${avatar(author, 'avatar-32')}
    <span class="grow-left"><b>Vídeo original de @${esc(author.username)}${sealFor(author)}</b>
    <span class="sub-line">O vídeo entra no seu post ao publicar.</span></span></div>`;
}
// Card do post salvo/compartilhado (Ítalo): a marca/selo NÃO fica no
// rodapé sempre visível — ela vai no card gerado ao salvar, bem feito:
// autor + @ + selo verificado (se houver) + texto + mídia (se der p/
// carregar com CORS; sem CORS a mídia sai e o card sai limpo, nunca
// quebrado) + logo e scorpx.pages.dev no rodapé do card.
// Celular: folha de compartilhar com o PNG (salvar nas fotos/arquivos);
// sem share de arquivo: baixa o PNG direto.
const cardImg = (url) => new Promise((res) => {
  if (!url) return res(null);
  const img = new Image(); img.crossOrigin = 'anonymous';
  const t = setTimeout(() => res(null), 6000);
  img.onload = () => { clearTimeout(t); res(img); };
  img.onerror = () => { clearTimeout(t); res(null); };
  img.src = url;
});
const cardVideoFrame = (url) => new Promise((res) => {
  if (!url) return res(null);
  const v = document.createElement('video');
  v.crossOrigin = 'anonymous'; v.muted = true; v.playsInline = true;
  v.preload = 'auto';
  const t = setTimeout(() => res(null), 6000);
  const done = (ok) => { clearTimeout(t); res(ok && v.videoWidth ? v : null); };
  v.onloadeddata = () => {
    try { v.currentTime = Math.min(0.1, (v.duration || 1) / 2); }
    catch { done(true); }
  };
  v.onseeked = () => done(true);
  v.onerror = () => done(false);
  v.src = url;
});
export async function savePostCard(post) {
  const u = userById(post.authorId) || { name: 'Scorp', username: 's' };
  const branco = document.documentElement.dataset.theme === 'branco';
  const C = branco
    ? { bg: '#fff', fg: '#0f1419', muted: '#536471', line: '#e3e8ec', surface: '#f7f9f9' }
    : { bg: '#000', fg: '#e7e9ea', muted: '#71767b', line: '#2f3336', surface: '#16181c' };
  const W = 1080, PAD = 64, CW = W - PAD * 2;
  const FONT = '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif';
  const meas = document.createElement('canvas').getContext('2d');
  const wrap = (text, font, maxW, maxLines) => {
    meas.font = font; const lines = [];
    for (const para of String(text || '').split('\n')) {
      let line = '';
      for (let word of para.split(/\s+/).filter(Boolean)) {
        while (meas.measureText(word).width > maxW && word.length > 1) {
          let cut = word.length - 1;
          while (cut > 1 && meas.measureText(word.slice(0, cut)).width > maxW) cut--;
          if (line) { lines.push(line); line = ''; }
          lines.push(word.slice(0, cut)); word = word.slice(cut);
        }
        const next = line ? line + ' ' + word : word;
        if (meas.measureText(next).width > maxW && line) { lines.push(line); line = word; }
        else line = next;
      }
      lines.push(line);
    }
    const out = lines.filter((l, i) => l || (i > 0 && lines[i - 1]));
    if (out.length > maxLines) {
      out.length = maxLines;
      out[maxLines - 1] = out[maxLines - 1].replace(/\s*\S*$/, '') + '…';
    }
    return out;
  };
  const text = postDisplayText(post);
  const textLines = text ? wrap(text, `400 42px ${FONT}`, CW, 14) : [];
  const quoted = post.quotedPostId || post.quotePostId
    ? postById(post.quotedPostId || post.quotePostId) : null;
  const quotedUser = quoted ? userById(quoted.authorId) : null;
  const quoteLines = quoted?.content
    ? wrap(postDisplayText(quoted), `400 34px ${FONT}`, CW - 48, 4) : [];
  const media = (Array.isArray(post.media) ? post.media : [])
    .filter(m => m && mediaUrl(m.url));
  const first = media[0];
  const [avatarImg, mediaEl, logoImg, logoBlackImg] = await Promise.all([
    isLogoAvatar(u) ? null : cardImg(mediaUrl(u.avatar)),
    !first ? null : first.type === 'video'
      ? cardVideoFrame(mediaUrl(first.url)) : cardImg(mediaUrl(first.url)),
    cardImg('./assets/logo-new.png'),
    cardImg('./assets/logo-new-black.png'),
  ]);
  const mediaW = mediaEl ? (mediaEl.videoWidth || mediaEl.naturalWidth) : 0;
  const mediaH0 = mediaEl ? (mediaEl.videoHeight || mediaEl.naturalHeight) : 0;
  const mediaH = mediaEl && mediaW
    ? Math.round(Math.min(900, Math.max(420, CW * mediaH0 / mediaW))) : 0;
  const replies = S.posts.filter(p => p.replyToId === post.id).length;
  const stats = [
    post.likesCount ? `${fmt(post.likesCount)} curtidas` : '',
    replies ? `${fmt(replies)} respostas` : '',
    post.repostsCount ? `${fmt(post.repostsCount)} reposts` : '',
  ].filter(Boolean).join('  ·  ');
  const quoteH = quoted ? 34 + 44 + quoteLines.length * 44 + 28 : 0;
  const H = Math.max(560, PAD + 96 + 30
    + (textLines.length ? textLines.length * 56 + 26 : 0)
    + (mediaH ? mediaH + 26 : 0)
    + (quoteH ? quoteH + 26 : 0)
    + (stats ? 44 + 18 : 0)
    + 30 + 52 + PAD);
  const canvas = document.createElement('canvas');
  canvas.width = W; canvas.height = H;
  const x = canvas.getContext('2d');
  const rr = (a, b, w, h, r) => {
    x.beginPath();
    x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r);
    x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r);
    x.arcTo(a, b, a + w, b, r); x.closePath();
  };
  const drawLogo = (a, b, size, color) => {
    const img = color === '#000' ? logoBlackImg : logoImg;
    if (img) x.drawImage(img, a, b, size, size);
  };
  const drawSeal = (a, b, size, kind) => {
    const color = { gold: '#d4a017', blue: '#1d9bf0', white: '#fff' }[kind];
    if (!color) return;
    x.save(); x.translate(a, b); x.scale(size / 24, size / 24);
    x.fillStyle = color; x.fill(new Path2D(SEAL_PATH));
    if (kind === 'white') {
      x.strokeStyle = '#9aa0a6'; x.lineWidth = 1; x.stroke(new Path2D(SEAL_PATH));
    }
    x.strokeStyle = kind === 'white' ? '#000' : C.bg;
    x.lineWidth = 2.1; x.lineCap = 'round'; x.lineJoin = 'round';
    x.stroke(new Path2D('m8.6 12.4 2.3 2.3 4.6-4.9')); x.restore();
  };
  x.fillStyle = C.bg; x.fillRect(0, 0, W, H);
  x.strokeStyle = C.line; x.lineWidth = 2; rr(1, 1, W - 2, H - 2, 36); x.stroke();
  // autor
  let y = PAD;
  const kind = sealKind(u);
  x.save();
  if (kind === 'gold') rr(PAD, y, 96, 96, 23); else { x.beginPath(); x.arc(PAD + 48, y + 48, 48, 0, 7); }
  x.clip();
  if (isLogoAvatar(u)) {
    x.fillStyle = '#000'; x.fillRect(PAD, y, 96, 96);
    drawLogo(PAD + 18, y + 18, 60, '#fff');
  } else if (avatarImg) {
    const s = Math.max(96 / avatarImg.naturalWidth, 96 / avatarImg.naturalHeight);
    x.drawImage(avatarImg, PAD + (96 - avatarImg.naturalWidth * s) / 2,
      y + (96 - avatarImg.naturalHeight * s) / 2,
      avatarImg.naturalWidth * s, avatarImg.naturalHeight * s);
  } else {
    x.fillStyle = C.surface; x.fillRect(PAD, y, 96, 96);
    x.fillStyle = C.muted; x.font = `700 44px ${FONT}`;
    x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText((u.name || u.username || '?').trim().charAt(0).toUpperCase(), PAD + 48, y + 50);
    x.textAlign = 'left'; x.textBaseline = 'alphabetic';
  }
  x.restore();
  const nameX = PAD + 96 + 24;
  x.font = `700 40px ${FONT}`; x.fillStyle = C.fg; meas.font = x.font;
  let name = String(u.name || u.username || 'Scorp');
  const nameMax = W - PAD - nameX - (kind ? 52 : 0);
  while (name.length > 1 && meas.measureText(name).width > nameMax)
    name = name.slice(0, -1);
  if (name !== String(u.name || u.username || 'Scorp')) name = name.trimEnd() + '…';
  x.fillText(name, nameX, y + 42);
  if (kind) drawSeal(nameX + meas.measureText(name).width + 10, y + 10, 36, kind);
  x.font = `400 32px ${FONT}`; x.fillStyle = C.muted;
  x.fillText(`@${u.username}${post.createdAt ? ' · ' + fullDate(post.createdAt) : ''}`,
    nameX, y + 86);
  y += 96 + 30;
  // texto
  if (textLines.length) {
    x.font = `400 42px ${FONT}`; x.fillStyle = C.fg;
    for (const line of textLines) { y += 42; x.fillText(line, PAD, y); y += 14; }
    y += 12;
  }
  // mídia (capa, recorte central, cantos arredondados)
  if (mediaH) {
    x.save(); rr(PAD, y, CW, mediaH, 28); x.clip();
    const s = Math.max(CW / mediaW, mediaH / mediaH0);
    x.drawImage(mediaEl, PAD + (CW - mediaW * s) / 2, y + (mediaH - mediaH0 * s) / 2,
      mediaW * s, mediaH0 * s);
    if (first.type === 'video') {
      x.fillStyle = 'rgba(0,0,0,.55)';
      x.beginPath(); x.arc(W / 2, y + mediaH / 2, 52, 0, 7); x.fill();
      x.fillStyle = '#fff';
      x.beginPath();
      x.moveTo(W / 2 - 16, y + mediaH / 2 - 26);
      x.lineTo(W / 2 - 16, y + mediaH / 2 + 26);
      x.lineTo(W / 2 + 28, y + mediaH / 2);
      x.closePath(); x.fill();
    }
    if (media.length > 1) {
      x.font = `700 28px ${FONT}`; meas.font = x.font;
      const label = `+${media.length - 1}`;
      const lw = meas.measureText(label).width + 36;
      x.fillStyle = 'rgba(0,0,0,.6)'; rr(W - PAD - lw - 18, y + 18, lw, 48, 24); x.fill();
      x.fillStyle = '#fff'; x.fillText(label, W - PAD - lw, y + 51);
    }
    x.restore();
    y += mediaH + 26;
  }
  // citado
  if (quoted) {
    x.strokeStyle = C.line; x.lineWidth = 2; rr(PAD, y, CW, quoteH, 24); x.stroke();
    x.font = `700 30px ${FONT}`; x.fillStyle = C.fg;
    x.fillText(quotedUser ? `${quotedUser.name || quotedUser.username}  @${quotedUser.username}` : 'Post citado',
      PAD + 24, y + 52);
    x.font = `400 34px ${FONT}`;
    let qy = y + 52;
    for (const line of quoteLines) { qy += 44; x.fillText(line, PAD + 24, qy); }
    y += quoteH + 26;
  }
  if (stats) {
    x.font = `400 30px ${FONT}`; x.fillStyle = C.muted;
    x.fillText(stats, PAD, y + 30); y += 44 + 18;
  }
  // rodapé do card: logo + URL (só aqui e no print, nunca no feed)
  const fy = H - PAD - 52;
  x.strokeStyle = C.line; x.lineWidth = 2;
  x.beginPath(); x.moveTo(PAD, fy - 30); x.lineTo(W - PAD, fy - 30); x.stroke();
  drawLogo(PAD, fy, 44, branco ? '#000' : '#fff');
  x.font = `700 34px ${FONT}`; x.fillStyle = C.fg;
  x.fillText('scorpx.pages.dev', PAD + 44 + 16, fy + 36);
  x.font = `400 28px ${FONT}`; x.fillStyle = C.muted; x.textAlign = 'right';
  x.fillText('Scorp', W - PAD, fy + 34); x.textAlign = 'left';
  const blob = await new Promise(res => canvas.toBlob(res, 'image/png'));
  if (!blob) { toast('Não deu para gerar a imagem do post.'); return null; }
  const fileName = `scorp-post-${String(u.username || 'post').replace(/[^a-z0-9_.-]/gi, '')}.png`;
  const url = 'https://scorpx.pages.dev/p/' + post.id;
  const file = new File([blob], fileName, { type: 'image/png' });
  if (navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: 'Post na Scorp', text: url });
      return blob;
    } catch (e) {
      if (e?.name === 'AbortError') return blob; // cancelou: não baixa por cima
    }
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = fileName;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  toast('Imagem do post salva.');
  return blob;
}

// Poster do vídeo: o que o servidor gravou (upload novo) ou o frame
// gerado p/ os vídeos de categoria já postados (assets/posters/<id>.jpg,
// mesmo arquivo do preview /p/<id>). Sem poster, '' (nunca inventado).
export function posterFor(post, m) {
  const own = m?.poster ? mediaUrl(m.poster) : '';
  if (own) return own;
  const id = String(post?.id || '');
  return /^p_cat_[A-Za-z0-9_-]+$/.test(id) ? `./assets/posters/${id}.jpg` : '';
}
// Figurinha do perfil: servidor manda string (emoji) ou objeto
// ({type:'logo'} = logo Scorp, {emoji/text/label}); nunca [object Object].
export function stickerHtml(u) {
  const st = u?.profileSticker ?? u?.sticker ?? u?.emoji ?? '';
  if (!st) return '';
  if (typeof st === 'string') return `<span class="orig-overlay-sticker">${esc(st)}</span>`;
  if (st.type === 'logo') return `<span class="orig-overlay-sticker orig-overlay-sticker--logo">${logo(14)}</span>`;
  const t = st.emoji || st.text || st.label || st.value || '';
  return typeof t === 'string' && t ? `<span class="orig-overlay-sticker">${esc(t)}</span>` : '';
}
const textOf = (v) => typeof v === 'string' ? v : '';
// Autor original DENTRO do video (verde do print 31/12): avatar+nome+
// selo+figurinha inferior esquerdo, mudo inferior direito. Sem chip
// abaixo da midia (vermelho apagado). Curtos: mute=false, estatico.
export function originalOverlayHtml(post, { mute = true } = {}) {
  if (!post?.originalPostId) return '';
  const orig = postById(post.originalPostId);
  const author = userById(post.originalAuthorId || orig?.authorId);
  if (!author || isCategoryPost(orig || post)) return '';
  const name = textOf(author.name) || textOf(author.username) || 'Scorp';
  return `<a class="orig-overlay" href="#/curtos/${esc(post.originalPostId)}" data-stop aria-label="Vídeo original de ${esc(name)}">${avatar(author, 'avatar-20')}<span class="orig-overlay-name">${esc(name)}${sealFor(author)}${stickerHtml(author)}</span></a>${mute ? `<span class="orig-overlay-mute" aria-hidden="true">${icon('volumeX', 16)}</span>` : ''}`;
}
export function mediaHtml(post, { detail = false } = {}) {
  const media = Array.isArray(post.media) ? post.media.filter(m => m && mediaUrl(m.url)) : [];
  if (!media.length) return '';
  // Formatos (especificação Ítalo 31/12): mídia 668px no PC
  // (proporcional no celular), raio 30, borda 1px, cover 100%.
  // Imagem normal 4:5, quadrada 1:1; vídeo vertical 9:16
  // (668x1189), horizontal 3:2 (668x445). Sem metadados de
  // dimensão (maioria dos vídeos de categoria), assume vertical
  // e o player corrige p/ horizontal ao carregar os metadados.
  const item = (m, i) => {
    if (m.type === 'video') return videoPlayerHtml(mediaUrl(m.url),
      { openPost: post.id, poster: posterFor(post, m), width: m.width, height: m.height });
    const img = `<img src="${esc(mediaUrl(m.url))}" alt="" loading="lazy" onload="window.__mediaRatio&&__mediaRatio(this);window.__solidBlue&&__solidBlue(this,true)" data-action="photo" data-post="${esc(post.id)}" data-idx="${i}">`;
    return /\.gif(\?|$)/i.test(m.url || '')
      ? `<span class="media-wrap">${img}<span class="gif-badge">GIF</span></span>` : img;
  };
  const hasVideo = media.some(m => m.type === 'video');
  const landscape = media.some(m => m.type === 'video' &&
    Number(m.width) > Number(m.height) && Number(m.height) > 0);
  const vertical = hasVideo && !landscape;
  const first = media[0];
  const squareImg = !hasVideo && Number(first.width) > 0 && Number(first.height) > 0 &&
    Math.abs(Number(first.width) / Number(first.height) - 1) < 0.12;
  const overlay = hasVideo ? originalOverlayHtml(post) : '';
  const cls = `post-media${hasVideo ? ' post-media--video' : ' post-media--img'}` +
    `${landscape ? ' post-media--landscape' : vertical ? ' post-media--vertical' : ''}${squareImg ? ' is-square' : ''}${overlay ? ' has-orig' : ''}`;
  // Várias imagens (Ítalo 31/12): carrossel que desliza no feed,
  // com quadradinhos (miniaturas) em linha embaixo; tocar numa
  // miniatura vai para aquela imagem. Vídeo segue player próprio.
  if (media.length >= 2 && !hasVideo) {
    const slides = media.map((m, i) =>
      `<div class="media-slide" data-slide="${i}">${item(m, i)}</div>`).join('');
    const thumbs = media.map((m, i) =>
      `<button type="button" class="media-thumb-dot${i === 0 ? ' on' : ''}"
        data-action="media-thumb" data-post="${esc(post.id)}" data-idx="${i}"
        aria-label="Imagem ${i + 1} de ${media.length}">
        <img src="${esc(mediaUrl(m.url))}" alt="" loading="lazy"></button>`).join('');
    return `<div class="${cls} post-media--carousel" data-carousel="${esc(post.id)}">
      <div class="media-track" data-carousel-track>${slides}</div>
      <span class="media-count num" data-carousel-count>1/${media.length}</span>
      <div class="media-thumbs" data-carousel-thumbs>${thumbs}</div>
    </div>`;
  }
  const n = Math.min(media.length, 4);
  if (n >= 2)
    return `<div class="${cls} grid${n}">${media.slice(0, n).map(item).join('')}</div>`;
  return `<div class="${cls}">${item(media[0], 0)}${overlay}</div>`;
}
// Cartão de post citado (frames 0:24/3:20 A): autor, texto e miniatura
// à direita, clicável para o post original. Sem o original no estado,
// cartão honesto de indisponível (nada inventado).
export function quoteCardHtml(post, { previewOnly = false } = {}) {
  const qid = post?.quotedPostId || post?.quotePostId || '';
  if (!qid) return '';
  const q = postById(qid);
  if (!q) return `<div class="quote-card quote-card--gone">Post citado indisponível.</div>`;
  const u = userById(q.authorId) || { name: 'Scorp', username: 's' };
  // Categoria oficial citada: só post/descrição/vídeo, sem foto/@/nome.
  const hideAuthor = isCategoryPost(q);
  const m = (q.media || []).find(x => x && mediaUrl(x.url));
  // Citar publicação com vídeo (Ítalo 30/12): o vídeo aparece na
  // citação e reproduz (prévia viva muda ao aparecer, toque abre
  // os Curtos no original) — não é miniatura parada.
  const media = m ? (m.type === 'video'
    ? `<span class="quote-media">${videoPlayerHtml(mediaUrl(m.url),
        { ...(previewOnly ? { preview: true } : { openPost: q.id }),
          poster: posterFor(q, m), width: m.width, height: m.height })}</span>`
    : `<img class="quote-media quote-img" src="${esc(mediaUrl(m.url))}" alt="" loading="lazy">`) : '';
  return `<div class="quote-card" data-quote-post="${esc(q.id)}">
    <a class="quote-main" href="#/post/${esc(q.id)}" data-stop>
      ${hideAuthor ? '' : `<span class="quote-head">${avatar(u, 'avatar-20')}<b>${nameHtml(u)}</b>
        <span class="muted">@${esc(u.username)} · ${timeAgo(q.createdAt)}</span></span>`}
      ${q.content ? `<div class="quote-text">${richText(q.content)}</div>` : ''}
    </a>${media}</div>`;
}
export function actionsHtml(post, { directRepost = false, bookmarkCount = false } = {}) {
  const replies = S.posts.filter(p => p.replyToId === post.id).length;
  return `<div class="actions">
    <button class="action" data-action="reply" data-post="${esc(post.id)}" aria-label="Comentar">${icon('comment', 18)}<span class="num">${replies ? fmt(replies) : ''}</span></button>
    <button class="action ${post.repostedByMe ? 'reposted' : ''}" data-action="${directRepost ? 'repost' : 'repost-menu'}" data-post="${esc(post.id)}" aria-label="Repostar ou citar">${icon('repost', 18)}<span class="num">${post.repostsCount ? fmt(post.repostsCount) : ''}</span></button>
    <button class="action ${post.likedByMe ? 'liked' : ''}" data-action="like" data-post="${esc(post.id)}" aria-label="Curtir">${icon('heart', 18)}<span class="num">${post.likesCount ? fmt(post.likesCount) : ''}</span></button>
    <span class="action action-views" data-views-for="${esc(post.id)}" aria-label="Visualizações">${icon('chart', 18)}<span class="num">${fmt(post.viewsCount || 0)}</span></span>
    <button class="action ${post.bookmarkedByMe ? 'saved' : ''}" data-action="bookmark" data-post="${esc(post.id)}" aria-label="Salvar">${icon('bookmark', 18)}${bookmarkCount && post.bookmarksCount ? `<span class="num">${fmt(post.bookmarksCount)}</span>` : ''}</button>
    <button class="action" data-action="share" data-post="${esc(post.id)}" aria-label="Compartilhar">${icon('share', 18)}</button>
  </div>`;
}
// Crédito da fonte de post de categoria (detalhe/curtos): só a
// fonte real que o servidor mandou, sem nome/@ da conta oficial.
export function sourceCreditHtml(post) {
  const c = sourceCreditOf(post);
  if (!c) return '';
  return `<div class="source-credit">Fonte: ${c.url
    ? `<a href="${esc(c.url)}" target="_blank" rel="noopener noreferrer" data-stop>${esc(c.label)}</a>`
    : esc(c.label)}</div>`;
}
export function postHtml(post, { repostedBy = null, feed = false } = {}) {
  const u = userById(post.authorId) || { name: 'Scorp', username: 's' };
  const parent = post.replyToId ? S.posts.find(p => p.id === post.replyToId) : null;
  const parentUser = parent ? userById(parent.authorId) : null;
  // Feed + categoria (país/tema oficial): só o conteúdo — sem foto
  // de perfil, sem nome, sem @, sem rótulo de repost e sem chip/
  // citação que mostre identidade. Conta real segue normal.
  if (feed && isCategoryPost(post)) return `
  <article class="post post--category" data-action="open-post" data-post="${esc(post.id)}" data-category="${esc(postCategory(post))}" tabindex="0">
    <div class="post-main">
      <div class="post-head post-head--category">
        <button class="post-dots" data-action="post-menu" data-post="${esc(post.id)}" aria-label="Mais opções">${icon('dots', 18)}</button>
      </div>
      ${postDisplayText(post) ? clampText(postDisplayText(post)) : ''}
      ${articleHtml(post)}
      ${mediaHtml(post)}
      ${actionsHtml(post)}
    </div>
  </article>`;
  return `${repostedBy ? `<div class="repost-label">${icon('repost', 15)} ${esc(repostedBy.name || repostedBy.username)} repostou</div>` : ''}
  <article class="post" data-action="open-post" data-post="${esc(post.id)}" tabindex="0">
    <a href="#/perfil/${esc(u.username)}" data-stop>${avatar(u)}</a>
    <div class="post-main">
      <div class="post-head">
        <a class="post-name" href="#/perfil/${esc(u.username)}" data-stop>${nameHtml(u)}</a>
        <span class="post-meta">@${esc(u.username)} · <span class="num">${timeAgo(post.createdAt)}</span></span>
        <button class="post-dots" data-action="post-menu" data-post="${esc(post.id)}" aria-label="Mais opções">${icon('dots', 18)}</button>
      </div>
      ${parentUser ? `<div class="reply-to">Respondendo a <a href="#/perfil/${esc(parentUser.username)}" data-stop>@${esc(parentUser.username)}</a></div>` : ''}
      ${postDisplayText(post) ? clampText(postDisplayText(post)) : ''}
      ${articleHtml(post)}
      ${mediaHtml(post)}
      ${spaceCardHtml(post)}
      ${quoteCardHtml(post)}
      ${actionsHtml(post)}
    </div>
  </article>`;
}
export function articleHtml(post){
  if (post.originalPostId || post.spaceId || scorpSpaceLinkId(post.content)) return '';
  const c=stripScorpVideoLinks(post.content);
  if (!c) return '';
  const url=(c.match(/https?:\/\/[^\s]+/)||[])[0];
  const long=c.length>240;
  if(!url && !long) return '';
  const title=long?c.split('\n')[0].slice(0,90):url.replace(/^https?:\/\//,'').split('/')[0];
  const body=long?c.slice(title.length).trim().slice(0,160):url;
  return `<div class="article-card"><div class="article-kicker">Artigo</div><div class="article-title">${esc(title)}</div>${body?`<div class="article-body">${esc(body)}</div>`:''}</div>`;
}
export const userRow = (u, extra = '') => `
  <div class="user-row">
    <a href="#/perfil/${esc(u.username)}">${avatar(u)}</a>
    <div class="grow">
      <a href="#/perfil/${esc(u.username)}"><span class="bold">${nameHtml(u)}</span></a>
      <div class="muted">@${esc(u.username)}</div>
      ${u.bio ? `<div class="bio">${esc(u.bio)}</div>` : ''}
    </div>${extra}
  </div>`;

// ---------- overlay único ----------
const overlayEl = () => document.getElementById('overlay');
export function closeOverlay() { overlayEl().innerHTML = ''; document.body.style.overflow = ''; }
export const overlayOpen = () => overlayEl().innerHTML !== '';
function mount(html) { // substitui: um modal por vez, sempre
  overlayEl().innerHTML = html;
  document.body.style.overflow = 'hidden';
}
export function openSheet(inner, { head = '', centerHead = false } = {}) {
  // Compartilhar dos frames (0:36 B): voltar à esquerda, título centrado.
  const headHtml = !head ? '' : centerHead
    ? `<div class="sheet-head sheet-head--center">
        <button class="icon-btn" data-action="close-overlay" aria-label="Voltar">${icon('back', 20)}</button>
        <h2>${head}</h2><span class="sheet-head-spacer"></span></div>`
    : `<div class="sheet-head"><h2>${head}</h2><button class="icon-btn" data-action="close-overlay" aria-label="Fechar">${icon('x', 20)}</button></div>`;
  mount(`<div class="scrim" data-action="scrim"><div class="sheet" role="dialog" aria-modal="true">
    ${headHtml}
    ${inner}</div></div>`);
}
export function openModal(inner, cls = '') {
  mount(`<div class="scrim center" data-action="scrim"><div class="modal ${cls}" role="dialog" aria-modal="true">${inner}</div></div>`);
}
export function openDrawer(inner) {
  mount(`<div class="scrim left" data-action="scrim"><nav class="drawer" aria-label="Menu">${inner}</nav></div>`);
}
export function openDropdown(inner,anchor){
  mount(`<div class="scrim plain" data-action="scrim"><div class="dropdown" role="menu">${inner}</div></div>`);
  const d=overlayEl().querySelector('.dropdown'); const r=anchor?.getBoundingClientRect();
  if(r&&d){
    // Nasce do botão: botão na metade esquerda ancora à esquerda
    // (quem-pode-responder, 1:20 A), na direita ancora à direita.
    d.style.top=Math.max(8,Math.min(r.bottom+6,innerHeight-d.offsetHeight-12))+'px';
    if(r.left+r.width/2<innerWidth/2){
      d.style.left=Math.max(8,Math.min(r.left,innerWidth-d.offsetWidth-8))+'px';
      d.style.transformOrigin='top left';
    } else {
      d.style.right=Math.max(8,innerWidth-r.right)+'px';
    }
  }
}
export function confirmModal({ title, body, actionLabel, danger = false, onConfirm }) {
  openModal(`<h2>${esc(title)}</h2><p>${esc(body)}</p>
    <button class="btn ${danger ? 'btn-danger' : 'btn-primary'} btn-block" id="confirm-yes">${esc(actionLabel)}</button>
    <button class="btn btn-outline btn-block" data-action="close-overlay">Cancelar</button>`);
  document.getElementById('confirm-yes').onclick = async () => { closeOverlay(); await onConfirm(); };
}
let toastTimer = 0, toastMsg = '', toastUntil = 0;
function hideToast() {
  const el = document.getElementById('toast');
  el.classList.remove('show'); el.textContent = '';
  toastMsg = ''; toastUntil = 0; clearTimeout(toastTimer);
}
export function toast(msg) {
  const el = document.getElementById('toast');
  // Mesma mensagem repetida nao renova o relogio (era o toast
  // "persistente" do QA: clique repetido estendia sem fim).
  if (msg === toastMsg && el.classList.contains('show')) return;
  toastMsg = msg; toastUntil = Date.now() + 2000;
  el.textContent = msg; el.classList.add('show');
  el.onclick = hideToast;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(hideToast, 2000);
}
// Toast dos frames: "Adicionado aos itens salvos" + acao "Adicionar a pasta".
export function toastAction(msg, label, onAction) {
  const el = document.getElementById('toast');
  el.innerHTML = `<span>${esc(msg)}</span><button type="button" class="toast-act">${esc(label)}</button>`;
  el.classList.add('show');
  toastMsg = msg; toastUntil = Date.now() + 3500;
  el.querySelector('.toast-act').onclick = () => { hideToast(); onAction(); };
  el.onclick = (e) => { if (!e.target.closest('.toast-act')) hideToast(); };
  clearTimeout(toastTimer);
  toastTimer = setTimeout(hideToast, 3500);
}
// Pastas de salvos (neste aparelho): { nome: [postId] }
export const folders = () => { try { return JSON.parse(localStorage.getItem('scorp_clean_folders') || '{}'); } catch { return {}; } };
export function folderSheet(post) {
  const fs = folders();
  const names = Object.keys(fs);
  openSheet(`
    ${names.map(n => `<button class="sheet-item" data-action="folder-add" data-post="${esc(post.id)}" data-folder="${esc(n)}">${icon('bookmark', 20)} ${esc(n)}<span class="sub">${fs[n].length} item(ns)${fs[n].includes(post.id) ? ' · já está aqui' : ''}</span></button>`).join('')}
    <form id="folder-form" data-post="${esc(post.id)}" class="folder-form">
      <input id="folder-name" maxlength="40" placeholder="Nova pasta" autocomplete="off">
      <button class="btn btn-primary btn-sm" type="submit">Criar</button>
    </form>
    <p class="legal">As pastas ficam neste aparelho; o salvo em si fica na sua conta.</p>
  `, { head: 'Adicionar à pasta' });
}
// Texto longo recolhido com "Mostrar mais" (frames), expansivel no lugar.
export function clampText(text, limit = 320, cls = 'post-body') {
  const t = String(text || '');
  if (t.length <= limit) return `<div class="${cls}">${richText(t)}</div>`;
  return `<div class="${cls} clamp">${richText(t)}</div>
    <button type="button" class="show-more" data-action="expand-text">Mostrar mais ${icon('chevD', 14)}</button>`;
}

// ---------- interações reais ----------
export function requireAuth() {
  if (S.me) return true;
  // Já na tela de entrar: não repete o toast por cima das abas.
  if (!location.hash.startsWith('#/entrar')) {
    location.hash = '#/entrar';
    toast('Entre para continuar.');
  }
  return false;
}
export async function interact(post, kind) {
  if (!requireAuth()) return false;
  const flag = { like: 'likedByMe', repost: 'repostedByMe', bookmark: 'bookmarkedByMe' }[kind];
  const count = { like: 'likesCount', repost: 'repostsCount', bookmark: 'bookmarksCount' }[kind];
  const active = !post[flag];
  post[flag] = active; post[count] = Math.max(0, (Number(post[count]) || 0) + (active ? 1 : -1));
  try {
    const { data } = await api(`/api/posts/${encodeURIComponent(post.id)}/interact`,
      { method: 'POST', body: { kind, active } });
    post[count] = data.count; post[flag] = data.active;
  } catch (e) {
    post[flag] = !active; post[count] = Math.max(0, post[count] + (active ? -1 : 1));
    toast(e.message);
    return false;
  }
  return true;
}
export async function toggleFollow(user) {
  if (!requireAuth()) return;
  const following = (S.followEdges[S.me.id] || []).includes(user.id);
  const { data } = await api('/api/follow',
    { method: 'POST', body: { userId: user.id, following: !following } });
  const cur = new Set(S.followEdges[S.me.id] || []);
  if (data.following) cur.add(user.id); else cur.delete(user.id);
  S.followEdges[S.me.id] = [...cur];
}
export async function deletePost(post) {
  await api('/api/sync', { method: 'POST', body: { deletedPostIds: [post.id] } });
  S.posts = S.posts.filter(p => p.id !== post.id);
  toast('Post excluído.');
}
export function shareSheet(post) {
  const u = userById(post.authorId);
  const url = 'https://scorpx.pages.dev/p/' + post.id;
  const people=S.me?S.users.filter(u=>u.id!==S.me.id&&!isOfficialCategoryAccount(u)):[];
  openSheet(`
    ${people.length?`<div class="share-search">${icon('search',18)}<input id="share-search" placeholder="Buscar pessoas" autocomplete="off"></div>
    <div id="share-people">${people.slice(0,8).map(u=>`<button class="sheet-item" data-action="share-dm" data-user="${esc(u.id)}" data-url="${esc(url)}" data-name="${esc((u.name+' '+u.username).toLowerCase())}">${avatar(u)}<span>${esc(u.name)}<span class="sub">@${esc(u.username)}</span></span></button>`).join('')}</div>`:''}
    <button class="sheet-item" data-action="share-copy" data-url="${esc(url)}">${icon('link', 20)} Copiar link</button>
    <button class="sheet-item" data-action="share-native" data-url="${esc(url)}" data-text="${esc(post.content || '')}">${icon('share', 20)} Compartilhar…</button>
    ${isCategoryPost(post) ? '' : `<button class="sheet-item" data-action="save-card" data-post="${esc(post.id)}">${icon('image', 20)} Salvar imagem do post</button>`}
    <button class="sheet-item" data-action="bookmark" data-post="${esc(post.id)}">${icon('bookmark', 20)} ${post.bookmarkedByMe ? 'Remover dos itens salvos' : 'Salvar'}</button>
    ${u && !isCategoryPost(post) ? `<a class="sheet-item" href="#/mensagens/nova/${esc(u.username)}">${icon('mail', 20)} Enviar mensagem para @${esc(u.username)}</a>` : ''}
  `, { head: 'Compartilhar', centerHead: true });
}
export function postMenu(post, anchor) {
  const mine = S.me && post.authorId === S.me.id;
  const u = userById(post.authorId);
  // Categoria: menu sem perfil/@/seguir da conta oficial.
  const identity = u && !mine && !isCategoryPost(post);
  const menu=`
    ${mine ? `<button class="sheet-item danger" data-action="delete-post" data-post="${esc(post.id)}">${icon('trash', 20)} Excluir</button>` : ''}
    <button class="sheet-item" data-action="bookmark" data-post="${esc(post.id)}">${icon('bookmark', 20)} ${post.bookmarkedByMe ? 'Remover dos itens salvos' : 'Salvar'}</button>
    ${isCategoryPost(post) ? '' : `<button class="sheet-item" data-action="save-card" data-post="${esc(post.id)}">${icon('image', 20)} Salvar imagem do post</button>`}
    ${identity ? `<a class="sheet-item" href="#/perfil/${esc(u.username)}">${icon('user', 20)} Ver perfil de @${esc(u.username)}</a>
    <button class="sheet-item" data-action="follow-toggle" data-user="${esc(u.id)}">${icon('users', 20)} ${(S.followEdges[S.me?.id] || []).includes(u.id) ? 'Deixar de seguir' : 'Seguir'} @${esc(u.username)}</button>` : ''}
    ${identity && S.me ? `<button class="sheet-item" data-action="lists-open" data-user="${esc(u.id)}">${icon('list', 20)} Adicionar/remover das Listas</button>
    <button class="sheet-item" data-action="mute-user" data-user="${esc(u.id)}">${icon('volumeX', 20)} ${(S.mutedUserIds||[]).includes(u.id) ? 'Desilenciar' : 'Silenciar'} @${esc(u.username)}</button>
    <button class="sheet-item danger" data-action="block-user" data-user="${esc(u.id)}">${icon('ban', 20)} ${(S.blockedUserIds||[]).includes(u.id) ? 'Desbloquear' : 'Bloquear'} @${esc(u.username)}</button>` : ''}
    <button class="sheet-item" data-action="post-activity" data-post="${esc(post.id)}">${icon('chart', 20)} Ver atividade do post</button>
    ${!mine ? `<button class="sheet-item" data-action="not-interested" data-post="${esc(post.id)}">${icon('eyeOff', 20)} Esse post não me interessa</button>` : ''}
    <button class="sheet-item" data-action="report-post" data-post="${esc(post.id)}">${icon('flag', 20)} Denunciar post</button>`;
  if(anchor) openDropdown(menu,anchor); else openSheet(menu);
}
// Sheet Respostas dos frames: post citado em cartao, acoes em linha,
// Relevante/Mais recentes, respostas reais e campo de responder no rodape.
export function repliesSheet(post, sort = 'relevante') {
  const u = userById(post.authorId) || { name: 'Scorp', username: 's' };
  const muted = (() => { try { return JSON.parse(localStorage.getItem('scorp_clean_muted_replies') || '[]'); } catch { return []; } })();
  let replies = S.posts.filter(p => p.replyToId === post.id && !muted.includes(p.authorId));
  replies = sort === 'recentes'
    ? replies.sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))
    : replies.sort((a, b) => (b.likesCount || 0) - (a.likesCount || 0) || Date.parse(a.createdAt) - Date.parse(b.createdAt));
  const category = isCategoryPost(post);
  openSheet(`<div class="replies-sheet">
    <div class="quote" style="margin:4px 16px 0">
      ${category ? '' : `<div style="display:flex;gap:10px;align-items:center">${avatar(u)}
        <span class="grow-left"><b>${nameHtml(u)}</b><span class="sub-line">@${esc(u.username)}</span></span>
        ${S.me && S.me.id !== u.id ? `<button class="btn ${(S.followEdges[S.me.id] || []).includes(u.id) ? 'btn-outline' : 'btn-primary'} btn-sm" data-action="follow-toggle" data-user="${esc(u.id)}">${(S.followEdges[S.me.id] || []).includes(u.id) ? 'Seguindo' : 'Seguir'}</button>` : ''}
      </div>`}
      ${postDisplayText(post) ? `<div class="post-body" style="margin-top:8px">${richText(postDisplayText(post))}</div>` : ''}
      ${category ? sourceCreditHtml(post) : spaceCardHtml(post) + quoteCardHtml(post)}
      <div class="detail-meta"><span class="num">${fullDate(post.createdAt)}</span> · <b class="num" data-views-num="${esc(post.id)}" style="color:var(--fg)">${fmt(post.viewsCount || 0)}</b> visualizações</div>
    </div>
    <div class="replies-actions">${actionsHtml(post, { directRepost: true, bookmarkCount: true })}</div>
    <div class="relevant-row">
      <button type="button" class="sort-btn ${sort === 'relevante' ? 'on' : ''}" data-action="replies-sort" data-post="${esc(post.id)}" data-sort="relevante">Relevante</button>
      <button type="button" class="sort-btn ${sort === 'recentes' ? 'on' : ''}" data-action="replies-sort" data-post="${esc(post.id)}" data-sort="recentes">Ver comentários</button>
    </div>
    <div class="replies-list">${replies.length ? replies.map(r => postHtml(r)).join('')
      : `<div class="empty"><h2>Sem respostas ainda</h2><p>Seja a primeira pessoa a responder.</p></div>`}</div>
    <div id="sheet-reply-preview"></div>
    <form class="reply-bar in-sheet" id="sheet-reply-form" data-post="${esc(post.id)}">
      ${S.me ? avatar(S.me) : ''}
      <input id="sheet-reply-input" placeholder="Postar sua resposta" autocomplete="off" maxlength="280" ${S.me ? '' : 'readonly'}>
      <button class="btn btn-primary btn-sm" type="submit" ${S.me ? '' : 'data-action="go-login"'}>Responder</button>
    </form>
  </div>`, { head: 'Respostas' });
}
// Menu do repost: repostar/desfazer ou citar (cartão do post original).
export function repostMenu(post, anchor) {
  openDropdown(`
    <button class="sheet-item" data-action="repost" data-post="${esc(post.id)}">${icon('repost', 19)} ${post.repostedByMe ? 'Desfazer repost' : 'Repostar'}</button>
    <button class="sheet-item" data-action="quote-post" data-post="${esc(post.id)}">${icon('quote', 19)} Citar post</button>
  `, anchor);
}
// Adicionar/remover das Listas (menu do perfil 0:30 B / vídeo 4:12 A).
export function listsSheet(user) {
  const ls = lists();
  openSheet(`
    ${ls.length ? ls.map(l => {
      const on = (l.memberIds || []).includes(user.id);
      return `<button class="sheet-item" data-action="list-toggle-member" data-list="${esc(l.id)}" data-user="${esc(user.id)}">
        ${icon('list', 20)} <span>${esc(l.name)}<span class="sub">${(l.memberIds || []).length} pessoa(s)${l.private ? ' · privada' : ''}</span></span>
        ${on ? `<span class="check-right">${icon('check', 18)}</span>` : ''}</button>`;
    }).join('') : '<p class="sheet-sub muted">Você ainda não tem listas. Crie a primeira abaixo — ela fica neste aparelho.</p>'}
    <form id="list-create-form" data-user="${esc(user.id)}" class="folder-form">
      <input id="list-name" maxlength="60" placeholder="Nova lista" autocomplete="off">
      <button class="btn btn-primary btn-sm" type="submit">Criar</button>
    </form>
    <a class="sheet-item" href="#/listas">${icon('eye', 20)} Visualizar Listas</a>
  `, { head: 'Adicionar/remover das Listas' });
}
// Atividade do post (config do vídeo): só números reais do estado.
export function activitySheet(post) {
  const replies = S.posts.filter(p => p.replyToId === post.id).length;
  const cell = (label, n) => `<div class="metric"><span>${label}</span><b class="num">${fmt(n || 0)}</b></div>`;
  openSheet(`<div class="metric-row" style="flex-wrap:wrap">
      ${cell('Visualizações', post.viewsCount)}${cell('Curtidas', post.likesCount)}
      ${cell('Reposts', post.repostsCount)}${cell('Respostas', replies)}
      ${cell('Salvos', post.bookmarksCount)}
    </div>
    <p class="legal">Números do servidor da Scorp para este post.</p>`,
    { head: 'Atividade do post' });
}
// Configurações do vídeo (4:12 A): folha cinza com os itens dos frames.
// Velocidade/legendas agem no vídeo atual; qualidade é a única fonte
// que o servidor entrega (Automático, sem inventar resolução).
export function videoConfigSheet(post, { speed = 1, captions = false, autoplay = true } = {}) {
  const u = userById(post.authorId);
  const mine = S.me && post.authorId === S.me.id;
  const following = u && S.me && (S.followEdges[S.me.id] || []).includes(u.id);
  const val = (v) => `<span class="sheet-value">${v} ${icon('chevR', 15)}</span>`;
  openSheet(`
    <a class="sheet-item" href="#/post/${esc(post.id)}">${icon('arrowUp', 19)} Ir para o post</a>
    <button class="sheet-item" data-action="post-activity" data-post="${esc(post.id)}">${icon('chart', 19)} Ver atividade do post</button>
    ${!mine ? `<button class="sheet-item" data-action="not-interested" data-post="${esc(post.id)}">${icon('eyeOff', 19)} Esse post não me interessa</button>` : ''}
    ${u && !mine && S.me && !isCategoryPost(post) ? `<button class="sheet-item" data-action="follow-toggle" data-user="${esc(u.id)}">${icon('user', 19)} ${following ? 'Deixar de seguir' : 'Seguir'} @${esc(u.username)}</button>
    <button class="sheet-item" data-action="lists-open" data-user="${esc(u.id)}">${icon('list', 19)} Adicionar/remover das Listas</button>
    <button class="sheet-item" data-action="mute-user" data-user="${esc(u.id)}">${icon('volumeX', 19)} ${(S.mutedUserIds || []).includes(u.id) ? 'Desilenciar' : 'Silenciar'} @${esc(u.username)}</button>
    <button class="sheet-item danger" data-action="block-user" data-user="${esc(u.id)}">${icon('ban', 19)} ${(S.blockedUserIds || []).includes(u.id) ? 'Desbloquear' : 'Bloquear'} @${esc(u.username)}</button>` : ''}
    <button class="sheet-item" data-action="report-post" data-post="${esc(post.id)}">${icon('flag', 19)} Denunciar post</button>
    <button class="sheet-item" data-action="speed-menu" data-post="${esc(post.id)}">${icon('gauge', 19)} Velocidade de reprodução ${val(String(speed).replace('.', ',') + 'x')}</button>
    <button class="sheet-item" data-action="quality-menu" data-post="${esc(post.id)}">${icon('settings', 19)} Qualidade ${val('Automático')}</button>
    <div class="sheet-item" role="presentation">${icon('captions', 19)} <span class="grow">Legendas</span>
      <button class="toggle toggle-purple ${captions ? 'on' : ''}" data-action="captions-toggle" data-post="${esc(post.id)}" aria-label="Legendas"></button></div>
    <div class="sheet-item" role="presentation">${icon('play', 19)} <span class="grow">Avançar automaticamente</span>
      <button class="toggle toggle-purple ${autoplay ? 'on' : ''}" data-action="autoplay-toggle" data-post="${esc(post.id)}" aria-label="Avançar automaticamente"></button></div>
    <button class="sheet-item" data-action="download-video" data-post="${esc(post.id)}">${icon('share', 19)} Baixar vídeo</button>
  `, { head: 'Configurações' });
}
// ---------- fundo da DM (por conversa, preferência do usuário) ----------
// Valor guardado: '' padrão · 'preset:<id>' · 'color:#rrggbb' ·
// 'image:<url do upload>'. Persiste em userPreferences.dmBackgrounds
// via /api/sync (objeto completo: merge raso no servidor) + cópia em
// localStorage como fallback neste aparelho.
export const CHAT_THEMES = [
  ['padrao', 'Padrão', ''],
  ['forest', 'Forest', 'linear-gradient(160deg,#07130c,#14532d 55%,#052e16)'],
  ['heatshield', 'Heatshield', 'linear-gradient(160deg,#1a0505,#7f1d1d 55%,#f97316)'],
  ['sky', 'Sky', 'linear-gradient(160deg,#082f49,#0369a1 55%,#7dd3fc)'],
  ['mars', 'Mars', 'linear-gradient(160deg,#1c0a00,#9a3412 55%,#431407)'],
  ['scorp', 'Scorp', 'linear-gradient(160deg,#000,#3b0764 60%,#9333ea)'],
  ['rings', 'Rings', 'repeating-radial-gradient(circle at 80% 10%,#262626 0 26px,#000 26px 52px)'],
  ['grid', 'Grid', 'linear-gradient(#262626 1px,transparent 1px),linear-gradient(90deg,#262626 1px,transparent 1px),#000'],
  ['radar', 'Radar', 'repeating-radial-gradient(circle at 50% 120%,#052e16 0 30px,#000 30px 60px)'],
  ['preto', 'Preto', '#000'],
  ['branco', 'Branco', '#fff'],
  ['cinza-escuro', 'Cinza escuro', '#2a2a2a'],
  ['cinza-claro', 'Cinza claro', '#e8e8e8'],
  ['degrade-escuro', 'Degradê escuro', 'linear-gradient(160deg,#000,#3d3d3d)'],
  ['degrade-claro', 'Degradê claro', 'linear-gradient(160deg,#fff,#c9c9c9)'],
  ['degrade-grafite', 'Degradê grafite', 'linear-gradient(160deg,#171717,#5c5c5c)'],
  ['degrade-nevoa', 'Degradê névoa', 'linear-gradient(160deg,#f6f6f6,#9a9a9a)'],
];
export const DM_BG_PRESETS = CHAT_THEMES.filter(t => t[2]);
export const chatThemeName = (value) => {
  if (!value) return 'Padrão';
  if (value.startsWith('preset:'))
    return CHAT_THEMES.find(t => t[0] === value.slice(7))?.[1] || 'Personalizado';
  if (value.startsWith('color:')) return 'Cor personalizada';
  if (value.startsWith('image:')) return 'Foto';
  return CHAT_THEMES.find(t => t[0] === value)?.[1] || 'Padrão';
};
export function chatThemeStyle(value) {
  if (!value) return '';
  const id = value.startsWith('preset:') ? value.slice(7) : value;
  const t = CHAT_THEMES.find(x => x[0] === id);
  if (t) return t[2] ? `background:${t[2]}${id === 'grid' ? ';background-size:34px 34px' : ''}` : '';
  if (/^color:#[0-9a-fA-F]{6}$/.test(value)) return `background:${value.slice(6)}`;
  if (/^image:https?:\/\/[^\s"'()]+$/.test(value))
    return `background-image:url("${value.slice(6)}");background-size:cover;background-position:center`;
  return '';
}
const dmBgLocal = () => {
  try { const v = JSON.parse(localStorage.getItem('scorp_clean_dm_backgrounds') || '{}');
    return v && typeof v === 'object' ? v : {}; } catch { return {}; }
};
export function dmBackgroundFor(convId) {
  if (!convId) return '';
  const v = S.userPreferences?.dmBackgrounds?.[convId] ?? dmBgLocal()[convId] ?? '';
  return typeof v === 'string' ? v : '';
}
// CSS inline validado (nada de valor livre vindo do servidor/local).
export function dmBackgroundStyle(convId) {
  return chatThemeStyle(dmBackgroundFor(convId));
}
export async function setDmBackground(convId, value) {
  const dmBackgrounds = { ...(S.userPreferences?.dmBackgrounds || dmBgLocal()) };
  if (value) dmBackgrounds[convId] = value; else delete dmBackgrounds[convId];
  S.userPreferences = { ...(S.userPreferences || {}), dmBackgrounds };
  try { localStorage.setItem('scorp_clean_dm_backgrounds', JSON.stringify(dmBackgrounds)); } catch {}
  try {
    await api('/api/sync', { method: 'POST', body: { userPreferences: S.userPreferences } });
    return true;
  } catch (e) {
    toast('Fundo salvo neste aparelho; sincronizar falhou: ' + e.message);
    return false;
  }
}
// Pagina Tema (item 15): previa com baloes, grade de temas proprios
// (gradientes CSS, sem foto de terceiro), check no selecionado e
// Aplicar. DM guarda na conta (dmBackgrounds); grupo guarda no
// servidor (room.theme, so dono/admin — aviso honesto quando nao pode).
export function dmBgSheet(convId, { roomId = '', current = null,
    canEdit = true, adminOnly = false } = {}) {
  const cur = current !== null ? current : dmBackgroundFor(convId);
  const curId = !cur ? 'padrao'
    : cur.startsWith('preset:') ? cur.slice(7) : cur;
  const previewStyle = chatThemeStyle(cur);
  const opt = ([id, label, bg]) => {
    const value = id === 'padrao' ? '' : 'preset:' + id;
    const on = curId === id || cur === value;
    return `<button type="button" class="theme-opt${on ? ' on' : ''}"
      data-action="theme-pick" data-value="${esc(value)}"
      data-bg="${esc(bg)}" aria-label="Tema ${esc(label)}">
      <span class="theme-swatch" style="background:${bg || 'var(--bg)'}"></span>
      <span>${esc(label)}</span>${on ? icon('check', 16) : ''}</button>`;
  };
  openSheet(`
    ${adminOnly && !canEdit
      ? '<p class="legal" style="padding-top:10px">Somente administradores podem alterar o tema do chat.</p>' : ''}
    <div class="theme-preview" id="theme-preview"${previewStyle ? ` style="${esc(previewStyle)}"` : ''}>
      <div class="bubble">Oi! Olha esse tema novo.</div>
      <div class="bubble me">Ficou bom demais.</div>
    </div>
    <div class="theme-grid">${CHAT_THEMES.map(opt).join('')}</div>
    <div class="dm-bg-row">
      <label class="dm-bg-color">Cor personalizada
        <input type="color" id="dm-bg-color" value="${/^color:#[0-9a-fA-F]{6}$/.test(cur) ? cur.slice(6) : '#808080'}"></label>
      ${roomId ? '' : `<label class="btn btn-outline btn-sm" style="cursor:pointer">Foto
        <input type="file" id="dm-bg-file" accept="image/*" hidden></label>`}
    </div>
    <div class="page-pad">
      <button class="btn btn-primary btn-block" data-action="theme-apply"
        data-conv="${esc(convId)}" data-room="${esc(roomId)}"
        data-value="${esc(cur)}" ${canEdit ? '' : 'disabled'}>Aplicar</button>
    </div>
    <p class="legal">${roomId
      ? 'O tema vale para todo o grupo e fica salvo no servidor.'
      : 'O tema vale só nesta conversa e fica na sua conta.'}</p>
  `, { head: 'Tema', centerHead: true });
}
// Mídia de mensagem (DM e sala, mesma bolha): GIF animado com selo
// "GIF" no canto (vídeo do Ítalo, DM estilo X), foto ou vídeo próprio.
export const isGifMsg = (m) => m?.kind === 'gif' ||
  /\.gif(\?|$)/i.test(m?.imageUrl || '');
export function chatMediaHtml(m) {
  if (!m?.imageUrl) return '';
  const url = mediaUrl(m.imageUrl);
  if (!url) return '';
  if (/\.(mp4|webm|mov|m4v)(\?|$)/i.test(m.imageUrl))
    return videoPlayerHtml(url);
  const img = `<img class="chat-img" src="${esc(url)}" alt="${isGifMsg(m) ? 'GIF' : ''}" loading="lazy">`;
  return isGifMsg(m)
    ? `<span class="media-wrap chat-gif">${img}<span class="gif-badge">GIF</span></span>`
    : img;
}
// Prévia da última mensagem na lista do Bate-papo.
export function msgPreview(m) {
  if (!m) return '';
  const text = m.text || m.content || '';
  if (text) return text;
  if (isGifMsg(m)) return 'GIF';
  if (m.kind === 'audio') return 'Mensagem de voz';
  if (m.kind === 'video') return 'Vídeo';
  if (m.kind === 'poll') return 'Enquete';
  if (m.imageUrl || m.kind === 'image') return 'Foto';
  if (m.attachment) return 'Arquivo';
  return '';
}
// Mensagem de voz: play proprio + barras + duracao real (quando o
// servidor manda durationSec; senao o audio preenche ao carregar).
export function voiceHtml(url, durationSec = null) {
  const bars = Array.from({ length: 28 }, (_, i) =>
    `<span style="height:${6 + ((i * 37) % 18)}px"></span>`).join('');
  const dur = durationSec
    ? Math.floor(durationSec / 60) + ':' + String(Math.round(durationSec % 60)).padStart(2, '0')
    : '';
  return `<div class="voice-msg">
    <button type="button" class="voice-play" data-action="voice-play" aria-label="Ouvir mensagem de voz">${icon('playFill', 17)}</button>
    <span class="voice-bars" aria-hidden="true">${bars}</span>
    <span class="voice-dur num" data-voice-dur>${dur}</span>
    <audio src="${esc(url)}" preload="metadata" hidden></audio></div>`;
}
export { loadState };
