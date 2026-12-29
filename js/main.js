// Roteador: UMA rota em #app (substituída) + UM overlay + barra pill/FAB.
// Nunca página sobre página: composer/foto/curtos são rotas próprias.
import { icon } from './icons.js';
import { api, setToken, uploadFile } from './api.js';
import { S, applyTheme, setTheme, loadState, loadMe, loadAds, refresh, postById, userById } from './store.js';
import {
  esc, avatar, nameHtml, closeOverlay, overlayOpen, openDrawer, confirmModal, toast,
  requireAuth, interact, toggleFollow, deletePost, shareSheet, postMenu,
} from './ui.js';
import { feedView, exploreView, profileView, postDetailView, composerView, shortsView, photoView } from './views.js';
import {
  premiumView, empresasView, settingsView, editProfileView, authView,
  notificationsView, messagesView, newMessageView, chatView, savedView,
} from './views2.js';

const app = document.getElementById('app');
window.__solidBlue=(img,hide=false)=>{try{
  const c=document.createElement('canvas');c.width=c.height=8;const x=c.getContext('2d');
  x.drawImage(img,0,0,8,8);const d=x.getImageData(0,0,8,8).data;let blue=0,n=0;
  for(let i=0;i<d.length;i+=4){n++;const[R,G,B]=[d[i],d[i+1],d[i+2]];
    if(B>120&&B>R+50&&B>G+30)blue++;}
  if(blue/n>.92){ if(hide)img.closest('.post-media')?.remove();
    else img.outerHTML=`<span class="avatar-fallback">${img.dataset.letter||'?'}</span>`; }
}catch{}};
let focusReply = false;
let shortsObserver = null;

function parseRoute() {
  const raw = location.hash.replace(/^#/, '') || '/';
  const [path, qs] = raw.split('?');
  return { parts: path.split('/').filter(Boolean), params: new URLSearchParams(qs || '') };
}
const NO_DOCK = new Set(['postar', 'curtos', 'foto', 'entrar', 'editar-perfil']);
function dockHtml(active) {
  const unread = S.notifications.filter(n => !n.read).length;
  const item = (route, ic, label, badge = 0) =>
    `<button data-action="nav" data-route="${route}" aria-label="${label}">${icon(ic, 25)}${badge ? `<span class="badge">${badge > 99 ? '99+' : badge}</span>` : ''}</button>`;
  return `<nav class="dock" aria-label="Navegação">
    ${item('#/', 'home', 'Início')}${item('#/explorar', 'search', 'Explorar')}
    ${item('#/curtos', 'play', 'Curtos')}${item('#/notificacoes', 'bell', 'Notificações', unread)}
    ${item('#/mensagens', 'mail', 'Mensagens')}</nav>
    ${(!active||active==='explorar')?`<button class="fab" data-action="compose" aria-label="Postar">${icon('feather', 22)}</button>`:''}`;
}
function render({ keepScroll = false } = {}) {
  const scrollY = window.scrollY;
  const savedInputs = {};
  app.querySelectorAll('input,textarea').forEach(el => { if (el.id) savedInputs[el.id] = el.value; });
  closeOverlay();
  if (shortsObserver) { shortsObserver.disconnect(); shortsObserver = null; }
  app.querySelectorAll('video').forEach(v => { try { v.pause(); } catch {} });
  const { parts, params } = parseRoute();
  const [head, arg, arg2] = parts;
  let html;
  switch (head) {
    case undefined: html = feedView(); break;
    case 'explorar': html = exploreView(params); break;
    case 'perfil': html = profileView(arg || '', params); break;
    case 'post': html = postDetailView(arg || ''); break;
    case 'postar': html = requireAuthView(composerView(params)); break;
    case 'curtos': html = shortsView(); break;
    case 'foto': html = photoView(arg || '', arg2 || 0); break;
    case 'premium': html = premiumView(); break;
    case 'empresas': html = empresasView(); break;
    case 'configuracoes': html = settingsView(); break;
    case 'editar-perfil': html = editProfileView(); break;
    case 'entrar': html = authView(params); break;
    case 'notificacoes': html = notificationsView(); break;
    case 'salvos': html = savedView(); break;
    case 'mensagens':
      html = arg === 'nova' ? (arg2 ? chatView('', arg2) : newMessageView())
        : arg ? chatView(arg) : messagesView();
      break;
    default: html = feedView();
  }
  // Detalhe e conversa: sem dock/FAB — a barra de responder é o rodapé.
  const hideDock = (NO_DOCK.has(head) && !(head==='curtos' && html.includes('Sem vídeos curtos'))) || head === 'post' || (head === 'mensagens' && !!arg);
  app.innerHTML = html + (hideDock ? '' : dockHtml(head));
  for (const [id, v] of Object.entries(savedInputs)) {
    const el = document.getElementById(id);
    if (el && el.type !== 'file' && !el.value) el.value = v;
  }
  bindForms();
  if (head === 'curtos') bindShorts();
  if (head === 'notificacoes' && S.me && S.notifications.some(n => !n.read)) {
    api('/api/notifications/read-all', { method: 'POST', body: {} })
      .then(() => { S.notifications.forEach(n => { n.read = true; }); }).catch(() => {});
  }
  if ((head === 'explorar' || head === 'empresas') && !S.ads)
    loadAds().then(() => render({ keepScroll: true })).catch(() => {});
  if (focusReply) {
    focusReply = false;
    const input = document.getElementById('reply-input');
    if (input) setTimeout(() => input.focus(), 60);
  }
  window.scrollTo(0, keepScroll ? scrollY : 0);
}
function requireAuthView(html) {
  if (S.me) return html;
  return `<div class="col no-bar"><div class="empty" style="padding-top:90px">
    <h2>Entre para postar</h2><p>Você precisa de uma conta para publicar na Scorp.</p>
    <p style="margin-top:18px"><a class="btn btn-primary" href="#/entrar">Entrar</a></p></div></div>`;
}
function bindShorts() {
  const videos = app.querySelectorAll('[data-short-video]');
  shortsObserver = new IntersectionObserver(entries => {
    for (const e of entries) {
      if (e.isIntersecting) e.target.play().catch(() => {});
      else e.target.pause();
    }
  }, { threshold: 0.6 });
  videos.forEach(v => {
    shortsObserver.observe(v);
    v.addEventListener('click', () => { v.muted = !v.muted; if (v.paused) v.play().catch(() => {}); });
  });
}
function drawerHtml() {
  const me = S.me;
  const item = (href, ic, label) =>
    `<a class="drawer-item" href="${href}">${icon(ic, 24)} ${label}</a>`;
  return `${me ? `<div class="drawer-user">
      <a href="#/perfil/${esc(me.username)}">${avatar(me)}</a>
      <div style="margin-top:10px"><a href="#/perfil/${esc(me.username)}"><b>${nameHtml(me)}</b></a>
      <div class="muted">@${esc(me.username)}</div></div></div>`
    : `<div class="drawer-user"><div class="logo">Scorp</div>
       <p class="muted">Entre para postar, seguir e conversar.</p>
       <a class="btn btn-primary" href="#/entrar">Entrar</a></div>`}
    ${me ? item('#/perfil/' + esc(me.username), 'user', 'Perfil') : ''}
    ${item('#/premium', 'crown', 'Premium')}
    ${item('#/empresas', 'briefcase', 'Empresas')}
    ${item('#/salvos', 'bookmark', 'Itens salvos')}
    ${item('#/configuracoes', 'settings', 'Configurações')}
    <button class="drawer-item" data-action="theme-toggle">${icon(S.theme === 'preto' ? 'sun' : 'moon', 24)}
      Tema ${S.theme === 'preto' ? 'Branco' : 'Preto'}</button>
    ${me ? `<button class="drawer-item" data-action="logout">${icon('logout', 24)} Sair</button>` : ''}`;
}

// ---------- ações globais (delegação única) ----------
document.addEventListener('click', async (e) => {
  const stopEl = e.target.closest('[data-stop]');
  const el = e.target.closest('[data-action]');
  if (stopEl && (!el || stopEl.contains(el) && el === stopEl)) return;
  if (!el) return;
  const a = el.dataset.action;
  const post = el.dataset.post ? postById(el.dataset.post) : null;
  try {
    switch (a) {
      case 'nav': location.hash = el.dataset.route; break;
      case 'compose': if (requireAuth()) location.hash = '#/postar'; break;
      case 'back': if (history.length > 1) history.back(); else location.hash = '#/'; break;
      case 'drawer': openDrawer(drawerHtml()); break;
      case 'close-overlay': closeOverlay(); break;
      case 'scrim': if (e.target === el) closeOverlay(); break;
      case 'feed-tab':
        S.feedTab = el.dataset.tab;
        localStorage.setItem('scorp_clean_feedtab', S.feedTab);
        if (S.feedTab === 'seguindo' && !S.me) { location.hash = '#/entrar'; break; }
        render({ keepScroll: true }); break;
      case 'open-post':
        if (e.target.closest('a,button,video')) break;
        location.hash = '#/post/' + el.dataset.post; break;
      case 'photo': e.stopPropagation(); location.hash = `#/foto/${el.dataset.post}/${el.dataset.idx || 0}`; break;
      case 'reply':
        if (!requireAuth()) break;
        focusReply = true; location.hash = '#/post/' + el.dataset.post; break;
      case 'like': case 'repost': case 'bookmark':
        if(a==='like'){el.classList.remove('pop');void el.offsetWidth;el.classList.add('pop');}
        if (post && await interact(post, a)) render({ keepScroll: true });
        break;
      case 'share': if (post) shareSheet(post); break;
      case 'post-menu': e.stopPropagation(); if (post) postMenu(post, el); break;
      case 'delete-post':
        if (post) confirmModal({
          title: 'Excluir post?', body: 'Isso não pode ser desfeito.',
          actionLabel: 'Excluir', danger: true,
          onConfirm: async () => {
            await deletePost(post);
            if (parseRoute().parts[0] === 'post') location.hash = '#/';
            else render({ keepScroll: true });
          },
        }); break;
      case 'report-post': {
        if (!requireAuth()) break;
        closeOverlay();
        await api('/api/sync', { method: 'POST', body: { reports: [{
          id: 'r_' + Date.now().toString(36), postId: el.dataset.post,
          reporterId: S.me.id, reason: 'denuncia-pelo-app', createdAt: new Date().toISOString(),
        }] } });
        toast('Denúncia enviada. Obrigado.');
        break; }
      case 'follow-toggle': {
        const u = userById(el.dataset.user);
        if(!u) break;
        const following=(S.followEdges[S.me?.id]||[]).includes(u.id);
        if(following){ confirmModal({title:`Deixar de seguir @${u.username}?`,body:'Os posts dessa conta saem da sua aba Seguindo.',actionLabel:'Deixar de seguir',danger:true,onConfirm:async()=>{await toggleFollow(u);render({keepScroll:true});}}); }
        else { await toggleFollow(u); closeOverlay(); render({ keepScroll: true }); }
        break; }
      case 'share-dm': {
        if(!requireAuth()) break;
        const otherId=el.dataset.user; const url=el.dataset.url;
        let conv=S.conversations.find(c=>(c.participantIds||[]).includes(otherId)&&(c.participantIds||[]).includes(S.me.id));
        if(!conv) conv={id:'c_'+Date.now().toString(36),participantIds:[S.me.id,otherId],messages:[],createdAt:new Date().toISOString()};
        const msg={id:'m_'+Date.now().toString(36),senderId:S.me.id,text:url,createdAt:new Date().toISOString()};
        await api('/api/sync',{method:'POST',body:{conversations:[{...conv,messages:[...(conv.messages||[]),msg]}]}});
        closeOverlay(); toast('Enviado por mensagem.'); await loadState();
        break; }
      case 'share-copy':
        await navigator.clipboard.writeText(el.dataset.url).catch(() => {});
        closeOverlay(); toast('Link copiado.'); break;
      case 'share-native':
        closeOverlay();
        if (navigator.share) await navigator.share({ text: el.dataset.text, url: el.dataset.url }).catch(() => {});
        else { await navigator.clipboard.writeText(el.dataset.url).catch(() => {}); toast('Link copiado.'); }
        break;
      case 'ad-open': {
        const url = el.dataset.url;
        if (url) window.open(url, '_blank', 'noopener,noreferrer');
        break; }
      case 'ad-delete':
        confirmModal({
          title: 'Excluir anúncio?', body: 'Ele sai da Pesquisa na hora.',
          actionLabel: 'Excluir', danger: true,
          onConfirm: async () => {
            const { data } = await api('/api/ads/' + encodeURIComponent(el.dataset.ad), { method: 'DELETE' });
            if (S.ads) S.ads.credit = data.credit;
            await loadAds(); render({ keepScroll: true }); toast('Anúncio excluído.');
          },
        }); break;
      case 'theme': setTheme(el.dataset.theme); render({ keepScroll: true }); break;
      case 'theme-toggle': setTheme(S.theme === 'preto' ? 'branco' : 'preto'); closeOverlay(); render({ keepScroll: true }); break;
      case 'auth-mode': location.hash = '#/entrar' + (el.dataset.mode === 'criar' ? '?modo=criar' : ''); break;
      case 'premium-plan': {
        document.querySelectorAll('[data-action="premium-plan"]').forEach(b =>
          b.classList.toggle('active', b.dataset.plan === el.dataset.plan && b.closest('.segmented')));
        document.querySelectorAll('.price-card').forEach(b =>
          b.classList.toggle('selected', b.dataset.plan === el.dataset.plan));
        if (el.dataset.plan === 'anual') toast('Plano anual em breve. Por ora, código de 30 dias.');
        break; }
      case 'go-login': e.preventDefault(); location.hash = '#/entrar'; break;
      case 'logout':
        confirmModal({
          title: 'Sair da Scorp?', body: 'Você pode entrar de novo quando quiser.',
          actionLabel: 'Sair',
          onConfirm: async () => {
            await api('/api/auth/logout', { method: 'POST', body: {} }).catch(() => {});
            setToken(''); S.me = null;
            await loadState().catch(() => {});
            location.hash = '#/'; render();
          },
        }); break;
    }
  } catch (err) { toast(err.message || 'Algo deu errado.'); }
});
document.addEventListener('input',(e)=>{
  if(e.target.id==='share-search'){const q=e.target.value.toLowerCase();
    document.querySelectorAll('#share-people [data-name]').forEach(b=>b.style.display=b.dataset.name.includes(q)?'':'none');}
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && overlayOpen()) closeOverlay();
  if (e.key === 'Enter' && e.target.matches?.('.post')) {
    location.hash = '#/post/' + e.target.dataset.post;
  }
});

// Barra de responder sobe com o teclado.
function syncKeyboard() {
  const vv = window.visualViewport;
  const kb = vv ? Math.max(0, window.innerHeight - vv.height - vv.offsetTop) : 0;
  document.documentElement.style.setProperty('--kb', kb + 'px');
}
window.visualViewport?.addEventListener('resize', syncKeyboard);
window.visualViewport?.addEventListener('scroll', syncKeyboard);

// ---------- formulários da rota atual ----------
function bindForms() {
  const on = (id, ev, fn) => { const el = document.getElementById(id); if (el) el.addEventListener(ev, fn); };
  const err = (id, msg) => { const el = document.getElementById(id); if (el) el.textContent = msg || ''; };

  on('search-form', 'submit', (e) => {
    e.preventDefault();
    const q = document.getElementById('search-input').value.trim();
    location.hash = '#/explorar' + (q ? '?q=' + encodeURIComponent(q) : '');
  });

  // Composer
  const text = document.getElementById('composer-text');
  const postBtn = document.getElementById('composer-post');
  const fileInput = document.getElementById('composer-file');
  let composerFile = null;
  const syncComposer = () => {
    if (!text) return;
    const left = 280 - text.value.length;
    const count = document.getElementById('composer-count');
    if (count) { count.textContent = left; count.classList.toggle('over', left < 0); }
    if (postBtn) postBtn.disabled = !(text.value.trim() || composerFile) || left < 0;
  };
  const draftKey='scorp_clean_draft';
  if(text && !text.value) text.value=localStorage.getItem(draftKey)||'';
  text?.addEventListener('input',()=>{localStorage.setItem(draftKey,text.value);syncComposer();});
  document.getElementById('composer-drafts')?.addEventListener('click',()=>{
    const d=localStorage.getItem(draftKey)||'';
    toast(d?'Rascunho salvo neste aparelho.':'Sem rascunho salvo.');
    if(d&&text){text.value=d;syncComposer();text.focus();}
  });
  let pollOn=false;
  document.getElementById('composer-poll-btn')?.addEventListener('click',()=>{
    pollOn=!pollOn; const box=document.getElementById('composer-poll'); if(!box)return;
    box.innerHTML=pollOn?`<div class="poll-box">
      <input class="poll-opt" maxlength="40" placeholder="Opção 1"><input class="poll-opt" maxlength="40" placeholder="Opção 2">
      <button type="button" class="poll-add" id="poll-add">Adicionar opção +</button>
      <span class="poll-end">Termina em 24 horas</span></div>`:'';
    document.getElementById('poll-add')?.addEventListener('click',ev=>{
      const opts=box.querySelectorAll('.poll-opt'); if(opts.length>=4)return;
      const i=document.createElement('input');i.className='poll-opt';i.maxLength=40;i.placeholder='Opção '+(opts.length+1);
      ev.target.before(i); if(opts.length+1>=4)ev.target.remove();
    });
  });
  syncComposer();
  fileInput?.addEventListener('change', () => {
    composerFile = fileInput.files?.[0] || null;
    const prev = document.getElementById('composer-preview');
    if (prev && composerFile) {
      const url = URL.createObjectURL(composerFile);
      prev.innerHTML = `<div class="preview-media">${composerFile.type.startsWith('video/')
        ? `<video src="${url}" controls playsinline></video>` : `<img src="${url}" alt="">`}
        <button class="preview-remove" id="composer-remove" aria-label="Remover mídia">${icon('x', 16)}</button></div>`;
      document.getElementById('composer-remove').onclick = () => {
        composerFile = null; fileInput.value = ''; prev.innerHTML = ''; syncComposer();
      };
    }
    syncComposer();
  });
  postBtn?.addEventListener('click', async () => {
    if (!requireAuth()) return;
    postBtn.disabled = true; postBtn.textContent = 'Postando…';
    try {
      const media = [];
      if (composerFile) {
        const url = await uploadFile(composerFile);
        media.push({ type: composerFile.type.startsWith('video/') ? 'video' : 'image', url });
      }
      const replyId = parseRoute().params.get('responder');
      const post = {
        id: 'p_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
        authorId: S.me.id, content: (()=>{const opts=[...document.querySelectorAll('.poll-opt')].map(i=>i.value.trim()).filter(Boolean);
        return text.value.trim()+(opts.length>=2?'\n\n'+opts.map(o=>'○ '+o).join('\n'):'');})(), media,
        createdAt: new Date().toISOString(),
        ...(replyId ? { replyToId: replyId } : {}),
        likesCount: 0, repostsCount: 0, bookmarksCount: 0, viewsCount: 0,
        likedByUserIds: [], repostedByUserIds: [], bookmarkedByUserIds: [], viewedByUserIds: [],
      };
      await api('/api/posts', { method: 'POST', body: { posts: [post] } });
      localStorage.removeItem(draftKey);
      await loadState();
      toast(replyId ? 'Resposta publicada.' : 'Post publicado.');
      location.hash = replyId ? '#/post/' + replyId : '#/post/' + post.id;
    } catch (e2) {
      toast(e2.message); postBtn.disabled = false;
      postBtn.textContent = parseRoute().params.get('responder') ? 'Responder' : 'Postar';
    }
  });

  on('reply-form', 'submit', async (e) => {
    e.preventDefault();
    if (!requireAuth()) return;
    const input = document.getElementById('reply-input');
    const content = input.value.trim();
    if (!content) return;
    const post = {
      id: 'p_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
      authorId: S.me.id, content, media: [], replyToId: e.target.dataset.post,
      createdAt: new Date().toISOString(),
      likesCount: 0, repostsCount: 0, bookmarksCount: 0, viewsCount: 0,
      likedByUserIds: [], repostedByUserIds: [], bookmarkedByUserIds: [], viewedByUserIds: [],
    };
    try {
      await api('/api/posts', { method: 'POST', body: { posts: [post] } });
      input.value = '';
      await loadState(); render({ keepScroll: true });
      toast('Resposta publicada.');
    } catch (e2) { toast(e2.message); }
  });

  on('chat-form', 'submit', async (e) => {
    e.preventDefault();
    if (!requireAuth()) return;
    const input = document.getElementById('chat-input');
    const content = input.value.trim();
    if (!content) return;
    const otherId = e.target.dataset.other;
    let conv = S.conversations.find(c => c.id === e.target.dataset.conv) ||
      S.conversations.find(c => (c.participantIds || []).includes(otherId) &&
        (c.participantIds || []).includes(S.me.id));
    if (!conv) conv = {
      id: 'c_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
      participantIds: [S.me.id, otherId], messages: [], createdAt: new Date().toISOString(),
    };
    const msg = {
      id: 'm_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
      senderId: S.me.id, text: content, createdAt: new Date().toISOString(),
    };
    try {
      await api('/api/sync', { method: 'POST', body: {
        conversations: [{ ...conv, messages: [...(conv.messages || []), msg] }],
      } });
      input.value = '';
      await loadState();
      if (parseRoute().parts[1] !== conv.id) location.hash = '#/mensagens/' + conv.id;
      else render({ keepScroll: true });
    } catch (e2) { toast(e2.message); }
  });

  on('login-form', 'submit', async (e) => {
    e.preventDefault(); err('auth-error', '');
    try {
      const { data } = await api('/api/auth/login', { method: 'POST', body: {
        identifier: document.getElementById('login-id').value.trim(),
        password: document.getElementById('login-pw').value,
      } });
      setToken(data.token); S.me = data.user;
      await loadState();
      toast('Bem-vindo de volta, @' + data.user.username + '.');
      location.hash = '#/';
    } catch (e2) { err('auth-error', e2.message); }
  });

  let usernameTimer = 0;
  on('reg-username', 'input', (e) => {
    clearTimeout(usernameTimer);
    const u = e.target.value.trim().replace(/^@/, '');
    const hint = document.getElementById('reg-username-hint');
    if (!u || !hint) return;
    usernameTimer = setTimeout(async () => {
      try {
        const { data } = await api('/api/auth/username-available?u=' + encodeURIComponent(u));
        hint.textContent = data.available ? '@' + u + ' está livre.' : '@' + u + ' indisponível.';
      } catch {}
    }, 350);
  });
  on('register-form', 'submit', async (e) => {
    e.preventDefault(); err('auth-error', '');
    try {
      const { data } = await api('/api/auth/register', { method: 'POST', body: {
        name: document.getElementById('reg-name').value.trim(),
        username: document.getElementById('reg-username').value.trim().replace(/^@/, ''),
        email: document.getElementById('reg-email').value.trim(),
        birthDate: document.getElementById('reg-birth').value,
        password: document.getElementById('reg-pw').value,
      } });
      setToken(data.token); S.me = data.user;
      await loadState();
      toast('Conta criada. Bem-vindo à Scorp, @' + data.user.username + '.');
      location.hash = '#/perfil/' + data.user.username;
    } catch (e2) { err('auth-error', e2.message); }
  });

  on('redeem-form', 'submit', async (e) => {
    e.preventDefault(); err('redeem-error', '');
    try {
      const { data } = await api('/api/premium/redeem', { method: 'POST', body: {
        code: document.getElementById('redeem-code').value.trim(),
      } });
      if (data.user) S.me = data.user;
      await loadState();
      toast('Premium ativo por 30 dias.');
      render({ keepScroll: true });
    } catch (e2) { err('redeem-error', e2.message); }
  });

  on('ad-form', 'submit', async (e) => {
    e.preventDefault(); err('ad-error', '');
    try {
      let imageUrl = document.getElementById('ad-image').value.trim();
      const file = document.getElementById('ad-file').files?.[0];
      if (file) imageUrl = await uploadFile(file);
      const { data } = await api('/api/ads', { method: 'POST', body: {
        placement: 'search',
        title: document.getElementById('ad-title').value.trim(),
        text: document.getElementById('ad-text').value.trim(),
        advertiser: document.getElementById('ad-advertiser').value.trim(),
        url: document.getElementById('ad-url').value.trim(),
        imageUrl,
      } });
      if (S.ads) S.ads.credit = data.credit;
      await loadAds();
      toast('Anúncio publicado na Pesquisa.');
      render({ keepScroll: true });
    } catch (e2) { err('ad-error', e2.message); }
  });

  on('password-form', 'submit', async (e) => {
    e.preventDefault(); err('pw-error', '');
    try {
      await api('/api/auth/change-password', { method: 'POST', body: {
        currentPassword: document.getElementById('pw-current').value,
        newPassword: document.getElementById('pw-new').value,
      } });
      e.target.reset(); toast('Senha trocada.');
    } catch (e2) { err('pw-error', e2.message); }
  });

  document.querySelectorAll('[data-count-for]').forEach(h=>{
    const input=document.getElementById(h.dataset.countFor); if(!input)return;
    const upd=()=>h.textContent=input.value.length+' / '+input.maxLength; input.addEventListener('input',upd); upd();
  });
  [['edit-avatar','edit-avatar-img'],['edit-banner','edit-banner-img']].forEach(([fid,iid])=>{
    document.getElementById(fid)?.addEventListener('change',e=>{
      const f=e.target.files?.[0]; const img=document.getElementById(iid);
      if(f&&img&&img.tagName==='IMG') img.src=URL.createObjectURL(f);
    });
  });
  document.getElementById('edit-preview-btn')?.addEventListener('click',()=>{
    const box=document.getElementById('edit-preview'); if(!box)return;
    const name=document.getElementById('edit-name')?.value||S.me.name;
    const bio=document.getElementById('edit-bio')?.value||'';
    box.hidden=!box.hidden;
    box.innerHTML=`<div class="edit-preview-card"><b>${esc(name)}</b> <span class="muted">@${esc(S.me.username)}</span>
      ${bio?`<div>${esc(bio)}</div>`:''}<div class="muted small">Prévia — ainda não salvo</div></div>`;
  });
  const saveEdit = async () => {
    err('edit-error', '');
    try {
      const body = {
        name: document.getElementById('edit-name').value.trim(),
        bio: document.getElementById('edit-bio').value,
        location: document.getElementById('edit-location').value.trim(),
        website: document.getElementById('edit-website').value.trim(),
      };
      const avatarFile = document.getElementById('edit-avatar').files?.[0];
      const bannerFile = document.getElementById('edit-banner').files?.[0];
      if (avatarFile) body.avatar = await uploadFile(avatarFile);
      if (bannerFile) body.banner = await uploadFile(bannerFile);
      const { data } = await api('/api/auth/profile', { method: 'PATCH', body });
      if (data.user) S.me = data.user;
      await loadState();
      toast('Perfil salvo.');
      location.hash = '#/perfil/' + S.me.username;
    } catch (e2) { err('edit-error', e2.message); }
  };
  on('edit-form', 'submit', (e) => { e.preventDefault(); saveEdit(); });
  on('edit-save', 'click', saveEdit);
}

// ---------- boot ----------
applyTheme();
window.addEventListener('hashchange', () => render());
(async () => {
  render(); // casca imediata (skeleton), sem fantasma de dados antigos
  try {
    await refresh();
  } catch (e) {
    S.error = e.message;
    app.innerHTML = `<div class="col"><div class="empty" style="padding-top:90px">
      <h2>Sem conexão com a Scorp</h2><p>${esc(e.message)}</p>
      <p style="margin-top:18px"><button class="btn btn-primary" onclick="location.reload()">Tentar de novo</button></p>
      </div></div>`;
    return;
  }
  render({ keepScroll: true });
})();
// Acesso p/ prova automatizada local (screenshots/testes de clique).
window.__scorp = { S, render, loadState, loadAds };
