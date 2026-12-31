// Telas principais. Cada função devolve o HTML de UMA rota;
// o roteador substitui #app inteiro (nunca página sobre página).
import { icon, seal, logo } from './icons.js?v=20261231feedinfinito';
import { mediaUrl } from './api.js?v=20261231feedinfinito';
import { S, userById, userByHandle, postById, isFollowing, followersOf, followingOf, spaceLive, hiddenPostIds, isCategoryPost, isShortsOnly, isOfficialCategoryAccount, receiveCategoryContent, interleaveCategoryPosts, orderShorts, bannerDisabledFor, postCategory, professionFor } from './store.js?v=20261231feedinfinito';
import { esc, fmt, timeAgo, fullDate, richText, avatar, nameHtml, sealKind, sealFor, postHtml, actionsHtml, mediaHtml, userRow, clampText, quoteCardHtml, affiliationHtml, isLogoAvatar, handleOf, postDisplayText, originalOverlayHtml, spaceCardHtml, sourceCreditHtml, posterFor, sealKind as sealKindOf } from './ui.js?v=20261231feedinfinito';
import { logo as logoMark } from './icons.js?v=20261231feedinfinito';
import { feedSkeleton } from './skeleton.js?v=20261231feedinfinito';

export const topbar = (inner) => `<header class="topbar">${inner}</header>`;
export const backBar = (title, right = '') => topbar(
  `<div class="topbar-row"><button class="icon-btn" data-action="back" aria-label="Voltar">${icon('back', 20)}</button>
   <span class="page-title">${esc(title)}</span><span class="spacer"></span>${right}</div>`);
export const followBtn = (u, cls = 'btn-sm') => {
  if (S.me && S.me.id === u.id) return '';
  if (!S.me) return `<a class="btn btn-primary ${cls}" href="#/entrar">Seguir</a>`;
  const f = isFollowing(u.id);
  return `<button class="btn ${f ? 'btn-outline' : 'btn-primary'} ${cls}" data-action="follow-toggle" data-user="${esc(u.id)}">${f ? 'Seguindo' : 'Seguir'}</button>`;
};

/* ---------------- Feed ---------------- */
const normCat = (v) => String(v || '').toLowerCase()
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
export const FEED_BATCH = 30;
function feedList() {
  const tab = S.me ? S.feedTab : 'para-voce';
  const hidden = new Set([...(S.mutedUserIds||[]), ...(S.blockedUserIds||[])]);
  const hiddenPosts = new Set(hiddenPostIds());
  const topLevel = S.posts.filter(p => !p.replyToId && !hidden.has(p.authorId) && !hiddenPosts.has(p.id));
  let list = [];
  if (tab === 'seguindo' && S.me) {
    const following = new Set([...(S.followEdges[S.me.id] || []), S.me.id]);
    for (const p of S.posts) {
      if (hiddenPosts.has(p.id)) continue;
      if (!p.replyToId && following.has(p.authorId)) list.push({ p });
      const reposters = (p.repostedByUserIds || []).filter(id => following.has(id) && id !== p.authorId);
      for (const rid of reposters) list.push({ p, repostedBy: userById(rid) });
    }
  } else list = topLevel.map(p => ({ p }));
  // shortsOnly: so nos Curtos, nunca no feed (Para voce, Seguindo
  // e repost de quem segue inclusive).
  list = list.filter(({ p }) => !isShortsOnly(p));
  // Categorias no feed: desligado nas Configurações/cadastro some;
  // ligado, o Para você ranqueia por afinidade e intercala
  // (1 de categoria a cada 3 reais). Seguindo mantém a ordem.
  if (!receiveCategoryContent()) list = list.filter(({ p }) => !isCategoryPost(p));
  else if (tab !== 'seguindo') list = interleaveCategoryPosts(list, { loggedOut: !S.me });
  return { tab, list };
}
// Lote seguinte do feed (rolagem infinita): mesma lista, fatia
// seguinte, sem re-render da pagina.
export function feedNextBatchHtml(from) {
  const { list } = feedList();
  const slice = list.slice(from, from + FEED_BATCH);
  return { html: slice.map(({ p, repostedBy }) =>
      postHtml(p, { repostedBy, feed: true })).join(''),
    count: slice.length, total: list.length };
}
export function feedView(params = new URLSearchParams()) {
  const { tab, list } = feedList();
  const shown = Math.max(FEED_BATCH, S.feedShown || FEED_BATCH);
  const me = S.me;
  return `<div class="col">
    ${topbar(`<div class="topbar-row topbar-row--feed">
      <button class="icon-btn" data-action="drawer" aria-label="Menu">${me ? avatar(me, 'avatar-32') : `<span class="avatar-fallback" style="width:32px;height:32px">${icon('user', 18)}</span>`}</button>
      <span class="logo" aria-label="Scorp">${logo(32)}</span>
      ${me ? '<span></span>' : `<a class="btn btn-outline btn-sm" href="#/entrar">Entrar</a>`}
    </div>
    <nav class="tabs" role="tablist">
      <button class="tab ${tab === 'para-voce' ? 'active' : ''}" data-action="feed-tab" data-tab="para-voce">Para você</button>
      <button class="tab ${tab === 'seguindo' ? 'active' : ''}" data-action="feed-tab" data-tab="seguindo">Seguindo</button>
    </nav>`)}
    ${S.newPosts ? `<button class="show-new" data-action="show-new"><span class="show-new-avs">${(S.newPostAuthors||[]).slice(0,3).map(id=>avatar(userById(id),'avatar-20')).join('')}</span> Mostrar ${S.newPosts} post${S.newPosts>1?'s':''}</button>` : ''}
    ${S.spaces.filter(spaceLive).slice(0,3).map(sp=>{const h=userById(sp.hostId);
      const n=(sp.participants||[]).length+(sp.anonymousCount||0);
      return `<button type="button" class="live-strip live-strip--red" data-action="space-preview" data-space="${esc(sp.id)}">
      ${h?avatar(h,'avatar-32'):''}<span class="live-dot" aria-hidden="true"></span>
      <span class="grow-left"><b>${esc(sp.title||'Space')}</b>
      <span class="sub-line">${h?`@${esc(h.username)} está ao vivo · `:''}<span class="num">${fmt(n)}</span> ouvindo</span></span>${icon('chevR',18)}</button>`;}).join('')}
    ${!S.ready ? feedSkeleton()
      : list.length ? list.slice(0, shown).map(({ p, repostedBy }) => postHtml(p, { repostedBy, feed: true })).join('') +
        (list.length > shown ? `<div data-feed-sentinel aria-hidden="true" style="height:1px"></div>` : '')
      : tab === 'seguindo'
        ? `<div class="empty"><h2>${me ? 'Nada por aqui ainda' : 'Entre para ver quem você segue'}</h2>
           <p>${me ? 'Siga pessoas para ver os posts delas nesta aba.' : 'Sua aba Seguindo aparece depois do login.'}</p></div>
           ${me ? whoToFollow() : `<div class="center"><a class="btn btn-primary" href="#/entrar">Entrar</a></div>`}`
        : `<div class="empty"><h2>Sem posts ainda</h2><p>Quando alguém postar, aparece aqui.</p></div>`}
  </div>`;
}
export function whoToFollow(limit = 5, title = 'Quem seguir', excludeId = '') {
  const candidates = S.users.filter(u => u.id !== excludeId &&
    !isOfficialCategoryAccount(u) &&
    (!S.me || (u.id !== S.me.id && !isFollowing(u.id)))).slice(0, limit);
  if (!candidates.length) return '';
  return (title?`<h2 class="section-title">${title}</h2>`:'') +
    candidates.map(u => userRow(u, followBtn(u))).join('');
}

/* ---------------- Explorar + anúncio ---------------- */
export function adHtml(ad) {
  if (!ad) return '';
  // Anúncio da casa: imagem local (a remota demorava e ficava cinza).
  const house = ad.id === 'ad_house_clash' ||
    String(ad.imageUrl || '').includes('ads-clash-royale');
  const img = house ? './assets/ads-clash-royale.jpg' : mediaUrl(ad.imageUrl);
  return `<div class="ad-wrap">
    <div class="ad-card" data-action="ad-open" data-url="${esc(ad.url || '')}" role="link" tabindex="0">
      <img src="${esc(img || './assets/ads-clash-royale.jpg')}" alt="" loading="eager" onerror="this.onerror=null;this.src='./assets/ads-clash-royale.jpg'">
      <div class="ad-body"><div class="ad-title">${esc(ad.title)}</div>
      <div class="ad-text">${esc(ad.text)}</div>
      ${ad.advertiser ? `<div class="ad-text">${esc(ad.advertiser)}</div>` : ''}</div>
    </div>
    <div class="ad-foot">
      <span class="ad-badge">${esc(ad.label || 'Anúncio')}</span>
      <button class="btn btn-sm ad-cta" data-action="ad-open" data-url="${esc(ad.url || '')}">${esc(ad.cta || 'Saiba mais')}</button>
    </div>
  </div>`;
}
// Pesquisa (Ítalo 31/12): página própria só com Recentes +
// pesquisas possíveis; conforme digita, afina perfis/assuntos.
export const recentSearches = () => {
  try { return JSON.parse(localStorage.getItem('scorp_recent_searches') || '[]')
    .filter(x => typeof x === 'string' && x.trim()).slice(0, 8); }
  catch { return []; }
};
export function saveRecentSearch(q) {
  q = String(q || '').trim(); if (!q) return;
  try {
    const list = [q, ...recentSearches().filter(x =>
      x.toLowerCase() !== q.toLowerCase())].slice(0, 8);
    localStorage.setItem('scorp_recent_searches', JSON.stringify(list));
  } catch {}
}
export function searchSuggestHtml(raw = '') {
  const q = String(raw || '').trim();
  const ql = q.toLowerCase().replace(/^[@#]/, '');
  const norm = (s) => String(s || '').toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const qn = norm(ql);
  const people = S.users
    .filter(u => !isOfficialCategoryAccount(u) && (!S.me || u.id !== S.me.id))
    .filter(u => !qn || norm(u.name).includes(qn) || norm(u.username).includes(qn))
    .sort((a, b) => (b.followersCount || 0) - (a.followersCount || 0))
    .slice(0, q ? 8 : 5);
  const tags = new Map();
  for (const p of S.posts) {
    if (isShortsOnly(p)) continue;
    for (const m of String(p.content || '').matchAll(/#([\p{L}\p{N}_]+)/gu))
      tags.set(m[1], (tags.get(m[1]) || 0) + 1);
  }
  const tagList = [...tags.entries()]
    .filter(([t]) => !qn || norm(t).includes(qn))
    .sort((a, b) => b[1] - a[1]).slice(0, q ? 5 : 4);
  const recents = q ? [] : recentSearches();
  const termRow = (term, label, sub = '') =>
    `<a class="search-suggest-row" href="#/explorar?q=${encodeURIComponent(term)}" data-search-term="${esc(term)}">
      <span class="search-suggest-ic">${icon(term.startsWith('#') ? 'chart' : 'clock', 19)}</span>
      <span class="grow"><b>${esc(label)}</b>${sub ? `<span class="muted block">${esc(sub)}</span>` : ''}</span>
      ${icon('chevR', 17)}</a>`;
  return `<div class="search-suggest" aria-label="Sugestões de pesquisa">
    ${recents.length ? `<div class="search-suggest-head"><h2>Recentes</h2>
      <button type="button" data-action="search-clear-recents">Limpar</button></div>
      ${recents.map(t => termRow(t, t)).join('')}` : ''}
    ${q ? termRow(q, `Buscar por “${q}”`) : ''}
    ${people.length ? `<h2 class="search-suggest-title">${q ? 'Perfis possíveis' : 'Pesquisas possíveis'}</h2>
      ${people.map(u => userRow(u, followBtn(u))).join('')}` : ''}
    ${tagList.length ? `<h2 class="search-suggest-title">Assuntos possíveis</h2>
      ${tagList.map(([t, n]) => termRow('#' + t, '#' + t,
        `${fmt(n)} post${n > 1 ? 's' : ''}`)).join('')}` : ''}
    ${q && !people.length && !tagList.length
      ? `<p class="search-suggest-empty">Nenhum perfil ou assunto com “${esc(q)}” ainda. Toque em buscar para ver posts.</p>` : ''}
  </div>`;
}
export function exploreView(params) {
  const q = (params.get('q') || '').trim();
  const aba = params.get('aba') || 'explorar';
  const ad = S.ads?.ads?.[0];
  let body = '';
  if (q) {
    const ql = q.toLowerCase().replace(/^[@#]/, '');
    const users = S.users.filter(u =>
      (u.name || '').toLowerCase().includes(ql) || (u.username || '').toLowerCase().includes(ql));
    // Busca nao lista shortsOnly (so Curtos + link direto).
    const posts = S.posts.filter(p => !isShortsOnly(p) &&
      (p.content || '').toLowerCase().includes(ql));
    const stab=params.get('stab')||'principais';
    const mediaPosts=posts.filter(p=>(p.media||[]).length);
    const recent=[...posts].sort((a,b)=>Date.parse(b.createdAt)-Date.parse(a.createdAt));
    const tabs=`<nav class="tabs search-tabs">${[['principais','Principais'],['recentes','Mais recentes'],['pessoas','Pessoas'],['midia','Mídia']].map(([id,l])=>`<a class="tab ${stab===id?'active':''}" href="#/explorar?q=${encodeURIComponent(q)}&stab=${id}">${l}</a>`).join('')}</nav>`;
    body=tabs+(
      stab==='pessoas' ? (users.length?users.map(u=>userRow(u,followBtn(u))).join(''):`<div class="empty"><h2>Nenhuma pessoa</h2></div>`)
      : stab==='midia' ? (mediaPosts.length?mediaPosts.map(p=>postHtml(p,{feed:true})).join(''):`<div class="empty"><h2>Sem mídia</h2></div>`)
      : stab==='recentes' ? (recent.length?recent.map(p=>postHtml(p,{feed:true})).join(''):`<div class="empty"><h2>Sem posts</h2></div>`)
      : (users.length?`<h2 class="section-title">Pessoas</h2>`+users.map(u=>userRow(u,followBtn(u))).join(''):'')+(posts.length?`<h2 class="section-title">Posts</h2>`+posts.map(p=>postHtml(p,{feed:true})).join(''):'')+(!users.length&&!posts.length?`<div class="empty"><h2>Nada encontrado</h2><p>Sem resultados para “${esc(q)}”.</p></div>`:'')
    );
  } else if (aba === 'mundo') {
    // No mundo: aba da Pesquisa/Explorar, depois de Assuntos.
    // Banner + bandeiras + posts, sem número de posts publicados.
    body = worldContent(params, '#/explorar?aba=mundo');
  } else if (aba === 'assuntos') {
    // Assuntos: SÓ assuntos em alta. Nada de sugeridos/posts aqui.
    // Anúncio logo abaixo das abas, acima dos assuntos.
    body = (S.me?.premiumTier === 'premium' ? '' : adHtml(ad)) + trendsHtml();
  } else {
    // Anúncio logo abaixo das abas Explorar/Assuntos, acima dos
    // assuntos do momento (lugar certo; Premium não vê anúncio).
    body = (S.me?.premiumTier === 'premium' ? '' : adHtml(ad)) +
      trendsHtml(false) + hotPostsHtml();
  }
  return `<div class="col">
    ${topbar(`<a class="searchbar searchbar--link" href="#/pesquisa${q ? '?q=' + encodeURIComponent(q) : ''}" aria-label="Abrir pesquisa">${icon('search', 18)}
      <span class="searchbar-text${q ? '' : ' muted'}">${esc(q || 'Buscar')}</span>
      </a>
      ${q ? '' : `<nav class="tabs">
        <a class="tab ${aba === 'explorar' ? 'active' : ''}" href="#/explorar">Explorar</a>
        <a class="tab ${aba === 'assuntos' ? 'active' : ''}" href="#/explorar?aba=assuntos">Assuntos</a>
        <a class="tab ${aba === 'mundo' ? 'active' : ''}" href="#/explorar?aba=mundo">No mundo</a>
      </nav>`}`)}
    ${body}
  </div>`;
}
// Página nova da pesquisa: SÓ recentes + pesquisas possíveis.
// Digitar não aproxima a página (input 16px no CSS, sem zoom iOS).
export function searchView(params) {
  const q = (params.get('q') || '').trim();
  return `<div class="col search-page">
    ${topbar(`<div class="topbar-row search-top-row">
      <button class="icon-btn" data-action="back" aria-label="Voltar">${icon('back', 20)}</button>
      <form id="search-form" class="search-form-grow"><div class="searchbar searchbar--page">${icon('search', 18)}
        <input id="search-input" type="search" placeholder="Buscar" value="${esc(q)}" autocomplete="off" enterkeyhint="search" aria-label="Buscar na Scorp">
      </div></form>
    </div>`)}
    <div id="search-suggest">${searchSuggestHtml(q)}</div>
  </div>`;
}
// Explorar nunca vazio: posts em alta de verdade (engajamento do
// estado), sem shortsOnly (só Curtos) e respeitando o opt-out de
// categorias. Sem post nenhum, seção some (nada inventado).
function hotPostsHtml() {
  const hiddenPosts = new Set(hiddenPostIds());
  const hiddenUsers = new Set([...(S.mutedUserIds || []), ...(S.blockedUserIds || [])]);
  const score = (p) => (p.likesCount || 0) * 3 + (p.repostsCount || 0) * 2 +
    (p.viewsCount || 0) / 100;
  const list = S.posts
    .filter(p => !p.replyToId && !isShortsOnly(p) &&
      !hiddenPosts.has(p.id) && !hiddenUsers.has(p.authorId) &&
      (receiveCategoryContent() || !isCategoryPost(p)))
    .sort((a, b) => score(b) - score(a) ||
      Date.parse(b.createdAt) - Date.parse(a.createdAt))
    .slice(0, 15);
  if (!list.length) return '';
  return `<h2 class="section-title">Posts em alta</h2>` +
    list.map(p => postHtml(p, { feed: true })).join('');
}
function trendsHtml(showEmpty = true) {
  const tags = new Map();
  for (const p of S.posts) {
    if (isShortsOnly(p)) continue; // Explorar nao lista shortsOnly
    for (const m of String(p.content || '').matchAll(/#([\p{L}\p{N}_]+)/gu))
      tags.set(m[1], (tags.get(m[1]) || 0) + 1);
  }
  const fromServer = (S.trends || []).map(t => ({ tag: t.tag || t.name || t.title, count: t.count || t.postsCount })).filter(t => t.tag);
  const list = fromServer.length ? fromServer
    : [...tags.entries()].map(([tag, count]) => ({ tag, count })).sort((a, b) => b.count - a.count);
  if (!list.length) return showEmpty
    ? `<div class="empty"><h2>Sem assuntos em alta</h2><p>Quando houver posts com #tags, eles aparecem aqui.</p></div>` : '';
  return `<h2 class="section-title">Assuntos do momento</h2>` + list.slice(0, 20).map(t =>
    `<a class="trend" href="#/explorar?q=%23${encodeURIComponent(t.tag)}" style="display:block">
       <div class="cat">Assunto do momento</div><div class="tag">#${esc(String(t.tag).replace(/^#/, ''))}</div>
       ${t.count ? `<div class="cat"><span class="num">${fmt(t.count)}</span> posts</div>` : ''}</a>`).join('');
}

/* ---------------- No mundo (países oficiais) ---------------- */
const WORLD_COUNTRIES = [
  ['brasil', 'Brasil', '🇧🇷', 'BR'], ['china', 'China', '🇨🇳', 'CN'],
  ['russia', 'Rússia', '🇷🇺', 'RU'], ['argentina', 'Argentina', '🇦🇷', 'AR'],
  ['mexico', 'México', '🇲🇽', 'MX'], ['colombia', 'Colômbia', '🇨🇴', 'CO'],
  ['chile', 'Chile', '🇨🇱', 'CL'], ['peru', 'Peru', '🇵🇪', 'PE'],
  ['uruguai', 'Uruguai', '🇺🇾', 'UY'], ['paraguai', 'Paraguai', '🇵🇾', 'PY'],
];
function detectedCountry() {
  // Região do aparelho (idioma/fuso), sem pedir localização nem
  // mandar IP para serviço de fora.
  try {
    const region = new Intl.Locale(navigator.language || '').region;
    const byRegion = WORLD_COUNTRIES.find(([, , , code]) => code === region);
    if (byRegion) return byRegion[0];
  } catch {}
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
  const byTz = [
    [/Sao_Paulo|Fortaleza|Manaus|Belem|Recife|Bahia|Cuiaba|Porto_Velho|Boa_Vista|Rio_Branco|Maceio|Araguaina|Campo_Grande|Santarem|Eirunepe|Noronha/, 'brasil'],
    [/Shanghai|Urumqi|Harbin|Chongqing/, 'china'],
    [/Moscow|Kaliningrad|Samara|Yekaterinburg|Novosibirsk|Krasnoyarsk|Irkutsk|Yakutsk|Vladivostok|Magadan|Kamchatka/, 'russia'],
    [/Argentina|Buenos_Aires|Cordoba|Mendoza|Salta|Tucuman|Jujuy|Catamarca|La_Rioja|Rio_Gallegos|Ushuaia|San_Juan|San_Luis/, 'argentina'],
    [/Mexico_City|Cancun|Merida|Monterrey|Mazatlan|Chihuahua|Tijuana|Hermosillo/, 'mexico'],
    [/Bogota/, 'colombia'], [/Santiago|Punta_Arenas/, 'chile'],
    [/Lima/, 'peru'], [/Montevideo/, 'uruguai'], [/Asuncion/, 'paraguai'],
  ].find(([re]) => re.test(tz));
  return byTz ? byTz[1] : 'brasil';
}
function worldContent(params, baseHref = '#/mundo') {
  const detected = detectedCountry();
  const selectedRaw = normCat(params.get('pais') || '');
  const selected = WORLD_COUNTRIES.some(([id]) => id === selectedRaw)
    ? selectedRaw : detected;
  const countryPosts = (id) => S.posts
    .filter(p => !p.replyToId && normCat(postCategory(p)) === id)
    .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
  const selectedInfo = WORLD_COUNTRIES.find(([id]) => id === selected);
  const list = countryPosts(selected);
  const flagHref = (id) => baseHref.includes('?')
    ? `${baseHref}&pais=${id}` : `${baseHref}?pais=${id}`;
  return `<div class="world-content">
    <div class="world-banner">
      <img src="./assets/mundo-banner.jpg" alt="Planeta e nave no espaço">
      <div class="world-banner-text"><h1>No mundo</h1>
      <p>Posts de outros países, pelas contas oficiais de cada país.</p></div>
    </div>
    <p class="world-region">${icon('pin', 16)} Sua região detectada:
      <b>${esc(WORLD_COUNTRIES.find(([id]) => id === detected)?.[1] || 'Brasil')}</b>.
      Toque numa bandeira para ver outro país.</p>
    <nav class="world-flags" aria-label="Escolher país">
      ${WORLD_COUNTRIES.map(([id, label, flag]) =>
        `<a class="world-flag${id === selected ? ' on' : ''}" href="${flagHref(id)}" aria-current="${id === selected ? 'true' : 'false'}">
          <span class="world-flag-emoji" aria-hidden="true">${flag}</span>
          <span>${label}</span></a>`).join('')}
    </nav>
    <h2 class="section-title">${selectedInfo?.[2] || ''} ${esc(selectedInfo?.[1] || '')}</h2>
    ${list.length ? list.map(p => postHtml(p, { feed: true })).join('')
      : `<div class="empty"><h2>Nada deste país ainda</h2>
         <p>Quando a conta oficial postar, aparece aqui.</p></div>`}
  </div>`;
}
export function worldView(params) {
  return `<div class="col world-page">${backBar('No mundo')}${worldContent(params)}</div>`;
}

/* ---------------- Perfil largura cheia ---------------- */
export function profileView(handle, params) {
  const u = userByHandle(handle);
  if (!u) return `<div class="col">${backBar('Perfil')}
    <div class="empty"><h2>Conta não encontrada</h2><p>@${esc(handle)} não existe ou não está visível.</p></div></div>`;
  const aba = params.get('aba') || 'posts';
  const mine = S.me && S.me.id === u.id;
  const isPremium = u.premiumTier === 'premium' || (u.verified && u.verified !== 'none');
  const noBanner = bannerDisabledFor(u);
  const banner = noBanner ? '' : mediaUrl(u.banner);
  // @s: banner PRETO mesmo se o servidor mandar vazio/asset local
  // (mediaUrl descarta) ou marcador de cor; banner real enviado vence.
  const bannerBlack = !banner && (handleOf(u) === 's' ||
    /black|preto|#000/i.test(String(u.banner || '') + ' ' + String(u.bannerColor || '')));
  // Perfil nao lista shortsOnly (posts/respostas/midia/contador):
  // eles vivem so nos Curtos + link direto.
  const own = S.posts.filter(p => p.authorId === u.id && !isShortsOnly(p));
  let tabBody = '';
  if (aba === 'respostas') {
    const list = own.filter(p => p.replyToId);
    tabBody = list.length ? list.map(p => postHtml(p)).join('')
      : `<div class="empty"><h2>Sem respostas</h2><p>Respostas de @${esc(u.username)} aparecem aqui.</p></div>`;
  } else if (aba === 'reposts') {
    const list = S.posts.filter(p => !isShortsOnly(p) &&
      (p.repostedByUserIds || []).includes(u.id));
    tabBody = list.length ? list.map(p => postHtml(p, { repostedBy: u })).join('')
      : `<div class="empty"><h2>Sem reposts</h2><p>Reposts de @${esc(u.username)} aparecem aqui.</p></div>`;
  } else if (aba === 'assinaturas') {
    // Posts so p/ assinantes (subscribersOnly): o servidor ja filtra
    // quem pode ver; aqui so lista os visiveis, sem fingir acesso.
    const list = own.filter(p => p.subscribersOnly && !p.replyToId);
    tabBody = list.length ? list.map(p => postHtml(p)).join('')
      : `<div class="empty"><h2>Sem posts de assinatura</h2>
         <p>${mine ? 'Posts só para assinantes aparecem aqui.'
           : `Quando @${esc(u.username)} postar só para assinantes, aparece aqui para quem assina.`}</p></div>`;
  } else if (aba === 'midia') {
    const items = own.flatMap(p => (Array.isArray(p.media) ? p.media : [])
      .map((m, i) => ({ p, m, i })).filter(x => mediaUrl(x.m.url)));
    tabBody = items.length ? `<div class="media-grid">${items.map(({ p, m, i }) =>
      m.type === 'video'
        ? `<button class="media-thumb" data-action="open-short" data-post="${esc(p.id)}" aria-label="Abrir vídeo nos Curtos"><video src="${esc(mediaUrl(m.url))}"${posterFor(p, m) ? ` poster="${esc(posterFor(p, m))}"` : ''} muted playsinline webkit-playsinline preload="none" disableremoteplayback></video><span class="thumb-play">${icon('playFill', 15)}</span></button>`
        : `<img src="${esc(mediaUrl(m.url))}" alt="" loading="lazy" data-action="photo" data-post="${esc(p.id)}" data-idx="${i}">`).join('')}</div>`
      : `<div class="empty"><h2>Sem mídia</h2><p>Fotos e vídeos de @${esc(u.username)} aparecem aqui.</p></div>`;
  } else {
    const list = own.filter(p => !p.replyToId);
    tabBody = list.length ? list.map(p => postHtml(p)).join('')
      : `<div class="empty"><h2>Sem posts ainda</h2><p>Posts de @${esc(u.username)} aparecem aqui.</p></div>`;
  }
  const tabLink = (id, label) =>
    `<a class="tab ${aba === id ? 'active' : ''}" href="#/perfil/${esc(u.username)}${id === 'posts' ? '' : '?aba=' + id}">${label}</a>`;
  return `<div class="col">
    ${noBanner ? `<header class="topbar"><div class="topbar-row">
        <button class="icon-btn" data-action="back" aria-label="Voltar">${icon('back', 20)}</button>
        <div class="grow-left"><b>${nameHtml(u)}</b><span class="sub-line"><span class="num">${fmt(own.length)}</span>&nbsp;${own.length===1?'post':'posts'}</span></div>
        <a class="icon-btn" href="#/explorar?q=${encodeURIComponent('@'+u.username)}" aria-label="Buscar">${icon('search', 19)}</a>
      </div></header>`
    : `<div class="profile-banner-wrap">
      ${banner ? `<img class="profile-banner" src="${esc(banner)}" alt="">` : `<div class="profile-banner-empty${bannerBlack ? ' profile-banner-black' : ''}"></div>`}
      <div class="profile-banner-head">
        <button class="banner-btn" data-action="back" aria-label="Voltar">${icon('back', 19)}</button>
        <div class="grow-left banner-name"><b>${nameHtml(u)}</b><span><span class="num">${fmt(own.length)}</span>&nbsp;${own.length===1?'post':'posts'}</span></div>
        <a class="banner-btn" href="#/explorar?q=${encodeURIComponent('@'+u.username)}" aria-label="Buscar">${icon('search', 19)}</a>
      </div>
    </div>`}
    <div class="profile-head${noBanner ? ' profile-head--no-banner' : ''}">
      <div class="profile-top">
        ${isLogoAvatar(u)
          ? `<span class="avatar-fallback profile-avatar-fallback avatar-logo${sealKind(u)==='gold'?' avatar-gold':''}" role="img" aria-label="Scorp">${logoMark(44)}</span>`
          : mediaUrl(u.avatar)
          ? `<img class="profile-avatar${sealKind(u)==='gold'?' avatar-gold':''}" src="${esc(mediaUrl(u.avatar))}" alt="">`
          : `<span class="avatar-fallback profile-avatar-fallback${sealKind(u)==='gold'?' avatar-gold':''}">${esc((u.name || u.username || '?').charAt(0))}</span>`}
        <div class="profile-actions">
          <button class="btn btn-outline btn-round" data-action="profile-menu" data-user="${esc(u.id)}" aria-label="Mais opções">${icon('dots', 19)}</button>
          <button class="btn btn-outline btn-round" data-action="profile-share" data-user="${esc(u.username)}" aria-label="Compartilhar perfil">${icon('share', 18)}</button>
          ${mine ? `<a class="btn btn-outline" href="#/editar-perfil">Editar perfil</a>` : ''}
        </div>
      </div>
      ${!mine ? `<div class="profile-cta-row">
        ${S.me ? `<a class="btn btn-outline" href="#/mensagens/nova/${esc(u.username)}">Mensagem</a>${followBtn(u, '')}`
          : `<a class="btn btn-outline" href="#/entrar">Mensagem</a><a class="btn btn-primary" href="#/entrar">Seguir</a>`}
      </div>` : ''}
      <div class="profile-name">${esc(u.name || u.username)}${sealKindOf(u)
        ? `<button type="button" class="seal-btn" data-action="seal-open" data-user="${esc(u.id)}" aria-label="Sobre o selo">${seal(sealKindOf(u), 16)}</button>` : ''}</div>
      <div class="profile-handle">@${esc(u.username)}</div>
      ${affiliationHtml(u)}
      ${u.bio ? clampText(u.bio, 180, 'profile-bio') : ''}
      <div class="profile-meta">
        ${professionFor(u) ? `<span>${icon('briefcase', 17)} ${esc(professionFor(u))}</span>` : ''}
        ${u.location ? `<span>${icon('pin', 17)} ${esc(u.location)}</span>` : ''}
        ${u.website ? `<span>${icon('link', 17)} <a href="${esc(/^https?:\/\//.test(u.website) ? u.website : 'https://' + u.website)}" target="_blank" rel="noopener noreferrer">${esc(u.website.replace(/^https?:\/\//, ''))}</a></span>` : ''}
        ${u.joinedDate ? `<span>${icon('calendar', 17)} Participa desde ${esc(u.joinedDate)}</span>` : ''}
      </div>
      ${(() => {
        if (mine || !S.me) return '';
        const mutual = (S.followEdges[S.me.id] || [])
          .filter(id => id !== u.id && (S.followEdges[id] || []).includes(u.id))
          .map(userById).filter(Boolean);
        if (!mutual.length)
          return `<div class="not-followed">Não é seguido por ninguém que você segue</div>`;
        const names = mutual.slice(0, 2).map(x => `<a href="#/perfil/${esc(x.username)}"><b>${esc(x.name)}</b></a>`).join(' e ');
        const extra = mutual.length > 2 ? ` e mais <span class="num">${fmt(mutual.length - 2)}</span>` : '';
        return `<div class="followed-by">${mutual.slice(0,3).map(x => avatar(x, 'avatar-20')).join('')}
          <span>Seguido por ${names}${extra}</span></div>`;
      })()}
      <div class="counters">
        <a href="#/perfil/${esc(u.username)}/seguindo"><b class="num">${fmt(followingOf(u.id))}</b> <span>Seguindo</span></a>
        <a href="#/perfil/${esc(u.username)}/seguidores"><b class="num">${fmt(followersOf(u.id))}</b> <span>Seguidores</span></a>
      </div>
    </div>
    ${mine && !isPremium ? `<div class="verify-card">
        <span class="vicon">${seal('blue', 15, 'Premium')}</span>
        <div><h3>Seja premium</h3>
        <p>Obtenha o selo de verificação com o Premium e mostre que sua conta é sua.</p>
        <a class="btn btn-sm" href="#/premium">Seja premium</a></div>
      </div>` : ''}
    <nav class="tabs" style="margin-top:10px">
      ${tabLink('posts', 'Posts')}${tabLink('respostas', 'Respostas')}${tabLink('reposts', 'Reposts')}${tabLink('assinaturas', 'Assinaturas')}${tabLink('midia', 'Mídia')}
    </nav>
    ${tabBody}
    ${mine ? whoToFollow(3, 'Quem seguir', u.id)
      : (() => { let off = []; try { off = JSON.parse(localStorage.getItem('scorp_clean_suggested_off') || '[]'); } catch {}
          if (off.includes(u.username)) return '';
          const rows = whoToFollow(3, '', u.id);
          return rows ? `<div class="suggested-head"><h2 class="section-title">Sugeridos</h2>
            <button class="icon-btn" data-action="dismiss-suggested" data-user="${esc(u.username)}" aria-label="Ocultar sugeridos">${icon('x', 18)}</button></div>${rows}` : ''; })()}
  </div>`;
}

/* ---------------- Seguidores / Seguindo ---------------- */
export function followListView(handle, kind) {
  const u = userByHandle(handle);
  if (!u) return `<div class="col">${backBar('Perfil')}
    <div class="empty"><h2>Conta não encontrada</h2><p>@${esc(handle)} não existe ou não está visível.</p></div></div>`;
  const seguidores = kind !== 'seguindo';
  const ids = seguidores
    ? Object.entries(S.followEdges).filter(([, v]) => Array.isArray(v) && v.includes(u.id)).map(([id]) => id)
    : (S.followEdges[u.id] || []);
  const list = ids.map(userById).filter(Boolean);
  const tab = (id, label) =>
    `<a class="tab ${(seguidores ? 'seguidores' : 'seguindo') === id ? 'active' : ''}" href="#/perfil/${esc(u.username)}/${id}">${label}</a>`;
  return `<div class="col">
    ${topbar(`<div class="topbar-row"><button class="icon-btn" data-action="back" aria-label="Voltar">${icon('back', 20)}</button>
      <div class="grow-left"><b>${nameHtml(u)}</b><span class="sub-line">@${esc(u.username)}</span></div></div>
      <nav class="tabs">${tab('seguidores', 'Seguidores')}${tab('seguindo', 'Seguindo')}</nav>`)}
    ${list.length ? list.map(x => userRow(x, followBtn(x))).join('')
      : `<div class="empty"><h2>${seguidores ? 'Sem seguidores ainda' : 'Não segue ninguém ainda'}</h2>
         <p>${seguidores ? `Quando alguém seguir @${esc(u.username)}, aparece aqui.` : `Contas que @${esc(u.username)} seguir aparecem aqui.`}</p></div>`}
  </div>`;
}

/* ---------------- Detalhe do post + responder ---------------- */
export function postDetailView(id, params = new URLSearchParams()) {
  const p = postById(id);
  if (!p) return `<div class="col">${backBar('Post')}
    <div class="empty"><h2>Post não encontrado</h2><p>Ele pode ter sido excluído.</p></div></div>`;
  const u = userById(p.authorId) || { name: 'Scorp', username: 's' };
  const mutedReplies = (() => { try { return JSON.parse(localStorage.getItem('scorp_clean_muted_replies') || '[]'); } catch { return []; } })();
  const ordem = params.get('ordem') === 'recentes' ? 'recentes' : 'relevante';
  const mostrarTodas = params.get('todas') === '1';
  const repliesAll = S.posts.filter(x => x.replyToId === p.id && !mutedReplies.includes(x.authorId));
  const replies = [...repliesAll].sort((a, b) => ordem === 'recentes'
    ? Date.parse(b.createdAt) - Date.parse(a.createdAt)
    : ((userById(b.authorId)?.premiumTier === 'premium') -
       (userById(a.authorId)?.premiumTier === 'premium')) ||
      (b.likesCount||0) - (a.likesCount||0) ||
      Date.parse(a.createdAt) - Date.parse(b.createdAt));
  const parent = p.replyToId ? postById(p.replyToId) : null;
  const category = isCategoryPost(p);
  return `<div class="col">
    ${backBar('Post')}
    ${parent ? postHtml(parent) : ''}
    <article class="detail-post${category ? ' detail-post--category' : ''}" data-post="${esc(p.id)}">
      ${category ? `<div class="post-head post-head--category">
        <button class="post-dots" data-action="post-menu" data-post="${esc(p.id)}" aria-label="Mais opções">${icon('dots', 18)}</button>
      </div>`
      : `<div style="display:flex;gap:12px;align-items:center">
        <a href="#/perfil/${esc(u.username)}">${avatar(u)}</a>
        <div style="flex:1;min-width:0">
          <a class="bold" href="#/perfil/${esc(u.username)}">${nameHtml(u)}</a>
          <div class="muted">@${esc(u.username)}</div>
        </div>
        ${followBtn(u)}
        <button class="post-dots" data-action="post-menu" data-post="${esc(p.id)}" aria-label="Mais opções">${icon('dots', 18)}</button>
      </div>`}
      ${postDisplayText(p) ? `<div class="post-body">${richText(postDisplayText(p))}</div>` : ''}
      ${mediaHtml(p, { detail: true })}
      ${category ? sourceCreditHtml(p)
        : spaceCardHtml(p) + quoteCardHtml(p)}
      <div class="detail-meta"><span class="num">${fullDate(p.createdAt)}</span> · <b class="num" data-views-num="${esc(p.id)}" style="color:var(--fg)">${fmt(p.viewsCount || 0)}</b> visualizações</div>
      <div class="detail-actions">${actionsHtml(p, { bookmarkCount: true }).replace('class="actions"', 'style="display:contents"')}</div>
    </article>
    ${replies.length ? `<div class="relevant-row">
        <button type="button" class="sort-btn" data-action="replies-sort-detail" data-post="${esc(p.id)}">
          <b>${ordem === 'recentes' ? 'Mais recentes' : 'Relevante'}</b> ${icon('chevD', 15)}</button>
        <button type="button" class="sort-btn muted" data-action="replies" data-post="${esc(p.id)}">Ver comentários</button>
      </div>` + (mostrarTodas ? replies : replies.slice(0, 10)).map(r => postHtml(r)).join('')
      + (!mostrarTodas && replies.length > 10
        ? `<a class="show-replies" href="#/post/${esc(p.id)}?ordem=${ordem}&todas=1">Mostrar respostas</a>` : '')
      : `<div class="empty"><h2>Sem respostas ainda</h2><p>Seja a primeira pessoa a responder.</p></div>`}
    ${(() => {
      const pol = p.replyPolicy || 'todos';
      if (!S.me || pol === 'todos' || S.me.id === p.authorId) return '';
      const ok = pol === 'seguidores' ? isFollowing(p.authorId) || (S.followEdges[p.authorId] || []).includes(S.me.id)
        : pol === 'verificados' ? (S.me.verified && S.me.verified !== 'none') || S.me.premiumTier === 'premium'
        : pol === 'mencionados' ? String(p.content || '').includes('@' + S.me.username) : true;
      return ok ? '' : `<div class="pinned">${icon('lock', 16)}<div class="grow">
        ${{ seguidores: 'Só quem o autor segue pode responder.', verificados: 'Só contas verificadas podem responder.',
            mencionados: 'Só quem foi mencionado pode responder.' }[pol] || ''}</div></div>`;
    })()}
    <!-- sem barra de responder no detalhe (Italo 31/12): responder pelo botao comentar -->
  </div>`;
}

/* ---------------- Composer (rota própria) ---------------- */
export function composerView(params) {
  const artigo = params.get('artigo') === '1';
  const comunidade = params.get('comunidade');
  const replyId = params.get('responder');
  const parent = replyId ? postById(replyId) : null;
  const parentUser = parent ? userById(parent.authorId) : null;
  const quoted = params.get('citar') ? postById(params.get('citar')) : null;
  const category = parent ? isCategoryPost(parent) : false;
  // Responder (imagem do Ítalo 30/12): post original no topo com
  // linha vertical até o avatar de quem responde, "Respondendo a
  // @x" roxo, ferramentas foto/GIF/emoji/enquete/... e pill
  // Responder à direita. Categoria oficial segue sem foto/@/nome.
  const parentHtml = !parent ? '' : `<div class="reply-thread">
    <div class="reply-orig">
      ${category ? '<span class="reply-orig-av" aria-hidden="true"></span>'
        : `<a href="#/perfil/${esc(parentUser?.username || '')}">${avatar(parentUser)}</a>`}
      <div class="reply-orig-main">
        ${category ? '' : `<div class="reply-orig-head"><a class="bold" href="#/perfil/${esc(parentUser?.username || '')}">${nameHtml(parentUser)}</a>
          <span class="muted">@${esc(parentUser?.username || '')} · ${timeAgo(parent.createdAt)}</span></div>`}
        ${postDisplayText(parent) ? `<div class="reply-orig-text">${richText(postDisplayText(parent))}</div>` : ''}
        ${mediaHtml(parent)}
        ${quoteCardHtml(parent)}
      </div>
    </div>
    <div class="reply-to-line">${category
      ? 'Respondendo a <span class="reply-to-handle">esta publicação</span>'
      : `Respondendo a <a class="reply-to-handle" href="#/perfil/${esc(parentUser?.username || '')}">@${esc(parentUser?.username || '')}</a>`}</div>
  </div>`;
  return `<div class="col no-bar${parent ? ' reply-composer' : ''}">
    ${topbar(`<div class="topbar-row">
      <button class="icon-btn" data-action="back" aria-label="Fechar">${icon('x', 20)}</button>
      <span class="spacer"></span><button class="drafts-btn" id="composer-drafts">Rascunhos</button>
    </div>`)}
    ${parentHtml}
    ${comunidade ? `<p class="legal" style="padding-top:12px">Postando na comunidade — o post aparece lá e no seu perfil.</p>` : ''}
    ${artigo ? `<div class="field" style="margin-top:16px"><label for="article-title">Título do artigo</label>
      <input id="article-title" maxlength="120" placeholder="Título"></div>` : ''}
    <div class="composer">
      ${avatar(S.me)}
      <textarea id="composer-text" placeholder="${parent ? 'Postar sua resposta' : artigo ? 'Escreva seu artigo…' : 'O que está acontecendo?'}" maxlength="${artigo ? 10000 : 1000}">${esc(params.get('texto') || '')}</textarea>
    </div>
    ${parent ? '' : `<div class="composer-who">
      <button class="who-chip" id="composer-who" data-policy="todos">${icon('globe',15)} <span>Todos podem responder</span> ${icon('chevD',14)}</button>
    </div>`}
    ${quoted ? `<div class="composer-quote">${quoteCardHtml({ quotedPostId: quoted.id }, { previewOnly: true })}</div>` : ''}
    <div id="composer-disclosure"></div><div id="composer-preview"></div><div id="composer-video-preview"></div><div id="composer-poll"></div>
    <div class="composer-tools">
      <label class="icon-btn" aria-label="Adicionar foto ou vídeo" style="cursor:pointer">${icon('image', 20)}
        <input type="file" id="composer-file" accept="image/*,video/*" multiple hidden></label>
      <button class="icon-btn" id="composer-gif-btn" aria-label="GIF"><span class="gif-label">GIF</span></button>
      <button class="icon-btn" id="composer-emoji-btn" aria-label="Emoji">${icon('smile',20)}</button>
      <button class="icon-btn" id="composer-poll-btn" aria-label="Enquete">${icon('poll',20)}</button>
      ${parent ? '' : `<a class="icon-btn" href="#/postar?artigo=1" aria-label="Artigo">${icon('article',20)}</a>
      <button class="icon-btn" id="composer-schedule-btn" aria-label="Programar">${icon('calendar',20)}</button>`}
      <button class="icon-btn" id="composer-more-btn" aria-label="Mais opções de divulgação">${icon('dots',20)}</button>
      <span class="spacer"></span>
      ${parent ? '' : `<span class="char-count" id="composer-count">${artigo ? 10000 : S.me?.premiumTier === 'premium' ? 1000 : 280}</span>`}
      <button class="btn btn-primary btn-sm reply-submit" id="composer-post" disabled>${parent ? 'Responder' : artigo ? 'Publicar artigo' : 'Postar'}</button>
    </div>
    <div id="composer-extra"></div>
    ${parent ? '' : '<p class="legal">Só vídeos curtos. A mídia sobe para o servidor da Scorp ao postar.</p>'}
  </div>`;
}

/* ---------------- Curtos (fullscreen; embaixo: curtir/comentar/repost/compartilhar) ---------------- */
// Abrir um vídeo em qualquer lugar cai aqui, já neste post (startId);
// rolar continua nos outros curtos na ordem do feed.
function shortsList(startId, cycle, avoidFirstId, avoidIds = []) {
  const hiddenPosts = new Set(hiddenPostIds());
  const hiddenUsers = new Set([...(S.mutedUserIds || []), ...(S.blockedUserIds || [])]);
  const shortsAll = S.posts.filter(p => Array.isArray(p.media) &&
    !hiddenPosts.has(p.id) && !hiddenUsers.has(p.authorId) &&
    p.media.some(m => m.type === 'video' && mediaUrl(m.url)));
  // Categoria/pais nos Curtos: sem @/foto/nome, so video+descricao;
  // opt-out nao recebe (menos o video aberto direto); Brasil mais
  // peso na ordem; deslogado ve tambem, com mais categoria.
  const shortsVisible = receiveCategoryContent() ? shortsAll
    : shortsAll.filter(p => !isCategoryPost(p) || p.id === startId);
  return orderShorts(shortsVisible.map(p => ({ p })),
    { loggedOut: !S.me, startId: cycle === 0 ? startId : '', cycle, avoidFirstId, avoidIds }).map(i => i.p);
}
function shortSectionHtml(p, cycle) {

    const u = userById(p.authorId) || { name: 'Scorp', username: 's' };
    const v = p.media.find(m => m.type === 'video');
    const replies = S.posts.filter(x => x.replyToId === p.id).length;
    const category = isCategoryPost(p);
    const landscape = Number(v.width) > Number(v.height) && Number(v.height) > 0;
    return `<section class="short${landscape ? ' is-landscape' : ''}${category ? ' short--category' : ''}" data-post="${esc(p.id)}" data-cycle="${cycle}">
      <video src="${esc(mediaUrl(v.url))}"${posterFor(p, v) ? ` poster="${esc(posterFor(p, v))}"` : ''} playsinline webkit-playsinline preload="none" disableremoteplayback data-short-video data-sound-video></video>
      <div class="short-spinner" data-short-spinner hidden aria-hidden="true"></div>
      <div class="short-heart-burst" data-heart-burst aria-hidden="true">${icon('heart', 96)}</div>
      <div class="short-skip" data-short-skip aria-hidden="true"></div>
      <div class="short-caption" data-short-caption hidden></div>
      <button type="button" class="short-center-play" data-action="short-play" aria-label="Tocar vídeo">${icon('playFill', 34)}</button>
      <div class="short-pip-note" data-pip-note hidden>${icon('pip', 54)}
        <p>Este vídeo está tocando em picture in picture.</p></div>
      <div class="short-shade"></div>
      <div class="short-top"><button class="icon-btn" data-action="back" aria-label="Fechar">${icon('x', 20)}</button>
        <span class="spacer" style="flex:1"></span>
        <button class="icon-btn" data-action="short-menu" data-post="${esc(p.id)}" aria-label="Configurações do vídeo">${icon('dots', 20)}</button></div>
      <div class="short-controls">
        <button data-action="short-play" aria-label="Pausar ou tocar">${icon('pauseFill',20)}</button>
        <span class="short-time" data-short-time></span>
        <span class="spacer"></span>
        <button class="short-speed" data-action="speed-menu" data-post="${esc(p.id)}" aria-label="Velocidade de reprodução">1x</button>
        <button data-action="short-mute" aria-label="Silenciar">${icon('volume',20)}</button>
        <button data-action="captions-toggle" data-post="${esc(p.id)}" aria-label="Legendas">${icon('captions',20)}</button>
        <button data-action="short-pip" aria-label="Picture in picture">${icon('pip',20)}</button>
        <button data-action="short-full" aria-label="Tela cheia">${icon('expand',20)}</button>
      </div>
      <div class="short-progress" data-short-seek role="slider" tabindex="0" aria-label="Progresso do vídeo" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span data-short-progress></span><i class="short-seek-thumb" data-seek-thumb></i><b class="short-seek-bubble" data-seek-bubble hidden></b></div>
      <div class="short-info">
        ${category ? '' : `<div class="who"><a href="#/perfil/${esc(u.username)}">${avatar(u)}</a>
          <span class="who-names"><a class="who-name" href="#/perfil/${esc(u.username)}">${esc(u.name || u.username)}${sealFor(u)}</a>
          <a class="who-handle" href="#/perfil/${esc(u.username)}">@${esc(u.username)}</a></span>${followBtn(u, 'btn-sm short-follow')}</div>`}
        ${postDisplayText(p) ? clampText(postDisplayText(p), 140, 'cap') : ''}
        ${category ? '' : originalOverlayHtml(p, { mute: false })}
      </div>
      <div class="short-actions">
        <button data-action="replies" data-post="${esc(p.id)}" aria-label="Comentários">${icon('comment', 24)}<span class="num">${replies ? fmt(replies) : ''}</span></button>
        <button class="${p.repostedByMe ? 'reposted' : ''}" data-action="repost" data-post="${esc(p.id)}" aria-label="Repostar">${icon('repost', 24)}<span class="num">${p.repostsCount ? fmt(p.repostsCount) : ''}</span></button>
        <button class="${p.likedByMe ? 'liked' : ''}" data-action="like" data-post="${esc(p.id)}" aria-label="Curtir">${icon('heart', 24)}<span class="num">${p.likesCount ? fmt(p.likesCount) : ''}</span></button>
        <button class="${p.bookmarkedByMe ? 'saved' : ''}" data-action="bookmark" data-post="${esc(p.id)}" aria-label="Salvar">${icon('bookmark', 24)}<span class="num">${p.bookmarksCount ? fmt(p.bookmarksCount) : ''}</span></button>
        <button data-action="share" data-post="${esc(p.id)}" aria-label="Compartilhar">${icon('share', 24)}</button>
      </div>
    </section>`;
}
// Rolagem infinita SEM pesar: a ordem do ciclo fica congelada numa
// fila (ids) e o DOM recebe lotes de 12 — nunca os ~194 de uma vez
// (QA 30/12). Perto do fim, o roteador pede o lote seguinte; fila
// acabou, entra ciclo novo em outra ordem, sem repetir o já visto
// desta entrada até esgotar os não vistos.
export const SHORTS_BATCH = 12;
let shortsQueue = null; // { startId, cycle, ids, cursor, shown:Set }
function buildShortsQueue(startId, cycle, avoidIds = []) {
  const avoidFirstId = avoidIds[avoidIds.length - 1] || '';
  const ids = shortsList(startId, cycle, avoidFirstId, avoidIds).map(p => p.id);
  shortsQueue = { startId, cycle, ids, cursor: 0, shown: new Set() };
  return shortsQueue;
}
export function resetShortsQueue() { shortsQueue = null; }
function takeShortsBatch(n = SHORTS_BATCH) {
  const q = shortsQueue;
  if (!q) return { html: '', count: 0, exhausted: true };
  const batch = [];
  while (q.cursor < q.ids.length && batch.length < n) {
    const id = q.ids[q.cursor++];
    if (q.shown.has(id)) continue;
    const post = postById(id);
    if (!post) continue;
    q.shown.add(id);
    batch.push(post);
  }
  return { html: batch.map(p => shortSectionHtml(p, q.cycle)).join(''),
    count: batch.length, exhausted: q.cursor >= q.ids.length };
}
// Lote seguinte da rolagem: mesma fila; acabou, ciclo novo (busca
// posts novos fica com o roteador, que chama de novo se vier vazio).
export function shortsNextBatchHtml(n = SHORTS_BATCH) {
  if (!shortsQueue) return { html: '', count: 0, exhausted: true };
  let part = takeShortsBatch(n);
  if (!part.count) {
    // Ainda ha pagina de curtos no servidor: busca antes de
    // repetir ciclo (5.000 videos nao cabem num state so).
    if (S.shortsPage?.nextOffset != null)
      return { html: '', count: 0, exhausted: true, needPage: true };
    const prev = shortsQueue;
    buildShortsQueue(prev.startId, prev.cycle + 1, [...prev.shown]);
    part = takeShortsBatch(n);
  }
  return part;
}
// Pagina nova chegou: entra no fim da fila, sem repetir mostrados.
export function shortsExtendQueue() {
  if (!shortsQueue) return 0;
  const known = new Set([...shortsQueue.ids, ...shortsQueue.shown]);
  const fresh = shortsList('', shortsQueue.cycle, '',
    [...shortsQueue.shown]).map(p => p.id)
    .filter(id => !known.has(id));
  shortsQueue.ids.push(...fresh);
  return fresh.length;
}
export function shortsView(startId = '', restoreId = '') {
  // Re-render na mesma entrada (curtir/comentar): mantém a fila e
  // remonta só a janela em volta do vídeo atual.
  if (!shortsQueue || shortsQueue.startId !== startId)
    buildShortsQueue(startId, 0);
  const q = shortsQueue;
  let body = '';
  const restoreIdx = restoreId ? q.ids.indexOf(restoreId) : -1;
  if (restoreIdx >= 0) {
    const from = Math.max(0, restoreIdx - 1);
    const slice = q.ids.slice(from, from + SHORTS_BATCH)
      .map(postById).filter(Boolean);
    slice.forEach(p => q.shown.add(p.id));
    q.cursor = Math.max(q.cursor, from + slice.length);
    body = slice.map(p => shortSectionHtml(p, q.cycle)).join('');
  } else {
    if (restoreId && !q.ids.includes(restoreId))
      buildShortsQueue(restoreId, 0);
    body = takeShortsBatch().html;
  }
  if (!body) return `<div class="col no-bar" style="background:#000;color:#fff">
    <div class="topbar-row"><button class="icon-btn" data-action="back" aria-label="Voltar">${icon('back', 20)}</button></div>
    <div class="empty"><h2>Sem vídeos curtos ainda</h2>
    <p>Quando alguém postar um vídeo, ele aparece aqui em tela cheia.</p>
    <p style="margin-top:18px"><a class="btn" href="#/postar" style="background:#fff;color:#000">Postar vídeo</a></p></div></div>`;
  return `<div class="shorts" id="shorts" data-start="${esc(startId)}">${body}</div>`;
}

/* ---------------- Foto (ações embaixo) ---------------- */
export function photoView(postId, idx) {
  const p = postById(postId);
  const media = (p?.media || []).filter(m => m && mediaUrl(m.url));
  const m = media[Number(idx) || 0] || media[0];
  if (!p || !m) return `<div class="col">${backBar('Foto')}
    <div class="empty"><h2>Foto não encontrada</h2></div></div>`;
  // Vídeo nunca abre na tela de foto: abre na versão Curtos.
  if (m.type === 'video') return shortsView(p.id);
  const u = userById(p.authorId) || { name: 'Scorp', username: 's' };
  const replies = S.posts.filter(x => x.replyToId === p.id).length;
  const at = Math.min(Math.max(Number(idx) || 0, 0), media.length - 1);
  const nav = (dir, label, ic) => media.length > 1
    ? `<a class="ph-nav ph-nav--${dir < 0 ? 'prev' : 'next'}" href="#/foto/${esc(p.id)}/${(at + dir + media.length) % media.length}" aria-label="${label}">${icon(ic, 22)}</a>` : '';
  // Foto cheia dos frames (0:08 A): X à esquerda, ... à direita,
  // ações embaixo com visualizações; várias fotos: contador + setas.
  return `<div class="photo-view" data-photo-post="${esc(p.id)}" data-photo-idx="${at}" data-photo-total="${media.length}">
    <div class="ph-top">
      <button class="icon-btn" data-action="back" aria-label="Fechar">${icon('x', 20)}</button>
      <a href="#/perfil/${esc(u.username)}" class="ph-author">${avatar(u, 'avatar-32')}
        <span><b>${nameHtml(u)}</b><span class="ph-handle">@${esc(u.username)}</span></span></a>
      <span style="flex:1"></span>
      ${media.length > 1 ? `<span class="ph-count num">${at + 1}/${media.length}</span>` : ''}
      <button class="icon-btn" data-action="post-menu" data-post="${esc(p.id)}" aria-label="Mais opções">${icon('dots', 20)}</button>
    </div>
    <div class="ph-img">${nav(-1, 'Foto anterior', 'back')}<img src="${esc(mediaUrl(m.url))}" alt="">${nav(1, 'Próxima foto', 'chevR')}
      ${/\.gif(\?|$)/i.test(m.url || '') ? '<span class="gif-badge">GIF</span>' : ''}</div>
    ${media.length > 1 ? `<div class="ph-dots">${media.map((_, i) =>
      `<a href="#/foto/${esc(p.id)}/${i}" class="${i === at ? 'on' : ''}" aria-label="Foto ${i + 1}"></a>`).join('')}</div>` : ''}
    ${postDisplayText(p) ? `<div style="padding:12px 16px 0">${richText(postDisplayText(p))}</div>` : ''}
    <div class="photo-actions">
      <button class="action" data-action="replies" data-post="${esc(p.id)}" aria-label="Comentários">${icon('comment', 21)}<span class="num">${replies ? fmt(replies) : ''}</span></button>
      <button class="action ${p.repostedByMe ? 'reposted' : ''}" data-action="repost" data-post="${esc(p.id)}" aria-label="Repostar">${icon('repost', 21)}<span class="num">${p.repostsCount ? fmt(p.repostsCount) : ''}</span></button>
      <button class="action ${p.likedByMe ? 'liked' : ''}" data-action="like" data-post="${esc(p.id)}" aria-label="Curtir">${icon('heart', 21)}<span class="num">${p.likesCount ? fmt(p.likesCount) : ''}</span></button>
      <span class="action" data-views-for="${esc(p.id)}" aria-label="Visualizações">${icon('chart', 21)}<span class="num">${fmt(p.viewsCount || 0)}</span></span>
      <button class="action ${p.bookmarkedByMe ? 'saved' : ''}" data-action="bookmark" data-post="${esc(p.id)}" aria-label="Salvar">${icon('bookmark', 21)}</button>
      <button class="action" data-action="share" data-post="${esc(p.id)}" aria-label="Compartilhar">${icon('share', 21)}</button>
    </div>
  </div>`;
}
