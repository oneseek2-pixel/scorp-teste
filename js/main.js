// Roteador: UMA rota em #app (substituída) + UM overlay + barra pill/FAB.
// Nunca página sobre página: composer/foto/curtos são rotas próprias.
import { icon, logo, seal } from './icons.js?v=20261231boasvindas';
import { api, getToken, setToken, savedAccounts, rememberAccount, forgetAccount, uploadFile, mediaUrl, captureVideoPoster } from './api.js?v=20261231boasvindas';
import { S, applyTheme, setTheme, loadState, loadMe, loadAds, loadRooms, refresh, postById, userById, userByHandle, spaceRole, spaceLive, lists, saveLists, setHiddenPost, followersOf, followingOf, recordInterest, recordWatch, markSeenPost, rotateDelivery, receiveCategoryContent, setReceiveCategoryContent, setNavStyle, setBannerDisabled, isOfficialCategoryAccount, soundOn, setSoundOn, applySound, playWithSound } from './store.js?v=20261231boasvindas';
import {
  esc, avatar, nameHtml, closeOverlay, overlayOpen, openDrawer, openSheet, openDropdown, openModal, confirmModal, toast,
  requireAuth, interact, toggleFollow, deletePost, shareSheet, postMenu, userRow, fmt, timeAgo, sealKind, SEAL_LABEL,
  toastAction, folderSheet, folders, repliesSheet, repostMenu, listsSheet, activitySheet, videoConfigSheet,
  msgPreview, richText, chatMediaHtml, postHtml,
  videoLinkPreviewHtml, dmBgSheet, setDmBackground, savePostCard, sealSheet, chatThemeStyle,
} from './ui.js?v=20261231boasvindas';
import { feedView, exploreView, profileView, followListView, postDetailView, composerView, shortsView, shortsNextBatchHtml, resetShortsQueue, photoView, searchSuggestHtml, saveRecentSearch } from './views.js?v=20261231boasvindas';
import {
  premiumView, empresasView, settingsView, editProfileView, authView,
  notificationsView, messagesView, newMessageView, chatView, savedView, articlesView, historyView,
  listsView, listView, downloadsView, infoView, creatorsView, dmLockView,
} from './views2.js?v=20261231boasvindas';
import {
  createRoomView, roomView, roomInfoHtml, spacesView, createSpaceView, spaceView,
  communitiesView, createCommunityView, communityView, adsWizardView,
} from './views3.js?v=20261231boasvindas';
import { videoPlayerHtml, bindPlayers } from './player.js?v=20261231boasvindas';
import { skeletonView } from './skeleton.js?v=20261231boasvindas';

const app = document.getElementById('app');
// Aparelho (Ítalo): código sabe mobile/tablet/PC — mesmos cortes do CSS
// (≤767 / 768–1024 / ≥1025), ao vivo ao redimensionar/girar.
export function deviceKind() {
  return innerWidth <= 767 ? 'mobile' : innerWidth <= 1024 ? 'tablet' : 'pc';
}
function syncDevice() { document.documentElement.dataset.device = deviceKind(); }
syncDevice();
for (const q of ['(max-width:767px)', '(min-width:768px) and (max-width:1024px)', '(min-width:1025px)'])
  matchMedia(q).addEventListener?.('change', syncDevice);
addEventListener('resize', syncDevice);
window.__solidBlue=(img,hide=false)=>{try{
  const c=document.createElement('canvas');c.width=c.height=8;const x=c.getContext('2d');
  x.drawImage(img,0,0,8,8);const d=x.getImageData(0,0,8,8).data;let blue=0,n=0;
  for(let i=0;i<d.length;i+=4){n++;const[R,G,B]=[d[i],d[i+1],d[i+2]];
    if(B>120&&B>R+50&&B>G+30)blue++;}
  if(blue/n>.92){ if(hide)img.closest('.post-media')?.remove();
    else img.outerHTML=`<span class="${img.className.replace(/\bavatar\b/,'avatar-fallback')}">${img.dataset.letter||'?'}</span>`; }
}catch{}};
window.__mediaRatio=(img)=>{try{const r=img.naturalWidth/Math.max(1,img.naturalHeight);
  img.closest('.post-media--img')?.classList.toggle('is-square',Math.abs(r-1)<0.12);}catch{}};
// Sala em segundo plano (video Italo 30/12): descer minimiza p/
// miniplayer acima do dock; audio/polling seguem navegando.
let activeSpaceId = sessionStorage.getItem('scorp_active_space') || '';
let lastNonSpaceHash = '#/';
function setActiveSpace(id) {
  activeSpaceId = id || '';
  if (id) sessionStorage.setItem('scorp_active_space', id);
  else sessionStorage.removeItem('scorp_active_space');
}
function activeSpace() {
  const sp = S.spaces.find(x => x.id === activeSpaceId);
  if (!sp || !spaceLive(sp) || !spaceRole(sp, S.me?.id)) return null;
  return sp;
}
function spaceMiniHtml(head) {
  if (head === 'space') return '';
  const sp = activeSpace(); if (!sp) return '';
  const host = userById(sp.hostId);
  const n = (sp.participants || []).length + (sp.anonymousCount || 0);
  return `<div class="space-mini" id="space-mini" role="region" aria-label="Sala ao vivo em segundo plano">
    <button type="button" class="space-mini-main" data-action="space-mini-open" data-space="${esc(sp.id)}">
      <span class="space-mini-live" aria-hidden="true"></span>
      <span class="space-mini-text"><b data-mini-title>${esc(sp.title || 'Sala')}</b>
      <span data-mini-sub>${host ? esc(host.name) + ' · ' : ''}<span class="num">${fmt(n)}</span> ouvindo</span></span>
      ${icon('chevD', 18)}</button>
    <button type="button" class="space-mini-x" data-action="space-mini-leave" data-space="${esc(sp.id)}" aria-label="Sair da Sala">${icon('x', 18)}</button>
  </div>`;
}
let shortsObserver = null;
let lastHash = '';
let lastHead = null;
let composeOpenHandled = '';

function parseRoute() {
  const raw = location.hash.replace(/^#/, '') || '/';
  const [path, qs] = raw.split('?');
  return { parts: path.split('/').filter(Boolean), params: new URLSearchParams(qs || '') };
}
const NO_DOCK = new Set(['postar', 'curtos', 'foto', 'entrar', 'editar-perfil', 'sala', 'space']);
// Senha da DM (Ítalo 31/12): sem senha criada, entrar no Bate-papo
// pede para criar; com senha, desbloqueia 1x por sessão do navegador.
const dmUnlockKey = () => 'scorp_dm_unlocked_' + (S.me?.id || '');
const dmUnlocked = () => !S.me || (S.me.dmPasswordSet === true &&
  sessionStorage.getItem(dmUnlockKey()) === '1');
function markDmUnlocked() {
  if (S.me) sessionStorage.setItem(dmUnlockKey(), '1');
}
let pendingWelcomeUser = null;
function welcomeModal(user) {
  openSheet(`<div class="welcome-sheet">
    <img class="welcome-gif" src="./assets/welcome.gif"
      alt="Ilustração de pessoas usando a Scorp">
    <h2>Bem-vindo à Scorp${user?.name ? ', ' + esc(String(user.name).split(' ')[0]) : ''}!</h2>
    <p class="welcome-lead">Sua conta está pronta. O feed já está te esperando.</p>
    <ul class="welcome-points">
      <li>${icon('play', 17)}<span>Vídeos curtos e posts de quem você gosta.</span></li>
      <li>${icon('users', 17)}<span>Salas ao vivo e comunidades para conversar.</span></li>
      <li>${icon('mail', 17)}<span>Bate-papo com senha própria para suas mensagens.</span></li>
    </ul>
    <button type="button" class="btn btn-primary btn-block welcome-btn"
      data-action="welcome-close">Aproveitar</button>
  </div>`);
}
function dockHtml(active) {
  const unread = S.notifications.filter(n => !n.read).length;
  const item = (route, ic, label, badge = 0) =>
    `<button data-action="nav" data-route="${route}" aria-label="${label}">${icon(ic, 25)}${badge ? `<span class="badge">${badge > 99 ? '99+' : badge}</span>` : ''}</button>`;
  return `<nav class="dock" aria-label="Navegação">
    ${item('#/', 'home', 'Início')}${item('#/explorar', 'search', 'Explorar')}
    ${item('#/curtos', 'play', 'Curtos')}${item('#/notificacoes', 'bell', 'Notificações', unread)}
    ${item('#/mensagens', 'mail', 'Mensagens')}</nav>
    ${(!active||active==='explorar')?`<button class="fab" data-action="compose" aria-haspopup="menu" aria-label="Postar — segure para mais opções">${icon('feather', 22)}</button>`:''}`;
}
/* Visualizações (Ítalo 31/12): post >=50% na tela por 800ms conta
   1x por conta/sessão no servidor (batch, dedup lá). Autor não
   conta o próprio (servidor barra). */
let viewObserver = null, viewQueue = new Set(), viewFlushTimer = 0;
const viewSessionId = () => {
  let id = sessionStorage.getItem('scorp_view_session');
  if (!id) { id = 's_' + Math.random().toString(36).slice(2) + Date.now().toString(36);
    sessionStorage.setItem('scorp_view_session', id); }
  return id;
};
function flushViews() {
  const ids = [...viewQueue].slice(0, 50); viewQueue.clear();
  if (!ids.length) return;
  api('/api/posts/views', { method: 'POST',
    body: { ids, sessionId: viewSessionId() } })
    .then(({ data }) => {
      for (const [id, n] of Object.entries(data?.views || {})) {
        const post = postById(id); if (post) post.viewsCount = n;
        document.querySelectorAll(`[data-views-for="${CSS.escape(id)}"] .num,[data-views-num="${CSS.escape(id)}"]`)
          .forEach(el => { el.textContent = fmt(n); });
      }
    }).catch(() => {});
}
function bindViewTracking() {
  viewObserver?.disconnect();
  if (!S.ready || !('IntersectionObserver' in window)) return;
  const timers = new Map();
  viewObserver = new IntersectionObserver((entries) => {
    for (const en of entries) {
      const id = en.target.dataset.post; if (!id) continue;
      if (en.isIntersecting && en.intersectionRatio >= 0.5) {
        if (!timers.has(id)) timers.set(id, setTimeout(() => {
          timers.delete(id); viewQueue.add(id);
          clearTimeout(viewFlushTimer);
          viewFlushTimer = setTimeout(flushViews, 600);
        }, 800));
      } else { clearTimeout(timers.get(id)); timers.delete(id); }
    }
  }, { threshold: [0, 0.5] });
  app.querySelectorAll('article.post[data-post],.short[data-post],.detail-post[data-post]')
    .forEach(el => viewObserver.observe(el));
}
// Carrossel de imagens do feed: desliza (scroll-snap) e os
// quadradinhos embaixo acompanham a imagem atual.
function bindCarousels() {
  app.querySelectorAll('[data-carousel]').forEach(box => {
    const track = box.querySelector('[data-carousel-track]');
    if (!track || track.dataset.bound) return;
    track.dataset.bound = '1';
    let raf = 0;
    track.addEventListener('scroll', () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const total = track.children.length;
        const idx = Math.min(total - 1,
          Math.max(0, Math.round(track.scrollLeft / Math.max(1, track.clientWidth))));
        box.querySelectorAll('.media-thumb-dot').forEach((t, i) =>
          t.classList.toggle('on', i === idx));
        const count = box.querySelector('[data-carousel-count]');
        if (count) count.textContent = `${idx + 1}/${total}`;
      });
    }, { passive: true });
  });
}
// Topbar do feed (Ítalo 31/12): deslizando pra baixo ela sobe e
// some; subindo, volta. Só no feed; topo sempre visível.
let lastScrollY = 0, topbarHidden = false;
function resetTopbarScroll() {
  lastScrollY = window.scrollY; topbarHidden = false;
  document.querySelector('.topbar')?.classList.remove('topbar--hidden');
}
addEventListener('scroll', () => {
  const head = parseRoute().parts[0];
  const bar = document.querySelector('.topbar');
  if (!bar) return;
  const y = window.scrollY;
  if (head !== undefined || y < 90) {
    if (topbarHidden) { topbarHidden = false; bar.classList.remove('topbar--hidden'); }
    lastScrollY = y; return;
  }
  const delta = y - lastScrollY;
  if (delta > 10 && !topbarHidden) {
    topbarHidden = true; bar.classList.add('topbar--hidden');
  } else if (delta < -10 && topbarHidden) {
    topbarHidden = false; bar.classList.remove('topbar--hidden');
  }
  if (Math.abs(delta) > 10) lastScrollY = y;
}, { passive: true });
function render({ keepScroll = false } = {}) {
  const scrollY = window.scrollY;
  const savedInputs = {};
  app.querySelectorAll('input,textarea').forEach(el => { if (el.id) savedInputs[el.id] = el.value; });
  closeOverlay();
  closeComposerPanel();
  if (shortsObserver) { shortsObserver.disconnect(); shortsObserver = null; }
  app.querySelectorAll('video').forEach(v => { try { v.pause(); } catch {} });
  // Re-render dentro dos Curtos (curtir etc.): mantém o curto atual.
  const prevShorts = app.querySelector('.shorts');
  // Rolagem infinita: re-render (curtir etc.) mantem o video/ciclo
  // atual, mesmo com ciclos podados do topo; so os ultimos ciclos
  // sao remontados p/ nao pesar.
  let shortsRestore = null;
  if (prevShorts && location.hash === lastHash) {
    const secs = [...prevShorts.querySelectorAll('.short')];
    // Posição real na tela (offsetTop é relativo a outro pai e
    // errava o vídeo atual quando a altura da tela mudava).
    const boxTop = prevShorts.getBoundingClientRect().top;
    const cur = secs.find(sec => sec.getBoundingClientRect().bottom > boxTop + 4) || secs[0];
    if (cur) shortsRestore = { postId: cur.dataset.post || '',
      cycle: Number(cur.dataset.cycle) || 0 };
  }
  lastHash = location.hash;
  const { parts, params } = parseRoute();
  if (parts[0] !== 'space') lastNonSpaceHash = location.hash || '#/';
  let [head, arg, arg2] = parts;
  // Link antigo de vídeo (#/foto/<post>/<i>): abre nos Curtos, já nele.
  if (head === 'foto' && arg) {
    const p = postById(arg);
    const media = (p?.media || []).filter(m => m && mediaUrl(m.url));
    const m = media[Number(arg2) || 0] || media[0];
    if (m?.type === 'video') {
      history.replaceState(null, '', '#/curtos/' + encodeURIComponent(arg));
      lastHash = location.hash;
      head = 'curtos'; arg2 = undefined;
    }
  }
  if (head !== 'postar') composeOpenHandled = '';
  // Saiu e voltou ao feed/Curtos: entrega nova, outros vídeos
  // primeiro (recarregar a página já nasce em sessão nova no
  // store). Re-render na mesma tela não gira.
  const headKey = head || 'feed';
  if (lastHead !== null && lastHead !== headKey &&
      (headKey === 'feed' || headKey === 'curtos')) rotateDelivery();
  if (headKey === 'curtos' && lastHead !== null && lastHead !== 'curtos')
    resetShortsQueue();
  lastHead = headKey;
  let html;
  // Carregando: skeleton shimmer no formato da pagina (Italo 31/12),
  // nunca logo pulsando nem pagina vazia esperando o /api/state.
  if (!S.ready) html = skeletonView(head, arg, arg2);
  else switch (head) {
    case undefined: html = feedView(); break;
    case 'explorar': html = exploreView(params); break;
    case 'perfil': html = (arg2 === 'seguidores' || arg2 === 'seguindo')
        ? followListView(arg || '', arg2) : profileView(arg || '', params); break;
    case 'post': html = postDetailView(arg || '', params); break;
    case 'postar': html = requireAuthView(composerView(params)); break;
    case 'curtos': html = shortsView(arg || '', shortsRestore?.postId || ''); break;
    case 'foto': html = photoView(arg || '', arg2 || 0); break;
    case 'premium': html = premiumView(); break;
    case 'downloads': html = downloadsView(); break;
    case 'criadores': html = creatorsView(); break;
    case 'info': html = infoView(arg || 'privacidade'); break;
    case 'empresas': html = arg === 'criar' ? adsWizardView(params) : empresasView(); break;
    case 'configuracoes': html = settingsView(arg || ''); break;
    case 'spaces': html = arg === 'criar' ? requireAuthView(createSpaceView()) : spacesView(params); break;
    case 'space': html = spaceView(arg || ''); break;
    case 'comunidades': html = arg === 'criar' ? requireAuthView(createCommunityView()) : communitiesView(); break;
    case 'comunidade': html = communityView(arg || ''); break;
    case 'sala': html = roomView(arg || ''); break;
    case 'editar-perfil': html = editProfileView(); break;
    case 'entrar': html = authView(params); break;
    case 'notificacoes': html = notificationsView(params); break;
    case 'salvos': html = savedView(params); break;
    case 'artigos': html = articlesView(); break;
    case 'historia': html = historyView(); break;
    case 'listas': html = listsView(); break;
    case 'lista': html = listView(arg || ''); break;
    case 'mensagens':
      html = S.me && !dmUnlocked() ? dmLockView()
        : !arg ? messagesView(params)
        : requireAuthView(arg === 'nova' ? (arg2 ? chatView('', arg2) : newMessageView())
          : arg === 'criar-sala' ? createRoomView(params)
          : chatView(arg), 'Entre para conversar', 'Suas mensagens, grupos e canais aparecem aqui.');
      break;
    default: html = feedView();
  }
  // Detalhe e conversa: sem dock/FAB — a barra de responder é o rodapé.
  const hideDock = (NO_DOCK.has(head) && !(head==='curtos' && html.includes('Sem vídeos curtos'))) || head === 'post' || (head === 'mensagens' && !!arg) || (head==='empresas' && arg==='criar');
  if (head === 'space' && arg) {
    const spNow = S.spaces.find(x => x.id === arg);
    if (spNow && spaceLive(spNow) && spaceRole(spNow, S.me?.id)) setActiveSpace(arg);
  }
  app.innerHTML = railLeft(head) + html + railRight(head) + (hideDock ? '' : dockHtml(head)) + spaceMiniHtml(head);
  document.body.classList.toggle('has-space-mini', !!document.getElementById('space-mini'));
  for (const [id, v] of Object.entries(savedInputs)) {
    const el = document.getElementById(id);
    if (el && el.type !== 'file' && !el.value) el.value = v;
  }
  if ((head === 'post' || head === 'curtos') && arg) {
    try { const h = JSON.parse(localStorage.getItem('scorp_clean_history') || '[]')
      .filter(id => id !== arg); h.unshift(arg);
      localStorage.setItem('scorp_clean_history', JSON.stringify(h.slice(0, 50))); } catch {}
  }
  bindForms();
  bindCarousels();
  resetTopbarScroll();
  bindViewTracking();
  syncFloatChat(head);
  bindPlayers(app);
  if (head === 'curtos') bindShorts(arg || '', shortsRestore);
  if (head === 'notificacoes' && S.me && S.notifications.some(n => !n.read)) {
    api('/api/notifications/read-all', { method: 'POST', body: {} })
      .then(() => { S.notifications.forEach(n => { n.read = true; }); }).catch(() => {});
  }
  // Perfil fora do state (handle trocado/alias antigo): busca no
  // servidor por by-handle (resolve historico) e cai no @ atual.
  if (S.ready && head === 'perfil' && arg && !userByHandle(arg) &&
      !window.__profileTried?.has(arg.toLowerCase())) {
    (window.__profileTried ||= new Set()).add(arg.toLowerCase());
    api('/api/users/by-handle/' + encodeURIComponent(arg))
      .then(({ data }) => {
        const u = data?.user; if (!u) return;
        const i = S.users.findIndex(x => x.id === u.id);
        if (i >= 0) S.users[i] = { ...S.users[i], ...u };
        else S.users.push(u);
        if (parseRoute().parts[0] !== 'perfil') return;
        if (u.username.toLowerCase() !== arg.toLowerCase())
          location.hash = '#/perfil/' + u.username +
            (arg2 ? '/' + arg2 : '');
        else render({ keepScroll: true });
      }).catch(() => {});
  }
  if ((head === 'explorar' || head === 'empresas') && !S.ads)
    loadAds().then(() => render({ keepScroll: true })).catch(() => {});
  if (head === 'mensagens' && !arg && S.me && dmUnlocked() && S.rooms === null)
    loadRooms().then(() => render({ keepScroll: true })).catch(() => { S.rooms = []; });
  if (head === 'sala' && arg && S.me) ensureRoom(arg);
  if (head === 'mensagens' && !arg && S.me && dmUnlocked()) pollTyping();
  if (head === 'space' && arg && !localStorage.getItem('scorp_clean_space_welcome'))
    setTimeout(() => { if (parseRoute().parts[0] === 'space') spaceWelcomeSheet(); }, 60);
  syncPolling(head, arg);
  window.scrollTo(0, keepScroll ? scrollY : 0);
  // Cadastro novo: cai no feed e o modal sobe (depois do render da
  // troca de rota, senao o hashchange fecharia o overlay).
  if (head === undefined && pendingWelcomeUser &&
      !document.querySelector('.welcome-sheet'))
    welcomeModal(pendingWelcomeUser);
}
function requireAuthView(html, title = 'Entre para postar', text = 'Você precisa de uma conta para publicar na Scorp.') {
  if (S.me) return html;
  return `<div class="col no-bar"><div class="empty" style="padding-top:90px">
    <h2>${title}</h2><p>${text}</p>
    <p style="margin-top:18px"><a class="btn btn-primary" href="#/entrar">Entrar</a></p></div></div>`;
}
function bindShorts(startId = '', restore = null) {
  const box = app.querySelector('.shorts');
  if (!box) return;
  // Abriu um vídeo: já cai nele (sem animação); re-render mantém a
  // posição. O clicado é o primeiro da lista (orderShorts), então
  // abre no topo sem rolar; o posicionamento por retângulo real
  // (nunca offsetTop, que é relativo a outro pai) cobre o restore.
  const goTo = (sec) => {
    if (!sec) return;
    const place = () => {
      if (!box.isConnected || !sec.isConnected) return;
      box.scrollTop += sec.getBoundingClientRect().top
        - box.getBoundingClientRect().top;
    };
    place();
    // Reafirma no quadro seguinte: barra do navegador/altura da
    // tela assentando não pode empurrar p/ outro vídeo.
    requestAnimationFrame(place);
  };
  if (restore?.postId) {
    goTo(box.querySelector(
      `.short[data-cycle="${restore.cycle}"][data-post="${CSS.escape(restore.postId)}"]`)
      || box.querySelector(`.short[data-post="${CSS.escape(restore.postId)}"]`));
  } else if (startId) {
    goTo(box.querySelector(`.short[data-post="${CSS.escape(startId)}"]`));
  }
  // Próximos pré-escolhidos pelo algoritmo já pré-carregados:
  // atual + 2 seguintes com preload auto; o resto espera, p/
  // rolar cair no vídeo pronto sem pesar a rede do celular.
  const preloadAround = (sec) => {
    if (!sec) return;
    const secs = [...box.querySelectorAll('.short')];
    const idx = secs.indexOf(sec);
    if (idx < 0) return;
    secs.forEach((s, i) => {
      const v = s.querySelector('[data-short-video]');
      if (!v) return;
      const want = i >= idx && i <= idx + 2 ? 'auto'
        : i === idx - 1 ? 'metadata' : 'none';
      if (v.preload !== want) {
        v.preload = want;
        if (want === 'auto' && v.readyState === 0) { try { v.load(); } catch {} }
      }
    });
  };
  shortsObserver = new IntersectionObserver(entries => {
    for (const e of entries) {
      const sec = e.target.closest('.short');
      if (e.isIntersecting) {
        box.querySelectorAll('.short.is-current')
          .forEach(x => { if (x !== sec) x.classList.remove('is-current'); });
        sec?.classList.add('is-current');
        preloadAround(sec);
        // Video atual na tela = ja visto: nao volta nos proximos,
        // mesmo se pular rapido sem assistir metade.
        const curPost = postById(e.target.closest('.short')?.dataset.post || '');
        if (curPost) markSeenPost(curPost);
        playWithSound(e.target);
      } else { sec?.classList.remove('is-current'); e.target.pause(); }
    }
  }, { root: box || null, threshold: 0.6 });
  const bindVideo = (v) => {
    shortsObserver.observe(v);
    const sec = v.closest('.short');
    const syncBtn = () => {
      sec?.classList.toggle('is-paused', v.paused);
      const b = sec?.querySelector('.short-controls [data-action="short-play"]');
      if (b) b.innerHTML = icon(v.paused ? 'playFill' : 'pauseFill', 20);
    };
    syncBtn();
    applySound(v);
    const syncMuteBtn = () => {
      const b = sec?.querySelector('[data-action="short-mute"]');
      if (b) { b.innerHTML = icon(v.muted ? 'volumeX' : 'volume', 20);
        b.setAttribute('aria-label', v.muted ? 'Ativar som' : 'Silenciar'); }
    };
    syncMuteBtn();
    v.addEventListener('volumechange', syncMuteBtn);
    document.addEventListener('scorp-sound', syncMuteBtn);
    v.addEventListener('play', syncBtn);
    v.addEventListener('pause', syncBtn);
    // PiP (frame 4:04 A): placeholder no lugar do vídeo.
    v.addEventListener('enterpictureinpicture', () => {
      const note = sec?.querySelector('[data-pip-note]'); if (note) note.hidden = false;
    });
    v.addEventListener('leavepictureinpicture', () => {
      const note = sec?.querySelector('[data-pip-note]'); if (note) note.hidden = true;
    });
    if (localStorage.getItem('scorp_clean_captions') === '1')
      for (const t of v.textTracks) t.mode = 'showing';
    // UI some sozinha tocando (fade do video de referencia) e
    // volta em qualquer toque; pausado, fica visivel.
    let fadeTimer = null;
    const showUi = () => { sec?.classList.remove('ui-hidden');
      clearTimeout(fadeTimer);
      fadeTimer = setTimeout(() => { if (!v.paused) sec?.classList.add('ui-hidden'); }, 2600); };
    v.addEventListener('play', showUi);
    v.addEventListener('pause', () => { clearTimeout(fadeTimer); sec?.classList.remove('ui-hidden'); });
    sec?.addEventListener('pointerdown', showUi);
    // PC: mover o mouse traz a UI de volta (sem isso os botoes
    // sumiam tocando e so voltavam clicando — QA 31/12).
    sec?.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'mouse') showUi();
    });
    // Spinner de carregamento (waiting/seeking), sem caixa preta.
    const spinner = sec?.querySelector('[data-short-spinner]');
    const spin = (on) => { if (spinner) spinner.hidden = !on; };
    v.addEventListener('waiting', () => spin(true));
    v.addEventListener('seeking', () => spin(true));
    ['playing', 'canplay', 'seeked', 'pause'].forEach(ev => v.addEventListener(ev, () => spin(false)));
    // Legenda real da trilha (cue) em pilula; sem trilha, nada falso.
    const capBox = sec?.querySelector('[data-short-caption]');
    const syncCaption = () => {
      const on = localStorage.getItem('scorp_clean_captions') === '1';
      let text = '';
      for (const t of v.textTracks) { t.mode = on ? 'showing' : 'hidden';
        if (on && t.activeCues?.length) text = t.activeCues[0].text || ''; }
      if (capBox) { capBox.textContent = text; capBox.hidden = !text; }
    };
    v.addEventListener('loadedmetadata', syncCaption);
    // Avancar automaticamente: acabou, desliza p/ o proximo; desligado, repete.
    v.addEventListener('ended', () => {
      if (localStorage.getItem('scorp_clean_autoplay') === '0') {
        v.currentTime = 0; playWithSound(v); return;
      }
      const next = sec?.nextElementSibling;
      if (next?.classList.contains('short'))
        next.scrollIntoView({ behavior: 'smooth' });
      else { v.currentTime = 0; playWithSound(v); }
    });
    // Toque: 1x play/pause; 2x esquerda -10s, direita +20s,
    // centro coracao grande + curtir (animacoes do referencia).
    let tapTimer = null, lastTap = 0;
    v.addEventListener('click', (e) => {
      showUi();
      const now = Date.now();
      if (now - lastTap < 300) {
        clearTimeout(tapTimer); lastTap = 0;
        const r = v.getBoundingClientRect();
        const x = (e.clientX - r.left) / Math.max(1, r.width);
        const skip = sec?.querySelector('[data-short-skip]');
        const flashSkip = (label, side) => { if (!skip) return;
          skip.textContent = label;
          skip.className = 'short-skip show ' + side;
          setTimeout(() => skip.classList.remove('show'), 550); };
        if (x < 0.34) { v.currentTime = Math.max(0, v.currentTime - 10); flashSkip('-10s', 'left'); }
        else if (x > 0.66) { v.currentTime = Math.min(v.duration || 0, v.currentTime + 20); flashSkip('+20s', 'right'); }
        else {
          const burst = sec?.querySelector('[data-heart-burst]');
          if (burst) { burst.classList.remove('pop'); void burst.offsetWidth; burst.classList.add('pop'); }
          const likeBtn = sec?.querySelector('.short-actions [data-action="like"]');
          if (likeBtn && S.me && !likeBtn.classList.contains('liked')) likeBtn.click();
        }
        if (v.paused) playWithSound(v);
        return;
      }
      lastTap = now;
      tapTimer = setTimeout(() => {
        if (v.paused) playWithSound(v); else v.pause();
      }, 300);
    });
    const paint = () => {
      const bar = sec?.querySelector('[data-short-progress]');
      const seek = sec?.querySelector('[data-short-seek]');
      const time = sec?.querySelector('[data-short-time]');
      if (bar && v.duration) bar.style.width = (v.currentTime / v.duration * 100) + '%';
      if (seek && v.duration) seek.setAttribute('aria-valuenow',
        String(Math.round(v.currentTime / v.duration * 100)));
      if (time && v.duration) { const r = Math.max(0, Math.ceil(v.duration - v.currentTime));
        time.textContent = '-' + Math.floor(r / 60) + ':' + String(r % 60).padStart(2, '0'); }
      const thumb = sec?.querySelector('[data-seek-thumb]');
      if (thumb && v.duration) thumb.style.left = (v.currentTime / v.duration * 100) + '%';
    };
    v.addEventListener('timeupdate', paint);
    // Tempo assistido nos Curtos alimenta o algoritmo (store).
    let watchedSec = 0, lastT = null;
    const flushWatch = () => {
      const post = postById(sec?.dataset.post || '');
      if (post && watchedSec > 0) recordWatch(post, watchedSec, v.duration || 0);
    };
    v.addEventListener('timeupdate', () => {
      const t = v.currentTime || 0;
      if (lastT !== null && !v.paused) {
        const d = t - lastT;
        if (d > 0 && d < 2) watchedSec += d;
      }
      lastT = t;
      if (watchedSec >= 6) flushWatch();
    });
    v.addEventListener('pause', flushWatch);
    v.addEventListener('ended', flushWatch);
    v.addEventListener('loadedmetadata', () => {
      // Horizontal nos Curtos: contain + fundo do tema, sem esticar.
      if (v.videoWidth > v.videoHeight && v.videoHeight > 0)
        sec?.classList.add('is-landscape');
      paint();
    });
    // Progresso do player próprio: tocar/arrastar busca, sem nativo.
    const seek = sec?.querySelector('[data-short-seek]');
    if (seek) {
      let seeking = false;
      const bubble = sec?.querySelector('[data-seek-bubble]');
      const fmtT = (s) => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
      const seekTo = (clientX) => {
        const r = seek.getBoundingClientRect();
        if (!r.width || !v.duration) return;
        const frac = Math.min(1, Math.max(0, (clientX - r.left) / r.width));
        v.currentTime = frac * v.duration;
        paint();
        if (bubble) { bubble.hidden = false;
          bubble.textContent = fmtT(v.currentTime) + ' / ' + fmtT(v.duration);
          bubble.style.left = (frac * 100) + '%'; }
        sec?.classList.add('is-seeking');
      };
      seek.addEventListener('pointerdown', (e) => {
        e.preventDefault(); e.stopPropagation(); seeking = true;
        seek.setPointerCapture?.(e.pointerId); seekTo(e.clientX);
      });
      seek.addEventListener('pointermove', (e) => { if (seeking) seekTo(e.clientX); });
      const end = () => { seeking = false; sec?.classList.remove('is-seeking');
        const b = sec?.querySelector('[data-seek-bubble]'); if (b) b.hidden = true; };
      seek.addEventListener('pointerup', end);
      seek.addEventListener('pointercancel', end);
      seek.addEventListener('keydown', (e) => {
        if (!v.duration) return;
        const step = { ArrowRight: 5, ArrowLeft: -5 }[e.key];
        if (step) { e.preventDefault(); v.currentTime = Math.min(v.duration, Math.max(0, v.currentTime + step)); paint(); }
      });
    }
  };
  box.querySelectorAll('[data-short-video]').forEach(bindVideo);
  preloadAround(box.querySelector('.short'));
  /* Rolagem infinita nos Curtos (ordem Italo 30/12): nunca acaba,
     mas o DOM recebe lotes de 12 da fila congelada (views.js) —
     nunca os ~194 de uma vez. Fila acabou: busca posts novos e o
     lote seguinte abre ciclo novo em outra ordem. Topo longe é
     podado (compensando o scroll) p/ manter no máximo ~36. */
  let appending = false;
  const appendBatch = async () => {
    if (appending || !box.isConnected) return;
    appending = true;
    try {
      let part = shortsNextBatchHtml();
      if (!part.count) {
        try { await loadState(); } catch {}
        if (!box.isConnected) return;
        part = shortsNextBatchHtml();
      }
      if (!part.count) return;
      const before = box.querySelectorAll('.short').length;
      box.insertAdjacentHTML('beforeend', part.html);
      [...box.querySelectorAll('.short')].slice(before)
        .forEach(sec => { const v = sec.querySelector('[data-short-video]');
          if (v) bindVideo(v); });
      const secs = [...box.querySelectorAll('.short')];
      if (secs.length > 36) {
        const currentIdx = Math.floor(box.scrollTop / Math.max(1, box.clientHeight));
        const removeCount = Math.min(secs.length - 24, Math.max(0, currentIdx - 5));
        if (removeCount > 0) {
          let removedH = 0;
          for (const sec of secs.slice(0, removeCount)) {
            removedH += sec.offsetHeight;
            const v = sec.querySelector('[data-short-video]');
            if (v) { shortsObserver?.unobserve(v); try { v.pause(); v.removeAttribute('src'); v.load(); } catch {} }
            sec.remove();
          }
          box.scrollTop -= removedH;
        }
      }
    } finally { appending = false; }
  };
  const maybeAppend = () => {
    const remaining = box.scrollHeight - box.scrollTop - box.clientHeight;
    if (remaining < box.clientHeight * 3) appendBatch();
  };
  box.addEventListener('scroll', maybeAppend, { passive: true });
  // Desktop: teclado (setas/PageDown/PageUp/j/k) e arraste do
  // mouse trocam de video; espaco play/pause, m som. Um handler
  // so (substituido a cada bind, sem acumular).
  const stepShort = (dir) => {
    const secs = [...box.querySelectorAll('.short')];
    if (!secs.length) return;
    const boxTop = box.getBoundingClientRect().top;
    let idx = secs.findIndex(sec =>
      sec.getBoundingClientRect().bottom > boxTop + 4);
    if (idx < 0) idx = secs.length - 1;
    const next = secs[Math.min(secs.length - 1, Math.max(0, idx + dir))];
    if (next) { goTo(next); maybeAppend(); }
  };
  if (window.__shortsKey) document.removeEventListener('keydown', window.__shortsKey);
  window.__shortsKey = (e) => {
    if (!box.isConnected || parseRoute().parts[0] !== 'curtos') return;
    if (e.target.closest?.('input,textarea,select,[contenteditable]')) return;
    if (overlayOpen()) return;
    const cur = box.querySelector('.short.is-current video') ||
      box.querySelector('[data-short-video]');
    if (['ArrowDown', 'PageDown'].includes(e.key) ||
        e.key.toLowerCase() === 'j') { e.preventDefault(); stepShort(1); }
    else if (['ArrowUp', 'PageUp'].includes(e.key) ||
        e.key.toLowerCase() === 'k') { e.preventDefault(); stepShort(-1); }
    else if (e.key === ' ' && cur) {
      e.preventDefault();
      if (cur.paused) playWithSound(cur); else cur.pause();
    } else if (e.key.toLowerCase() === 'm' && cur) {
      setSoundOn(cur.muted); applySound(cur);
    }
  };
  document.addEventListener('keydown', window.__shortsKey);
  let drag = null;
  box.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    if (e.target.closest('button,a,input,[data-short-seek]')) return;
    drag = { y: e.clientY, top: box.scrollTop, moved: false };
  });
  box.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dy = e.clientY - drag.y;
    if (Math.abs(dy) > 6) drag.moved = true;
    if (drag.moved) box.scrollTop = drag.top - dy;
  });
  const endDrag = (e) => {
    if (!drag) return;
    const dy = e.clientY - drag.y;
    const wasDrag = drag.moved && Math.abs(dy) > 60;
    drag = null;
    if (wasDrag) {
      stepShort(dy < 0 ? 1 : -1);
      // Arraste nao vira clique (play/pause) no video.
      const swallow = (ev) => { ev.stopPropagation(); ev.preventDefault(); };
      box.addEventListener('click', swallow, { capture: true, once: true });
      setTimeout(() => box.removeEventListener('click', swallow, true), 350);
    } else if (Math.abs(dy) > 6) stepShort(0);
  };
  box.addEventListener('pointerup', endDrag);
  box.addEventListener('pointercancel', () => { drag = null; });
  box.style.cursor = 'grab';
  maybeAppend();
}
function legalLinks(cls='menu-legal'){return `<nav class="${cls}" aria-label="Informações da Scorp">
 <a href="#/info/privacidade">Privacidade · LGPD</a><a href="#/info/termos">Termos</a>
 <a href="#/info/sobre">Sobre</a><a href="#/info/ajuda">Ajuda</a>
 <a href="#/info/cookies">Cookies</a><a href="#/info/regras">Regras</a>
 <span>© 2026 Scorp</span></nav>`;}
function accountPlusBtn(cls=''){return S.me?`<button type="button" class="account-plus ${cls}" data-action="accounts-open" aria-label="Adicionar ou trocar de conta" title="Adicionar ou trocar de conta">${icon('plus',22)}</button>`:'';}
function openAccountsSheet(){
 if(S.me) rememberAccount(S.me,getToken());
 const accs=savedAccounts();
 const rows=accs.map(a=>{const cur=S.me&&a.user.id===S.me.id;return `<button type="button" class="sheet-item account-row" data-action="account-switch" data-user="${esc(a.user.id)}" ${cur?'aria-current="true"':''}>${avatar(a.user)}<span class="grow"><b>${nameHtml(a.user)}</b><span class="sub">@${esc(a.user.username)}${cur?' · conta atual':''}</span></span>${cur?icon('check',20):''}</button>`;}).join('');
 openSheet(`<div class="sheet-head"><h2>Contas</h2><button class="icon-btn" data-action="close-overlay" aria-label="Fechar">${icon('x',20)}</button></div>
  <p class="legal" style="text-align:left;margin:0 16px 8px">Toque numa conta salva para trocar. As sessões ficam só neste aparelho.</p>
  ${rows||'<p class="legal">Nenhuma conta salva ainda.</p>'}
  <button type="button" class="sheet-item" data-action="account-add" data-mode="entrar">${icon('plus',20)}<span>Adicionar conta existente<span class="sub">Entrar com outra conta</span></span></button>
  <button type="button" class="sheet-item" data-action="account-add" data-mode="criar">${icon('user',20)}<span>Criar nova conta<span class="sub">Cadastro em 6 passos</span></span></button>`);
}
function drawerHtml() {
  const me = S.me;
  const item = (href, ic, label) =>
    `<a class="drawer-item" href="${href}">${ic === 'seal' ? seal('white', 20, 'Premium') : icon(ic, 24)} ${label}</a>`;
  return `${accountPlusBtn('drawer-plus')}${me ? `<div class="drawer-user">
      <a href="#/perfil/${esc(me.username)}">${avatar(me)}</a>
      <div style="margin-top:10px"><a href="#/perfil/${esc(me.username)}"><b>${nameHtml(me)}</b></a>
      <div class="muted">@${esc(me.username)}</div>
      <div class="counters" style="margin-top:10px">
        <a href="#/perfil/${esc(me.username)}/seguindo"><b>${fmt(followingOf(me.id))}</b> <span>Seguindo</span></a>
        <a href="#/perfil/${esc(me.username)}/seguidores"><b>${fmt(followersOf(me.id))}</b> <span>Seguidores</span></a>
      </div></div></div>`
    : `<div class="drawer-user"><div class="logo logo-row">${logo(36)}<span>Scorp</span></div>
       <p class="muted">Entre para postar, seguir e conversar.</p>
       <a class="btn btn-primary" href="#/entrar">Entrar</a></div>`}
    ${me ? item('#/perfil/' + esc(me.username), 'user', 'Perfil') : ''}
    ${item('#/empresas', 'briefcase', 'Empresas')}
    ${item('#/empresas', 'megaphone', 'Ads')}
    ${item('#/criadores', 'zap', 'Criadores')}
    ${item('#/configuracoes', 'settings', 'Configurações')}
    <div class="menu-more-wrap">
      <button class="drawer-item menu-more-btn" data-action="menu-more" aria-expanded="false">
        <span class="menu-more-ic">${icon('chevD', 24)}</span> <span class="menu-more-label">Ver mais</span></button>
      <div class="menu-more-items" hidden>
        ${item('#/spaces', 'mic', 'Sala')}
        ${item('#/comunidades', 'users', 'Comunidades')}
        ${item('#/premium', 'seal', 'Premium')}
        ${item('#/downloads', 'share', 'Baixar o app')}
        ${item('#/listas', 'list', 'Listas')}
        ${item('#/historia', 'chart', 'História')}
        ${item('#/artigos', 'article', 'Artigos')}
        ${item('#/salvos', 'bookmark', 'Itens salvos')}
        <button class="drawer-item" data-action="theme-toggle">${icon(S.theme === 'preto' ? 'sun' : 'moon', 24)}
          Tema ${S.theme === 'preto' ? 'Branco' : 'Preto'}</button>
      </div>
    </div>
    ${me ? `<button class="drawer-item" data-action="logout">${icon('logout', 24)} Sair</button>` : ''}
    ${legalLinks()}`;
}


// ---------- trilhos: tablet ícones / PC três colunas ----------
// Esquerda: menu com rótulos + ativo em negrito + Convidar + Postar +
// conta fixada embaixo. Direita (PC): busca pílula + cards Quem
// seguir (contas reais, botão Seguir de verdade) e Assuntos.
function railLeft(head) {
  const me = S.me;
  const unreadN = S.notifications.filter(n => !n.read).length;
  const unreadM = floatUnread();
  const item = (href, ic, label, key, badge = 0) =>
    `<a class="rail-item${(head || '') === key ? ' active' : ''}" href="${href}" aria-label="${label}"><span class="rail-ic">${ic === 'seal' ? seal('white', 21, 'Premium') : icon(ic, 26)}${badge ? `<span class="rail-badge">${badge > 99 ? '99+' : badge}</span>` : ''}</span><span class="rail-label">${label}</span></a>`;
  return `<aside class="rail rail-left"><nav class="rail-nav" aria-label="Menu">
    <div class="logo logo-row rail-logo-row">${logo(40)}<span>Scorp</span>${accountPlusBtn('rail-plus')}</div>
    ${item('#/', 'home', 'Início', '')}${item('#/explorar', 'search', 'Explorar', 'explorar')}
    ${item('#/curtos', 'play', 'Curtos', 'curtos')}${item('#/notificacoes', 'bell', 'Notificações', 'notificacoes', unreadN)}
    ${item('#/mensagens', 'mail', 'Bate-papo', 'mensagens', unreadM)}
    ${me ? item('#/perfil/' + esc(me.username), 'user', 'Perfil', 'perfil') : ''}
    ${item('#/empresas', 'briefcase', 'Empresas', 'empresas')}
    ${item('#/criadores', 'zap', 'Criadores', 'criadores')}
    ${item('#/configuracoes', 'settings', 'Configurações', 'configuracoes')}
    <div class="menu-more-wrap">
      <button class="rail-item menu-more-btn" data-action="menu-more" aria-expanded="false" aria-label="Ver mais">
        <span class="rail-ic menu-more-ic">${icon('chevD', 26)}</span><span class="rail-label menu-more-label">Ver mais</span></button>
      <div class="menu-more-items" hidden>
        ${item('#/spaces', 'mic', 'Sala', 'spaces')}
        ${item('#/comunidades', 'users', 'Comunidades', 'comunidades')}
        ${item('#/premium', 'seal', 'Premium', 'premium')}
        ${item('#/downloads', 'share', 'Baixar o app', 'downloads')}
        ${item('#/listas', 'list', 'Listas', 'listas')}
        ${item('#/historia', 'chart', 'História', 'historia')}
        ${item('#/artigos', 'article', 'Artigos', 'artigos')}
        ${item('#/salvos', 'bookmark', 'Itens salvos', 'salvos')}
        <button class="rail-item" data-action="theme-toggle" aria-label="Tema ${S.theme === 'preto' ? 'Branco' : 'Preto'}">
          <span class="rail-ic">${icon(S.theme === 'preto' ? 'sun' : 'moon', 26)}</span><span class="rail-label">Tema ${S.theme === 'preto' ? 'Branco' : 'Preto'}</span></button>
      </div>
    </div>
    ${legalLinks('menu-legal rail-legal')}
    </nav>
    <div class="rail-foot-actions">
    <button class="btn btn-primary fab-static" data-action="compose" aria-haspopup="menu" aria-label="Postar — segure para mais opções">${icon('feather', 22)}<span class="rail-label">Postar</span></button>
    ${me ? `<button class="btn btn-outline rail-invite" data-action="invite-open" aria-label="Convidar e ganhar Premium de graça">${icon('gift', 19)}<span class="rail-label">Convidar</span></button>` : ''}
    </div>
    ${me ? `<a class="user-row rail-user" href="#/perfil/${esc(me.username)}" style="padding:12px 10px">${avatar(me)}
      <div class="grow"><b>${nameHtml(me)}</b><div class="muted">@${esc(me.username)}</div></div>${icon('dots', 19)}</a>`
      : `<div class="rail-user" style="padding:14px 10px"><a class="btn btn-primary btn-block" href="#/entrar">Entrar</a></div>`}
  </aside>`;
}
function railRight(head) {
  const tags = new Map();
  for (const post of S.posts)
    for (const m of String(post.content || '').matchAll(/#([\p{L}\p{N}_]+)/gu))
      tags.set(m[1], (tags.get(m[1]) || 0) + 1);
  const trends = [...tags.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5);
  const live = S.spaces.filter(spaceLive).slice(0, 3);
  const following = new Set(S.followEdges[S.me?.id] || []);
  const sugg = S.users
    .filter(u => !isOfficialCategoryAccount(u) && (!S.me || u.id !== S.me.id))
    .sort((a, b) => (following.has(a.id) - following.has(b.id)) ||
      followersOf(b.id) - followersOf(a.id))
    .slice(0, 3);
  const followBtn = (u) => !S.me
    ? `<a class="btn btn-primary btn-sm" href="#/entrar">Seguir</a>`
    : `<button class="btn ${following.has(u.id) ? 'btn-outline' : 'btn-primary'} btn-sm" data-action="follow-toggle" data-user="${esc(u.id)}">${following.has(u.id) ? 'Seguindo' : 'Seguir'}</button>`;
  const card = (title, inner, more = '') => inner
    ? `<section class="rail-card"><h2 class="rail-card-title">${title}</h2>${inner}${more}</section>` : '';
  return `<aside class="rail rail-right">
    ${head === 'explorar' ? '' : `<div class="rail-search-wrap"><form id="rail-search"><div class="searchbar">${icon('search', 18)}
      <input id="rail-search-input" type="search" placeholder="Buscar" autocomplete="off" aria-label="Buscar na Scorp"></div></form></div>`}
    ${card('Spaces ao vivo', live.map(sp => `<a class="live-strip" href="#/space/${esc(sp.id)}">
        <span class="live-badge">AO VIVO</span><span class="grow-left"><b>${esc(sp.title || 'Space')}</b></span></a>`).join(''))}
    ${card('Assuntos do momento', trends.map(([t, n]) =>
      `<a class="trend" style="display:block" href="#/explorar?q=%23${encodeURIComponent(t)}">
        <div class="cat">Assunto na Scorp</div><div class="tag">#${esc(t)}</div>
        <div class="cat">${fmt(n)} ${n===1?'post':'posts'}</div></a>`).join(''),
      trends.length ? '<a class="rail-more" href="#/explorar">Mostrar mais</a>' : '')}
    ${card('Quem seguir', sugg.map(u => userRow(u, followBtn(u))).join(''),
      sugg.length ? '<a class="rail-more" href="#/explorar">Mostrar mais</a>' : '')}
    <p class="rail-foot">Scorp — vídeos curtos, selo de humano real.<br>Premium · Empresas · Ads</p>
  </aside>`;
}

// ---------- chat flutuante do PC (janela no canto inferior direito) ----------
// Barra "Mensagens" sempre visível no PC; abre a lista do Bate-papo e
// a conversa DENTRO da janela, sem sair da página. Minimizar volta
// pra barra; fechar (×) volta pra lista/barra. Fora do PC o CSS
// esconde (mobile tem dock, tablet tem trilho). Some nas rotas onde
// a conversa já é a página (mensagens/curtos/foto/entrar).
const floatChat = { open: false, convId: '', otherId: '', nova: false, q: '' };
const floatEl = () => document.getElementById('float-chat');
const convOtherOf = (c) => userById((c.participantIds || []).find(id => id !== S.me?.id));
function floatUnread() {
  if (!S.me) return 0;
  return S.conversations.filter(c => {
    const last = c.messages?.[c.messages.length - 1];
    return last && (last.senderId || last.authorId) !== S.me.id &&
      (c.unreadCount > 0 || last.read === false);
  }).length;
}
function floatConv() {
  return S.conversations.find(c => c.id === floatChat.convId) ||
    (floatChat.otherId ? S.conversations.find(c =>
      (c.participantIds || []).includes(floatChat.otherId) &&
      (c.participantIds || []).includes(S.me?.id)) : null) || null;
}
function syncFloatChat(head) {
  const el = floatEl();
  if (!el) return;
  if (['mensagens', 'curtos', 'foto', 'entrar', 'sala', 'space'].includes(head)) {
    el.innerHTML = ''; return;
  }
  const draft = document.getElementById('fc-input')?.value || '';
  const q = floatChat.q.toLowerCase();
  const headBtns = `<button type="button" class="icon-btn" data-action="fc-nova" aria-label="Nova conversa">${icon('compose', 19)}</button>
    <button type="button" class="icon-btn" data-action="fc-min" aria-label="Minimizar mensagens">${icon('chevD', 20)}</button>`;
  let html;
  if (!floatChat.open) {
    const n = floatUnread();
    html = `<button type="button" class="fc-bar" data-action="fc-open" aria-label="Abrir mensagens">
      <span class="fc-bar-title">Mensagens</span>
      ${n ? `<span class="fc-unread">${n > 99 ? '99+' : n}</span>` : ''}
      ${icon('compose', 19)}${icon('chevD', 20)}</button>`;
  } else if (!S.me) {
    html = `<section class="fc-win" aria-label="Mensagens">
      <div class="fc-head"><span class="fc-head-title">Mensagens</span>${headBtns}</div>
      <div class="fc-body"><div class="fc-empty"><h3>Entre para conversar</h3>
      <p>Suas mensagens aparecem aqui, sem sair da página.</p>
      <a class="btn btn-primary" href="#/entrar">Entrar</a></div></div></section>`;
  } else if (!dmUnlocked()) {
    html = `<section class="fc-win" aria-label="Mensagens">
      <div class="fc-head"><span class="fc-head-title">Mensagens</span>${headBtns}</div>
      <div class="fc-body"><div class="fc-empty"><h3>${S.me.dmPasswordSet ? 'Mensagens protegidas' : 'Crie a senha da DM'}</h3>
      <p>${S.me.dmPasswordSet ? 'Desbloqueie com a senha da DM para conversar.' : 'Uma senha só do Bate-papo protege suas conversas.'}</p>
      <a class="btn btn-primary" href="#/mensagens">${S.me.dmPasswordSet ? 'Desbloquear' : 'Criar senha'}</a></div></div></section>`;
  } else if (floatChat.convId || floatChat.otherId) {
    const conv = floatConv();
    const other = conv ? convOtherOf(conv) : userById(floatChat.otherId);
    if (!other) { floatChat.convId = ''; floatChat.otherId = ''; return syncFloatChat(head); }
    const msgs = conv?.messages || [];
    html = `<section class="fc-win" aria-label="Conversa com ${esc(other.name || other.username)}">
      <div class="fc-head">
        <button type="button" class="icon-btn" data-action="fc-back" aria-label="Voltar para a lista">${icon('back', 19)}</button>
        <a class="fc-who" href="#/perfil/${esc(other.username)}">${avatar(other)}<b>${nameHtml(other)}</b></a>
        <button type="button" class="icon-btn" data-action="fc-min" aria-label="Minimizar conversa">${icon('chevD', 20)}</button>
        <button type="button" class="icon-btn" data-action="fc-close" aria-label="Fechar conversa">${icon('x', 19)}</button>
      </div>
      <div class="fc-body" id="fc-body"><div class="fc-msgs">
        ${msgs.length ? msgs.map(m => {
          const mine = (m.senderId || m.authorId) === S.me.id;
          return `<div class="dm-msg ${mine ? 'me' : ''}">${mine ? '' : avatar(other)}
            <div class="dm-stack"><div class="bubble ${mine ? 'me' : ''}">${chatMediaHtml(m)}${
              m.text || m.content ? `<div>${richText(m.text || m.content)}</div>` : ''}</div></div>
            ${conv && m.id ? `<button type="button" class="msg-dots" data-action="dm-msg-menu" data-conv="${esc(conv.id)}" data-msg="${esc(m.id)}" aria-label="Mais opções da mensagem" aria-haspopup="menu">${icon('dots', 18)}</button>` : ''}</div>`;
        }).join('') : `<div class="fc-empty"><h3>@${esc(other.username)}</h3><p>Envie a primeira mensagem.</p></div>`}
      </div></div>
      <form class="fc-composer" id="fc-form" data-other="${esc(other.id)}" data-conv="${esc(conv?.id || '')}">
        <input id="fc-input" placeholder="Mensagem" autocomplete="off" maxlength="1000" aria-label="Mensagem para ${esc(other.name || other.username)}">
        <button class="fc-send" type="submit" aria-label="Enviar">${icon('arrowUp', 19)}</button>
      </form></section>`;
  } else {
    const convs = S.conversations
      .filter(c => !(c.isRequest && c.requestForUserId === S.me.id))
      .map(c => ({ c, other: convOtherOf(c), last: c.messages?.[c.messages.length - 1] }))
      .filter(x => x.other && (!q ||
        (x.other.name + ' ' + x.other.username).toLowerCase().includes(q)))
      .sort((a, b) => Date.parse(b.last?.createdAt || b.c.createdAt || 0) -
        Date.parse(a.last?.createdAt || a.c.createdAt || 0));
    const people = floatChat.nova || !convs.length
      ? S.users.filter(u => u.id !== S.me.id &&
          (!q || (u.name + ' ' + u.username).toLowerCase().includes(q))).slice(0, 12)
      : [];
    html = `<section class="fc-win" aria-label="Mensagens">
      <div class="fc-head"><span class="fc-head-title">Mensagens</span>${headBtns}</div>
      <div class="fc-body">
        <div class="searchbar">${icon('search', 18)}
          <input id="fc-search" type="search" placeholder="Buscar conversas" autocomplete="off"
            value="${esc(floatChat.q)}" aria-label="Buscar conversas"></div>
        ${convs.map(({ c, other, last }) => `<button type="button" class="conv-row"
            data-action="fc-conv" data-conv="${esc(c.id)}" data-other="${esc(other.id)}">${avatar(other)}
          <div class="grow"><div class="conv-top"><span class="conv-name">${nameHtml(other)}</span>
            <span class="conv-when num">${esc(timeAgo(last?.createdAt))}</span></div>
          <div class="last">${esc(msgPreview(last))}</div></div></button>`).join('')}
        ${people.length ? `<h3 class="fc-section">${floatChat.nova ? 'Nova conversa' : 'Comece uma conversa'}</h3>` +
          people.map(u => `<button type="button" class="conv-row" data-action="fc-conv"
              data-conv="" data-other="${esc(u.id)}">${avatar(u)}
            <div class="grow"><b>${nameHtml(u)}</b><div class="muted">@${esc(u.username)}</div></div></button>`).join('') : ''}
        ${!convs.length && !people.length
          ? '<div class="fc-empty"><h3>Sem conversas</h3><p>Toque no lápis para começar uma.</p></div>' : ''}
      </div></section>`;
  }
  el.innerHTML = html;
  const input = document.getElementById('fc-input');
  if (input && draft) input.value = draft;
  const body = document.getElementById('fc-body');
  if (body) body.scrollTop = body.scrollHeight;
  const form = document.getElementById('fc-form');
  if (form) form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const inp = document.getElementById('fc-input');
    const content = inp.value.trim();
    if (!content || !requireAuth()) return;
    inp.value = '';
    try {
      const conv = await sendDm(form.dataset.other, form.dataset.conv, content);
      floatChat.convId = conv.id; floatChat.otherId = form.dataset.other;
      await loadState();
      syncFloatChat(parseRoute().parts[0]);
      document.getElementById('fc-input')?.focus();
    } catch (err) { inp.value = content; toast(err.message); }
  });
  const search = document.getElementById('fc-search');
  if (search) search.addEventListener('input', () => {
    floatChat.q = search.value;
    const pos = search.selectionStart;
    syncFloatChat(parseRoute().parts[0]);
    const again = document.getElementById('fc-search');
    if (again) { again.focus(); again.setSelectionRange(pos, pos); }
  });
}
// Envio de DM num lugar só: página da conversa e chat flutuante.
async function sendDm(otherId, convId, content, imageUrl = '') {
  let conv = S.conversations.find(c => c.id === convId) ||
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
  if (imageUrl) msg.imageUrl = imageUrl;
  await api('/api/sync', { method: 'POST', body: {
    conversations: [{ ...conv, messages: [...(conv.messages || []), msg] }],
  } });
  return conv;
}
// Janela aberta recebe mensagem nova sem recarregar a página.
setInterval(async () => {
  if (!floatChat.open || !S.me || deviceKind() !== 'pc') return;
  if (['mensagens', 'curtos', 'foto', 'entrar'].includes(parseRoute().parts[0])) return;
  const sig = () => S.conversations.map(c =>
    c.id + ':' + (c.messages?.length || 0)).join('|');
  const before = sig();
  try { await loadState(); } catch { return; }
  if (sig() !== before) syncFloatChat(parseRoute().parts[0]);
}, 8000);

// ---------- sala (grupo/canal) ----------
const roomLoading = new Set();
async function ensureRoom(id, force = false) {
  if (roomLoading.has(id)) return;
  if (S.roomCache[id] && !force) return;
  roomLoading.add(id);
  try {
    const { data } = await api('/api/rooms/' + encodeURIComponent(id));
    const sig = JSON.stringify([data.room?.updatedAt, data.messages?.length,
      data.messages?.[data.messages.length - 1]?.id, data.room?.memberCount, data.room?.joined,
      data.room?.pinnedMessages?.length, data.room?.theme, data.room?.disappearingSec]);
    const changed = S.roomCache[id]?._sig !== sig;
    S.roomCache[id] = { ...data, _sig: sig };
    if (changed && parseRoute().parts[0] === 'sala') {
      render({ keepScroll: true });
      const chat = document.getElementById('room-chat');
      if (chat) window.scrollTo(0, document.body.scrollHeight);
    }
  } catch (e) {
    if (!S.roomCache[id]) { S.roomCache[id] = { error: e.message }; render({ keepScroll: true }); }
  } finally { roomLoading.delete(id); }
}

// ---------- polling leve (sala/space/conversa/feed) ----------
let pollTimer = 0, pollKey = '';
let spaceBgTimer = 0;
function syncSpaceBackground(head) {
  clearInterval(spaceBgTimer); spaceBgTimer = 0;
  if (head === 'space' || !activeSpace()) return;
  const tick = async () => {
    const id = activeSpaceId; if (!id) return;
    try {
      await loadState();
      const sp = activeSpace();
      if (!sp) { setActiveSpace(''); stopSpaceAudio(); document.getElementById('space-mini')?.remove(); document.body.classList.remove('has-space-mini'); return; }
      pollSpaceAudio(id);
      const host = userById(sp.hostId);
      const n = (sp.participants || []).length + (sp.anonymousCount || 0);
      const title = document.querySelector('[data-mini-title]');
      const subEl = document.querySelector('[data-mini-sub]');
      if (title) title.textContent = sp.title || 'Sala';
      if (subEl) subEl.textContent = (host ? host.name + ' · ' : '') + n + ' ouvindo';
    } catch {}
  };
  tick();
  spaceBgTimer = setInterval(tick, 4000);
}
function syncPolling(head, arg) {
  syncSpaceBackground(head);
  const key = head === 'sala' ? 'sala:' + arg
    : head === 'space' ? 'space:' + arg
    : head === 'mensagens' && arg && arg !== 'nova' && arg !== 'criar-sala' ? 'dm:' + arg
    : head === 'mensagens' && !arg ? 'chatlist'
    : !head ? 'feed' : '';
  if (key === pollKey) return;
  pollKey = key;
  clearInterval(pollTimer);
  if (!key) return; // fundo: audio segue no syncSpaceBackground
  if (head !== 'space' && !activeSpace()) stopSpaceAudio();
  pollTimer = setInterval(async () => {
    try {
      if (key.startsWith('sala:')) await ensureRoom(arg, true);
      else if (key.startsWith('space:')) {
        const sigOf = (x) => x ? [x.chatMessages?.length, x.participants?.length,
          x.status, x.reactions?.length, x.sharedPosts?.length,
          x.anonymousCount || 0,
          (x.participants || []).map(q => (q.userId || q.id) + q.role + (q.handRaised ? 'h' : '')).join(',')
          ].join('|') : '';
        const before = sigOf(S.spaces.find(x => x.id === arg));
        await loadState();
        const sp = S.spaces.find(x => x.id === arg);
        const after = sigOf(sp);
        if (before !== after) render({ keepScroll: true });
        pollSpaceAudio(arg);
      } else if (key === 'chatlist') {
        await pollTyping();
      } else if (key.startsWith('dm:')) {
        await pollTyping([arg]);
        const n = S.conversations.find(c => c.id === arg)?.messages?.length || 0;
        await loadState();
        if ((S.conversations.find(c => c.id === arg)?.messages?.length || 0) !== n)
          render({ keepScroll: true });
      } else if (key === 'feed') {
        const known = new Set(S.posts.map(p => p.id));
        const { data } = await api('/api/state');
        const freshPosts = (data.posts || []).filter(p => !p.replyToId && !known.has(p.id));
        if (freshPosts.length && freshPosts.length !== S.newPosts) {
          S.newPosts = freshPosts.length;
          S.newPostAuthors = [...new Set(freshPosts.map(p => p.authorId))];
          render({ keepScroll: true });
        }
      }
    } catch {}
  }, key === 'feed' ? 30000 : key === 'chatlist' ? 5000 : 4000);
}

// ---------- áudio do Space (chunks reais do Worker) ----------
let spaceAudio = null;
function stopSpaceAudio() {
  if (!spaceAudio) return;
  try { spaceAudio.recorder?.stop(); } catch {}
  spaceAudio.stream?.getTracks().forEach(t => t.stop());
  spaceAudio = null;
}
async function toggleSpaceMic(spaceId, btn) {
  const sp = S.spaces.find(x => x.id === spaceId);
  const role = spaceRole(sp, S.me?.id);
  if (!['host', 'cohost', 'speaker'].includes(role)) { toast('Peça a palavra ao anfitrião para falar.'); return; }
  if (spaceAudio?.spaceId === spaceId) {
    const muted = !spaceAudio.muted;
    spaceAudio.muted = muted;
    spaceAudio.stream?.getAudioTracks().forEach(t => { t.enabled = !muted; });
    btn.innerHTML = `${icon(muted ? 'micOff' : 'mic', 19)} ${muted ? 'Microfone mudo' : 'Microfone ligado'}`;
    return;
  }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const recorder = new MediaRecorder(stream);
    spaceAudio = { spaceId, stream, recorder, muted: false, after: 0, queue: [], playing: false };
    recorder.ondataavailable = async (e) => {
      if (!e.data?.size || spaceAudio?.muted) return;
      const buf = await e.data.arrayBuffer();
      let bin = ''; const bytes = new Uint8Array(buf);
      for (let i = 0; i < bytes.length; i += 8192) bin += String.fromCharCode(...bytes.subarray(i, i + 8192));
      api(`/api/spaces/${encodeURIComponent(spaceId)}/audio`, { method: 'POST',
        body: { data: btoa(bin), mimeType: e.data.type || 'audio/webm', durationMs: 2000 } }).catch(() => {});
    };
    recorder.start(2000);
    btn.innerHTML = `${icon('mic', 19)} Microfone ligado`;
    toast('Você está falando no Space.');
  } catch { toast('Sem acesso ao microfone neste aparelho.'); }
}
async function pollSpaceAudio(spaceId) {
  if (!S.me) return;
  if (!spaceAudio || spaceAudio.spaceId !== spaceId)
    spaceAudio = { spaceId, after: 0, queue: [], playing: false, listenOnly: true };
  try {
    const { data } = await api(`/api/spaces/${encodeURIComponent(spaceId)}/audio?after=${spaceAudio.after}`);
    for (const c of data.chunks || []) {
      spaceAudio.after = Math.max(spaceAudio.after, c.seq);
      if (c.data) spaceAudio.queue.push(c);
    }
    if (data.latestSeq && !data.chunks?.length) spaceAudio.after = Math.max(spaceAudio.after, data.latestSeq);
    playSpaceQueue();
  } catch {}
}
function playSpaceQueue() {
  if (!spaceAudio || spaceAudio.playing || !spaceAudio.queue.length) return;
  const c = spaceAudio.queue.shift();
  spaceAudio.playing = true;
  try {
    const bin = atob(c.data); const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const url = URL.createObjectURL(new Blob([bytes], { type: c.mimeType || 'audio/webm' }));
    const audio = new Audio(url);
    audio.onended = audio.onerror = () => { URL.revokeObjectURL(url); if (spaceAudio) spaceAudio.playing = false; playSpaceQueue(); };
    audio.play().catch(() => { if (spaceAudio) spaceAudio.playing = false; });
  } catch { spaceAudio.playing = false; }
}

// ---------- Reunião (WebRTC via /api/call/signal) ----------
let call = null;
async function startCall(room, title) {
  if (!requireAuth()) return;
  closeOverlay();
  document.getElementById('overlay').innerHTML = `<div class="call-screen" role="dialog" aria-label="Reunião">
    <div class="call-head"><h2>${esc(title || 'Reunião')}</h2><p id="call-status">Entrando na reunião…</p></div>
    <div class="call-videos"><video class="remote" id="call-remote" autoplay playsinline webkit-playsinline></video>
      <video class="local" id="call-local" autoplay playsinline webkit-playsinline muted></video></div>
    <div class="call-controls">
      <button class="call-btn" id="call-mic" aria-label="Microfone">${icon('mic', 24)}</button>
      <button class="call-btn" id="call-cam" aria-label="Câmera">${icon('video', 24)}</button>
      <button class="call-btn hangup" id="call-hangup" aria-label="Sair">${icon('phone', 24)}</button>
    </div></div>`;
  document.body.style.overflow = 'hidden';
  const status = (t) => { const el = document.getElementById('call-status'); if (el) el.textContent = t; };
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: true });
    document.getElementById('call-local').srcObject = stream;
    call = { room, stream, peers: new Map(), after: 0, timer: 0 };
    const signal = (type, to, payload) => api('/api/call/signal',
      { method: 'POST', body: { room, type, to: to || '', payload: payload || {} } }).catch(() => {});
    call.signal = signal;
    const makePeer = (peerId, initiator) => {
      if (call.peers.has(peerId)) return call.peers.get(peerId);
      const pc = new RTCPeerConnection({ iceServers: [{ urls: 'stun:stun.l.google.com:19302' }] });
      stream.getTracks().forEach(t => pc.addTrack(t, stream));
      pc.ontrack = (e) => {
        const remote = document.getElementById('call-remote');
        if (remote && e.streams[0]) { remote.srcObject = e.streams[0]; status('Na reunião'); }
      };
      pc.onicecandidate = (e) => { if (e.candidate) signal('ice', peerId, { candidate: e.candidate }); };
      call.peers.set(peerId, pc);
      if (initiator) pc.createOffer().then(async (offer) => {
        await pc.setLocalDescription(offer);
        signal('offer', peerId, { sdp: pc.localDescription });
      }).catch(() => {});
      return pc;
    };
    await signal('join', '', {});
    status('Aguardando a outra pessoa entrar…');
    call.timer = setInterval(async () => {
      if (!call) return;
      try {
        const { data } = await api(`/api/call/signal?room=${encodeURIComponent(room)}&after=${call.after}`);
        for (const item of data.items || []) {
          call.after = Math.max(call.after, item.seq);
          if (item.type === 'join') { status((item.fromName || 'Alguém') + ' entrou'); makePeer(item.from, true); }
          else if (item.type === 'offer') {
            const pc = makePeer(item.from, false);
            await pc.setRemoteDescription(item.payload.sdp);
            const answer = await pc.createAnswer();
            await pc.setLocalDescription(answer);
            signal('answer', item.from, { sdp: pc.localDescription });
          } else if (item.type === 'answer') {
            await call.peers.get(item.from)?.setRemoteDescription(item.payload.sdp).catch(() => {});
          } else if (item.type === 'ice') {
            await call.peers.get(item.from)?.addIceCandidate(item.payload.candidate).catch(() => {});
          } else if (item.type === 'leave') {
            call.peers.get(item.from)?.close(); call.peers.delete(item.from);
            status('A outra pessoa saiu da reunião.');
          }
        }
      } catch {}
    }, 1200);
    document.getElementById('call-mic').onclick = (e) => {
      const t = stream.getAudioTracks()[0]; if (!t) return;
      t.enabled = !t.enabled;
      e.currentTarget.classList.toggle('off', !t.enabled);
      e.currentTarget.innerHTML = icon(t.enabled ? 'mic' : 'micOff', 24);
    };
    document.getElementById('call-cam').onclick = (e) => {
      const t = stream.getVideoTracks()[0]; if (!t) return;
      t.enabled = !t.enabled;
      e.currentTarget.classList.toggle('off', !t.enabled);
      e.currentTarget.innerHTML = icon(t.enabled ? 'video' : 'videoOff', 24);
    };
    document.getElementById('call-hangup').onclick = endCall;
  } catch {
    status('Sem acesso à câmera/microfone neste aparelho.');
    const hang = document.getElementById('call-hangup');
    if (hang) hang.onclick = endCall;
  }
}
function endCall() {
  if (call) {
    call.signal?.('leave', '', {});
    clearInterval(call.timer);
    call.peers?.forEach(pc => pc.close());
    call.stream?.getTracks().forEach(t => t.stop());
    call = null;
  }
  closeOverlay();
}

// Curtir sem foguete (Ítalo 30/12): coração rosa simples, pop
// curto no clique, sem re-render. Nada de foguete/fogos.
// Haptic feedback (Italo 31/12): vibrate onde o aparelho deixa
// (Android/Chrome); iPhone Safari ignora sem quebrar nada.
function haptic(pattern = 10) {
  try { navigator.vibrate?.(pattern); } catch {}
}
function animateLike(btn) {
  if (!btn) return;
  btn.classList.remove('like-anim'); void btn.offsetWidth;
  btn.classList.add('like-anim');
  clearTimeout(btn._likeFxTimer);
  btn._likeFxTimer = setTimeout(() => btn.classList.remove('like-anim'), 480);
}
// Numero sobe (curtiu) ou desce (descurtiu) rolando, sem re-render.
function rollNum(span, from, to) {
  if (!span) return;
  const fromTxt = from ? fmt(from) : '';
  const toTxt = to ? fmt(to) : '';
  if (fromTxt === toTxt) { span.textContent = toTxt; return; }
  const up = to > from;
  span.style.minWidth = Math.max(fromTxt.length, toTxt.length, 1) + 'ch';
  span.innerHTML = `<span class="num-roll ${up ? 'down' : 'up'}">` +
    (up ? `<span>${esc(fromTxt || '0')}</span><span>${esc(toTxt)}</span>`
        : `<span>${esc(toTxt || '0')}</span><span>${esc(fromTxt)}</span>`) +
    '</span>';
  const roll = span.querySelector('.num-roll');
  requestAnimationFrame(() => requestAnimationFrame(() => {
    roll.classList.toggle('up', up);
    roll.classList.toggle('down', !up);
  }));
  clearTimeout(span._rollTimer);
  span._rollTimer = setTimeout(() => { span.textContent = toTxt; span.style.minWidth = ''; }, 380);
}
// Atualiza TODAS as copias do botao na tela (feed/detalhe/Curtos)
// no lugar: coracao, contador rolando. Sem render: a animacao de
// curtir nao falha mais por re-render no meio dela.
function syncInteractButtons(post, kind, fromCount) {
  const flag = { like: 'likedByMe', repost: 'repostedByMe',
    bookmark: 'bookmarkedByMe' }[kind];
  const count = { like: 'likesCount', repost: 'repostsCount',
    bookmark: 'bookmarksCount' }[kind];
  const cls = { like: 'liked', repost: 'reposted',
    bookmark: 'saved' }[kind];
  document.querySelectorAll(
    `[data-action="${kind}"][data-post="${CSS.escape(post.id)}"]`)
    .forEach(b => {
      b.classList.toggle(cls, !!post[flag]);
      rollNum(b.querySelector('span.num'), fromCount, post[count] || 0);
    });
}

// FAB publicar: toque abre o composer; apertar e segurar abre o menu
// com tudo que o composer faz (post, GIF, rascunhos, enquete, artigo,
// foto/vídeo, programar). Cada escolha abre o composer já naquilo.
function openComposeMenu() {
  const draft = (localStorage.getItem('scorp_clean_draft') || '').trim();
  const item = (choice, ic, label, sub) =>
    `<button class="sheet-item compose-menu-item" data-action="compose-choice" data-choice="${choice}">
       <span class="compose-menu-ic">${ic}</span>
       <span>${label}<span class="sub">${esc(sub)}</span></span></button>`;
  openSheet(
    item('post', icon('feather', 20), 'Post', 'Escrever um post') +
    item('gif', '<span class="gif-label">GIF</span>', 'GIF', 'Postar com um GIF') +
    item('rascunhos', icon('bookmark', 20), 'Rascunhos',
      draft ? 'Continuar: “' + draft.slice(0, 42) + (draft.length > 42 ? '…' : '') + '”'
            : 'Sem rascunho salvo neste aparelho') +
    item('enquete', icon('poll', 20), 'Enquete', 'Post com opções para votar') +
    item('artigo', icon('article', 20), 'Artigo', 'Texto longo com título') +
    item('midia', icon('image', 20), 'Foto ou vídeo', 'Da galeria — só vídeos curtos') +
    item('programar', icon('calendar', 20), 'Programar', 'Post sai no horário escolhido'),
    { head: 'Publicar' });
}
let fabTimer = 0, fabStart = null, suppressComposeClickAt = 0;
const fabOf = (e) => e.target.closest?.('[data-action="compose"]');
document.addEventListener('pointerdown', (e) => {
  const fab = fabOf(e);
  if (!fab || (e.pointerType === 'mouse' && e.button !== 0)) return;
  fabStart = { x: e.clientX, y: e.clientY };
  clearTimeout(fabTimer);
  fabTimer = setTimeout(() => {
    suppressComposeClickAt = Date.now();
    navigator.vibrate?.(10);
    openComposeMenu();
  }, 450);
});
const fabCancel = () => { clearTimeout(fabTimer); fabStart = null; };
document.addEventListener('pointermove', (e) => {
  if (fabStart && Math.hypot(e.clientX - fabStart.x, e.clientY - fabStart.y) > 12) fabCancel();
});
document.addEventListener('pointerup', fabCancel);
document.addEventListener('pointercancel', fabCancel);
document.addEventListener('contextmenu', (e) => {
  if (!fabOf(e)) return;
  e.preventDefault(); // segurar não abre menu do aparelho/navegador
  fabCancel();
  if (!overlayOpen()) { suppressComposeClickAt = Date.now(); openComposeMenu(); }
});


// ---------- Convidar: Premium gratis mutuo (modal linha pontilhada) ----------
// Todo usuario tem codigo de 6 digitos (servidor). Um ativa o codigo
// do outro, o outro ativa o dele: perfis aparecem e os dois ganham
// 30 dias. Modal tipo bilhete: codigo em caixa tracejada, linha
// pontilhada separando, passos ligados por linha pontilhada.
function invitePersonRow(item) {
  const u = item.profile || {};
  const st = item.completedAt ? '<span class="st done">Vocês ganharam Premium</span>'
    : item.iActivated && !item.theyActivated
      ? '<span class="st">Você ativou · falta ela ativar o seu</span>'
      : '<span class="st">Ela ativou o seu · ative o código dela</span>';
  return `<div class="invite-person">${avatar(u, 'avatar-32')}
    <div class="grow"><a href="#/perfil/${esc(u.username || '')}"><b>${nameHtml(u)}</b></a>
    <div class="muted small">@${esc(u.username || '')}</div></div>${st}</div>`;
}
async function openInviteModal() {
  if (!requireAuth()) return;
  openModal(`<h2>${icon('gift', 24)} Convidar</h2>
    <p class="invite-sub">Carregando seu código…</p>`, 'invite-modal');
  let d;
  try { ({ data: d } = await api('/api/premium/invite')); }
  catch (e) { toast(e.message); closeOverlay(); return; }
  const people = [...(d.pending || []), ...(d.completed || [])];
  openModal(`
    <h2>${icon('gift', 24)} Convidar e ganhar Premium</h2>
    <p class="invite-sub">De graça, os dois juntos: um ativa o código do
      outro e vocês ganham <b>${d.rewardDays || 30} dias de Premium</b>.</p>
    <div class="invite-ticket">
      <div class="lbl">Seu código</div>
      <div class="invite-code" id="invite-my-code">${esc(d.code || '------')}</div>
      <div class="muted small">@${esc(S.me.username)} · passe pra outra pessoa ativar</div>
    </div>
    <div class="invite-actions">
      <button class="btn btn-outline" data-action="invite-copy">${icon('link', 17)} Copiar código</button>
      <button class="btn btn-primary" data-action="invite-share">${icon('share', 17)} Compartilhar</button>
    </div>
    <hr class="invite-dotted">
    <div class="invite-steps">
      <div class="invite-step"><span class="n">1</span>
        <p><b>Você ativa o código dela</b> aqui embaixo.</p></div>
      <div class="invite-step"><span class="n">2</span>
        <p><b>Ela ativa o seu código</b> ${esc(d.code || '')} na conta dela.</p></div>
      <div class="invite-step"><span class="n">3</span>
        <p><b>Os perfis aparecem aqui</b> e os dois ganham Premium.</p></div>
    </div>
    <hr class="invite-dotted">
    <form class="invite-form" id="invite-form">
      <input id="invite-input" inputmode="numeric" autocomplete="one-time-code"
        maxlength="6" placeholder="000000" aria-label="Código de 6 dígitos da outra pessoa">
      <button class="btn btn-primary" type="submit">Ativar</button>
    </form>
    <div class="form-error" id="invite-error" style="padding:8px 0 0"></div>
    ${people.length ? `<hr class="invite-dotted"><div class="invite-people">
      <h3>Seus convites</h3>${people.map(invitePersonRow).join('')}</div>` : ''}
    ${d.premium ? `<p class="muted small" style="margin-top:14px">Premium ativo nesta conta${d.premiumExpiresAt ? ' até ' + new Date(d.premiumExpiresAt).toLocaleDateString('pt-BR') : ''}. Convite com pessoa nova renova +${d.rewardDays || 30} dias.</p>` : ''}
    <button class="btn btn-outline btn-block" data-action="close-overlay">Fechar</button>
  `, 'invite-modal');
  const input = document.getElementById('invite-input');
  input?.addEventListener('input', () => {
    input.value = input.value.replace(/\D/g, '').slice(0, 6);
  });
  document.getElementById('invite-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const errEl = document.getElementById('invite-error');
    const code = input.value.trim();
    if (!/^\d{6}$/.test(code)) {
      if (errEl) errEl.textContent = 'Digite o código de 6 dígitos da outra pessoa.';
      return;
    }
    try {
      const { data } = await api('/api/premium/invite/activate',
        { method: 'POST', body: { code } });
      if (data.user) S.me = data.user;
      toast(data.message || 'Código ativado.');
      await loadState().catch(() => {});
      openInviteModal(); // perfis/status atualizados no modal
    } catch (e2) { if (errEl) errEl.textContent = e2.message; }
  });
}

// ---------- Space: folhas (video 185s itens 3,6,7,8) ----------
const spaceUrl = (id) => 'https://scorpx.pages.dev/#/space/' + id;
const spaceById = (id) => S.spaces.find(x => x.id === id);
const spacePeople = (sp) => (sp.participants || [])
  .filter(p => !p.anonymous || (p.userId || p.id) === S.me?.id)
  .map(p => ({ p, u: userById(p.userId || p.id) ||
    { id: p.userId || p.id, name: p.name || 'Scorp', username: p.username || 's', avatar: p.avatar },
    role: (p.userId || p.id) === sp.hostId ? 'host' : (p.role || 'listener') }));
async function syncSpace(sp, mutate) {
  const next = JSON.parse(JSON.stringify(sp));
  next.participants = next.participants || [];
  mutate(next);
  await api('/api/sync', { method: 'POST', body: { spaces: [next] } });
  await loadState();
  return spaceById(sp.id);
}
// Pagina Posts da Sala (botao roxo, Italo 30/12): posts
// compartilhados ficam aqui; enviar post (escolher ou colar link
// no chat) e chat de quem fala, tudo numa folha so.
function spacePostsSheet(sp) {
  if (!sp) return;
  const role = spaceRole(sp, S.me?.id);
  const canSpeak = ['host', 'cohost', 'speaker'].includes(role);
  const chat = sp.chatMessages || [];
  const shared = (sp.sharedPosts || []).map(x => {
    const post = postById(x.postId); if (!post) return '';
    const sharer = userById(x.userId);
    return `<div class="space-post-item">
      <div class="space-post-by">${sharer ? avatar(sharer, 'avatar-20') : ''}
        <span>Enviado por <b>${esc(sharer?.name || 'alguém')}</b></span></div>
      ${postHtml(post)}</div>`;
  }).join('');
  openSheet(`<div class="space-posts-page">
    ${role ? `<button type="button" class="btn btn-primary btn-block space-send-post"
      data-action="space-share-post-open" data-space="${esc(sp.id)}">${icon('compose', 18)} Enviar post</button>` : ''}
    <h3 class="sheet-sub">Posts compartilhados</h3>
    <div class="space-posts-list">${shared ||
      '<p class="muted" style="padding:0 16px">Nenhum post compartilhado ainda. Toque em Enviar post.</p>'}</div>
    <h3 class="sheet-sub">Chat da Sala</h3>
    <div class="chat" id="space-chat">
      ${chat.length ? chat.map(m => `<div class="bubble ${(m.userId || m.authorId) === S.me?.id ? 'me' : ''}">
        <b>${esc(m.authorName || '')}</b><div>${esc(m.text || m.content || '')}</div></div>`).join('')
        : '<p class="muted" style="padding:0 16px">Sem mensagens no chat ainda.</p>'}
    </div>
    ${canSpeak ? `<form class="reply-bar in-sheet" id="space-chat-form" data-space="${esc(sp.id)}">
        <input id="space-chat-input" placeholder="Mensagem ou link de um post" autocomplete="off" maxlength="500">
        <button class="btn btn-primary btn-sm" type="submit" aria-label="Enviar">${icon('send', 16)}</button></form>`
      : role ? '<p class="legal">Quem está falando posta no chat. Você pode enviar posts pelo botão acima.</p>'
      : '<p class="legal">Entre na Sala para enviar posts.</p>'}
  </div>`, { head: 'Posts' });
  const chatEl = document.getElementById('space-chat');
  if (chatEl) chatEl.scrollTop = chatEl.scrollHeight;
}
function spacePreviewSheet(sp) {
  if (!sp) return;
  const live = spaceLive(sp);
  const people = spacePeople(sp);
  const speakers = people.filter(x => ['host', 'cohost', 'speaker'].includes(x.role));
  const listeners = Math.max(0, (sp.participants || []).length +
    (sp.anonymousCount || 0) - speakers.length);
  const role = spaceRole(sp, S.me?.id);
  openSheet(`<div class="space-preview">
    <div class="space-preview-top">
      <button class="icon-btn" data-action="space-share" data-space="${esc(sp.id)}" aria-label="Compartilhar">${icon('share', 20)}</button>
      <span class="spacer"></span>
      <button class="icon-btn" data-action="space-preview-menu" data-space="${esc(sp.id)}" aria-label="Mais opções">${icon('dots', 20)}</button>
      <button class="icon-btn" data-action="close-overlay" aria-label="Fechar">${icon('x', 20)}</button>
    </div>
    <div class="space-live-small center">${live
      ? `Ao vivo · <span class="num">${fmt((sp.participants || []).length + (sp.anonymousCount || 0))}</span> ouvindo`
      : 'Space encerrado'}</div>
    <h2 class="space-preview-title">${esc(sp.title || 'Space')}</h2>
    <div class="space-preview-people">
      ${speakers.slice(0, 6).map(({ u, role: r }) => `<div class="space-preview-person">
        ${avatar(u, 'avatar-space')}
        <div class="space-person-name">${esc(u.name)}</div>
        <div class="muted small">${r === 'host' ? 'Host' : 'Orador'}</div></div>`).join('')}
    </div>
    ${listeners ? `<button type="button" class="space-more-pill" data-action="space-listeners" data-space="${esc(sp.id)}">
      mais <span class="num">${fmt(listeners)}</span> ouvinte${listeners > 1 ? 's' : ''}</button>` : ''}
    ${live ? (role
      ? `<a class="btn btn-primary btn-block" href="#/space/${esc(sp.id)}">Voltar ao Space</a>`
      : S.me
        ? `<button class="btn btn-primary btn-block" data-action="space-join" data-space="${esc(sp.id)}">Comece a ouvir</button>
           <button type="button" class="space-anon-link" data-action="space-join-anon" data-space="${esc(sp.id)}">Ouvir anonimamente</button>`
        : `<a class="btn btn-primary btn-block" href="#/entrar">Entrar para ouvir</a>`)
      : `<a class="btn btn-outline btn-block" href="#/space/${esc(sp.id)}">Ver Space encerrado</a>`}
  </div>`);
}
function spaceShareSheet(sp) {
  if (!sp) return;
  const url = spaceUrl(sp.id);
  const people = S.me ? S.users.filter(u => u.id !== S.me.id).slice(0, 8) : [];
  openSheet(`
    <button class="sheet-item" data-action="space-post-this" data-space="${esc(sp.id)}">${icon('compose', 20)} Postar isso</button>
    ${people.length ? `<div class="share-search">${icon('search', 18)}<input id="share-search" placeholder="Enviar via Bate-papo" autocomplete="off"></div>
    <div id="share-people">${people.map(u => `<button class="sheet-item" data-action="share-dm" data-user="${esc(u.id)}" data-url="${esc(url)}" data-name="${esc((u.name + ' ' + u.username).toLowerCase())}">${avatar(u)}<span>${esc(u.name)}<span class="sub">@${esc(u.username)}</span></span></button>`).join('')}</div>` : ''}
    <button class="sheet-item" data-action="share-copy" data-url="${esc(url)}">${icon('link', 20)} Copiar link</button>
    <button class="sheet-item" data-action="share-native" data-url="${esc(url)}" data-text="${esc(sp.title || 'Space na Scorp')}">${icon('share', 20)} Compartilhar via…</button>
  `, { head: 'Compartilhar Space', centerHead: true });
}
function spaceWelcomeSheet() {
  const avs = S.users.slice(0, 4);
  openSheet(`<div class="space-welcome">
    <div class="welcome-avs">${avs.map(u => avatar(u, 'avatar-space')).join('') ||
      `<span class="avatar-fallback avatar-space">${icon('radio', 26)}</span>`}</div>
    <h2>Bem-vindo ao Espaços</h2>
    <p class="muted center">Onde acontecem conversas de áudio ao vivo</p>
    <div class="welcome-item">${icon('globe', 22)}<div><b>Spaces públicos são abertos</b>
      <span class="sub-line">Qualquer pessoa pode entrar e ouvir. Quem você bloqueou não entra nos seus Spaces.</span></div></div>
    <div class="welcome-item">${icon('mic', 22)}<div><b>Até 10 oradores</b>
      <span class="sub-line">Você pode adicionar até 10 oradores além de você, o anfitrião.</span></div></div>
    <div class="welcome-item">${icon('shield', 22)}<div><b>Seu Espaço, suas regras</b>
      <span class="sub-line">O anfitrião controla quem fala, quem volta a ouvinte e pode encerrar quando quiser.</span></div></div>
    <p class="legal">O chat e os posts compartilhados ficam no Space enquanto ele existir. Áudio ao vivo não vira gravação pública automática.</p>
    <button class="btn btn-primary btn-block" data-action="space-welcome-ok">Entendi</button>
  </div>`);
}
async function reportThing(body, label) {
  if (!requireAuth()) return;
  closeOverlay();
  await api('/api/sync', { method: 'POST', body: { reports: [{
    id: 'r_' + Date.now().toString(36), reporterId: S.me.id,
    reason: 'denuncia-pelo-app', createdAt: new Date().toISOString(), ...body }] } });
  toast(label + ' denunciado. Obrigado.');
}
// ---------- digitando (item 12): efemero, so tela aberta ----------
const typingOriginal = new Map();
async function pollTyping(onlyIds = null) {
  if (!S.me) return;
  const slots = [...document.querySelectorAll('[data-typing-slot]')]
    .filter(el => el.dataset.typingSlot &&
      (!onlyIds || onlyIds.includes(el.dataset.typingSlot)));
  if (!slots.length) return;
  const ids = [...new Set(slots.map(el => el.dataset.typingSlot))].slice(0, 100);
  try {
    const { data } = await api('/api/typing?ids=' + ids.map(encodeURIComponent).join(','));
    for (const el of slots) {
      const id = el.dataset.typingSlot;
      if (!typingOriginal.has(el)) typingOriginal.set(el, el.innerHTML);
      const who = data.typing?.[id];
      if (who?.length) {
        el.innerHTML = `<span class="typing-text">${esc(who[0].name)} está digitando…</span>`;
        el.hidden = false;
      } else {
        el.innerHTML = typingOriginal.get(el) || '';
        if (el.classList.contains('typing-line')) el.hidden = true;
      }
    }
  } catch {}
}
let typingSentAt = 0;
function sendTyping(id) {
  if (!id || !S.me || Date.now() - typingSentAt < 3000) return;
  typingSentAt = Date.now();
  api('/api/typing', { method: 'POST', body: { id } }).catch(() => {});
}
// ---------- mensagem de voz (item 13) ----------
let voiceRec = null;
async function toggleVoiceRecord(btn) {
  if (voiceRec) { voiceRec.stop(); return; }
  if (!requireAuth()) return;
  let stream;
  try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); }
  catch { toast('Sem acesso ao microfone neste aparelho.'); return; }
  const recorder = new MediaRecorder(stream);
  const chunks = []; const started = Date.now();
  btn.classList.add('recording'); btn.innerHTML = icon('pauseFill', 20);
  toast('Gravando… toque de novo para enviar.');
  recorder.ondataavailable = (e) => { if (e.data?.size) chunks.push(e.data); };
  recorder.onstop = async () => {
    voiceRec = null;
    stream.getTracks().forEach(t => t.stop());
    btn.classList.remove('recording'); btn.innerHTML = icon('mic', 20);
    const durationSec = Math.max(1, Math.round((Date.now() - started) / 1000));
    const blob = new Blob(chunks, { type: recorder.mimeType || 'audio/webm' });
    if (!blob.size) return;
    const file = new File([blob], 'voz.webm', { type: blob.type });
    try {
      const url = await uploadFile(file);
      const pathOnly = url.replace(/^https?:\/\/[^/]+/, '');
      if (btn.dataset.room) {
        await api(`/api/rooms/${encodeURIComponent(btn.dataset.room)}/messages`,
          { method: 'POST', body: { kind: 'audio', text: '',
            attachmentUrl: pathOnly, attachmentName: 'Mensagem de voz',
            durationSec } });
        await ensureRoom(btn.dataset.room, true);
      } else if (btn.dataset.conv) {
        const conv = S.conversations.find(c => c.id === btn.dataset.conv);
        if (!conv) throw new Error('Conversa não encontrada.');
        const msg = { id: 'm_' + Date.now().toString(36), senderId: S.me.id,
          text: '', kind: 'audio',
          attachment: { url, name: 'Mensagem de voz', durationSec },
          createdAt: new Date().toISOString() };
        await api('/api/sync', { method: 'POST', body: {
          conversations: [{ ...conv, messages: [...(conv.messages || []), msg] }] } });
        await loadState();
      }
      render({ keepScroll: true });
      window.scrollTo(0, document.body.scrollHeight);
      toast('Mensagem de voz enviada.');
    } catch (e) { toast(e.message || 'Não deu para enviar o áudio.'); }
  };
  voiceRec = recorder;
  recorder.start();
}

// ---------- composer do Bate-papo: + abre Reunião/Emoji/GIF/Carregar --
// Vídeo do Ítalo frame a frame: menu de vidro bem arredondado acima
// do composer (Reunião no topo, como no vídeo), emoji com busca
// pílula + "Emoticons e pessoas", GIF busca pílula + grade 3 colunas
// com skeleton e tocar envia na hora. Um painel só, nunca overlay.
const CHAT_EMOJIS = ['😀','😁','😂','🤣','😊','😍','😘','😎','🤩','🥳','😴','🤔','🙄','😬','😱','😭',
  '😡','🥺','🙏','👏','👍','👎','👌','✌️','🤞','🫶','❤️','🔥','✨','🎉','👀','💯',
  '⚽','🎮','🎵','🍕','☕','🚀','🌙','⭐','💡','📌','✅','❌','⚠️','💬','📸','🎁',
  '🏆','💪','🤝','😅','😇','🙃','😉','🥰','😋','🤯','🥱','🫡'];
const EMOJI_KEYS = { '😂':'risada rindo', '🤣':'risada', '😍':'amor apaixonado',
  '❤️':'coracao amor', '🔥':'fogo', '🎉':'festa parabens', '👍':'joinha bom',
  '👎':'ruim', '🙏':'por favor obrigado', '👏':'palmas', '😭':'choro triste',
  '😡':'raiva bravo', '😎':'oculos legal', '🥳':'festa aniversario',
  '⚽':'futebol bola', '🎮':'jogo game', '🎵':'musica', '🍕':'pizza comida',
  '☕':'cafe', '🚀':'foguete', '🌙':'lua noite', '⭐':'estrela', '💯':'cem',
  '👀':'olhos olhando', '😴':'sono dormindo', '🤔':'pensando duvida' };
let panelCtx = null, gifReq = 0, gifTimer = 0;
function closeComposerPanel() {
  document.getElementById('composer-panel')?.remove();
  panelCtx = null;
  document.querySelectorAll('.composer-plus')
    .forEach(b => b.setAttribute('aria-expanded', 'false'));
}
const validGifUrl = (u) =>
  /^(https:\/\/|\/api\/|http:\/\/(127\.0\.0\.1|localhost)(:\d+)?\/)/.test(String(u || ''));
function openComposerPanel(ctx, mode = 'menu') {
  panelCtx = ctx;
  document.querySelectorAll('.composer-plus').forEach(b =>
    b.setAttribute('aria-expanded', b.dataset.kind === ctx.kind ? 'true' : 'false'));
  let el = document.getElementById('composer-panel');
  if (!el) {
    el = document.createElement('div');
    el.id = 'composer-panel'; el.className = 'composer-panel';
    app.appendChild(el);
  }
  const closeBtn = `<button type="button" class="icon-btn" data-action="composer-panel-close" aria-label="Fechar">${icon('x', 18)}</button>`;
  if (mode === 'emoji') {
    el.innerHTML = `<div class="composer-panel-card" role="dialog" aria-label="Emoji">
      <div class="gif-search-row"><div class="gif-search">${icon('search', 18)}
        <input id="emoji-search" type="search" placeholder="Buscar" autocomplete="off"></div>${closeBtn}</div>
      <div class="emoji-label">Emoticons e pessoas</div>
      <div class="emoji-grid">${CHAT_EMOJIS.map(e =>
        `<button type="button" data-action="emoji-insert" data-emoji="${e}"
          data-keys="${esc(EMOJI_KEYS[e] || '')}" aria-label="Inserir ${e}">${e}</button>`).join('')}</div></div>`;
  } else if (mode === 'gif') {
    el.innerHTML = `<div class="composer-panel-card" role="dialog" aria-label="GIF">
      <div class="gif-search-row"><div class="gif-search">${icon('search', 18)}
        <input id="gif-search" type="search" placeholder="Buscar GIFs..." autocomplete="off"></div>${closeBtn}</div>
      <div class="gif-grid" id="gif-grid" aria-live="polite"></div></div>`;
    loadGifs('');
  } else {
    const item = (m, ic, label) => `<button type="button" class="composer-menu-item"
      data-action="composer-menu" data-mode="${m}" role="menuitem">
      <span class="composer-menu-ic">${ic}</span><span>${label}</span></button>`;
    el.innerHTML = `<div class="composer-panel-card composer-menu" role="menu">
      ${ctx.convId || ctx.roomId ? item('call', icon('calendar', 20), 'Reunião') : ''}
      ${item('emoji', icon('smile', 20), 'Emoji')}
      ${item('gif', icon('image', 20), 'GIF')}
      ${item('upload', icon('link', 20), 'Carregar')}
      ${ctx.kind === 'room' ? item('poll', icon('poll', 20), 'Enquete') : ''}
    </div>`;
  }
}
async function loadGifs(q) {
  const grid = document.getElementById('gif-grid');
  if (!grid) return;
  const req = ++gifReq;
  grid.innerHTML = '<span class="gif-skel" aria-hidden="true"></span>'.repeat(9);
  try {
    const { data } = await api('/api/gifs?q=' + encodeURIComponent(q) + '&limit=30');
    if (req !== gifReq || !document.getElementById('gif-grid')) return;
    const items = (Array.isArray(data.items) ? data.items : [])
      .filter(g => g && validGifUrl(g.url));
    grid.innerHTML = items.length ? items.map(g =>
      `<button type="button" class="gif-tile" data-action="gif-send" data-url="${esc(g.url)}"
        aria-label="Enviar GIF ${esc(g.title || '')}">
        <img src="${esc(mediaUrl(g.preview || g.url))}" alt="${esc(g.title || 'GIF')}" loading="lazy"
          onerror="this.closest('.gif-tile')?.remove()"></button>`).join('')
      : '<div class="gif-empty">Nenhum GIF encontrado.</div>';
  } catch {
    if (req !== gifReq) return;
    const g2 = document.getElementById('gif-grid');
    if (g2) g2.innerHTML = `<div class="gif-empty">Não deu para carregar os GIFs.<br>
      <button type="button" class="btn btn-outline btn-sm" data-action="gif-retry">Tentar de novo</button></div>`;
  }
}
async function sendChatGif(url, tile) {
  if (!requireAuth() || !panelCtx || !validGifUrl(url)) return;
  if (tile) {
    if (tile.disabled) return;
    tile.disabled = true; tile.classList.add('sending');
  }
  const ctx = panelCtx;
  try {
    if (ctx.kind === 'room') {
      await api(`/api/rooms/${encodeURIComponent(ctx.roomId)}/messages`,
        { method: 'POST', body: { kind: 'gif', imageUrl: url, text: '' } });
      closeComposerPanel();
      await ensureRoom(ctx.roomId, true);
      render({ keepScroll: true });
    } else {
      let conv = S.conversations.find(c => c.id === ctx.convId) ||
        S.conversations.find(c => (c.participantIds || []).includes(ctx.otherId) &&
          (c.participantIds || []).includes(S.me.id));
      if (!conv) conv = {
        id: 'c_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
        participantIds: [S.me.id, ctx.otherId], messages: [],
        createdAt: new Date().toISOString(),
      };
      const msg = {
        id: 'm_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
        senderId: S.me.id, text: '', kind: 'gif', imageUrl: url,
        createdAt: new Date().toISOString(),
      };
      await api('/api/sync', { method: 'POST', body: {
        conversations: [{ ...conv, messages: [...(conv.messages || []), msg] }] } });
      closeComposerPanel();
      await loadState();
      if (parseRoute().parts[1] !== conv.id) location.hash = '#/mensagens/' + conv.id;
      else render({ keepScroll: true });
    }
    window.scrollTo(0, document.body.scrollHeight);
    setTimeout(() => window.scrollTo(0, document.body.scrollHeight), 350);
  } catch (e) {
    if (tile) { tile.disabled = false; tile.classList.remove('sending'); }
    toast(e.message || 'Não deu para enviar o GIF.');
  }
}
function insertEmoji(emoji) {
  const input = document.getElementById(
    panelCtx?.kind === 'room' ? 'room-input' : 'chat-input');
  if (!input) return;
  const start = input.selectionStart ?? input.value.length;
  const end = input.selectionEnd ?? start;
  const next = input.value.slice(0, start) + emoji + input.value.slice(end);
  if (input.maxLength > 0 && next.length > input.maxLength) return;
  input.value = next;
  const pos = start + emoji.length;
  try { input.setSelectionRange(pos, pos); } catch {}
  input.dispatchEvent(new Event('input', { bubbles: true }));
}

// ---------- ações globais (delegação única) ----------
document.addEventListener('click', async (e) => {
  const stopEl = e.target.closest('[data-stop]');
  const el = e.target.closest('[data-action]');
  if (stopEl && (!el || stopEl.contains(el) && el === stopEl)) return;
  // Painel do composer fecha tocando fora (um só, sem empilhar).
  if (document.getElementById('composer-panel') &&
      !e.target.closest('#composer-panel') &&
      !e.target.closest('[data-action="composer-plus"]'))
    closeComposerPanel();
  if (!el) return;
  const a = el.dataset.action;
  const post = el.dataset.post ? postById(el.dataset.post) : null;
  // Haptic em varias acoes (curtir tem o seu, mais forte, abaixo).
  const HAPTICS = { repost: 12, bookmark: 8, share: 6, reply: 6,
    replies: 6, 'follow-toggle': [10, 40, 10], compose: 8, 'short-play': 6,
    'short-mute': 6, 'dm-msg-menu': 8, 'dm-conv-menu': 8,
    'post-menu': 8, 'short-menu': 8, 'delete-post': [18, 40, 18],
    'dm-msg-delete': [18, 40, 18], 'dm-conv-delete': [18, 40, 18] };
  if (HAPTICS[a]) haptic(HAPTICS[a]);
  try {
    switch (a) {
      case 'nav': location.hash = el.dataset.route; break;
      case 'media-thumb': {
        e.preventDefault(); e.stopPropagation();
        const box = el.closest('[data-carousel]');
        const track = box?.querySelector('[data-carousel-track]');
        const idx = Number(el.dataset.idx) || 0;
        if (track) track.scrollTo({ left: idx * track.clientWidth, behavior: 'smooth' });
        break; }
      case 'search-clear-recents': {
        try { localStorage.removeItem('scorp_recent_searches'); } catch {}
        const panel = document.getElementById('search-suggest');
        if (panel) panel.innerHTML = searchSuggestHtml(
          document.getElementById('search-input')?.value || '');
        break; }
      case 'fc-open': floatChat.open = true; syncFloatChat(parseRoute().parts[0]); break;
      case 'fc-min': floatChat.open = false; syncFloatChat(parseRoute().parts[0]); break;
      case 'fc-close': floatChat.convId = ''; floatChat.otherId = ''; floatChat.open = false;
        syncFloatChat(parseRoute().parts[0]); break;
      case 'fc-back': floatChat.convId = ''; floatChat.otherId = ''; floatChat.nova = false;
        syncFloatChat(parseRoute().parts[0]); break;
      case 'fc-nova': floatChat.open = true; floatChat.convId = ''; floatChat.otherId = '';
        floatChat.nova = true; syncFloatChat(parseRoute().parts[0]); break;
      case 'fc-conv': floatChat.open = true; floatChat.nova = false;
        floatChat.convId = el.dataset.conv || ''; floatChat.otherId = el.dataset.other || '';
        syncFloatChat(parseRoute().parts[0]);
        document.getElementById('fc-input')?.focus(); break;
      case 'compose':
        if (Date.now() - suppressComposeClickAt < 800) break; // soltou do segurar
        if (requireAuth()) location.hash = '#/postar'; break;
      case 'compose-choice': {
        suppressComposeClickAt = 0;
        closeOverlay();
        if (!requireAuth()) break;
        location.hash = {
          post: '#/postar', gif: '#/postar?abrir=gif',
          rascunhos: '#/postar?abrir=rascunhos', enquete: '#/postar?abrir=enquete',
          artigo: '#/postar?artigo=1', midia: '#/postar?abrir=midia',
          programar: '#/postar?abrir=programar',
        }[el.dataset.choice] || '#/postar';
        break; }
      case 'back': if (history.length > 1) history.back(); else location.hash = '#/'; break;
      case 'drawer': openDrawer(drawerHtml()); break;
      case 'accounts-open': openAccountsSheet(); break;
      case 'dm-pw-forgot': {
        const f = document.getElementById('dm-password-reset');
        if (f) { f.hidden = !f.hidden; if (!f.hidden)
          document.getElementById('dm-reset-account')?.focus(); }
        break; }
      case 'account-add': closeOverlay(); location.hash='#/entrar'+(el.dataset.mode==='criar'?'?modo=criar':''); break;
      case 'account-switch': {
        const acc=savedAccounts().find(a=>a.user.id===el.dataset.user);
        if(!acc||acc.user.id===S.me?.id){closeOverlay();break;}
        if(S.me) rememberAccount(S.me,getToken());
        setToken(acc.token); S.me=acc.user; closeOverlay();
        await refresh().catch(()=>{});
        if(!S.me){forgetAccount(acc.user.id);toast('Essa sessão expirou. Entre de novo.');location.hash='#/entrar';}
        else {rememberAccount(S.me,getToken());toast('Agora você é @'+S.me.username+'.');location.hash='#/';}
        render(); break; }
      case 'menu-more': {
        const wrap = el.closest('.menu-more-wrap');
        const items = wrap?.querySelector('.menu-more-items');
        if (!wrap || !items) break;
        const open = items.hidden;
        items.hidden = !open;
        wrap.classList.toggle('open', open);
        el.setAttribute('aria-expanded', String(open));
        el.setAttribute('aria-label', open ? 'Ver menos' : 'Ver mais');
        const label = el.querySelector('.menu-more-label');
        if (label) label.textContent = open ? 'Ver menos' : 'Ver mais';
        break; }
      case 'invite-open': closeOverlay(); openInviteModal(); break;
      case 'invite-copy': {
        const code = document.getElementById('invite-my-code')?.textContent.trim();
        if (code) { await navigator.clipboard.writeText(code).catch(() => {}); toast('Código copiado: ' + code); }
        break; }
      case 'invite-share': {
        const code = document.getElementById('invite-my-code')?.textContent.trim();
        const text = 'Ativa meu código ' + code + ' na Scorp e eu ativo o seu: a gente ganha 30 dias de Premium de graça. ' +
          location.origin + location.pathname;
        if (navigator.share) await navigator.share({ text }).catch(() => {});
        else { await navigator.clipboard.writeText(text).catch(() => {}); toast('Convite copiado.'); }
        break; }
      case 'welcome-close': pendingWelcomeUser = null; closeOverlay(); break;
      case 'close-overlay': suppressComposeClickAt = 0; pendingWelcomeUser = null; closeOverlay(); break;
      case 'scrim': if (e.target === el) { suppressComposeClickAt = 0; pendingWelcomeUser = null; closeOverlay(); } break;
      case 'feed-tab':
        S.feedTab = el.dataset.tab;
        localStorage.setItem('scorp_clean_feedtab', S.feedTab);
        if (S.feedTab === 'seguindo' && !S.me) { location.hash = '#/entrar'; break; }
        // Voltou pro Para você: entrega nova, outros vídeos.
        if (S.feedTab === 'para-voce') rotateDelivery();
        render({ keepScroll: true }); break;
      case 'open-post':
        if (e.target.closest('a,button,video,.vplayer')) break;
        if (post) recordInterest(post, 'open');
        location.hash = '#/post/' + el.dataset.post; break;
      case 'photo': e.stopPropagation(); if (post) recordInterest(post, 'open');
        location.hash = `#/foto/${el.dataset.post}/${el.dataset.idx || 0}`; break;
      case 'open-short': e.stopPropagation(); if (post) recordInterest(post, 'open');
        location.hash = '#/curtos/' + encodeURIComponent(el.dataset.post); break;
      case 'reply':
        if (!requireAuth()) break;
        location.hash = '#/postar?responder=' + encodeURIComponent(el.dataset.post); break;
      case 'replies': if (post) repliesSheet(post); break;
      case 'replies-sort': if (post) repliesSheet(post, el.dataset.sort); break;
      case 'repost-menu': e.stopPropagation(); if (post) repostMenu(post, el); break;
      case 'quote-post':
        if (!requireAuth()) break;
        closeOverlay(); location.hash = '#/postar?citar=' + encodeURIComponent(el.dataset.post); break;
      case 'lists-open': {
        const u = userById(el.dataset.user);
        if (u) listsSheet(u);
        break; }
      case 'list-toggle-member': {
        const ls = lists();
        const l = ls.find(x => x.id === el.dataset.list);
        const u = userById(el.dataset.user);
        if (!l || !u) break;
        const on = (l.memberIds || []).includes(u.id);
        l.memberIds = on ? l.memberIds.filter(id => id !== u.id)
          : [...(l.memberIds || []), u.id];
        saveLists(ls);
        toast(on ? `@${u.username} saiu da lista ${l.name}.` : `@${u.username} entrou na lista ${l.name}.`);
        if (el.dataset.stay) render({ keepScroll: true }); else listsSheet(u);
        break; }
      case 'list-delete': {
        const l = lists().find(x => x.id === el.dataset.list);
        if (!l) break;
        confirmModal({ title: `Excluir a lista ${l.name}?`,
          body: 'Ela sai deste aparelho. As pessoas não são avisadas.',
          actionLabel: 'Excluir lista', danger: true,
          onConfirm: async () => {
            saveLists(lists().filter(x => x.id !== l.id));
            toast('Lista excluída.'); location.hash = '#/listas';
          } });
        break; }
      case 'not-interested': {
        if (!post) break;
        setHiddenPost(post.id, true);
        closeOverlay(); render({ keepScroll: true });
        toastAction('Post ocultado neste aparelho.', 'Desfazer', () => {
          setHiddenPost(post.id, false); render({ keepScroll: true });
        });
        break; }
      case 'post-activity': if (post) activitySheet(post); break;
      case 'dismiss-suggested': {
        let off = []; try { off = JSON.parse(localStorage.getItem('scorp_clean_suggested_off') || '[]'); } catch {}
        localStorage.setItem('scorp_clean_suggested_off',
          JSON.stringify([...new Set([...off, el.dataset.user])]));
        render({ keepScroll: true });
        break; }
      case 'short-menu': {
        if (!post) break;
        const v = el.closest('.short')?.querySelector('video');
        videoConfigSheet(post, { speed: v?.playbackRate || 1,
          captions: localStorage.getItem('scorp_clean_captions') === '1',
          autoplay: localStorage.getItem('scorp_clean_autoplay') !== '0' });
        break; }
      case 'speed-menu': {
        if (!post) break;
        const sec = document.querySelector(`.short[data-post="${CSS.escape(post.id)}"]`);
        const v = sec?.querySelector('video');
        const cur = v?.playbackRate || 1;
        openSheet([0.5, 0.75, 1, 1.25, 1.5, 2].map(r =>
          `<button class="sheet-item" data-action="speed-set" data-post="${esc(post.id)}" data-rate="${r}">
            ${icon('gauge', 19)} ${String(r).replace('.', ',')}x${r === 1 ? ' <span class="muted">(normal)</span>' : ''}
            ${cur === r ? `<span class="check-right">${icon('check', 18)}</span>` : ''}</button>`).join(''),
          { head: 'Velocidade de reprodução' });
        break; }
      case 'speed-set': {
        const rate = Number(el.dataset.rate) || 1;
        const sec = document.querySelector(`.short[data-post="${CSS.escape(el.dataset.post)}"]`);
        const v = sec?.querySelector('video');
        if (v) v.playbackRate = rate;
        const btn = sec?.querySelector('.short-speed');
        if (btn) btn.textContent = String(rate).replace('.', ',') + 'x';
        closeOverlay();
        break; }
      case 'quality-menu': {
        if (!post) break;
        const v = document.querySelector(`.short[data-post="${CSS.escape(post.id)}"] video`);
        const h = v?.videoHeight || 0;
        openSheet([['Auto', 'Automático' + (h ? ` (${h}p)` : '')],
          ['320p', '320p'], ['480p', '480p'], ['576p', '576p']].map(([k, label]) =>
          `<button class="sheet-item" data-action="quality-set" data-post="${esc(post.id)}" data-q="${k}">
            ${label}${k === 'Auto' ? `<span class="check-right">${icon('check', 18)}</span>` : ''}</button>`).join('') +
          '<p class="legal">O servidor entrega uma única qualidade por vídeo; Auto usa a original, sem inventar resolução.</p>',
          { head: 'Qualidade' });
        break; }
      case 'quality-set':
        closeOverlay();
        toast(el.dataset.q === 'Auto' ? 'Qualidade automática.'
          : 'O servidor entrega uma única qualidade deste vídeo; mantido no Automático.');
        break;
      case 'autoplay-toggle': {
        const on = localStorage.getItem('scorp_clean_autoplay') === '0';
        localStorage.setItem('scorp_clean_autoplay', on ? '1' : '0');
        el.classList.toggle('on', on);
        toast(on ? 'Avançar automaticamente ligado.' : 'Avançar automaticamente desligado.');
        break; }
      case 'download-video': {
        if (!post) break;
        closeOverlay();
        const m = (post.media || []).find(x => x.type === 'video');
        const url = m ? mediaUrl(m.url) : '';
        if (!url) { toast('Vídeo indisponível para baixar.'); break; }
        try {
          const blob = await (await fetch(url)).blob();
          const a = document.createElement('a');
          a.href = URL.createObjectURL(blob);
          a.download = 'scorp-' + post.id + '.mp4';
          document.body.appendChild(a); a.click(); a.remove();
          setTimeout(() => URL.revokeObjectURL(a.href), 4000);
          toast('Baixando vídeo.');
        } catch { window.open(url, '_blank'); }
        break; }
      case 'captions-toggle': {
        const on = localStorage.getItem('scorp_clean_captions') !== '1';
        localStorage.setItem('scorp_clean_captions', on ? '1' : '0');
        el.classList.toggle('on', on);
        const sec = document.querySelector(`.short[data-post="${CSS.escape(el.dataset.post)}"]`);
        const v = sec?.querySelector('video');
        let tracks = 0;
        if (v) for (const t of v.textTracks) { t.mode = on ? 'showing' : 'hidden'; tracks++; }
        toast(on ? (tracks ? 'Legendas ligadas.' : 'Legendas ligadas — este vídeo não tem legenda.')
                 : 'Legendas desligadas.');
        break; }
      case 'expand-text': {
        e.stopPropagation();
        const box = el.previousElementSibling;
        const open = box?.classList.toggle('clamp');
        el.innerHTML = open ? `Mostrar mais ${icon('chevD', 14)}` : `Mostrar menos ${icon('chevD', 14)}`;
        break; }
      case 'folder-add': {
        const fs = folders(); const n = el.dataset.folder;
        fs[n] = [...new Set([...(fs[n] || []), el.dataset.post])];
        localStorage.setItem('scorp_clean_folders', JSON.stringify(fs));
        closeOverlay(); toast(`Adicionado à pasta ${n}.`); break; }
      case 'history-clear':
        localStorage.removeItem('scorp_clean_history'); render({ keepScroll: true }); break;
      case 'profile-copy': {
        const url = location.origin + location.pathname + '#/perfil/' + el.dataset.user;
        await navigator.clipboard.writeText(url).catch(() => {});
        closeOverlay(); toast('Link do perfil copiado.'); break; }
      case 'mute-replies': {
        let cur = []; try { cur = JSON.parse(localStorage.getItem('scorp_clean_muted_replies') || '[]'); } catch {}
        const on = cur.includes(el.dataset.user);
        cur = on ? cur.filter(id => id !== el.dataset.user) : [...cur, el.dataset.user];
        localStorage.setItem('scorp_clean_muted_replies', JSON.stringify(cur));
        closeOverlay(); toast(on ? 'Respostas ativadas.' : 'Respostas desativadas neste aparelho.');
        render({ keepScroll: true }); break; }
      case 'like': case 'repost': case 'bookmark': {
        if (!post) break;
        const countKey = { like: 'likesCount', repost: 'repostsCount',
          bookmark: 'bookmarksCount' }[a];
        const before = post[countKey] || 0;
        const wasActive = !!post[{ like: 'likedByMe',
          repost: 'repostedByMe', bookmark: 'bookmarkedByMe' }[a]];
        if (a === 'like' && S.me) haptic(wasActive ? 8 : [14, 35, 20]);
        // Otimista na hora: coracao + numero rolando, sem esperar
        // o servidor e sem re-render (era a falha da animacao).
        const pending = interact(post, a);
        syncInteractButtons(post, a, before);
        if (a === 'like' && !wasActive && S.me) {
          animateLike(el); recordInterest(post, 'like');
        }
        const optimistic = post[countKey] || 0;
        const ok = await pending;
        // Reconcilia só se servidor mudou do otimista (repetir
        // reiniciava a animação e os números colidiam).
        if ((post[countKey] || 0) !== optimistic)
          syncInteractButtons(post, a, optimistic);
        if (ok && a === 'bookmark' && post.bookmarkedByMe)
          toastAction('Adicionado aos itens salvos', 'Adicionar à pasta', () => folderSheet(post));
        break; }
      case 'share': if (post) shareSheet(post); break;
      case 'save-card': closeOverlay(); if (post) await savePostCard(post); break;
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
      case 'nav-style':
        setNavStyle(el.dataset.nav); render({ keepScroll: true });
        toast(el.dataset.nav === 'classico' ? 'Barra Clássico ativada.' : 'Barra Novo ativada.');
        break;
      case 'category-pref': {
        const next = !receiveCategoryContent();
        setReceiveCategoryContent(next);
        el.classList.toggle('on', next);
        el.setAttribute('aria-checked', String(next));
        // Servidor se o endpoint existir (PATCH, depois POST),
        // tolerante a falha: a escolha local já valeu.
        if (S.me) {
          let saved = false;
          for (const method of ['PATCH', 'POST']) {
            try {
              await api('/api/me/preferences', { method,
                body: { receiveCategoryContent: next } });
              saved = true; break;
            } catch {}
          }
          toast(next ? 'Conteúdos de categorias ligados no feed.'
                     : 'Conteúdos de categorias desligados no feed.');
          if (!saved) { /* fica neste aparelho; sem erro pro usuário */ }
        } else toast(next ? 'Conteúdos de categorias ligados no feed.'
                          : 'Conteúdos de categorias desligados no feed.');
        break; }
      case 'reg-category-toggle': {
        const d = (() => { try { return JSON.parse(sessionStorage.getItem('scorp_reg') || '{}'); } catch { return {}; } })();
        d.receiveCategoryContent = d.receiveCategoryContent === false;
        sessionStorage.setItem('scorp_reg', JSON.stringify(d));
        el.classList.toggle('on', d.receiveCategoryContent);
        el.setAttribute('aria-checked', String(d.receiveCategoryContent));
        break; }
      case 'banner-disabled-toggle': {
        const on = !el.classList.contains('on');
        el.classList.toggle('on', on);
        el.setAttribute('aria-checked', String(on));
        document.querySelector('.edit-media')
          ?.classList.toggle('edit-media--no-banner', on);
        break; }
      case 'theme-toggle': setTheme(S.theme === 'preto' ? 'branco' : 'preto'); closeOverlay(); render({ keepScroll: true }); break;
      case 'auth-mode': location.hash = '#/entrar' + (el.dataset.mode === 'criar' ? '?modo=criar' : ''); break;
      case 'premium-plan': {
        document.querySelectorAll('[data-action="premium-plan"]').forEach(b =>
          b.classList.toggle('active', b.dataset.plan === el.dataset.plan && b.closest('.segmented')));

        const notes = { basico: 'Básico: conta comum, sem selo.', premium: 'Premium: selo de verificação e recursos extras.',
          'premium-plus': 'Premium+: tudo do Premium, em breve.', empresas: 'Empresas: selo de empresa e anúncios na Pesquisa.' };
        const note = document.getElementById('premium-plan-note');
        if (note) note.textContent = notes[el.dataset.plan] || '';
        if (el.dataset.plan === 'empresas') location.hash = '#/empresas';
        break; }
      case 'go-login': e.preventDefault(); location.hash = '#/entrar'; break;

      case 'show-new': S.newPosts = 0; S.newPostAuthors = []; await loadState(); rotateDelivery(); render(); break;
      case 'profile-share': {
        const url = location.origin + location.pathname + '#/perfil/' + el.dataset.user;
        if (navigator.share) await navigator.share({ url }).catch(() => {});
        else { await navigator.clipboard.writeText(url).catch(() => {}); toast('Link do perfil copiado.'); }
        break; }
      case 'profile-menu': {
        const u = userById(el.dataset.user); if (!u) break;
        const mine = S.me && S.me.id === u.id;
        openDropdown(`
          ${mine ? `<a class="sheet-item" href="#/editar-perfil">${icon('compose', 20)} Editar perfil</a>` : ''}
          <button class="sheet-item" data-action="profile-about" data-user="${esc(u.id)}">${icon('info', 20)} Sobre esta conta</button>
          ${!mine && S.me ? `<a class="sheet-item" href="#/mensagens/nova/${esc(u.username)}">${icon('mail', 20)} Enviar via Bate-papo</a>` : ''}
          <button class="sheet-item" data-action="profile-copy" data-user="${esc(u.username)}">${icon('link', 20)} Copiar link para o perfil</button>
          <button class="sheet-item" data-action="profile-share" data-user="${esc(u.username)}">${icon('share', 20)} Compartilhar @${esc(u.username)} via…</button>
          ${!mine && S.me ? `<button class="sheet-item" data-action="lists-open" data-user="${esc(u.id)}">${icon('list', 20)} Adicionar/remover das Listas</button>
          <a class="sheet-item" href="#/listas">${icon('eye', 20)} Visualizar Listas</a>` : ''}
          ${!mine && S.me ? `<button class="sheet-item" data-action="mute-replies" data-user="${esc(u.id)}">${icon('eyeOff', 20)} ${(() => { try { return JSON.parse(localStorage.getItem('scorp_clean_muted_replies') || '[]').includes(u.id); } catch { return false; } })() ? 'Ativar respostas' : 'Desativar respostas'} de @${esc(u.username)}</button>
          <button class="sheet-item" data-action="mute-user" data-user="${esc(u.id)}">${icon('volumeX', 20)} ${(S.mutedUserIds || []).includes(u.id) ? 'Desilenciar' : 'Silenciar'} @${esc(u.username)}</button>
          <button class="sheet-item danger" data-action="block-user" data-user="${esc(u.id)}">${icon('ban', 20)} ${(S.blockedUserIds || []).includes(u.id) ? 'Desbloquear' : 'Bloquear'} @${esc(u.username)}</button>
          <button class="sheet-item danger" data-action="report-user" data-user="${esc(u.id)}">${icon('flag', 20)} Denunciar @${esc(u.username)}</button>` : ''}
        `, el);
        break; }
      case 'profile-about': {
        const u = userById(el.dataset.user); if (!u) break;
        const kind = sealKind(u);
        const verified = !!kind;
        const seguidores = Object.values(S.followEdges).filter(v => Array.isArray(v) && v.includes(u.id)).length;
        const seguindo = (S.followEdges[u.id] || []).length;
        const prev = Array.isArray(u.usernameHistory) && u.usernameHistory.length
          ? u.usernameHistory[u.usernameHistory.length - 1].username : '';
        const row = (ic, title, sub) => `<div class="about-row">${icon(ic, 20)}<div><b>${title}</b><span class="sub-line">${sub}</span></div></div>`;
        openSheet(`<div class="about-list">
          <div class="about-head">${avatar(u)}<div><b>${nameHtml(u)}</b><span class="sub-line">@${esc(u.username)}</span></div></div>
          ${u.joinedDate ? row('calendar', 'Ingressou na Scorp', esc(u.joinedDate)) : ''}
          ${row('shield', verified ? SEAL_LABEL[kind] : 'Sem selo de verificação',
            verified ? 'Esta conta tem o selo ' +
              ({ gold: 'dourado de empresa.', white: 'branco de político.',
                 blue: 'azul do Premium.' }[kind])
              : 'O selo azul vem com o Premium.')}
          <a class="about-row" href="#/perfil/${esc(u.username)}/seguidores">${icon('users', 20)}<div><b>${fmt(seguidores)} seguidores</b><span class="sub-line">Toque para ver quem segue</span></div></a>
          <a class="about-row" href="#/perfil/${esc(u.username)}/seguindo">${icon('user', 20)}<div><b>${fmt(seguindo)} seguindo</b><span class="sub-line">Toque para ver quem a conta segue</span></div></a>
          ${u.location ? row('pin', 'Localização', esc(u.location)) : ''}
          ${u.website ? row('link', 'Site', esc(String(u.website).replace(/^https?:\/\//, ''))) : ''}
          ${prev && prev !== u.username ? row('at-sign', 'Nome de usuário anterior', '@' + esc(prev)) : ''}
          ${u.isBot ? row('info', 'Conta bot', 'Conta automatizada assumida como bot.') : ''}
        </div>`, { head: 'Sobre a conta' });
        break; }
      case 'mute-user': case 'block-user': {
        if (!requireAuth()) break;
        const key = a === 'mute-user' ? 'mutedUserIds' : 'blockedUserIds';
        const cur = new Set(S[key] || []);
        if (cur.has(el.dataset.user)) cur.delete(el.dataset.user); else cur.add(el.dataset.user);
        S[key] = [...cur];
        await api('/api/sync', { method: 'POST', body: { [key]: S[key] } });
        closeOverlay(); toast(a === 'mute-user' ? 'Silêncio atualizado.' : 'Bloqueio atualizado.');
        render({ keepScroll: true });
        break; }
      case 'close-friend': {
        const cur = new Set(S.closeFriendIds || []);
        if (cur.has(el.dataset.user)) cur.delete(el.dataset.user); else cur.add(el.dataset.user);
        const { data } = await api('/api/close-friends', { method: 'PUT', body: { friendIds: [...cur] } });
        S.closeFriendIds = data.friendIds || [...cur];
        el.classList.toggle('on', S.closeFriendIds.includes(el.dataset.user));
        break; }
      case 'notif-pref': {
        const key = el.dataset.key;
        const next = !(S.userPreferences?.[key] !== false);
        S.userPreferences = { ...(S.userPreferences || {}), [key]: next };
        el.classList.toggle('on', next);
        await api('/api/sync', { method: 'POST', body: { userPreferences: S.userPreferences } });
        break; }
      case 'premium-period':
        document.querySelectorAll('.price-card').forEach(b =>
          b.classList.toggle('selected', b.dataset.period === el.dataset.period));
        if (el.dataset.period === 'anual') toast('Plano anual em breve. Por ora, código de 30 dias.');
        break;
      case 'short-play': {
        const v = el.closest('.short')?.querySelector('video'); if (!v) break;
        if (v.paused) playWithSound(v); else v.pause();
        if (!el.classList.contains('short-center-play'))
          el.innerHTML = icon(v.paused ? 'playFill' : 'pauseFill', 20);
        break; }
      case 'short-mute': {
        // Som global: silenciar/ativar vale p/ este e todos os próximos.
        setSoundOn(!soundOn());
        el.innerHTML = icon(soundOn() ? 'volume' : 'volumeX', 20);
        el.setAttribute('aria-label', soundOn() ? 'Silenciar' : 'Ativar som');
        break; }
      case 'short-pip': {
        const v = el.closest('.short')?.querySelector('video'); if (!v) break;
        try {
          if (document.pictureInPictureElement) await document.exitPictureInPicture();
          else await v.requestPictureInPicture();
        } catch { toast('Picture in picture não disponível neste aparelho.'); }
        break; }
      case 'short-full': {
        // Tela cheia da seção (controles nossos); nunca o player nativo.
        const sec = el.closest('.short'); if (!sec) break;
        if (document.fullscreenElement === sec) await document.exitFullscreen().catch(() => {});
        else if (sec.classList.contains('vplayer-fs')) {
          sec.classList.remove('vplayer-fs'); document.body.classList.remove('vp-lock');
        } else {
          try {
            if (!sec.requestFullscreen) throw new Error('sem fullscreen de elemento');
            await sec.requestFullscreen({ navigationUI: 'hide' });
          } catch { sec.classList.add('vplayer-fs'); document.body.classList.add('vp-lock'); }
        }
        break; }
      case 'dm-accept': case 'dm-decline': {
        await api('/api/dm/request-action', { method: 'POST', body: {
          conversationId: el.dataset.conv, action: a === 'dm-accept' ? 'accept' : 'decline' } });
        await loadState();
        toast(a === 'dm-accept' ? 'Solicitação aceita.' : 'Solicitação recusada.');
        if (a === 'dm-accept') location.hash = '#/mensagens/' + el.dataset.conv;
        else render({ keepScroll: true });
        break; }
      case 'dm-msg-menu': {
        // Três pontinhos da mensagem (Ítalo, 2026-12-30): apagar e
        // opções a mais moram aqui — nenhum ícone de excluir na tela.
        const conv = S.conversations.find(c => c.id === el.dataset.conv);
        const m = conv?.messages?.find(x => x.id === el.dataset.msg);
        if (!conv || !m) break;
        const mine = (m.senderId || m.authorId) === S.me?.id;
        const other = convOtherOf(conv);
        const text = m.text || m.content || '';
        openSheet(`
          ${text ? `<button class="sheet-item" data-action="dm-msg-copy" data-conv="${esc(conv.id)}" data-msg="${esc(m.id)}">${icon('doc', 20)} Copiar mensagem</button>` : ''}
          ${other ? `<a class="sheet-item" href="#/perfil/${esc(other.username)}">${icon('user', 20)} Ver perfil de @${esc(other.username)}</a>` : ''}
          ${mine
            ? `<button class="sheet-item danger" data-action="dm-msg-delete" data-conv="${esc(conv.id)}" data-msg="${esc(m.id)}">${icon('trash', 20)} Apagar mensagem</button>`
            : other ? `<button class="sheet-item danger" data-action="report-user" data-user="${esc(other.id)}">${icon('flag', 20)} Denunciar @${esc(other.username)}</button>` : ''}
          <button class="sheet-item danger" data-action="dm-conv-delete" data-conv="${esc(conv.id)}">${icon('trash', 20)} Excluir conversa</button>`);
        break; }
      case 'dm-msg-copy': {
        const conv = S.conversations.find(c => c.id === el.dataset.conv);
        const m = conv?.messages?.find(x => x.id === el.dataset.msg);
        closeOverlay();
        if (m) { await navigator.clipboard.writeText(m.text || m.content || '').catch(() => {}); toast('Mensagem copiada.'); }
        break; }
      case 'dm-conv-menu': {
        // Três pontinhos da conversa: no topo da DM e na lista do
        // Bate-papo (tela de mensagens) — mesmo menu, uma folha só.
        const u = userById(el.dataset.user);
        if (!u) break;
        const convId = el.dataset.conv;
        openSheet(`
          ${convId ? `<a class="sheet-item" href="#/mensagens/${esc(convId)}">${icon('mail', 20)} Abrir conversa</a>` : ''}
          <button class="sheet-item" data-action="dm-info" data-user="${esc(u.id)}" data-conv="${esc(convId || '')}">${icon('info', 20)} Detalhes</button>
          <a class="sheet-item" href="#/perfil/${esc(u.username)}">${icon('user', 20)} Ver perfil de @${esc(u.username)}</a>
          ${convId ? `<button class="sheet-item" data-action="call-start" data-room="dm:${esc(convId)}" data-title="${esc(u.name || u.username)}">${icon('video', 20)} Reunião</button>
          <button class="sheet-item" data-action="dm-bg-open" data-conv="${esc(convId)}">${icon('palette', 20)} Tema da conversa</button>` : ''}
          <button class="sheet-item" data-action="mute-user" data-user="${esc(u.id)}">${icon('volumeX', 20)} ${(S.mutedUserIds || []).includes(u.id) ? 'Desilenciar' : 'Silenciar'} @${esc(u.username)}</button>
          <button class="sheet-item danger" data-action="block-user" data-user="${esc(u.id)}">${icon('ban', 20)} ${(S.blockedUserIds || []).includes(u.id) ? 'Desbloquear' : 'Bloquear'} @${esc(u.username)}</button>
          <button class="sheet-item danger" data-action="report-user" data-user="${esc(u.id)}">${icon('flag', 20)} Denunciar @${esc(u.username)}</button>
          ${convId ? `<button class="sheet-item danger" data-action="dm-conv-delete" data-conv="${esc(convId)}">${icon('trash', 20)} Excluir conversa</button>` : ''}`);
        break; }
      case 'dm-conv-delete': {
        const convId = el.dataset.conv;
        if (!convId) break;
        confirmModal({ title: 'Excluir conversa?',
          body: 'Ela some da sua lista e do seu Bate-papo. A outra pessoa continua com a dela; se ela mandar mensagem nova, a conversa volta só com as mensagens novas.',
          actionLabel: 'Excluir', danger: true,
          onConfirm: async () => {
            try {
              await api('/api/dm/conversations', { method: 'DELETE',
                body: { conversationId: convId } });
              S.conversations = (S.conversations || [])
                .filter(c => c.id !== convId);
              haptic([18, 40, 18]);
              toast('Conversa excluída.');
              if (parseRoute().parts[0] === 'mensagens' &&
                  parseRoute().parts[1] === convId)
                location.hash = '#/mensagens';
              else render({ keepScroll: true });
              await loadState().catch(() => {});
              render({ keepScroll: true });
            } catch (err) { toast(err.message || 'Não deu para excluir a conversa.'); }
          } });
        break; }
      case 'dm-msg-delete': {
        const convId = el.dataset.conv, messageId = el.dataset.msg;
        confirmModal({ title: 'Apagar mensagem?',
          body: 'Ela some para você e para a outra pessoa. Isso não pode ser desfeito.',
          actionLabel: 'Apagar', danger: true,
          onConfirm: async () => {
            try {
              await api('/api/dm/messages', { method: 'DELETE',
                body: { conversationId: convId, messageId } });
              const conv = S.conversations.find(c => c.id === convId);
              if (conv) conv.messages = (conv.messages || []).filter(m => m.id !== messageId);
              render({ keepScroll: true });
              toast('Mensagem apagada.');
              await loadState().catch(() => {});
              render({ keepScroll: true });
            } catch (err) { toast(err.message || 'Não deu para apagar a mensagem.'); }
          } });
        break; }
      case 'dm-info': {
        const u = userById(el.dataset.user);
        if (!u) break;
        const convId = el.dataset.conv;
        openSheet(`<div class="room-info-head">${avatar(u, 'avatar-lg')}
            <h2>${nameHtml(u)}</h2><div class="muted">@${esc(u.username)}</div>
            ${u.bio ? `<p>${esc(u.bio)}</p>` : ''}</div>
          <div class="info-circles">
            <a class="info-circle" href="#/perfil/${esc(u.username)}"><span>${icon('user', 21)}</span>Perfil</a>
            ${convId ? `<button type="button" class="info-circle" data-action="call-start"
              data-room="dm:${esc(convId)}" data-title="${esc(u.name || u.username)}">
              <span>${icon('video', 21)}</span>Reunião</button>
            <button type="button" class="info-circle" data-action="dm-bg-open"
              data-conv="${esc(convId)}"><span>${icon('palette', 21)}</span>Tema</button>` : ''}
          </div>`, { head: 'Detalhes' });
        break; }
      case 'dm-bg-open': {
        const convId = el.dataset.conv;
        dmBgSheet(convId);
        const file = document.getElementById('dm-bg-file');
        if (file) file.onchange = async () => {
          const f = file.files?.[0]; if (!f) return;
          try {
            const url = await uploadFile(f);
            const ok = await setDmBackground(convId, 'image:' + url);
            closeOverlay(); render({ keepScroll: true });
            if (ok) toast('Fundo atualizado.');
          } catch (err) { toast(err.message || 'Não deu para subir a foto.'); }
        };
        break; }
      case 'dm-bg-set': {
        const ok = await setDmBackground(el.dataset.conv, el.dataset.value || '');
        closeOverlay(); render({ keepScroll: true });
        if (ok) toast(el.dataset.value ? 'Fundo atualizado.' : 'Fundo padrão de volta.');
        break; }
      case 'dm-bg-color-apply': {
        const v = document.getElementById('dm-bg-color')?.value || '';
        if (!/^#[0-9a-fA-F]{6}$/.test(v)) { toast('Escolha uma cor.'); break; }
        const ok = await setDmBackground(el.dataset.conv, 'color:' + v);
        closeOverlay(); render({ keepScroll: true });
        if (ok) toast('Fundo atualizado.');
        break; }
      case 'call-start': await startCall(el.dataset.room, el.dataset.title); break;
      case 'room-join': {
        await api(`/api/rooms/${encodeURIComponent(el.dataset.room)}/join`, { method: 'POST', body: {} });
        delete S.roomCache[el.dataset.room]; S.rooms = null;
        await ensureRoom(el.dataset.room, true); render({ keepScroll: true });
        toast('Você entrou.');
        break; }
      case 'room-leave': {
        confirmModal({ title: 'Sair?', body: 'Você deixa de ver as mensagens desta conversa.',
          actionLabel: 'Sair', danger: true, onConfirm: async () => {
            await api(`/api/rooms/${encodeURIComponent(el.dataset.room)}/leave`, { method: 'POST', body: {} });
            delete S.roomCache[el.dataset.room]; S.rooms = null;
            location.hash = '#/mensagens';
          } });
        break; }
      case 'room-delete': {
        confirmModal({ title: 'Apagar?', body: 'Isso apaga a conversa para todo mundo e não pode ser desfeito.',
          actionLabel: 'Apagar', danger: true, onConfirm: async () => {
            await api('/api/rooms/' + encodeURIComponent(el.dataset.room), { method: 'DELETE' });
            delete S.roomCache[el.dataset.room]; S.rooms = null;
            location.hash = '#/mensagens';
          } });
        break; }
      case 'room-info': {
        const d = S.roomCache[el.dataset.room];
        if (d?.room) openSheet(roomInfoHtml(d), { head: 'Detalhes' });
        break; }
      case 'room-invite': {
        const d = S.roomCache[el.dataset.room];
        let code = d?.room?.inviteCode;
        if (!code) {
          const { data } = await api(`/api/rooms/${encodeURIComponent(el.dataset.room)}/invite`, { method: 'POST', body: {} });
          code = data.inviteCode;
          if (d?.room) d.room.inviteCode = code;
        }
        const link = location.origin + location.pathname + '#/sala/' + el.dataset.room + '?convite=' + code;
        await navigator.clipboard.writeText(link).catch(() => {});
        toast('Link de convite copiado.');
        break; }
      case 'room-role': {
        const roles = ['member', 'moderator', 'admin'];
        const next = roles[(roles.indexOf(el.dataset.role) + 1) % roles.length];
        await api(`/api/rooms/${encodeURIComponent(el.dataset.room)}/members/${encodeURIComponent(el.dataset.user)}/role`,
          { method: 'PATCH', body: { role: next } });
        toast('Cargo agora: ' + { member: 'membro', moderator: 'moderador', admin: 'admin' }[next]);
        await ensureRoom(el.dataset.room, true);
        const d = S.roomCache[el.dataset.room];
        if (d?.room) openSheet(roomInfoHtml(d), { head: 'Detalhes' });
        break; }
      case 'room-react-menu': {
        openDropdown(['❤️', '👍', '🔥', '😂', '😮', '😢'].map(e =>
          `<button class="sheet-item" data-action="room-react" data-room="${esc(el.dataset.room)}" data-msg="${esc(el.dataset.msg)}" data-emoji="${e}"><span style="font-size:20px">${e}</span></button>`).join(''), el);
        break; }
      case 'room-react': {
        await api(`/api/rooms/${encodeURIComponent(el.dataset.room)}/messages/${encodeURIComponent(el.dataset.msg)}/react`,
          { method: 'POST', body: { emoji: el.dataset.emoji } });
        closeOverlay(); await ensureRoom(el.dataset.room, true); render({ keepScroll: true });
        break; }
      case 'room-vote': {
        await api(`/api/rooms/${encodeURIComponent(el.dataset.room)}/messages/${encodeURIComponent(el.dataset.msg)}/vote`,
          { method: 'POST', body: { optionIds: [el.dataset.opt] } });
        await ensureRoom(el.dataset.room, true); render({ keepScroll: true });
        break; }
      case 'room-reply': {
        closeOverlay();
        const chip = document.getElementById('room-reply-chip');
        const input = document.getElementById('room-input');
        if (chip) {
          chip.hidden = false; chip.dataset.replyTo = el.dataset.msg;
          chip.innerHTML = `<span class="who-chip">Respondendo a ${esc(el.dataset.name)}
            <button type="button" id="room-reply-x" aria-label="Cancelar">${icon('x', 13)}</button></span>`;
          document.getElementById('room-reply-x').onclick = () => { chip.hidden = true; chip.dataset.replyTo = ''; };
        }
        input?.focus();
        break; }
      case 'room-msg-menu': {
        // Três pontinhos da mensagem do grupo/canal: reagir, responder,
        // fixar e apagar aqui dentro — sem ícone de excluir na tela.
        const d = S.roomCache[el.dataset.room];
        const m = d?.messages?.find(x => x.id === el.dataset.msg);
        if (!d?.room || !m) break;
        const mine = m.authorId === S.me?.id;
        const canDelete = mine || ['owner', 'admin', 'moderator'].includes(d.room.role);
        openSheet(`
          <button class="sheet-item" data-action="room-react-menu" data-room="${esc(d.room.id)}" data-msg="${esc(m.id)}">${icon('smile', 20)} Reagir</button>
          <button class="sheet-item" data-action="room-reply" data-msg="${esc(m.id)}" data-name="${esc(el.dataset.name || m.authorName || '')}">${icon('comment', 20)} Responder</button>
          ${m.text ? `<button class="sheet-item" data-action="room-msg-copy" data-room="${esc(d.room.id)}" data-msg="${esc(m.id)}">${icon('doc', 20)} Copiar mensagem</button>` : ''}
          ${['owner', 'admin'].includes(d.room.role)
            ? `<button class="sheet-item" data-action="room-pin" data-room="${esc(d.room.id)}" data-msg="${esc(m.id)}">${icon('pin2', 20)} Fixar mensagem</button>` : ''}
          ${canDelete
            ? `<button class="sheet-item danger" data-action="room-msg-delete" data-room="${esc(d.room.id)}" data-msg="${esc(m.id)}">${icon('trash', 20)} Apagar mensagem</button>` : ''}`);
        break; }
      case 'room-msg-copy': {
        const m = S.roomCache[el.dataset.room]?.messages?.find(x => x.id === el.dataset.msg);
        closeOverlay();
        if (m) { await navigator.clipboard.writeText(m.text || '').catch(() => {}); toast('Mensagem copiada.'); }
        break; }
      case 'room-msg-delete': {
        const roomId = el.dataset.room, msgId = el.dataset.msg;
        confirmModal({ title: 'Apagar mensagem?',
          body: 'Ela some para todo mundo nesta conversa. Isso não pode ser desfeito.',
          actionLabel: 'Apagar', danger: true,
          onConfirm: async () => {
            await api(`/api/rooms/${encodeURIComponent(roomId)}/messages/${encodeURIComponent(msgId)}`,
              { method: 'DELETE' });
            await ensureRoom(roomId, true); render({ keepScroll: true });
            toast('Mensagem apagada.');
          } });
        break; }
      case 'room-pin': {
        await api(`/api/rooms/${encodeURIComponent(el.dataset.room)}/pin`,
          { method: 'POST', body: { messageId: el.dataset.msg } });
        await ensureRoom(el.dataset.room, true); render({ keepScroll: true });
        toast('Mensagem fixada.');
        break; }
      case 'room-unpin': {
        await api(`/api/rooms/${encodeURIComponent(el.dataset.room)}/pin`,
          { method: 'DELETE', body: el.dataset.msg ? { messageId: el.dataset.msg } : {} });
        await ensureRoom(el.dataset.room, true); render({ keepScroll: true });
        break; }
      case 'space-join': case 'space-join-anon': case 'space-leave': case 'space-hand':
      case 'space-promote': case 'space-demote': case 'space-end': {
        if (!requireAuth()) break;
        const sp = S.spaces.find(x => x.id === el.dataset.space);
        if (!sp) break;
        const next = JSON.parse(JSON.stringify(sp));
        next.participants = next.participants || [];
        if ((a === 'space-join' || a === 'space-join-anon') &&
            !next.participants.some(p => (p.userId || p.id) === S.me.id))
          next.participants.push({ userId: S.me.id, id: S.me.id, name: S.me.name,
            username: S.me.username, role: 'listener',
            anonymous: a === 'space-join-anon' });
        if (a === 'space-leave') { next.participants = next.participants.filter(p => (p.userId || p.id) !== S.me.id); stopSpaceAudio(); if (activeSpaceId === sp.id) setActiveSpace(''); }
        if (a === 'space-hand') next.participants = next.participants.map(p =>
          (p.userId || p.id) === S.me.id ? { ...p, handRaised: !p.handRaised } : p);
        if (a === 'space-promote') next.participants = next.participants.map(p =>
          (p.userId || p.id) === el.dataset.user ? { ...p, role: 'speaker', handRaised: false } : p);
        if (a === 'space-demote') next.participants = next.participants.map(p =>
          (p.userId || p.id) === el.dataset.user ? { ...p, role: 'listener' } : p);
        if (a === 'space-end') { next.status = 'ended'; next.endedAt = new Date().toISOString(); stopSpaceAudio(); if (activeSpaceId === sp.id) setActiveSpace(''); }
        await api('/api/sync', { method: 'POST', body: { spaces: [next] } });
        await loadState();
        if (a === 'space-join' || a === 'space-join-anon') setActiveSpace(sp.id);
        closeOverlay();
        if ((a === 'space-join' || a === 'space-join-anon') &&
            parseRoute().parts[0] !== 'space')
          location.hash = '#/space/' + sp.id;
        else render({ keepScroll: true });
        break; }
      case 'community-join': case 'community-leave': {
        if (!requireAuth()) break;
        const c = S.communities.find(x => x.id === el.dataset.community);
        if (!c) break;
        const next = JSON.parse(JSON.stringify(c));
        const members = new Set(next.memberIds || []);
        if (a === 'community-join') members.add(S.me.id); else members.delete(S.me.id);
        next.memberIds = [...members]; next.membersCount = members.size;
        await api('/api/sync', { method: 'POST', body: { communities: [next] } });
        await loadState(); render({ keepScroll: true });
        toast(a === 'community-join' ? 'Você entrou na comunidade.' : 'Você saiu da comunidade.');
        break; }
      case 'ad-objective': {
        const draft = JSON.parse(sessionStorage.getItem('scorp_ad_draft') || '{}');
        draft.objective = el.dataset.objective;
        sessionStorage.setItem('scorp_ad_draft', JSON.stringify(draft));
        render({ keepScroll: true });
        break; }
      case 'ad-step': {
        const draft = JSON.parse(sessionStorage.getItem('scorp_ad_draft') || '{}');
        const grab = (id, key) => { const n = document.getElementById(id); if (n) draft[key] = n.value.trim(); };
        grab('adw-name', 'name'); grab('adw-title', 'title'); grab('adw-text', 'text');
        grab('adw-advertiser', 'advertiser'); grab('adw-url', 'url'); grab('adw-image', 'imageUrl');
        sessionStorage.setItem('scorp_ad_draft', JSON.stringify(draft));
        location.hash = '#/empresas/criar?passo=' + el.dataset.step;
        break; }
      case 'seal-open': { const u = userById(el.dataset.user); if (u) sealSheet(u); break; }
      case 'report-user': await reportThing({ reportedUserId: el.dataset.user }, 'Perfil'); break;
      case 'replies-sort-detail': {
        const cur = new URLSearchParams(location.hash.split('?')[1] || '');
        const ordem = cur.get('ordem') === 'recentes' ? 'relevante' : 'recentes';
        openSheet(`
          <a class="sheet-item" href="#/post/${esc(el.dataset.post)}">${icon('zap', 20)} Relevante <span class="muted">Premium primeiro</span>${ordem === 'relevante' ? `<span class="check-right">${icon('check', 18)}</span>` : ''}</a>
          <a class="sheet-item" href="#/post/${esc(el.dataset.post)}?ordem=recentes">${icon('clock', 20)} Mais recentes${ordem === 'recentes' ? `<span class="check-right">${icon('check', 18)}</span>` : ''}</a>
        `, { head: 'Ordenar respostas' });
        break; }
      case 'composer-plus': {
        if (!requireAuth()) break;
        const form = el.closest('form');
        const ctx = { kind: el.dataset.kind, convId: form?.dataset.conv || '',
          otherId: form?.dataset.other || '', roomId: form?.dataset.room || '',
          title: form?.dataset.title || '' };
        if (document.getElementById('composer-panel') && panelCtx?.kind === ctx.kind)
          closeComposerPanel();
        else openComposerPanel(ctx, 'menu');
        break; }
      case 'composer-menu': {
        if (!panelCtx) break;
        if (el.dataset.mode === 'call') {
          const ctx = panelCtx; closeComposerPanel();
          await startCall(ctx.kind === 'room' ? 'room:' + ctx.roomId
            : 'dm:' + ctx.convId, ctx.title);
        } else if (el.dataset.mode === 'poll') {
          closeComposerPanel();
          document.getElementById('room-poll-btn')?.click();
        } else if (el.dataset.mode === 'upload') {
          const f = document.getElementById(
            panelCtx.kind === 'room' ? 'room-file' : 'chat-file');
          closeComposerPanel();
          f?.click();
        } else openComposerPanel(panelCtx, el.dataset.mode);
        break; }
      case 'composer-panel-close': closeComposerPanel(); break;
      case 'emoji-insert': insertEmoji(el.dataset.emoji); break;
      case 'gif-send': await sendChatGif(el.dataset.url, el); break;
      case 'gif-retry':
        loadGifs(document.getElementById('gif-search')?.value.trim() || ''); break;
      case 'msg-filter': {
        const item = (aba, label) => `<a class="sheet-item" href="#/mensagens${aba === 'todas' ? '' : '?aba=' + aba}">${label}</a>`;
        openSheet(item('todas', 'Tudo') + item('nao-lidas', 'Não lidas') +
          item('grupos', 'Grupos') + item('canais', 'Canais') +
          item('solicitacoes', 'Solicitações'), { head: 'Filtrar Bate-papo' });
        break; }
      case 'voice-play': {
        const box = el.closest('.voice-msg');
        const audio = box?.querySelector('audio');
        if (!audio) break;
        document.querySelectorAll('.voice-msg audio').forEach(a => {
          if (a !== audio && !a.paused) a.pause(); });
        if (audio.paused) {
          audio.play().catch(() => toast('Não deu para tocar o áudio.'));
          el.innerHTML = icon('pauseFill', 17);
          box.classList.add('playing');
          const dur = box.querySelector('[data-voice-dur]');
          audio.onloadedmetadata = () => {
            if (dur && !dur.textContent && audio.duration)
              dur.textContent = Math.floor(audio.duration / 60) + ':' +
                String(Math.floor(audio.duration % 60)).padStart(2, '0');
          };
          audio.onended = () => { el.innerHTML = icon('playFill', 17);
            box.classList.remove('playing'); };
        } else {
          audio.pause(); el.innerHTML = icon('playFill', 17);
          box.classList.remove('playing');
        }
        break; }
      case 'voice-record': await toggleVoiceRecord(el); break;
      case 'theme-pick': {
        document.querySelectorAll('.theme-opt').forEach(b =>
          b.classList.toggle('on', b === el));
        const apply = document.querySelector('[data-action="theme-apply"]');
        if (apply) apply.dataset.value = el.dataset.value || '';
        const prev = document.getElementById('theme-preview');
        if (prev) prev.setAttribute('style',
          chatThemeStyle(el.dataset.value || ''));
        break; }
      case 'theme-apply': {
        const color = document.getElementById('dm-bg-color')?.value || '';
        let value = el.dataset.value || '';
        const picked = document.querySelector('.theme-opt.on');
        if (!picked && /^#[0-9a-fA-F]{6}$/.test(color)) value = 'color:' + color;
        if (el.dataset.room) {
          const theme = value.startsWith('preset:') ? value.slice(7) : null;
          const { data } = await api(
            `/api/rooms/${encodeURIComponent(el.dataset.room)}/settings`,
            { method: 'PATCH', body: { theme } });
          const d = S.roomCache[el.dataset.room];
          if (d) d.room = data.room;
          closeOverlay(); render({ keepScroll: true });
          toast('Tema aplicado ao grupo.');
        } else {
          const ok = await setDmBackground(el.dataset.conv, value);
          closeOverlay(); render({ keepScroll: true });
          if (ok) toast('Tema aplicado.');
        }
        break; }
      /* ---- Space ---- */
      case 'space-minimize': {
        setActiveSpace(el.dataset.space);
        location.hash = lastNonSpaceHash && !lastNonSpaceHash.startsWith('#/space/')
          ? lastNonSpaceHash : '#/';
        break; }
      case 'space-mini-open':
        location.hash = '#/space/' + encodeURIComponent(el.dataset.space); break;
      case 'space-mini-leave': {
        const sp = spaceById(el.dataset.space); if (!sp) break;
        const leave = async (end) => {
          const next = JSON.parse(JSON.stringify(sp));
          if (end) { next.status = 'ended'; next.endedAt = new Date().toISOString(); }
          else next.participants = (next.participants || []).filter(q => (q.userId || q.id) !== S.me.id);
          stopSpaceAudio(); setActiveSpace('');
          await api('/api/sync', { method: 'POST', body: { spaces: [next] } });
          await loadState(); render({ keepScroll: true });
          toast(end ? 'Sala encerrada.' : 'Você saiu da Sala.');
        };
        if (spaceRole(sp, S.me?.id) === 'host')
          confirmModal({ title: 'Encerrar a Sala?', body: 'Você é o anfitrião. Sair pelo X encerra a Sala para todo mundo.',
            actionLabel: 'Encerrar', onConfirm: () => leave(true) });
        else await leave(false);
        break; }
      case 'space-preview': spacePreviewSheet(spaceById(el.dataset.space)); break;
      case 'space-share': spaceShareSheet(spaceById(el.dataset.space)); break;
      case 'space-post-this':
        if (!requireAuth()) break;
        closeOverlay();
        location.hash = '#/postar?texto=' +
          encodeURIComponent(spaceUrl(el.dataset.space));
        break;
      case 'space-preview-menu': {
        const sp = spaceById(el.dataset.space); if (!sp) break;
        openSheet(`<button class="sheet-item danger" data-action="space-report" data-space="${esc(sp.id)}">${icon('flag', 20)} Denunciar este Espaço</button>`);
        break; }
      case 'space-report':
        await reportThing({ spaceId: el.dataset.space }, 'Espaço'); break;
      case 'space-welcome-ok':
        localStorage.setItem('scorp_clean_space_welcome', '1');
        closeOverlay(); break;
      case 'space-menu': {
        const sp = spaceById(el.dataset.space); if (!sp) break;
        const captionsOn = localStorage.getItem('scorp_clean_space_captions') === '1';
        openSheet(`
          <button class="sheet-item" data-action="space-about" data-space="${esc(sp.id)}">${icon('info', 20)} Sobre os Espaços</button>
          <button class="sheet-item" data-action="space-settings" data-space="${esc(sp.id)}">${icon('settings', 20)} Ajustar configurações</button>
          <button class="sheet-item" data-action="space-rules" data-space="${esc(sp.id)}">${icon('list', 20)} Ver regras</button>
          <button class="sheet-item" data-action="space-captions-toggle" data-space="${esc(sp.id)}">${icon('captions', 20)} ${captionsOn ? 'Ocultar legendas' : 'Mostrar legendas'}</button>
          <button class="sheet-item danger" data-action="space-report" data-space="${esc(sp.id)}">${icon('flag', 20)} Denunciar este Espaço</button>`);
        break; }
      case 'space-about':
        openSheet(`<div class="space-welcome"><h2>Sobre os Espaços</h2>
          <p class="muted">Spaces são conversas de áudio ao vivo na Scorp. O anfitrião controla quem fala (até 10 oradores), quem volta a ouvinte e pode encerrar a qualquer momento. Quem você bloqueou não entra nos seus Spaces públicos.</p>
          <button class="btn btn-primary btn-block" data-action="close-overlay">Entendi</button></div>`);
        break;
      case 'space-rules': {
        const sp = spaceById(el.dataset.space); if (!sp) break;
        const isHost = sp.hostId === S.me?.id;
        openSheet(`<div class="space-welcome"><h2>Regras do Space</h2>
          ${sp.rules ? `<p>${esc(sp.rules)}</p>`
            : '<p class="muted">O anfitrião não definiu regras para este Space.</p>'}
          ${isHost ? `<form id="space-rules-form" data-space="${esc(sp.id)}">
            <div class="field" style="padding:0"><label for="space-rules-input">Editar regras</label>
            <textarea id="space-rules-input" maxlength="500">${esc(sp.rules || '')}</textarea></div>
            <button class="btn btn-primary btn-block" type="submit">Salvar regras</button></form>` : ''}
        </div>`);
        break; }
      case 'space-settings': {
        const captionsOn = localStorage.getItem('scorp_clean_space_captions') === '1';
        openSheet(`<div class="space-settings">
          <h3 class="sheet-sub">Legendas</h3>
          <p class="legal" style="padding-top:0">Quando quem fala tem legenda transcrita no Space, ela aparece acima da barra inferior. Sem transcrição, nada é inventado.</p>
          <div class="sheet-item" role="presentation">${icon('captions', 20)}
            <span class="grow">Exibir legendas</span>
            <button type="button" class="toggle toggle-purple ${captionsOn ? 'on' : ''}"
              data-action="space-captions-toggle" data-space="${esc(el.dataset.space)}" aria-label="Exibir legendas"></button></div>
          <div class="page-pad"><button class="btn btn-primary btn-block" data-action="close-overlay">Concluído</button></div>
        </div>`, { head: 'Ajustar configurações', centerHead: true });
        break; }
      case 'space-captions-toggle': {
        const on = localStorage.getItem('scorp_clean_space_captions') !== '1';
        localStorage.setItem('scorp_clean_space_captions', on ? '1' : '0');
        el.classList.toggle('on', on);
        toast(on ? 'Legendas ligadas.' : 'Legendas desligadas.');
        if (!el.classList.contains('toggle')) closeOverlay();
        render({ keepScroll: true });
        break; }
      case 'space-listeners': {
        const sp = spaceById(el.dataset.space); if (!sp) break;
        const people = spacePeople(sp);
        openSheet(people.map(({ u, role: r }) => userRow(u,
          `<span class="muted small">${{ host: 'Host', cohost: 'Coanfitrião', speaker: 'Orador', listener: 'Ouvinte' }[r] || r}</span>`)).join('')
          + (sp.anonymousCount
            ? `<p class="legal">Mais <span class="num">${fmt(sp.anonymousCount)}</span> ouvinte(s) anônimo(s), sem nome na lista.</p>` : ''),
          { head: 'Quem está no Space' });
        break; }
      case 'space-chat-open': spacePostsSheet(spaceById(el.dataset.space)); break;
      case 'space-react': {
        if (!requireAuth()) break;
        const sp = spaceById(el.dataset.space); if (!sp) break;
        await syncSpace(sp, (next) => {
          next.reactions = next.reactions || [];
          if (!next.reactions.some(x => x.userId === S.me.id))
            next.reactions.push({ id: 'rx_' + Date.now().toString(36),
              userId: S.me.id, emoji: '❤️', at: new Date().toISOString() });
        });
        render({ keepScroll: true });
        break; }
      case 'space-invite-open': {
        if (!requireAuth()) break;
        const sp = spaceById(el.dataset.space); if (!sp) break;
        const inSpace = new Set((sp.participants || []).map(p => p.userId || p.id));
        const following = (S.followEdges[S.me.id] || []).map(userById)
          .filter(u => u && !inSpace.has(u.id));
        const others = S.users.filter(u => u.id !== S.me.id &&
          !inSpace.has(u.id) && !following.includes(u));
        const list = [...following, ...others].slice(0, 30);
        openSheet(list.length ? list.map(u => `<div class="user-row">
            ${avatar(u)}<div class="grow"><b>${nameHtml(u)}</b>
            <div class="muted">@${esc(u.username)}</div></div>
            <button class="btn btn-outline btn-sm" data-action="space-invite-send"
              data-space="${esc(sp.id)}" data-user="${esc(u.id)}">Convidar</button></div>`).join('')
          : '<p class="muted" style="padding:0 16px">Todo mundo já está aqui.</p>',
          { head: 'Convidar para o Space' });
        break; }
      case 'space-invite-send': {
        const sp = spaceById(el.dataset.space); if (!sp) break;
        await api('/api/sync', { method: 'POST', body: { notifications: [{
          id: 'n_' + Date.now().toString(36), recipientId: el.dataset.user,
          actorId: S.me.id, type: 'space_invite', spaceId: sp.id,
          text: `${S.me.name} te convidou para o Space "${sp.title || 'Space'}"`,
          read: false, createdAt: new Date().toISOString() }] } });
        el.textContent = 'Convidado'; el.disabled = true;
        toast('Convite enviado.');
        break; }
      case 'space-share-post-open': {
        if (!requireAuth()) break;
        const sp = spaceById(el.dataset.space); if (!sp) break;
        const mine = S.posts.filter(p => p.authorId === S.me.id && !p.replyToId).slice(0, 15);
        const recent = S.posts.filter(p => !p.replyToId && p.authorId !== S.me.id).slice(0, 25);
        const row = (p) => { const u = userById(p.authorId);
          const cat = isOfficialCategoryAccount(u);
          return `<button class="sheet-item" data-action="space-share-post" data-search="${esc(((p.content || '') + ' ' + (cat ? '' : (u?.username || ''))).toLowerCase())}"
            data-space="${esc(sp.id)}" data-post="${esc(p.id)}">
            ${u && !cat ? avatar(u, 'avatar-32') : ''}
            <span>${esc((p.content || 'Post com mídia').slice(0, 90))}
            ${cat ? '' : `<span class="sub">@${esc(u?.username || '')}</span>`}</span></button>`; };
        openSheet(`<div class="field" style="padding:4px 16px 0"><input id="space-share-search" placeholder="Buscar post para enviar" autocomplete="off"></div>`
          + (mine.length ? '<h3 class="sheet-sub">Seus posts</h3>' + mine.map(row).join('') : '')
          + (recent.length ? '<h3 class="sheet-sub">Posts recentes</h3>' + recent.map(row).join('') : '')
          || '<p class="muted" style="padding:0 16px">Sem posts para compartilhar ainda.</p>',
          { head: 'Enviar post para a Sala' });
        break; }
      case 'space-share-post': {
        const sp = spaceById(el.dataset.space); if (!sp) break;
        await syncSpace(sp, (next) => {
          next.sharedPosts = next.sharedPosts || [];
          if (!next.sharedPosts.some(x => x.postId === el.dataset.post))
            next.sharedPosts.push({ id: 'sh_' + Date.now().toString(36),
              userId: S.me.id, postId: el.dataset.post,
              at: new Date().toISOString() });
        });
        render({ keepScroll: true });
        spacePostsSheet(spaceById(sp.id));
        toast('Post enviado para a Sala.');
        break; }
      /* ---- Grupo ---- */
      case 'room-pinned-list': {
        const d = S.roomCache[el.dataset.room]; if (!d?.room) break;
        const pins = d.room.pinnedMessages?.length ? d.room.pinnedMessages
          : d.room.pinnedMessage ? [d.room.pinnedMessage] : [];
        const canMod = ['owner', 'admin', 'moderator'].includes(d.room.role);
        openSheet(pins.map((pin, i) => `<div class="pinned-item">
            <b>Mensagem fixada nº ${i + 1}</b>
            <div class="muted">${esc(pin.authorName || '')}</div>
            <div>${esc(pin.text || '')}</div>
            ${canMod ? `<button class="btn btn-outline btn-sm" data-action="room-unpin"
              data-room="${esc(d.room.id)}" data-msg="${esc(pin.id)}">Desfixar</button>` : ''}
          </div>`).join('') || '<p class="muted" style="padding:0 16px">Nenhuma mensagem fixada.</p>',
          { head: `${pins.length} mensagens fixadas` });
        break; }
      case 'room-archive': {
        const d = S.roomCache[el.dataset.room]; if (!d?.room) break;
        const tab = el.dataset.tab || 'midia';
        const msgs = d.messages || [];
        const tabs = [['midia', 'Mídia'], ['links', 'Links'], ['docs', 'Documentos']]
          .map(([id, label]) => `<button type="button" class="tab ${tab === id ? 'active' : ''}"
            data-action="room-archive" data-room="${esc(d.room.id)}" data-tab="${id}">${label}</button>`).join('');
        let bodyHtml = '';
        if (tab === 'midia') {
          const items = msgs.filter(m => m.imageUrl || ['image', 'video'].includes(m.kind));
          bodyHtml = items.length ? `<div class="media-grid">${items.map(m =>
            m.kind === 'video' || /\.(mp4|webm|mov)(\?|$)/i.test(m.imageUrl || m.attachment?.url || '')
              ? `<span class="media-thumb"><video src="${esc(mediaUrl(m.imageUrl || m.attachment?.url))}" muted playsinline preload="none"></video></span>`
              : `<img src="${esc(mediaUrl(m.imageUrl || m.attachment?.url))}" alt="" loading="lazy">`).join('')}</div>`
            : '<p class="muted" style="padding:0 16px">Sem mídia nesta conversa ainda.</p>';
        } else if (tab === 'links') {
          const items = msgs.flatMap(m => (String(m.text || '').match(/https?:\/\/[^\s]+/g) || [])
            .map(url => ({ url, m })));
          bodyHtml = items.length ? items.map(({ url, m }) =>
            `<a class="sheet-item" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${icon('link', 20)}
              <span>${esc(url)}<span class="sub">${esc(m.authorName || '')}</span></span></a>`).join('')
            : '<p class="muted" style="padding:0 16px">Sem links nesta conversa ainda.</p>';
        } else {
          const items = msgs.filter(m => m.kind === 'file' && m.attachment);
          bodyHtml = items.length ? items.map(m =>
            `<a class="sheet-item" href="${esc(mediaUrl(m.attachment.url))}" target="_blank" rel="noopener">${icon('doc', 20)}
              <span>${esc(m.attachment.name || 'arquivo')}<span class="sub">${esc(m.authorName || '')}</span></span></a>`).join('')
            : '<p class="muted" style="padding:0 16px">Sem documentos nesta conversa ainda.</p>';
        }
        openSheet(`<nav class="tabs">${tabs}</nav>${bodyHtml}`, { head: 'Arquivo' });
        break; }
      case 'room-search-open': {
        const d = S.roomCache[el.dataset.room]; if (!d?.room) break;
        openSheet(`<div class="share-search">${icon('search', 18)}
            <input id="room-msg-search" placeholder="Buscar mensagens" autocomplete="off"></div>
          <div id="room-msg-results"></div>`, { head: 'Buscar na conversa' });
        const input = document.getElementById('room-msg-search');
        const results = document.getElementById('room-msg-results');
        input?.addEventListener('input', () => {
          const q = input.value.trim().toLowerCase();
          if (!q) { results.innerHTML = ''; return; }
          const hits = (d.messages || []).filter(m =>
            String(m.text || '').toLowerCase().includes(q)).slice(-30);
          results.innerHTML = hits.length ? hits.map(m =>
            `<div class="pinned-item"><b>${esc(m.authorNickname || m.authorName || '')}</b>
             <div>${esc(m.text || '')}</div>
             <div class="muted small num">${timeAgo(m.at)}</div></div>`).join('')
            : '<p class="muted" style="padding:0 16px">Nada encontrado.</p>';
        });
        input?.focus();
        break; }
      case 'room-more': {
        if (!S.roomCache[el.dataset.room]?.room) await ensureRoom(el.dataset.room);
        const d = S.roomCache[el.dataset.room]; if (!d?.room) break;
        openSheet(`
          <a class="sheet-item" href="#/sala/${esc(d.room.id)}">${icon('mail', 20)} Abrir conversa</a>
          <button class="sheet-item" data-action="room-archive" data-room="${esc(d.room.id)}" data-tab="midia">${icon('archive', 20)} Arquivo</button>
          <button class="sheet-item" data-action="room-search-open" data-room="${esc(d.room.id)}">${icon('search', 20)} Buscar mensagens</button>
          <button class="sheet-item" data-action="room-theme-open" data-room="${esc(d.room.id)}">${icon('palette', 20)} Tema</button>
          ${d.room.joined && d.room.ownerId !== S.me?.id
            ? `<button class="sheet-item danger" data-action="room-leave" data-room="${esc(d.room.id)}">${icon('logout', 20)} Sair</button>` : ''}`);
        break; }
      case 'room-add-member-open': {
        const d = S.roomCache[el.dataset.room]; if (!d?.room) break;
        const memberIds = new Set((d.members || []).map(m => m.id));
        const candidates = S.users.filter(u => u.id !== S.me?.id && !memberIds.has(u.id));
        openSheet(candidates.length ? candidates.slice(0, 40).map(u =>
          `<div class="user-row">${avatar(u)}
            <div class="grow"><b>${nameHtml(u)}</b><div class="muted">@${esc(u.username)}</div></div>
            <button class="btn btn-outline btn-sm" data-action="room-add-member"
              data-room="${esc(d.room.id)}" data-user="${esc(u.id)}">Adicionar</button></div>`).join('')
          : '<p class="muted" style="padding:0 16px">Todo mundo já é membro.</p>',
          { head: 'Adicionar membro' });
        break; }
      case 'room-add-member': {
        await api(`/api/rooms/${encodeURIComponent(el.dataset.room)}/members`,
          { method: 'POST', body: { userId: el.dataset.user } });
        el.textContent = 'Adicionado'; el.disabled = true;
        await ensureRoom(el.dataset.room, true);
        toast('Membro adicionado.');
        break; }
      case 'room-members-all': {
        const d = S.roomCache[el.dataset.room]; if (!d?.room) break;
        openSheet((d.members || []).map(m => `<div class="user-row">
          ${avatar({ name: m.name, username: m.handle, avatar: m.avatarUrl })}
          <div class="grow"><b>${esc(m.nickname || m.name || '')}</b>
          <div class="muted">@${esc(m.handle || '')}</div></div>
          ${['owner', 'admin'].includes(m.role) ? '<span class="role-tag">Admin</span>' : ''}
        </div>`).join(''), { head: 'Membros' });
        break; }
      case 'room-member-menu': {
        const d = S.roomCache[el.dataset.room]; if (!d?.room) break;
        const canNick = ['owner', 'admin', 'moderator'].includes(d.room.role) &&
          el.dataset.role !== 'owner';
        openSheet(`
          ${el.dataset.handle ? `<a class="sheet-item" href="#/mensagens/nova/${esc(el.dataset.handle)}">${icon('mail', 20)} Enviar mensagem a este usuário</a>` : ''}
          ${canNick ? `<button class="sheet-item" data-action="room-nickname-open"
            data-room="${esc(el.dataset.room)}" data-user="${esc(el.dataset.user)}"
            data-name="${esc(el.dataset.name)}" data-nickname="${esc(el.dataset.nickname || '')}">${icon('compose', 20)} Escolher apelido</button>` : ''}
          ${d.room.ownerId === S.me?.id && el.dataset.user !== S.me.id
            ? `<button class="sheet-item" data-action="room-role" data-room="${esc(el.dataset.room)}"
                data-user="${esc(el.dataset.user)}" data-role="${esc(el.dataset.role)}">${icon('shield', 20)} Mudar cargo (atual: ${esc(el.dataset.role)})</button>` : ''}
        `, { head: el.dataset.name || 'Membro' });
        break; }
      case 'room-nickname-open': {
        openSheet(`<form id="room-nickname-form" data-room="${esc(el.dataset.room)}" data-user="${esc(el.dataset.user)}">
          <div class="field"><label for="room-nickname-input">Apelido de ${esc(el.dataset.name)} neste grupo</label>
          <input id="room-nickname-input" maxlength="32" value="${esc(el.dataset.nickname || '')}" placeholder="Sem apelido"></div>
          <div class="page-pad" style="padding-top:0">
            <button class="btn btn-primary btn-block" type="submit">Salvar apelido</button></div>
          <p class="legal">Vazio remove o apelido. Vale só neste grupo.</p></form>`,
          { head: 'Escolher apelido' });
        break; }
      case 'room-mute-toggle': {
        const on = !el.classList.contains('on');
        const { data } = await api(
          `/api/rooms/${encodeURIComponent(el.dataset.room)}/settings`,
          { method: 'PATCH', body: { muted: on } });
        const d = S.roomCache[el.dataset.room];
        if (d) d.room = data.room;
        el.classList.toggle('on', on);
        toast(on ? 'Notificações silenciadas.' : 'Notificações ativadas.');
        break; }
      case 'room-disappearing': {
        const d = S.roomCache[el.dataset.room]; if (!d?.room) break;
        const canAdmin = ['owner', 'admin'].includes(d.room.role);
        const opt = (sec, label) => `<button class="sheet-item" data-action="room-disappearing-set"
          data-room="${esc(d.room.id)}" data-sec="${sec}" ${canAdmin ? '' : 'disabled'}>
          ${icon('clock', 20)} ${label}
          ${(d.room.disappearingSec || 0) === sec ? `<span class="check-right">${icon('check', 18)}</span>` : ''}</button>`;
        openSheet((canAdmin ? '' : '<p class="legal">Só o dono e admins mudam isso.</p>')
          + opt(0, 'Desativado') + opt(3600, '1 hora') + opt(86400, '1 dia')
          + opt(604800, '7 dias')
          + '<p class="legal">Vale para mensagens novas: elas somem do servidor depois do prazo.</p>',
          { head: 'Mensagens que desaparecem' });
        break; }
      case 'room-disappearing-set': {
        const { data } = await api(
          `/api/rooms/${encodeURIComponent(el.dataset.room)}/settings`,
          { method: 'PATCH', body: { disappearingSec: Number(el.dataset.sec) } });
        const d = S.roomCache[el.dataset.room];
        if (d) d.room = data.room;
        closeOverlay(); toast('Prazo atualizado.');
        break; }
      case 'room-theme-open': {
        const d = S.roomCache[el.dataset.room]; if (!d?.room) break;
        dmBgSheet('', { roomId: d.room.id,
          current: d.room.theme ? 'preset:' + d.room.theme : '',
          canEdit: ['owner', 'admin'].includes(d.room.role),
          adminOnly: true });
        break; }
      case 'room-invite-toggle': {
        const roomId = el.dataset.room;
        const d = S.roomCache[roomId];
        if (el.classList.contains('on')) {
          await api(`/api/rooms/${encodeURIComponent(roomId)}/invite`,
            { method: 'DELETE' });
          if (d?.room) { d.room.inviteEnabled = false; d.room.inviteCode = null; }
          el.classList.remove('on'); toast('Link de convite desativado.');
        } else {
          const { data } = await api(
            `/api/rooms/${encodeURIComponent(roomId)}/invite`,
            { method: 'POST', body: {} });
          if (d?.room) { d.room.inviteEnabled = true; d.room.inviteCode = data.inviteCode; }
          el.classList.add('on'); toast('Link de convite ativado.');
        }
        break; }
      case 'logout':
        confirmModal({
          title: 'Sair da Scorp?', body: 'Você pode entrar de novo quando quiser.',
          actionLabel: 'Sair',
          onConfirm: async () => {
            const leaving=S.me;
            await api('/api/auth/logout', { method: 'POST', body: {} }).catch(() => {});
            if(leaving) forgetAccount(leaving.id);
            const next=savedAccounts()[0];
            if(next){setToken(next.token);S.me=next.user;await refresh().catch(()=>{});toast(S.me?'Agora você é @'+S.me.username+'.':'Você saiu.');}
            else {setToken('');S.me=null;await loadState().catch(()=>{});}
            location.hash = '#/'; render();
          },
        }); break;
    }
  } catch (err) { toast(err.message || 'Algo deu errado.'); }
});
document.addEventListener('input', (e) => {
  if (e.target.id === 'space-share-search') {
    const q = e.target.value.trim().toLowerCase();
    document.querySelectorAll('[data-action="space-share-post"]').forEach(b => {
      b.style.display = !q || (b.dataset.search || '').includes(q) ? '' : 'none';
    });
  }
});
document.addEventListener('submit', async (e) => {
  // Formularios dentro de folha (overlay nasce depois do render).
  if (e.target.id === 'space-chat-form') {
    e.preventDefault();
    const input = document.getElementById('space-chat-input');
    const text = input?.value.trim(); if (!text) return;
    try {
      const linkId = /(?:\/p\/|#\/post\/|#\/curtos\/)([A-Za-z0-9_-]+)/.exec(text)?.[1];
      const linked = linkId ? postById(linkId) : null;
      if (linked) {
        const sp0 = spaceById(e.target.dataset.space);
        await syncSpace(sp0, (next) => {
          next.sharedPosts = next.sharedPosts || [];
          if (!next.sharedPosts.some(x => x.postId === linked.id))
            next.sharedPosts.push({ id: 'sh_' + Date.now().toString(36),
              userId: S.me.id, postId: linked.id, at: new Date().toISOString() });
        });
        render({ keepScroll: true });
        spacePostsSheet(spaceById(e.target.dataset.space));
        toast('Post enviado para a Sala.');
        return;
      }
      await api(`/api/spaces/${encodeURIComponent(e.target.dataset.space)}/chat`,
        { method: 'POST', body: { text } });
      await loadState();
      render({ keepScroll: true });
      spacePostsSheet(spaceById(e.target.dataset.space));
    } catch (err) { toast(err.message); }
  }
  if (e.target.id === 'space-rules-form') {
    e.preventDefault();
    const sp = spaceById(e.target.dataset.space); if (!sp) return;
    try {
      await syncSpace(sp, (next) => {
        next.rules = document.getElementById('space-rules-input')?.value.trim() || '';
      });
      closeOverlay(); toast('Regras salvas.');
    } catch (err) { toast(err.message); }
  }
  if (e.target.id === 'room-nickname-form') {
    e.preventDefault();
    const nickname = document.getElementById('room-nickname-input')?.value.trim() || null;
    try {
      await api(`/api/rooms/${encodeURIComponent(e.target.dataset.room)}/members/${encodeURIComponent(e.target.dataset.user)}/nickname`,
        { method: 'PATCH', body: { nickname } });
      await ensureRoom(e.target.dataset.room, true);
      closeOverlay(); render({ keepScroll: true });
      toast(nickname ? 'Apelido salvo.' : 'Apelido removido.');
    } catch (err) { toast(err.message); }
  }
});
document.addEventListener('input',(e)=>{
  if (e.target.id === 'gif-search') {
    clearTimeout(gifTimer);
    const q = e.target.value.trim();
    gifTimer = setTimeout(() => loadGifs(q), 350);
  }
  if (e.target.id === 'chat-list-search') {
    const q = e.target.value.trim().toLowerCase();
    document.querySelectorAll('#chat-list .conv-row[data-name]').forEach(row =>
      row.style.display = !q || row.dataset.name.includes(q) ? '' : 'none');
  }
  if (e.target.id === 'emoji-search') {
    const q = e.target.value.trim().toLowerCase();
    document.querySelectorAll('[data-action="emoji-insert"]').forEach(b =>
      b.style.display = !q || b.dataset.emoji.includes(q) ||
        (b.dataset.keys || '').includes(q) ? '' : 'none');
  }
  if (e.target.id === 'chat-input' || e.target.id === 'room-input') {
    // pílula do vídeo: digitou, mic sai e entra o enviar azul dentro
    e.target.closest('form')?.classList.toggle('has-text', !!e.target.value.trim());
    sendTyping(e.target.closest('form')?.dataset.conv ||
      e.target.closest('form')?.dataset.room);
  }
  if(e.target.id==='sheet-reply-input'){const box=document.getElementById('sheet-reply-preview');
    if(box){const html=videoLinkPreviewHtml(e.target.value);
      if(box.innerHTML!==html)box.innerHTML=html;}}
  if(e.target.id==='share-search'){const q=e.target.value.toLowerCase();
    document.querySelectorAll('#share-people [data-name]').forEach(b=>b.style.display=b.dataset.name.includes(q)?'':'none');}
  if(e.target.id==='dm-search'){const q=e.target.value.toLowerCase();
    document.querySelectorAll('#dm-people [data-name]').forEach(b=>b.style.display=b.dataset.name.includes(q)?'':'none');}
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (document.getElementById('composer-panel')) closeComposerPanel();
    else if (overlayOpen()) closeOverlay();
  }
  const ph = document.querySelector('.photo-view');
  if (ph && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
    const total = Number(ph.dataset.photoTotal) || 1;
    if (total > 1) {
      const at = Number(ph.dataset.photoIdx) || 0;
      const next = (at + (e.key === 'ArrowRight' ? 1 : -1) + total) % total;
      location.hash = `#/foto/${ph.dataset.photoPost}/${next}`;
    }
  }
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

  on('list-page-private', 'click', (e) => e.currentTarget.classList.toggle('on'));
  on('search-form', 'submit', (e) => {
    e.preventDefault();
    const q = document.getElementById('search-input').value.trim();
    saveRecentSearch(q);
    location.hash = '#/explorar' + (q ? '?q=' + encodeURIComponent(q) : '');
  });
  // Sugestões ao vivo: quanto mais digita, mais afina perfis/assuntos.
  const searchInput = document.getElementById('search-input');
  const suggestPanel = document.getElementById('search-suggest');
  searchInput?.addEventListener('input', () => {
    if (suggestPanel) suggestPanel.innerHTML = searchSuggestHtml(searchInput.value);
  });
  searchInput?.addEventListener('focus', () => {
    if (suggestPanel && !suggestPanel.innerHTML.trim())
      suggestPanel.innerHTML = searchSuggestHtml(searchInput.value);
  });
  suggestPanel?.addEventListener('click', (e) => {
    const row = e.target.closest('[data-search-term]');
    if (row) saveRecentSearch(row.dataset.searchTerm);
  });

  // Composer
  const text = document.getElementById('composer-text');
  const postBtn = document.getElementById('composer-post');
  const fileInput = document.getElementById('composer-file');
  let composerFiles = [];
  const isArtigo = parseRoute().params.get('artigo') === '1';
  let lastVideoPreview = null;
  const syncComposer = () => {
    if (!text) return;
    const vbox = document.getElementById('composer-video-preview');
    if (vbox) {
      const html = videoLinkPreviewHtml(text.value);
      if (html !== lastVideoPreview) { lastVideoPreview = html; vbox.innerHTML = html; }
    }
    const left = (isArtigo ? 10000 : S.me?.premiumTier === 'premium' ? 1000 : 280) - text.value.length;
    const count = document.getElementById('composer-count');
    if (count) { count.textContent = left; count.classList.toggle('over', left < 0); }
    const titleOk = !isArtigo || document.getElementById('article-title')?.value.trim();
    if (postBtn) postBtn.disabled = !(text.value.trim() || composerFiles.length || gifUrl || parseRoute().params.get('citar')) || left < 0 || !titleOk;
  };
  const draftKey='scorp_clean_draft' + (parseRoute().params.get('responder') ? '_reply_' + parseRoute().params.get('responder') : '');
  if(text && !text.value) text.value=localStorage.getItem(draftKey)||'';
  text?.addEventListener('input',()=>{localStorage.setItem(draftKey,text.value);syncComposer();});
  document.getElementById('composer-drafts')?.addEventListener('click',()=>{
    const d=localStorage.getItem(draftKey)||'';
    toast(d?'Rascunho salvo neste aparelho.':'Sem rascunho salvo.');
    if(d&&text){text.value=d;syncComposer();text.focus();}
  });
  let pollOn=false;
  const defaultPlaceholder = text?.placeholder || '';
  document.getElementById('composer-poll-btn')?.addEventListener('click',()=>{
    pollOn=!pollOn; const box=document.getElementById('composer-poll'); if(!box)return;
    if (text) text.placeholder = pollOn ? 'Fazer uma pergunta' : defaultPlaceholder;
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
  document.getElementById('article-title')?.addEventListener('input', syncComposer);
  let replyPolicy = 'todos';
  document.getElementById('composer-who')?.addEventListener('click', (e) => {
    const opts = [['todos', 'Todos podem responder'], ['seguidores', 'Quem você segue'],
      ['verificados', 'Contas verificadas'], ['mencionados', 'Só quem você mencionar']];
    openDropdown(`<div class="dropdown-title">Quem pode responder?</div>` + opts.map(([id, label]) =>
      `<button class="sheet-item" data-policy-opt="${id}">${icon(id === 'todos' ? 'globe' : id === 'seguidores' ? 'users' : id === 'verificados' ? 'shield' : 'user', 19)} ${label}
       ${replyPolicy === id ? `<span class="check-right">${icon('check', 17)}</span>` : ''}</button>`).join(''), e.currentTarget);
    document.querySelectorAll('[data-policy-opt]').forEach(b => b.onclick = () => {
      replyPolicy = b.dataset.policyOpt;
      const chip = document.getElementById('composer-who');
      if (chip) chip.querySelector('span').textContent = opts.find(o => o[0] === replyPolicy)[1];
      closeOverlay();
    });
  });
  const disclosure = new Set();
  const paintDisclosure = () => {
    const box = document.getElementById('composer-disclosure'); if (!box) return;
    box.innerHTML = disclosure.size ? `<div class="disclosure-chips">${[...disclosure].map(d =>
      d === 'Parceria paga'
        ? `<span class="disclosure-chip parceria">${icon('megaphone', 14)}<strong>Parceria paga</strong><button type="button" data-disc="${esc(d)}" aria-label="Remover ${esc(d)}">${icon('x', 13)}</button></span>`
        : `<span class="disclosure-chip">${esc(d)}<button type="button" data-disc="${esc(d)}" aria-label="Remover ${esc(d)}">${icon('x', 13)}</button></span>`).join('')}</div>` : '';
    box.querySelectorAll('[data-disc]').forEach(b => b.onclick = () => { disclosure.delete(b.dataset.disc); paintDisclosure(); });
  };
  document.getElementById('composer-more-btn')?.addEventListener('click', (e) => {
    const opts = ['Parceria paga', 'Feito com IA'];
    openDropdown(opts.map(o => `<button class="sheet-item" data-disc-opt="${o}">${icon(o === 'Parceria paga' ? 'megaphone' : 'zap', 19)} ${o === 'Parceria paga' ? '<span class="disc-parceria">Parceria paga</span>' : o}${disclosure.has(o) ? ' ' + icon('check', 17) : ''}</button>`).join(''), e.currentTarget);
    document.querySelectorAll('[data-disc-opt]').forEach(b => b.onclick = () => {
      disclosure.has(b.dataset.discOpt) ? disclosure.delete(b.dataset.discOpt) : disclosure.add(b.dataset.discOpt);
      paintDisclosure(); closeOverlay();
    });
  });
  const extra = document.getElementById('composer-extra');
  document.getElementById('composer-emoji-btn')?.addEventListener('click', () => {
    if (!extra) return;
    extra.innerHTML = extra.innerHTML ? '' : `<div class="emoji-grid">${['😀','😂','😍','🔥','👏','🙏','😮','😢','😡','👍','❤️','🎉','👀','💯','🤔','😴','🥳','⚽','🎮','🎵'].map(e =>
      `<button type="button" data-emoji="${e}">${e}</button>`).join('')}</div>`;
    extra.querySelectorAll('[data-emoji]').forEach(b => b.onclick = () => {
      text.value += b.dataset.emoji; text.dispatchEvent(new Event('input')); text.focus();
    });
  });
  let gifUrl = '';
  document.getElementById('composer-gif-btn')?.addEventListener('click', () => {
    if (!extra) return;
    extra.innerHTML = `<div class="field"><label for="composer-gif">Link do GIF (https)</label>
      <input id="composer-gif" type="url" placeholder="https://…/animacao.gif">
      <div class="hint" style="text-align:left">Cole o link de um GIF; ele entra como mídia do post.</div></div>`;
    document.getElementById('composer-gif').addEventListener('input', (e) => {
      gifUrl = e.target.value.trim(); syncComposer();
    });
  });
  let scheduledAt = '';
  document.getElementById('composer-schedule-btn')?.addEventListener('click', () => {
    if (!extra) return;
    extra.innerHTML = `<div class="field"><label for="composer-when">Programar para</label>
      <input id="composer-when" type="datetime-local">
      <div class="hint" style="text-align:left">O post sai no horário escolhido quando você abrir a Scorp.</div></div>`;
    document.getElementById('composer-when').addEventListener('change', (e) => {
      scheduledAt = e.target.value;
      if (postBtn) postBtn.textContent = scheduledAt ? 'Programar' : 'Postar';
      syncComposer();
    });
  });
  syncComposer();
  if (parseRoute().params.get('responder')) setTimeout(() => text?.focus(), 80);
  // Várias imagens (Ítalo 31/12): selecionar de uma vez ou ir
  // adicionando; vídeo continua um só (troca as imagens).
  const paintComposerPreview = () => {
    const prev = document.getElementById('composer-preview');
    if (!prev) return;
    prev.innerHTML = composerFiles.length
      ? `<div class="preview-grid">${composerFiles.map((f, i) => {
          const url = URL.createObjectURL(f);
          return `<div class="preview-media">${f.type.startsWith('video/')
            ? videoPlayerHtml(url) : `<img src="${url}" alt="">`}
            <button type="button" class="preview-remove" data-remove-media="${i}"
              aria-label="Remover mídia ${i + 1}">${icon('x', 16)}</button></div>`;
        }).join('')}</div>
        ${composerFiles.length > 1 ? `<p class="hint preview-count">${composerFiles.length} imagens — deslize no feed para ver todas.</p>` : ''}`
      : '';
    bindPlayers(prev);
    prev.querySelectorAll('[data-remove-media]').forEach(b => b.onclick = () => {
      composerFiles.splice(Number(b.dataset.removeMedia), 1);
      paintComposerPreview(); syncComposer();
    });
  };
  fileInput?.addEventListener('change', () => {
    const picked = [...(fileInput.files || [])];
    const video = picked.find(f => f.type.startsWith('video/'));
    if (video) composerFiles = [video];
    else {
      const images = picked.filter(f => f.type.startsWith('image/'));
      composerFiles = [...composerFiles.filter(f => f.type.startsWith('image/')),
        ...images].slice(0, 10);
      if (images.length && composerFiles.length >= 10)
        toast('Até 10 imagens por post.');
    }
    fileInput.value = '';
    paintComposerPreview();
    syncComposer();
  });
  postBtn?.addEventListener('click', async () => {
    if (!requireAuth()) return;
    postBtn.disabled = true; postBtn.textContent = 'Postando…';
    try {
      const media = [];
      for (const file of composerFiles) {
        const url = await uploadFile(file);
        if (file.type.startsWith('video/')) {
          const cap = await captureVideoPoster(file).catch(() => null);
          const poster = cap ? await uploadFile(cap.file).catch(() => '') : '';
          media.push({ type: 'video', url,
            ...(poster ? { poster } : {}),
            ...(cap?.width ? { width: cap.width, height: cap.height } : {}) });
        } else {
          const dims = await new Promise(res => {
            const img = new Image();
            img.onload = () => res({ width: img.naturalWidth, height: img.naturalHeight });
            img.onerror = () => res({});
            img.src = URL.createObjectURL(file);
          });
          media.push({ type: 'image', url, ...dims });
        }
      }
      if (gifUrl && /^https:\/\//.test(gifUrl)) media.push({ type: 'image', url: gifUrl });
      const replyId = parseRoute().params.get('responder');
      const comunidade = parseRoute().params.get('comunidade');
      const quotedPostId = parseRoute().params.get('citar') || '';
      const title = document.getElementById('article-title')?.value.trim();
      const content = (()=>{const opts=[...document.querySelectorAll('.poll-opt')].map(i=>i.value.trim()).filter(Boolean);
        return (title ? title + '\n\n' : '') + text.value.trim()+(opts.length>=2?'\n\n'+opts.map(o=>'○ '+o).join('\n'):'')+(disclosure.size?'\n\n'+[...disclosure].join(' · '):'');})();
      if (scheduledAt) {
        const when = new Date(scheduledAt).toISOString();
        await api('/api/sync', { method: 'POST', body: { scheduledPosts: [{
          id: 'sp_' + Date.now().toString(36), userId: S.me.id, content, media,
          scheduledAt: when, replyPolicy, ...(comunidade ? { communityId: comunidade } : {}),
          ...(quotedPostId ? { quotedPostId } : {}),
        }] } });
        localStorage.removeItem(draftKey);
        toast('Post programado para ' + new Date(when).toLocaleString('pt-BR') + '.');
        location.hash = '#/';
        return;
      }
      const post = {
        id: 'p_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
        authorId: S.me.id, content, media, replyPolicy,
        ...(comunidade ? { communityId: comunidade } : {}),
        ...(quotedPostId ? { quotedPostId } : {}),
        createdAt: new Date().toISOString(),
        ...(replyId ? { replyToId: replyId } : {}),
        likesCount: 0, repostsCount: 0, bookmarksCount: 0, viewsCount: 0,
        likedByUserIds: [], repostedByUserIds: [], bookmarkedByUserIds: [], viewedByUserIds: [],
      };
      await api('/api/posts', { method: 'POST', body: { posts: [post] } });
      if (replyId) recordInterest(postById(replyId), 'comment');
      localStorage.removeItem(draftKey);
      await loadState();
      toast(replyId ? 'Resposta publicada.' : 'Post publicado.');
      location.hash = comunidade ? '#/comunidade/' + comunidade : replyId ? '#/post/' + replyId : '#/post/' + post.id;
    } catch (e2) {
      toast(e2.message); postBtn.disabled = false;
      postBtn.textContent = parseRoute().params.get('responder') ? 'Responder' : 'Postar';
    }
  });

  // Veio do menu longo do FAB (?abrir=…): já abre a ferramenta escolhida.
  const abrir = text ? parseRoute().params.get('abrir') : '';
  if (abrir && composeOpenHandled !== location.hash) {
    composeOpenHandled = location.hash;
    const focus = (sel) => setTimeout(() => document.querySelector(sel)?.focus(), 60);
    if (abrir === 'gif') { document.getElementById('composer-gif-btn')?.click(); focus('#composer-gif'); }
    else if (abrir === 'enquete') { document.getElementById('composer-poll-btn')?.click(); focus('.poll-opt'); }
    else if (abrir === 'programar') { document.getElementById('composer-schedule-btn')?.click(); focus('#composer-when'); }
    else if (abrir === 'rascunhos') document.getElementById('composer-drafts')?.click();
    else if (abrir === 'midia') setTimeout(() => fileInput?.click(), 60);
  }

  on('chat-file', 'change', (e) => {
    if (e.target.files?.[0]) toast('Foto pronta: toque em enviar.'); });
  on('room-file', 'change', (e) => {
    if (e.target.files?.[0]) toast('Arquivo pronto: toque em enviar.'); });
  on('chat-form', 'submit', async (e) => {
    e.preventDefault();
    closeComposerPanel();
    if (!requireAuth()) return;
    const input = document.getElementById('chat-input');
    const content = input.value.trim();
    const chatFile = document.getElementById('chat-file')?.files?.[0];
    if (!content && !chatFile) return;
    const otherId = e.target.dataset.other;
    try {
      const conv = await sendDm(otherId, e.target.dataset.conv, content,
        chatFile ? await uploadFile(chatFile) : '');
      input.value = '';
      await loadState();
      if (parseRoute().parts[1] !== conv.id) location.hash = '#/mensagens/' + conv.id;
      else render({ keepScroll: true });
    } catch (e2) { toast(e2.message); }
  });

  on('dm-password-form', 'submit', async (e) => {
    e.preventDefault(); err('dm-pw-error', '');
    const mode = e.target.dataset.mode;
    const pw = document.getElementById('dm-pw')?.value || '';
    const btn = e.target.querySelector('button[type="submit"]');
    if (mode === 'create' &&
        pw !== (document.getElementById('dm-pw2')?.value || '')) {
      err('dm-pw-error', 'As senhas não são iguais. Confira e tente de novo.');
      return;
    }
    if (btn) btn.disabled = true;
    try {
      const { data } = await api(mode === 'create'
        ? '/api/dm/password' : '/api/dm/password/verify',
        { method: 'POST', body: { password: pw } });
      if (data.user) S.me = { ...S.me, ...data.user };
      else if (S.me) S.me = { ...S.me, dmPasswordSet: true };
      markDmUnlocked();
      toast(mode === 'create' ? 'Senha da DM criada.' : 'Mensagens desbloqueadas.');
      render();
    } catch (e2) {
      err('dm-pw-error', e2.message);
      if (btn) btn.disabled = false;
    }
  });
  on('dm-password-reset', 'submit', async (e) => {
    e.preventDefault(); err('dm-reset-error', '');
    const btn = e.target.querySelector('button[type="submit"]');
    if (btn) btn.disabled = true;
    try {
      const { data } = await api('/api/dm/password', { method: 'POST', body: {
        password: document.getElementById('dm-reset-new')?.value || '',
        accountPassword: document.getElementById('dm-reset-account')?.value || '',
      } });
      if (data.user) S.me = { ...S.me, ...data.user };
      else if (S.me) S.me = { ...S.me, dmPasswordSet: true };
      markDmUnlocked();
      toast('Senha da DM redefinida.');
      render();
    } catch (e2) {
      err('dm-reset-error', e2.message);
      if (btn) btn.disabled = false;
    }
  });

  on('login-form', 'submit', async (e) => {
    e.preventDefault(); err('auth-error', '');
    try {
      const { data } = await api('/api/auth/login', { method: 'POST', body: {
        identifier: document.getElementById('login-id').value.trim(),
        password: document.getElementById('login-pw').value,
      } });
      setToken(data.token); S.me = data.user; rememberAccount(data.user,data.token);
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
  const regDraft = () => { try { return JSON.parse(sessionStorage.getItem('scorp_reg') || '{}'); } catch { return {}; } };
  {
    const d = regDraft();
    const fill = (id, v) => { const n = document.getElementById(id); if (n && v) n.value = v; };
    fill('reg-name', d.name); fill('reg-email', d.email); fill('reg-birth', d.birthDate);
    fill('reg-username', d.username);
    const review = document.getElementById('reg-review');
    if (review) review.innerHTML = `<b>${esc(d.name || '')}</b><div class="muted">@${esc(d.username || '')}</div>
      <div class="muted">${esc(d.email || '')}</div>
      <p class="muted" style="margin:10px 0 0">Ao criar a conta você confirma que tem 18 anos ou mais.</p>`;
  }
  on('register-form', 'submit', async (e) => {
    e.preventDefault(); err('auth-error', '');
    const step = Number(e.target.dataset.step) || 1;
    const d = regDraft();
    const grab = (id, key) => { const n = document.getElementById(id); if (n) d[key] = n.value.trim(); };
    grab('reg-name', 'name'); grab('reg-email', 'email'); grab('reg-birth', 'birthDate');
    grab('reg-username', 'username');
    const pw = document.getElementById('reg-pw')?.value || '';
    if (step < 6) {
      const need = { 1: ['name', 'Digite seu nome.'], 2: ['email', 'Digite seu e-mail.'],
        3: ['birthDate', 'Digite sua data de nascimento.'], 4: ['username', 'Escolha seu @.'] }[step];
      if (need && !d[need[0]]) { err('auth-error', need[1]); return; }
      if (step === 3) {
        const age = (Date.now() - Date.parse(d.birthDate)) / (365.25 * 864e5);
        if (!(age >= 18)) { err('auth-error', 'A Scorp é só para maiores de 18 anos.'); return; }
      }
      if (step === 5) {
        if (pw.length < 6) { err('auth-error', 'A senha deve ter pelo menos 6 caracteres.'); return; }
        sessionStorage.setItem('scorp_reg_pw', pw);
      }
      sessionStorage.setItem('scorp_reg', JSON.stringify(d));
      location.hash = '#/entrar?modo=criar&passo=' + (step + 1);
      return;
    }
    try {
      const { data } = await api('/api/auth/register', { method: 'POST', body: {
        name: d.name, username: String(d.username || '').replace(/^@/, ''),
        email: d.email, birthDate: d.birthDate,
        receiveCategoryContent: d.receiveCategoryContent !== false,
        password: sessionStorage.getItem('scorp_reg_pw') || '',
      } });
      sessionStorage.removeItem('scorp_reg'); sessionStorage.removeItem('scorp_reg_pw');
      setToken(data.token); S.me = data.user; rememberAccount(data.user,data.token);
      setReceiveCategoryContent(d.receiveCategoryContent !== false);
      await loadState();
      pendingWelcomeUser = data.user;
      location.hash = '#/';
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
        bannerDisabled: document.getElementById('edit-banner-disabled')
          ?.classList.contains('on') || false,
      };
      const avatarFile = document.getElementById('edit-avatar').files?.[0];
      const bannerFile = document.getElementById('edit-banner').files?.[0];
      if (avatarFile) body.avatar = await uploadFile(avatarFile);
      if (bannerFile) body.banner = await uploadFile(bannerFile);
      const { data } = await api('/api/auth/profile', { method: 'PATCH', body });
      if (data.user) S.me = { ...data.user,
        bannerDisabled: typeof data.user.bannerDisabled === 'boolean'
          ? data.user.bannerDisabled : body.bannerDisabled };
      else if (S.me) S.me = { ...S.me, bannerDisabled: body.bannerDisabled };
      setBannerDisabled(S.me?.id, body.bannerDisabled);
      await loadState();
      if (S.me && typeof S.me.bannerDisabled !== 'boolean')
        S.me = { ...S.me, bannerDisabled: body.bannerDisabled };
      toast('Perfil salvo.');
      location.hash = '#/perfil/' + S.me.username;
    } catch (e2) { err('edit-error', e2.message); }
  };
  on('edit-form', 'submit', (e) => { e.preventDefault(); saveEdit(); });
  on('edit-save', 'click', saveEdit);

  on('rail-search', 'submit', (e) => {
    e.preventDefault();
    const q = document.getElementById('rail-search-input').value.trim();
    location.hash = '#/explorar' + (q ? '?q=' + encodeURIComponent(q) : '');
  });

  on('username-form', 'submit', async (e) => {
    e.preventDefault(); err('username-error', '');
    try {
      const u = document.getElementById('set-username').value.trim().replace(/^@/, '');
      await api('/api/auth/username', { method: 'PATCH', body: { username: u } });
      await refresh(); toast('Agora você é @' + u + '.'); render({ keepScroll: true });
    } catch (e2) { err('username-error', e2.message); }
  });

  // segmented generico (visibilidade)
  document.querySelectorAll('#room-vis button, #space-vis button, #comm-vis button')
    .forEach(b => b.addEventListener('click', () => {
      b.parentElement.querySelectorAll('button').forEach(x => x.classList.toggle('active', x === b));
    }));
  const visOf = (id) => document.querySelector('#' + id + ' button.active')?.dataset.vis || 'public';

  on('room-form', 'submit', async (e) => {
    e.preventDefault(); err('room-error', '');
    try {
      const { data } = await api('/api/rooms', { method: 'POST', body: {
        kind: e.target.dataset.kind,
        name: document.getElementById('room-name').value.trim(),
        handle: document.getElementById('room-handle').value.trim() || undefined,
        description: document.getElementById('room-desc').value.trim(),
        visibility: visOf('room-vis'),
      } });
      S.rooms = null;
      location.hash = '#/sala/' + data.room.id;
    } catch (e2) { err('room-error', e2.message); }
  });

  let roomPoll = null;
  document.getElementById('room-poll-btn')?.addEventListener('click', () => {
    const q = prompt('Pergunta da enquete');
    if (!q) return;
    const o1 = prompt('Opção 1'); if (!o1) return;
    const o2 = prompt('Opção 2'); if (!o2) return;
    roomPoll = { question: q, options: [o1, o2] };
    toast('Enquete pronta: toque em enviar.');
  });
  on('room-form-msg', 'submit', async (e) => {
    e.preventDefault();
    closeComposerPanel();
    const roomId = e.target.dataset.room;
    const input = document.getElementById('room-input');
    const text = input.value.trim();
    const file = document.getElementById('room-file')?.files?.[0];
    const chip = document.getElementById('room-reply-chip');
    const replyToId = chip && !chip.hidden ? chip.dataset.replyTo : '';
    if (!text && !file && !roomPoll) return;
    try {
      const body = { text };
      if (replyToId) body.replyToId = replyToId;
      if (roomPoll) { body.kind = 'poll'; body.poll = roomPoll; }
      else if (file) {
        const url = await uploadFile(file);
        const pathOnly = url.replace(/^https?:\/\/[^/]+/, '');
        if (file.type.startsWith('image/')) body.imageUrl = pathOnly;
        else {
          body.kind = file.type.startsWith('video/') ? 'video' : 'audio';
          body.attachmentUrl = pathOnly; body.attachmentName = file.name;
        }
      }
      await api(`/api/rooms/${encodeURIComponent(roomId)}/messages`, { method: 'POST', body });
      input.value = ''; roomPoll = null;
      if (chip) { chip.hidden = true; chip.dataset.replyTo = ''; }
      await ensureRoom(roomId, true); render({ keepScroll: true });
      window.scrollTo(0, document.body.scrollHeight);
    } catch (e2) { toast(e2.message); }
  });

  on('space-form', 'submit', async (e) => {
    e.preventDefault(); err('space-error', '');
    const title = document.getElementById('space-title').value.trim();
    if (!title) { err('space-error', 'Dê um título ao Space.'); return; }
    const sp = {
      id: 'space_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
      title, hostId: S.me.id, status: 'live', visibility: visOf('space-vis'),
      isPrivate: visOf('space-vis') === 'private', isRecorded: true,
      rules: document.getElementById('space-rules')?.value.trim() || '',
      participants: [{ userId: S.me.id, id: S.me.id, name: S.me.name, username: S.me.username, role: 'host' }],
      chatMessages: [], reactions: [], sharedPosts: [],
      createdAt: new Date().toISOString(),
    };
    try {
      await api('/api/sync', { method: 'POST', body: { spaces: [sp] } });
      await loadState();
      location.hash = '#/space/' + sp.id;
    } catch (e2) { err('space-error', e2.message); }
  });
  document.getElementById('space-mic')?.addEventListener('click', (e) => {
    const sp = S.spaces.find(x => x.id === e.currentTarget.dataset.space);
    if (['host', 'cohost', 'speaker'].includes(spaceRole(sp, S.me?.id)))
      toggleSpaceMic(e.currentTarget.dataset.space, e.currentTarget);
  });
  on('space-chat-form', 'submit', async (e) => {
    e.preventDefault();
    const input = document.getElementById('space-chat-input');
    const text = input.value.trim(); if (!text) return;
    try {
      await api(`/api/spaces/${encodeURIComponent(e.target.dataset.space)}/chat`,
        { method: 'POST', body: { text } });
      input.value = '';
      await loadState(); render({ keepScroll: true });
    } catch (e2) { toast(e2.message); }
  });

  on('community-form', 'submit', async (e) => {
    e.preventDefault(); err('comm-error', '');
    const name = document.getElementById('comm-name').value.trim();
    if (!name) { err('comm-error', 'Dê um nome à comunidade.'); return; }
    const c = {
      id: 'comm_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
      name, description: document.getElementById('comm-desc').value.trim(),
      ownerId: S.me.id, memberIds: [S.me.id], membersCount: 1,
      visibility: visOf('comm-vis'), isPrivate: visOf('comm-vis') === 'private',
      createdAt: new Date().toISOString(),
    };
    try {
      await api('/api/sync', { method: 'POST', body: { communities: [c] } });
      await loadState();
      location.hash = '#/comunidade/' + c.id;
    } catch (e2) { err('comm-error', e2.message); }
  });

  document.getElementById('adw-publish')?.addEventListener('click', async (e) => {
    err('adw-error', '');
    const draft = JSON.parse(sessionStorage.getItem('scorp_ad_draft') || '{}');
    e.currentTarget.disabled = true;
    try {
      const { data } = await api('/api/ads', { method: 'POST', body: {
        placement: 'search', title: draft.title || '', text: draft.text || '',
        advertiser: draft.advertiser || '', url: draft.url || '',
        imageUrl: draft.imageUrl || '',
      } });
      if (S.ads) S.ads.credit = data.credit;
      sessionStorage.removeItem('scorp_ad_draft');
      await loadAds();
      toast('Campanha publicada na Pesquisa.');
      location.hash = '#/empresas';
    } catch (e2) { err('adw-error', e2.message); e.currentTarget.disabled = false; }
  });
}

// ---------- puxar pra atualizar (Ítalo 31/12): a logo NÃO sai do
// lugar e nada desce; deslizando ela DIMINUI, soltou no ponto vira
// o GIF da logo animando enquanto atualiza e volta ao normal. ----------
const pullGifPreload = new Image(); pullGifPreload.src = './assets/logo-pull.gif';
let pullStartY = null, pullDist = 0, pullBusy = false;
const PULL_OK = new Set([undefined, 'explorar', 'notificacoes', 'perfil', 'salvos', 'premium', 'configuracoes']);
function pullEligible() {
  const { parts } = parseRoute();
  if (parts[0] === 'mensagens') return !parts[1];
  return PULL_OK.has(parts[0]);
}
const pullLogoEl = () => document.querySelector('.topbar .logo-mark') || document.querySelector('.logo-mark');
function setPull(dist, refreshing = false) {
  pullDist = dist;
  const el = pullLogoEl();
  if (!el || refreshing) return;
  if (dist <= 0) { el.style.opacity = ''; el.style.transform = ''; return; }
  const t = Math.min(dist / 64, 1); // 0 no repouso, 1 no ponto de atualizar
  el.style.transform = `scale(${(1 - 0.38 * t).toFixed(3)})`; // diminui deslizando
  el.style.opacity = String(1 - 0.45 * t); // clareia deslizando
}
// Soltou: troca a logo do topbar pelo GIF animado (cache-bust p/
// animação começar do início) e devolve a logo normal no fim.
function pullGifOn() {
  const el = pullLogoEl();
  if (!el || el.dataset.pullGif) return null;
  const r = { width: el.offsetWidth, height: el.offsetHeight }; // sem o scale do pull
  const wrap = document.createElement('span');
  wrap.className = 'pull-gif-wrap';
  wrap.style.width = r.width + 'px'; wrap.style.height = r.height + 'px';
  // Mesmo tamanho/lugar/posicao da logo: canvas 370x337 mapeado da
  // caixa 256 da logo, deslocado -74/-37 p/ o desenho final coincidir
  // com ela; overflow visivel = animacao inteira, nada cortado.
  wrap.innerHTML = `<img src="./assets/logo-pull.gif?t=${Date.now()}" alt="Atualizando" style="width:${(r.width * 370 / 256).toFixed(2)}px;height:${(r.height * 337 / 256).toFixed(2)}px;left:${(-74 * r.width / 256).toFixed(2)}px;top:${(-37 * r.height / 256).toFixed(2)}px">`;
  el.replaceWith(wrap);
  return { wrap, original: el };
}
function pullGifOff(state) {
  if (!state) return;
  if (state.wrap.isConnected) state.wrap.replaceWith(state.original);
  const el = pullLogoEl();
  if (el) { el.style.opacity = ''; el.style.transform = ''; }
}
async function pullRefresh() {
  if (pullBusy) return;
  pullBusy = true;
  document.body.classList.add('refreshing');
  const gif = pullGifOn();
  let ok = true;
  // Ítalo 31/12: a animação aparece primeiro e SÓ carrega depois que
  // ela termina (GIF logo-pull.gif = 5120ms), aí volta
  // a logo nova já com o feed atualizado.
  await new Promise((r) => setTimeout(r, 5120));
  try {
    await refresh();
    S.newPosts = 0;
    rotateDelivery();
  } catch (e) { ok = false; toast('Não deu pra atualizar: ' + e.message); }
  pullGifOff(gif);
  if (ok) render({ keepScroll: true });
  document.body.classList.remove('refreshing');
  setPull(0);
  pullBusy = false;
}
document.addEventListener('touchstart', (e) => {
  pullStartY = (!pullBusy && window.scrollY <= 0 && pullEligible() && !overlayOpen()
    && !e.target.closest('input,textarea,select,video,[contenteditable]'))
    ? e.touches[0].clientY : null;
}, { passive: true });
document.addEventListener('touchmove', (e) => {
  if (pullStartY === null || pullBusy) return;
  const dy = e.touches[0].clientY - pullStartY;
  if (dy <= 0 || window.scrollY > 0) { setPull(0); return; }
  if (dy > 8) e.preventDefault(); // página não desce junto
  setPull(dy * 0.55);
}, { passive: false });
document.addEventListener('touchend', () => {
  if (pullStartY === null) return;
  pullStartY = null;
  if (pullDist >= 64) pullRefresh(); else setPull(0);
}, { passive: true });
document.addEventListener('touchcancel', () => { pullStartY = null; if (!pullBusy) setPull(0); }, { passive: true });

// ---------- boot ----------
// SW do site antigo (remendado) nesta origem serve cache velho: se ele controla a pagina, registra o sw.js novo, que se
// desregistra, apaga os caches e recarrega. Sem controller, nada registra.
if ('serviceWorker' in navigator && navigator.serviceWorker.controller)
  navigator.serviceWorker.register('/sw.js').catch(() => {});
applyTheme();
document.addEventListener('submit', async (e) => {
  if (e.target.id === 'folder-form') {
    e.preventDefault();
    const name = document.getElementById('folder-name')?.value.trim();
    if (!name) return;
    const fs = folders();
    fs[name] = [...new Set([...(fs[name] || []), e.target.dataset.post])];
    localStorage.setItem('scorp_clean_folders', JSON.stringify(fs));
    closeOverlay(); toast(`Adicionado à pasta ${name}.`);
  }
  if (e.target.id === 'list-create-form') {
    e.preventDefault();
    const name = document.getElementById('list-name')?.value.trim();
    if (!name) return;
    const ls = lists();
    const l = { id: 'l_' + Date.now().toString(36), name, desc: '', private: false,
      memberIds: e.target.dataset.user ? [e.target.dataset.user] : [],
      createdAt: new Date().toISOString() };
    ls.unshift(l); saveLists(ls);
    const u = userById(e.target.dataset.user);
    toast(`Lista ${name} criada.`);
    if (u) listsSheet(u); else closeOverlay();
  }
  if (e.target.id === 'list-page-form') {
    e.preventDefault();
    const name = document.getElementById('list-page-name')?.value.trim();
    if (!name) { toast('Dê um nome para a lista.'); return; }
    const ls = lists();
    const l = { id: 'l_' + Date.now().toString(36), name,
      desc: document.getElementById('list-page-desc')?.value.trim() || '',
      private: document.getElementById('list-page-private')?.classList.contains('on') || false,
      memberIds: [], createdAt: new Date().toISOString() };
    ls.unshift(l); saveLists(ls);
    toast(`Lista ${name} criada.`);
    location.hash = '#/lista/' + l.id;
  }
  if (e.target.id === 'sheet-reply-form') {
    e.preventDefault();
    if (!requireAuth()) return;
    const input = document.getElementById('sheet-reply-input');
    const content = input.value.trim(); if (!content) return;
    const post = { id: 'p_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
      authorId: S.me.id, content, media: [], replyToId: e.target.dataset.post,
      createdAt: new Date().toISOString(), likesCount: 0, repostsCount: 0,
      bookmarksCount: 0, viewsCount: 0, likedByUserIds: [], repostedByUserIds: [],
      bookmarkedByUserIds: [], viewedByUserIds: [] };
    try {
      await api('/api/posts', { method: 'POST', body: { posts: [post] } });
      recordInterest(postById(e.target.dataset.post), 'comment');
      await loadState();
      const parent = postById(e.target.dataset.post);
      if (parent) repliesSheet(parent);
      toast('Resposta publicada.');
    } catch (err) { toast(err.message); }
  }
});
window.addEventListener('hashchange', () => render());
(async () => {
  render(); // casca imediata em skeleton shimmer, sem fantasma de dados antigos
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
  publishDueScheduled().catch(() => {});
})();
async function publishDueScheduled() {
  if (!S.me) return;
  const { data } = await api('/api/state');
  const due = (data.scheduledPosts || []).filter(x =>
    (x.userId === S.me.id) && Date.parse(x.scheduledAt || 0) <= Date.now() && !x.publishedAt);
  for (const item of due) {
    await api('/api/posts', { method: 'POST', body: { posts: [{
      id: 'p_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
      authorId: S.me.id, content: item.content || '', media: item.media || [],
      replyPolicy: item.replyPolicy || 'todos',
      ...(item.communityId ? { communityId: item.communityId } : {}),
      ...(item.quotedPostId ? { quotedPostId: item.quotedPostId } : {}),
      createdAt: new Date().toISOString(),
      likesCount: 0, repostsCount: 0, bookmarksCount: 0, viewsCount: 0,
      likedByUserIds: [], repostedByUserIds: [], bookmarkedByUserIds: [], viewedByUserIds: [],
    }] } });
    await api('/api/sync', { method: 'POST', body: { scheduledPosts: [{ ...item, publishedAt: new Date().toISOString() }] } });
  }
  if (due.length) { await loadState(); render({ keepScroll: true }); toast('Post programado publicado.'); }
}
// Acesso p/ prova automatizada local (screenshots/testes de clique).
window.__scorp = { S, render, loadState, loadAds, pullRefresh, setPull };
