// Componentes + UM overlay (sheet/modal/drawer substituem, nunca empilham).
import { icon, seal } from './icons.js';
import { videoPlayerHtml } from './player.js';
import { mediaUrl, api } from './api.js';
import { S, userById, loadState } from './store.js';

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
// Texto do post: escapa tudo, depois linkifica @menção e #tag (sem azul).
export function richText(text) {
  return esc(text)
    .replace(/(^|\s)@([A-Za-z0-9_.-]{3,30})/g, '$1<a href="#/perfil/$2">@$2</a>')
    .replace(/(^|\s)#([\p{L}\p{N}_]+)/gu, '$1<a href="#/explorar?q=%23$2">#$2</a>');
}
export function avatar(u, cls = '') {
  const url = u ? mediaUrl(u.avatar) : '';
  const letter = esc((u?.name || u?.username || '?').trim().charAt(0) || '?');
  if (url) return `<img class="avatar ${cls}" src="${esc(url)}" alt="" loading="lazy" data-letter="${letter}" onload="window.__solidBlue&&__solidBlue(this)" onerror="this.outerHTML='<span class=\\'avatar-fallback ${cls}\\'>${letter}</span>'">`;
  return `<span class="avatar-fallback ${cls}">${letter}</span>`;
}
// Selos (Ítalo): dourado = empresa, branco = político, roxo = Premium.
// O servidor hoje só manda verified blue/none + premiumTier; categoria de
// empresa/político entra pelos campos de tipo quando existirem.
export function sealKind(u) {
  if (!u) return '';
  if ((u.username || '').toLowerCase() === 'scorp') return 'gold';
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
    (u.verified && norm(u.verified) !== 'none')) return 'purple';
  return '';
}
export const SEAL_LABEL = { gold: 'Empresa verificada', white: 'Político verificado',
  purple: 'Premium verificado' };
export function sealFor(u) {
  const kind = sealKind(u);
  return kind ? seal(kind, 18, SEAL_LABEL[kind]) : '';
}
export const nameHtml = (u) => `${esc(u?.name || u?.username || 'Scorp')}${sealFor(u)}`;

export function mediaHtml(post, { detail = false } = {}) {
  const media = Array.isArray(post.media) ? post.media.filter(m => m && mediaUrl(m.url)) : [];
  if (!media.length) return '';
  // Vídeo de post: tocar abre direto os Curtos (fullscreen, ações
  // embaixo); a prévia no feed é mais quadrada (raio 10, via classe).
  const item = (m, i) => m.type === 'video'
    ? videoPlayerHtml(mediaUrl(m.url), { openPost: post.id })
    : `<img src="${esc(mediaUrl(m.url))}" alt="" loading="lazy" onload="window.__solidBlue&&__solidBlue(this,true)" data-action="photo" data-post="${esc(post.id)}" data-idx="${i}">`;
  const hasVideo = media.some(m => m.type === 'video');
  const cls = `post-media${hasVideo ? ' post-media--video' : ''}`;
  if (media.length >= 2 && !detail)
    return `<div class="${cls} grid2">${media.slice(0, 2).map(item).join('')}</div>`;
  return `<div class="${cls}">${item(media[0], 0)}</div>`;
}
export function actionsHtml(post) {
  const replies = S.posts.filter(p => p.replyToId === post.id).length;
  return `<div class="actions">
    <button class="action" data-action="reply" data-post="${esc(post.id)}" aria-label="Comentar">${icon('comment', 18)}<span>${replies ? fmt(replies) : ''}</span></button>
    <button class="action ${post.repostedByMe ? 'reposted' : ''}" data-action="repost" data-post="${esc(post.id)}" aria-label="Repostar">${icon('repost', 18)}<span>${post.repostsCount ? fmt(post.repostsCount) : ''}</span></button>
    <button class="action ${post.likedByMe ? 'liked' : ''}" data-action="like" data-post="${esc(post.id)}" aria-label="Curtir">${icon('heart', 18)}<span>${post.likesCount ? fmt(post.likesCount) : ''}</span></button>
    <button class="action ${post.bookmarkedByMe ? 'saved' : ''}" data-action="bookmark" data-post="${esc(post.id)}" aria-label="Salvar">${icon('bookmark', 18)}</button>
    <button class="action" data-action="share" data-post="${esc(post.id)}" aria-label="Compartilhar">${icon('share', 18)}</button>
  </div>`;
}
export function postHtml(post, { repostedBy = null } = {}) {
  const u = userById(post.authorId) || { name: 'Scorp', username: 'scorp' };
  const parent = post.replyToId ? S.posts.find(p => p.id === post.replyToId) : null;
  const parentUser = parent ? userById(parent.authorId) : null;
  return `${repostedBy ? `<div class="repost-label">${icon('repost', 15)} ${esc(repostedBy.name || repostedBy.username)} repostou</div>` : ''}
  <article class="post" data-action="open-post" data-post="${esc(post.id)}" tabindex="0">
    <a href="#/perfil/${esc(u.username)}" data-stop>${avatar(u)}</a>
    <div class="post-main">
      <div class="post-head">
        <a class="post-name" href="#/perfil/${esc(u.username)}" data-stop>${nameHtml(u)}</a>
        <span class="post-meta">@${esc(u.username)} · ${timeAgo(post.createdAt)}</span>
        <button class="post-dots" data-action="post-menu" data-post="${esc(post.id)}" aria-label="Mais opções">${icon('dots', 18)}</button>
      </div>
      ${parentUser ? `<div class="reply-to">Respondendo a <a href="#/perfil/${esc(parentUser.username)}" data-stop>@${esc(parentUser.username)}</a></div>` : ''}
      ${post.content ? clampText(post.content) : ''}
      ${articleHtml(post)}
      ${mediaHtml(post)}
      ${actionsHtml(post)}
    </div>
  </article>`;
}
export function articleHtml(post){
  const c=String(post.content||'');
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
export function openSheet(inner, { head = '' } = {}) {
  mount(`<div class="scrim" data-action="scrim"><div class="sheet" role="dialog" aria-modal="true">
    ${head ? `<div class="sheet-head"><h2>${head}</h2><button class="icon-btn" data-action="close-overlay" aria-label="Fechar">${icon('x', 20)}</button></div>` : ''}
    ${inner}</div></div>`);
}
export function openModal(inner) {
  mount(`<div class="scrim center" data-action="scrim"><div class="modal" role="dialog" aria-modal="true">${inner}</div></div>`);
}
export function openDrawer(inner) {
  mount(`<div class="scrim left" data-action="scrim"><nav class="drawer" aria-label="Menu">${inner}</nav></div>`);
}
export function openDropdown(inner,anchor){
  mount(`<div class="scrim plain" data-action="scrim"><div class="dropdown" role="menu">${inner}</div></div>`);
  const d=overlayEl().querySelector('.dropdown'); const r=anchor?.getBoundingClientRect();
  if(r&&d){d.style.top=Math.min(r.bottom+6,innerHeight-d.offsetHeight-12)+'px';d.style.right=Math.max(8,innerWidth-r.right)+'px';}
}
export function confirmModal({ title, body, actionLabel, danger = false, onConfirm }) {
  openModal(`<h2>${esc(title)}</h2><p>${esc(body)}</p>
    <button class="btn ${danger ? 'btn-danger' : 'btn-primary'} btn-block" id="confirm-yes">${esc(actionLabel)}</button>
    <button class="btn btn-outline btn-block" data-action="close-overlay">Cancelar</button>`);
  document.getElementById('confirm-yes').onclick = async () => { closeOverlay(); await onConfirm(); };
}
let toastTimer = 0;
export function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg; el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}
// Toast dos frames: "Adicionado aos itens salvos" + acao "Adicionar a pasta".
export function toastAction(msg, label, onAction) {
  const el = document.getElementById('toast');
  el.innerHTML = `<span>${esc(msg)}</span><button type="button" class="toast-act">${esc(label)}</button>`;
  el.classList.add('show');
  el.querySelector('.toast-act').onclick = () => { el.classList.remove('show'); onAction(); };
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 4200);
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
  location.hash = '#/entrar';
  toast('Entre para continuar.');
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
  const url = location.origin + location.pathname + '#/post/' + post.id;
  const people=S.me?S.users.filter(u=>u.id!==S.me.id):[];
  openSheet(`
    ${people.length?`<div class="share-search">${icon('search',18)}<input id="share-search" placeholder="Buscar pessoas" autocomplete="off"></div>
    <div id="share-people">${people.slice(0,8).map(u=>`<button class="sheet-item" data-action="share-dm" data-user="${esc(u.id)}" data-url="${esc(url)}" data-name="${esc((u.name+' '+u.username).toLowerCase())}">${avatar(u)}<span>${esc(u.name)}<span class="sub">@${esc(u.username)}</span></span></button>`).join('')}</div>`:''}
    <button class="sheet-item" data-action="share-copy" data-url="${esc(url)}">${icon('link', 20)} Copiar link</button>
    <button class="sheet-item" data-action="share-native" data-url="${esc(url)}" data-text="${esc(post.content || '')}">${icon('share', 20)} Compartilhar…</button>
    <button class="sheet-item" data-action="bookmark" data-post="${esc(post.id)}">${icon('bookmark', 20)} ${post.bookmarkedByMe ? 'Remover dos itens salvos' : 'Salvar'}</button>
    ${u ? `<a class="sheet-item" href="#/mensagens/nova/${esc(u.username)}">${icon('mail', 20)} Enviar mensagem para @${esc(u.username)}</a>` : ''}
  `, { head: 'Compartilhar' });
}
export function postMenu(post, anchor) {
  const mine = S.me && post.authorId === S.me.id;
  const u = userById(post.authorId);
  const menu=`
    ${mine ? `<button class="sheet-item danger" data-action="delete-post" data-post="${esc(post.id)}">${icon('trash', 20)} Excluir</button>` : ''}
    <button class="sheet-item" data-action="bookmark" data-post="${esc(post.id)}">${icon('bookmark', 20)} ${post.bookmarkedByMe ? 'Remover dos itens salvos' : 'Salvar'}</button>
    ${u && !mine ? `<a class="sheet-item" href="#/perfil/${esc(u.username)}">${icon('user', 20)} Ver perfil de @${esc(u.username)}</a>
    <button class="sheet-item" data-action="follow-toggle" data-user="${esc(u.id)}">${icon('users', 20)} ${(S.followEdges[S.me?.id] || []).includes(u.id) ? 'Deixar de seguir' : 'Seguir'} @${esc(u.username)}</button>` : ''}
    ${u && !mine && S.me ? `<button class="sheet-item" data-action="mute-user" data-user="${esc(u.id)}">${icon('volumeX', 20)} ${(S.mutedUserIds||[]).includes(u.id) ? 'Desilenciar' : 'Silenciar'} @${esc(u.username)}</button>
    <button class="sheet-item danger" data-action="block-user" data-user="${esc(u.id)}">${icon('ban', 20)} ${(S.blockedUserIds||[]).includes(u.id) ? 'Desbloquear' : 'Bloquear'} @${esc(u.username)}</button>` : ''}
    <button class="sheet-item" data-action="report-post" data-post="${esc(post.id)}">${icon('flag', 20)} Denunciar post</button>`;
  if(anchor) openDropdown(menu,anchor); else openSheet(menu);
}
// Sheet Respostas dos frames: post citado em cartao, acoes em linha,
// Relevante/Mais recentes, respostas reais e campo de responder no rodape.
export function repliesSheet(post, sort = 'relevante') {
  const u = userById(post.authorId) || { name: 'Scorp', username: 'scorp' };
  const muted = (() => { try { return JSON.parse(localStorage.getItem('scorp_clean_muted_replies') || '[]'); } catch { return []; } })();
  let replies = S.posts.filter(p => p.replyToId === post.id && !muted.includes(p.authorId));
  replies = sort === 'recentes'
    ? replies.sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))
    : replies.sort((a, b) => (b.likesCount || 0) - (a.likesCount || 0) || Date.parse(a.createdAt) - Date.parse(b.createdAt));
  openSheet(`<div class="replies-sheet">
    <div class="quote" style="margin:4px 16px 0">
      <div style="display:flex;gap:10px;align-items:center">${avatar(u)}
        <span class="grow-left"><b>${nameHtml(u)}</b><span class="sub-line">@${esc(u.username)}</span></span>
        ${S.me && S.me.id !== u.id ? `<button class="btn ${(S.followEdges[S.me.id] || []).includes(u.id) ? 'btn-outline' : 'btn-primary'} btn-sm" data-action="follow-toggle" data-user="${esc(u.id)}">${(S.followEdges[S.me.id] || []).includes(u.id) ? 'Seguindo' : 'Seguir'}</button>` : ''}
      </div>
      ${post.content ? `<div class="post-body" style="margin-top:10px">${richText(post.content)}</div>` : ''}
      <div class="detail-meta">${fullDate(post.createdAt)}${post.viewsCount ? ` · <b style="color:var(--fg)">${fmt(post.viewsCount)}</b> visualizações` : ''}</div>
      ${actionsHtml(post)}
    </div>
    <div class="relevant-row">
      <button type="button" class="sort-btn ${sort === 'relevante' ? 'on' : ''}" data-action="replies-sort" data-post="${esc(post.id)}" data-sort="relevante">Relevante</button>
      <button type="button" class="sort-btn ${sort === 'recentes' ? 'on' : ''}" data-action="replies-sort" data-post="${esc(post.id)}" data-sort="recentes">Ver comentários</button>
    </div>
    <div class="replies-list">${replies.length ? replies.map(r => postHtml(r)).join('')
      : `<div class="empty"><h2>Sem respostas ainda</h2><p>Seja a primeira pessoa a responder.</p></div>`}</div>
    <form class="reply-bar in-sheet" id="sheet-reply-form" data-post="${esc(post.id)}">
      ${S.me ? avatar(S.me) : ''}
      <input id="sheet-reply-input" placeholder="Postar sua resposta" autocomplete="off" maxlength="280" ${S.me ? '' : 'readonly'}>
      <button class="btn btn-primary btn-sm" type="submit" ${S.me ? '' : 'data-action="go-login"'}>Responder</button>
    </form>
  </div>`, { head: 'Respostas' });
}
export { loadState };
