// Estado único em memória. Sem cache de posts/usuários em disco:
// reload busca /api/state de novo (zero fantasma de época antiga).
import { api, getToken, setToken } from './api.js?v=20261230categorias';

export const S = {
  ready: false, error: '', me: null,
  users: [], posts: [], notifications: [], conversations: [],
  spaces: [], communities: [], mutedUserIds: [], blockedUserIds: [],
  closeFriendIds: [], userPreferences: {}, rooms: null, roomCache: {},
  followEdges: {}, followingIds: [], trends: [], updatedAt: '',
  ads: null, newPosts: 0, newPostAuthors: [], // {ads, credit, mine}
  feedTab: localStorage.getItem('scorp_clean_feedtab') || 'para-voce',
  theme: localStorage.getItem('scorp_clean_theme') || 'preto',
};
export const userById = (id) => S.users.find(u => u.id === id) || null;
export const userByHandle = (h) =>
  S.users.find(u => (u.username || '').toLowerCase() === String(h || '').replace(/^@/, '').toLowerCase()) || null;
export const postById = (id) => S.posts.find(p => p.id === id) || null;
export const isFollowing = (id) => !!(S.me && (S.followEdges[S.me.id] || []).includes(id));
export const followersOf = (id) =>
  Object.entries(S.followEdges).filter(([, v]) => Array.isArray(v) && v.includes(id)).length;
export const followingOf = (id) => (S.followEdges[id] || []).length;

export function applyTheme() {
  document.documentElement.dataset.theme = S.theme === 'branco' ? 'branco' : 'preto';
}
export function setTheme(t) {
  S.theme = t === 'branco' ? 'branco' : 'preto';
  localStorage.setItem('scorp_clean_theme', S.theme);
  applyTheme();
}
// Barra de navegação: Novo (pílula flutuante atual, padrão) ou
// Clássico (barra compacta estilo topbar, sem pílula grande).
// Preferência deste aparelho; o CSS lê html[data-nav-style].
export const navStyle = () =>
  localStorage.getItem('scorp_clean_nav_style') === 'classico' ? 'classico' : 'novo';
export function applyNavStyle() {
  document.documentElement.dataset.navStyle = navStyle();
}
export function setNavStyle(v) {
  localStorage.setItem('scorp_clean_nav_style', v === 'classico' ? 'classico' : 'novo');
  applyNavStyle();
}
applyNavStyle();

/* ---------- posts de categoria (país/tema, contas oficiais) ----------
   No feed eles são só conteúdo (sem foto/@/nome fingindo pessoa).
   Detecção: post.categoryFeed === true, ou post.category (string)
   vindo de conta oficial de país/tema (afiliada ao @s, marcada
   oficial/país/tema no servidor). Conta real comum com category
   qualquer NÃO vira post de categoria. */
const normTxt = (v) => String(v ?? '').toLowerCase()
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
const affiliatedOf = (u) => {
  const raw = u?.affiliatedTo ?? u?.affiliateHandle ?? u?.affiliatedHandle ??
    u?.affiliation ?? u?.affiliated_to ?? null;
  const v = raw && typeof raw === 'object' ? (raw.username || raw.handle || '') : raw;
  return normTxt(v).replace(/^@/, '');
};
export function isOfficialCategoryAccount(u) {
  if (!u) return false;
  if (u.isOfficial === true || u.official === true || u.isCategoryAccount === true ||
      u.categoryAccount === true) return true;
  if (affiliatedOf(u) === 's') return true;
  const tags = [u.accountType, u.type, u.kind, u.role].map(normTxt).filter(Boolean);
  return tags.some(t => ['official', 'oficial', 'country', 'pais', 'theme', 'tema',
    'category', 'categoria', 'official_country', 'official_theme',
    'pais_oficial', 'tema_oficial'].includes(t));
}
// Conta oficial de pais/tema ja criada (@scorpbrasil, @scorpchina,
// @scorpesportes...): afiliada ao @s. @s/@empresas/@italo e conta
// real NAO sao categoria. Fallback: oficial com @ scorp<algo>.
export function isCountryThemeAccount(u) {
  if (!u) return false;
  const uname = normTxt(u.username).replace(/^@/, '');
  if (!/^scorp[a-z0-9]+$/.test(uname)) return false;
  if (affiliatedOf(u) === 's') return true;
  return u.isOfficial === true || u.official === true;
}
// Categoria derivada do @ oficial (scorpbrasil -> brasil) quando o
// servidor/post nao mandou category: pais/tema sem campo tambem e
// conteudo de categoria sem identidade (correcao Italo 30/12).
export function derivedCategoryOf(post) {
  const u = userById(post?.authorId);
  if (!isCountryThemeAccount(u)) return '';
  return normTxt(u.username).replace(/^@/, '').slice('scorp'.length);
}
export const postCategory = (post) =>
  (typeof post?.category === 'string' && post.category.trim()
    ? post.category.trim() : '') || derivedCategoryOf(post);
export function isCategoryPost(post) {
  if (!post || post.replyToId) return false;
  if (post.categoryFeed === true) return true;
  if (isCountryThemeAccount(userById(post.authorId))) return true;
  return !!postCategory(post) && isOfficialCategoryAccount(userById(post.authorId));
}
export const isBrasilPost = (post) =>
  normTxt(postCategory(post)) === 'brasil' ||
  normTxt(userById(post?.authorId)?.username).replace(/^@/, '') === 'scorpbrasil';
// Crédito da fonte (detalhe): string ou {name/label, url}. Nunca o
// nome/@ da conta oficial fingindo pessoa.
export function sourceCreditOf(post) {
  const c = post?.sourceCredit;
  if (typeof c === 'string' && c.trim()) return { label: c.trim(), url: '' };
  if (c && typeof c === 'object') {
    const label = String(c.label || c.name || c.title || '').trim();
    const url = /^https?:\/\/[^\s"'<>]+$/.test(String(c.url || '')) ? String(c.url) : '';
    if (label) return { label, url };
  }
  return null;
}
// Receber conteúdos de categorias no feed: padrão LIGADO. A escolha
// explícita neste aparelho manda (sobrevive mesmo se o servidor
// ainda não guardar a preferência); sem escolha local, vale o
// booleano do servidor (userPreferences/me), senão ligado.
export function receiveCategoryContent() {
  const local = localStorage.getItem('scorp_clean_receive_category');
  if (local === '0' || local === '1') return local === '1';
  const srv = S.userPreferences?.receiveCategoryContent ?? S.me?.receiveCategoryContent;
  return typeof srv === 'boolean' ? srv : true;
}
export function setReceiveCategoryContent(on) {
  localStorage.setItem('scorp_clean_receive_category', on ? '1' : '0');
  S.userPreferences = { ...(S.userPreferences || {}), receiveCategoryContent: !!on };
  if (S.me) S.me = { ...S.me, receiveCategoryContent: !!on };
}
// Banner desativado: campo do perfil (servidor) + cópia por conta
// neste aparelho (se o servidor ainda não guardar o campo, o perfil
// continua sem banner aqui; booleano do servidor manda quando vem).
const bannerOffMap = () => {
  try { const v = JSON.parse(localStorage.getItem('scorp_clean_banner_disabled') || '{}');
    return v && typeof v === 'object' ? v : {}; } catch { return {}; }
};
export function bannerDisabledFor(u) {
  if (!u) return false;
  const map = bannerOffMap();
  if (Object.prototype.hasOwnProperty.call(map, u.id)) return !!map[u.id];
  return u.bannerDisabled === true;
}
export function setBannerDisabled(userId, on) {
  if (!userId) return;
  const map = bannerOffMap(); map[userId] = !!on;
  try { localStorage.setItem('scorp_clean_banner_disabled', JSON.stringify(map)); } catch {}
}

/* ---------- algoritmo de interesses (só neste aparelho) ----------
   Curtir/comentar/abrir registra afinidade por categoria do post e
   por palavras-chave/temas do texto (geopolítica/guerra/Trump/Cuba,
   games, design...). Nada é perguntado ao usuário e nada sai do
   aparelho. O feed usa isso p/ ranquear e intercalar os posts de
   categoria: no máximo 1 a cada 3 posts reais quando há posts reais. */
const TOPIC_KEYWORDS = {
  geopolitica: ['geopolitica', 'guerra', 'trump', 'cuba', 'russia', 'ucrania',
    'israel', 'gaza', 'iran', 'china', 'otan', 'eua', 'estados unidos',
    'presidente', 'eleicao', 'governo', 'congresso', 'senado', 'diplomacia',
    'sancoes', 'missil', 'exercito', 'invasao', 'fronteira'],
  games: ['games', 'game', 'jogo', 'jogos', 'xbox', 'playstation', 'nintendo',
    'steam', 'fifa', 'fortnite', 'minecraft', 'gta', 'clash royale', 'esports',
    'videogame', 'console'],
  design: ['design', 'figma', 'ui', 'ux', 'layout', 'tipografia', 'interface',
    'branding', 'ilustracao'],
  tecnologia: ['tecnologia', 'ia', 'inteligencia artificial', 'iphone', 'android',
    'apple', 'google', 'software', 'app', 'celular', 'internet'],
  esportes: ['futebol', 'gol', 'campeonato', 'copa', 'selecao', 'time', 'nba',
    'formula 1', 'tenis', 'luta', 'ufc'],
  musica: ['musica', 'show', 'album', 'cantor', 'cantora', 'banda', 'spotify'],
  cinema: ['cinema', 'filme', 'serie', 'netflix', 'ator', 'atriz', 'estreia'],
  humor: ['meme', 'memes', 'humor', 'engracado', 'piada'],
  economia: ['economia', 'dolar', 'bolsa', 'mercado', 'inflacao', 'juros',
    'bitcoin', 'cripto', 'banco'],
  ciencia: ['ciencia', 'nasa', 'espaco', 'planeta', 'clima', 'pesquisa'],
};
const CATEGORY_TOPIC = {
  geopolitica: 'geopolitica', guerra: 'geopolitica', politica: 'geopolitica',
  mundo: 'geopolitica', internacional: 'geopolitica', games: 'games',
  jogos: 'games', game: 'games', design: 'design', tecnologia: 'tecnologia',
  tech: 'tecnologia', esportes: 'esportes', esporte: 'esportes',
  futebol: 'esportes', musica: 'musica', cinema: 'cinema', series: 'cinema',
  humor: 'humor', memes: 'humor', economia: 'economia', ciencia: 'ciencia',
};
const wordHit = (text, kw) => kw.includes(' ')
  ? text.includes(kw)
  : new RegExp('(^|[^a-z0-9])' + kw + '([^a-z0-9]|$)').test(text);
// Temas + palavras-chave de um post (categoria conta como tema).
export function postTopics(post) {
  const topics = new Set(); const keywords = new Set();
  const cat = normTxt(postCategory(post));
  if (cat) {
    topics.add(CATEGORY_TOPIC[cat] || cat);
    keywords.add(cat);
  }
  const text = ' ' + normTxt(post?.content) + ' ';
  for (const [topic, kws] of Object.entries(TOPIC_KEYWORDS))
    for (const kw of kws)
      if (wordHit(text, kw)) { topics.add(topic); keywords.add(kw); }
  return { topics: [...topics], keywords: [...keywords] };
}
export const interests = () => {
  try { const v = JSON.parse(localStorage.getItem('scorp_clean_interests') || '{}');
    return { topics: v.topics || {}, keywords: v.keywords || {} }; }
  catch { return { topics: {}, keywords: {} }; }
};
// kind: 'like' (3) | 'comment' (4) | 'open' (1). Teto por chave p/
// um tema não engolir o feed para sempre.
export function recordInterest(post, kind) {
  if (!post) return;
  const w = { like: 3, comment: 4, open: 1 }[kind] || 1;
  const { topics, keywords } = postTopics(post);
  if (!topics.length && !keywords.length) return;
  const cur = interests();
  for (const t of topics) cur.topics[t] = Math.min(60, (cur.topics[t] || 0) + w);
  for (const k of keywords) cur.keywords[k] = Math.min(60, (cur.keywords[k] || 0) + w);
  try { localStorage.setItem('scorp_clean_interests', JSON.stringify(cur)); } catch {}
}
export function affinityScore(post, cur = interests()) {
  const { topics, keywords } = postTopics(post);
  return topics.reduce((s, t) => s + (cur.topics[t] || 0), 0) +
    keywords.reduce((s, k) => s + (cur.keywords[k] || 0), 0) / 2;
}
// Brasil com mais peso: dentro dos slots de categoria, Brasil
// entra 2 p/ cada 1 de outro pais/tema (cada lista ranqueada por
// afinidade/recencia). Sem Brasil, ordem normal.
export function brasilWeighted(cats) {
  const br = cats.filter(i => isBrasilPost(i.p));
  const other = cats.filter(i => !isBrasilPost(i.p));
  if (!br.length || !other.length) return cats;
  const out = []; let bi = 0, oi = 0;
  while (bi < br.length || oi < other.length) {
    for (let k = 0; k < 2 && bi < br.length; k++) out.push(br[bi++]);
    if (oi < other.length) out.push(other[oi++]);
    if (bi >= br.length) { while (oi < other.length) out.push(other[oi++]); }
  }
  return out;
}
const rankedCats = (items) => {
  const cur = interests();
  return brasilWeighted(items.filter(i => isCategoryPost(i.p)).sort((a, b) =>
    affinityScore(b.p, cur) - affinityScore(a.p, cur) ||
    Date.parse(b.p.createdAt || 0) - Date.parse(a.p.createdAt || 0)));
};
// Intercala: reais na ordem que vieram; categoria ranqueada por
// afinidade (depois recência) com Brasil 2:1, 1 a cada 3 reais
// (deslogado: 1 a cada 2, mais posts no feed), sem despejar o
// resto no fim. Sem post real, mostra os melhores de categoria.
export function interleaveCategoryPosts(items, { loggedOut = false } = {}) {
  const real = items.filter(i => !isCategoryPost(i.p));
  const cats = rankedCats(items);
  if (!cats.length) return real;
  if (!real.length) return cats.slice(0, loggedOut ? 24 : 12);
  const every = loggedOut ? 2 : 3;
  const slots = Math.min(cats.length, Math.ceil(real.length / every));
  const out = []; let ci = 0;
  real.forEach((item, idx) => {
    out.push(item);
    if ((idx + 1) % every === 0 && ci < slots) out.push(cats[ci++]);
  });
  while (ci < slots) out.push(cats[ci++]);
  return out;
}
// Curtos: TODOS os videos ficam (nada some), so a ordem muda:
// real, real, categoria (Brasil 2:1 dentro da categoria);
// deslogado real, categoria. startId sempre presente.
export function orderShorts(items, { loggedOut = false, startId = '' } = {}) {
  const real = items.filter(i => !isCategoryPost(i.p));
  const cats = rankedCats(items);
  if (!cats.length) return real;
  if (!real.length) return cats;
  const every = loggedOut ? 1 : 2;
  const out = []; let ci = 0;
  real.forEach((item, idx) => {
    out.push(item);
    if ((idx + 1) % every === 0 && ci < cats.length) out.push(cats[ci++]);
  });
  while (ci < cats.length) out.push(cats[ci++]);
  if (startId && !out.some(i => i.p.id === startId)) {
    const start = items.find(i => i.p.id === startId);
    if (start) out.unshift(start);
  }
  return out;
}

export async function loadState() {
  const { data, headers } = await api('/api/state');
  S.users = Array.isArray(data.users) ? data.users : [];
  S.posts = (Array.isArray(data.posts) ? data.posts : [])
    .slice().sort((a, b) => Date.parse(b.createdAt || 0) - Date.parse(a.createdAt || 0));
  S.notifications = Array.isArray(data.notifications) ? data.notifications : [];
  S.conversations = Array.isArray(data.conversations) ? data.conversations : [];
  S.followEdges = data.followEdges || {};
  S.followingIds = data.followingIds || [];
  S.trends = Array.isArray(data.trends) ? data.trends : [];
  S.spaces = Array.isArray(data.spaces) ? data.spaces : [];
  S.communities = Array.isArray(data.communities) ? data.communities : [];
  S.mutedUserIds = data.mutedUserIds || [];
  S.blockedUserIds = data.blockedUserIds || [];
  S.closeFriendIds = data.closeFriendIds || [];
  S.userPreferences = data.userPreferences || {};
  S.updatedAt = headers.get('x-state-updated-at') || '';
  S.ready = true; S.error = '';
  if (data.currentUserId) {
    const meInState = userById(data.currentUserId);
    if (meInState && !S.me) S.me = meInState;
  }
}
export async function loadMe() {
  if (!getToken()) { S.me = null; return; }
  try {
    const { data } = await api('/api/auth/me');
    if (data.authenticated && data.user) S.me = data.user;
    else { S.me = null; setToken(''); }
  } catch { /* mantém sessão local; state decide */ }
}
export async function loadAds() {
  const { data } = await api('/api/ads?placement=search');
  S.ads = data;
  return data;
}
export async function refresh() { await loadMe(); await loadState(); }

export async function loadRooms() {
  const { data } = await api('/api/rooms');
  S.rooms = Array.isArray(data.rooms) ? data.rooms : [];
  return S.rooms;
}
export const spaceLive = (sp) => !!sp && (sp.status === 'live' || (sp.status === undefined && !sp.endedAt));
export const spaceEnded = (sp) => !!sp && (sp.status === 'ended' || !!sp.endedAt);
// Listas (frames: drawer/menu do perfil/vídeo): ficam neste aparelho,
// como as pastas de salvos — o servidor ainda não tem endpoint de listas.
export const lists = () => {
  try { const v = JSON.parse(localStorage.getItem('scorp_clean_lists') || '[]');
    return Array.isArray(v) ? v : []; } catch { return []; }
};
export const saveLists = (v) => localStorage.setItem('scorp_clean_lists', JSON.stringify(v));
export const listById = (id) => lists().find(l => l.id === id) || null;
// "Esse post não me interessa" (config do vídeo): oculta neste aparelho.
export const hiddenPostIds = () => {
  try { const v = JSON.parse(localStorage.getItem('scorp_clean_hidden_posts') || '[]');
    return Array.isArray(v) ? v : []; } catch { return []; }
};
export const setHiddenPost = (id, on) => {
  const cur = new Set(hiddenPostIds());
  if (on) cur.add(id); else cur.delete(id);
  localStorage.setItem('scorp_clean_hidden_posts', JSON.stringify([...cur].slice(-500)));
};
export function spaceRole(sp, uid) {
  if (!sp || !uid) return null;
  if (sp.hostId === uid) return 'host';
  const p = (sp.participants || []).find(x => x && (x.userId === uid || x.id === uid));
  if (p && ['host','cohost','speaker','listener'].includes(p.role)) return p.role;
  if ((sp.speakerIds || []).includes(uid)) return 'speaker';
  if ((sp.cohostIds || []).includes(uid)) return 'cohost';
  if (p || (sp.listenerIds || []).includes(uid)) return 'listener';
  return null;
}
