// Estado único em memória. Sem cache de posts/usuários em disco:
// reload busca /api/state de novo (zero fantasma de época antiga).
import { api, getToken, setToken } from './api.js?v=20261231feedinfinito';

export const S = {
  ready: false, error: '', me: null,
  users: [], posts: [], notifications: [], conversations: [],
  spaces: [], communities: [], mutedUserIds: [], blockedUserIds: [],
  closeFriendIds: [], userPreferences: {}, rooms: null, roomCache: {},
  followEdges: {}, followingIds: [], trends: [], updatedAt: '',
  ads: null, newPosts: 0, newPostAuthors: [], // {ads, credit, mine}
  shortsPage: { total: 0, nextOffset: null }, feedShown: 30,
  feedTab: localStorage.getItem('scorp_clean_feedtab') || 'para-voce',
  theme: localStorage.getItem('scorp_clean_theme') || 'preto',
};
// Som dos vídeos (Ítalo 30/12): abre/toca COM áudio ativo, todos.
// Padrão ligado; silenciar num vídeo vale p/ os próximos (preferência
// do aparelho). Navegador pode exigir gesto p/ autoplay com som:
// tenta com som, se recusar toca mudo e o 1º toque/clique/tecla
// destrava e liga o áudio do vídeo tocando e de todos os próximos.
export const soundOn = () => localStorage.getItem('scorp_clean_sound') !== '0';
export function setSoundOn(on) {
  localStorage.setItem('scorp_clean_sound', on ? '1' : '0');
  document.querySelectorAll('video[data-sound-video]').forEach(v => {
    v.muted = !on; if (on && v.volume === 0) v.volume = 1;
  });
  document.dispatchEvent(new CustomEvent('scorp-sound', { detail: { on } }));
}
export function applySound(v) {
  if (!v) return;
  v.dataset.soundVideo = '1';
  v.muted = !soundOn();
  if (soundOn() && v.volume === 0) v.volume = 1;
}
export async function playWithSound(v) {
  if (!v) return;
  applySound(v);
  try { await v.play(); }
  catch {
    // Autoplay com som recusado: toca mudo agora, som entra no
    // primeiro gesto (unlockSound abaixo), sem pausar o vídeo.
    if (!v.muted) { v.muted = true; try { await v.play(); } catch {} }
  }
}
let soundUnlocked = false;
function unlockSound() {
  if (soundUnlocked) return;
  soundUnlocked = true;
  if (!soundOn()) return;
  document.querySelectorAll('video[data-sound-video]').forEach(v => {
    if (!v.paused) { v.muted = false; if (v.volume === 0) v.volume = 1; }
  });
  document.dispatchEvent(new CustomEvent('scorp-sound', { detail: { on: true } }));
}
for (const ev of ['pointerdown', 'keydown', 'touchstart'])
  document.addEventListener(ev, unlockSound, { passive: true, capture: true });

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
// So nos Curtos (dono 30/12): video oficial com shortsOnly=true
// vive SO nos Curtos — fora do feed (Para voce e Seguindo),
// Explorar/busca e perfil. Detalhe/link direto /p/ abre normal.
// Servidor so aceita o campo de oficial/@italo (API v58).
export const isShortsOnly = (post) =>
  !!post && !post.replyToId && post.shortsOnly === true;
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

// Profissão do perfil (Ítalo 31/12): campo enviado ao servidor e
// cópia por conta neste aparelho, igual ao banner desativado, para
// não sumir se a API ainda não guardar o campo.
const professionMap = () => {
  try { const v = JSON.parse(localStorage.getItem('scorp_clean_profession') || '{}');
    return v && typeof v === 'object' ? v : {}; } catch { return {}; }
};
export function professionFor(u) {
  if (!u) return '';
  const map = professionMap();
  if (Object.prototype.hasOwnProperty.call(map, u.id))
    return String(map[u.id] || '').trim();
  return String(u.profession || u.occupation || '').trim();
}
export function setProfession(userId, profession) {
  if (!userId) return;
  const map = professionMap();
  map[userId] = String(profession || '').trim().slice(0, 80);
  try { localStorage.setItem('scorp_clean_profession', JSON.stringify(map)); } catch {}
  if (S.me?.id === userId) S.me = { ...S.me, profession: map[userId] };
}

/* ---------- algoritmo de interesses (só neste aparelho) ----------
   Tempo assistido/curtir/comentar/abrir registra afinidade por categoria do post e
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
  musica: ['musica', 'show', 'album', 'cantor', 'cantora', 'banda', 'spotify', 'forro', 'funk', 'piseiro', 'travis scott', 'matue', 'paredao'],
  cinema: ['cinema', 'filme', 'serie', 'netflix', 'ator', 'atriz', 'estreia', 'corte de filme', 'cena'],
  humor: ['meme', 'memes', 'humor', 'engracado', 'piada'],
  economia: ['economia', 'dolar', 'bolsa', 'mercado', 'inflacao', 'juros',
    'bitcoin', 'cripto', 'banco'],
  ciencia: ['ciencia', 'nasa', 'espaco', 'planeta', 'clima', 'pesquisa'],
  novela: ['novela', 'cabelo de boneca', 'capitulo', 'personagem', 'reveillon'],
  policia: ['policia', 'abordagem', 'viatura', 'rota', 'prisao', 'operacao'],
  veiculos: ['moto', 'grau', 'carro', 'lamborghini', 'porsche', 'bmw', 'ducati',
    'civic', '244', 'rebaixado', 'esportivo'],
  fofoca: ['fofoca', 'famoso', 'famosa', 'subcelebridade', 'entrevista',
    'vistos juntos', 'separacao', 'namoro'],
  animais: ['cachorro', 'gato', 'gatinhos', 'lagarto', 'pitbull', 'animal'],
  culinaria: ['receita', 'comida', 'sorvete', 'bolo', 'churrasco', 'culinaria'],
  casal: ['casal', 'namorado', 'namorada', 'marido', 'esposa', 'chegando em casa'],
};
// Pais/generico NAO e tema: @scorpbrasil postando novela, grau ou
// politica nao pode virar afinidade "brasil" que bloqueia os outros
// tipos. Tema vem do conteudo; conta de tema mapeia direto.
const COUNTRY_CATEGORIES = new Set(['brasil', 'china', 'russia', 'argentina',
  'mexico', 'colombia', 'chile', 'peru', 'uruguai', 'paraguai', 'noticias',
  'creator', 'clips', 'artigos', 'comunidades', 'spaces', 'premium', 'ads',
  'suporte', 'ajuda', 'seguranca', 'desenvolvedores', 'design', 'live']);
const CATEGORY_TOPIC = {
  geopolitica: 'geopolitica', guerra: 'geopolitica', politica: 'geopolitica',
  mundo: 'geopolitica', internacional: 'geopolitica', games: 'games',
  jogos: 'games', game: 'games', design: 'design', tecnologia: 'tecnologia',
  tech: 'tecnologia', esportes: 'esportes', esporte: 'esportes',
  futebol: 'esportes', musica: 'musica', cinema: 'cinema', series: 'cinema',
  humor: 'humor', memes: 'humor', economia: 'economia', ciencia: 'ciencia',
  anime: 'cinema', podcasts: 'musica', moda: 'fofoca',
  culinaria: 'culinaria', viagens: 'culinaria', fotografia: 'design',
  artes: 'design', cultura: 'cinema',
};
const wordHit = (text, kw) => kw.includes(' ')
  ? text.includes(kw)
  : new RegExp('(^|[^a-z0-9])' + kw + '([^a-z0-9]|$)').test(text);
// Temas + palavras-chave de um post (categoria conta como tema).
export function postTopics(post) {
  const topics = new Set(); const keywords = new Set();
  const cat = normTxt(postCategory(post));
  if (cat && !COUNTRY_CATEGORIES.has(cat)) {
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
  // Abriu o video/post = ja viu: nao volta nos proximos do algoritmo.
  if (kind === 'open') markSeenPost(post);
  applyInterest(post, w);
}
export function affinityScore(post, cur = interests()) {
  const { topics, keywords } = postTopics(post);
  return topics.reduce((sum, t) => sum + (cur.topics[t] || 0), 0) +
    keywords.reduce((sum, k) => sum + (cur.keywords[k] || 0), 0) / 2;
}
function applyInterest(post, w) {
  const { topics, keywords } = postTopics(post);
  if (!topics.length && !keywords.length) return;
  const cur = interests();
  for (const t of topics) cur.topics[t] = Math.min(60, Math.max(-30, (cur.topics[t] || 0) + w));
  for (const k of keywords) cur.keywords[k] = Math.min(60, Math.max(-30, (cur.keywords[k] || 0) + w));
  try { localStorage.setItem('scorp_clean_interests', JSON.stringify(cur)); } catch {}
}

/* ---------- entrega diferente por pessoa ----------
   O Para você NÃO é igual para todo mundo, nem no primeiro uso:
   cada conta/aparelho tem uma semente própria que embaralha a
   ordem e o subconjunto entregue (exploração), e os sinais da
   pessoa (tempo assistido > curtida > comentário > abertura;
   pulo rápido conta contra) vão moldando a entrega dela.
   Post recém-publicado NÃO cai de cara no feed de todos: cada
   pessoa recebe num horário diferente (liberação escalonada de
   até 6h por semente+post); autor, aba Seguindo e link direto
   veem na hora. Recência sozinha não empurra ninguém pro topo. */
export function deliverySeed() {
  let seed = '';
  try { seed = localStorage.getItem('scorp_clean_persona') || ''; } catch {}
  if (!seed) {
    seed = Math.random().toString(36).slice(2) + Date.now().toString(36);
    try { localStorage.setItem('scorp_clean_persona', seed); } catch {}
  }
  return (S.me?.id || 'anon') + ':' + seed;
}
const hash01 = (str) => {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return ((h >>> 0) % 100000) / 100000;
};
/* Recarregar / sair e voltar NÃO mostra os mesmos vídeos: cada
   entrada (carregamento da página, voltar ao feed/Curtos, puxar
   p/ atualizar) é uma sessão de entrega nova — a exploração
   reembaralha E o topo entregue na vez anterior é rebaixado,
   então o algoritmo entrega outros vídeos primeiro. Os de antes
   continuam na lista (rolagem), só não abrem a entrega de novo.
   Dentro da mesma entrada a ordem é estável (curtir/comentar/
   re-render não embaralha debaixo da pessoa). */
let deliverySession = Math.random().toString(36).slice(2) + Date.now().toString(36);
const readIdList = (key) => {
  try { const v = JSON.parse(localStorage.getItem(key) || '[]');
    return Array.isArray(v) ? v.filter(x => typeof x === 'string') : []; }
  catch { return []; }
};
// Topo entregue na entrada anterior (persistido): rebaixado agora.
let prevDelivered = readIdList('scorp_clean_delivered');
let prevDeliveredRank = new Map(prevDelivered.map((id, i) => [id, i]));
let sessionDelivered = [];
export function rotateDelivery() {
  if (sessionDelivered.length) {
    prevDelivered = sessionDelivered;
    prevDeliveredRank = new Map(prevDelivered.map((id, i) => [id, i]));
  }
  sessionDelivered = [];
  deliverySession = Math.random().toString(36).slice(2) + Date.now().toString(36);
}
function noteDelivered(out) {
  // Registra o topo desta entrega p/ a próxima entrada entregar
  // outros primeiro. União na ordem vista, teto de 24.
  for (const item of out.slice(0, 15)) {
    const id = item?.p?.id;
    if (id && !sessionDelivered.includes(id)) sessionDelivered.push(id);
  }
  sessionDelivered = sessionDelivered.slice(0, 24);
  try { localStorage.setItem('scorp_clean_delivered',
    JSON.stringify(sessionDelivered)); } catch {}
}
// Vistos neste aparelho: quem ja viu NAO volta nos proximos.
// Historico persistido (mais antigo -> mais recente, teto 1000)
// por post E por video (mesma midia em outro post tambem e visto).
// Marca ao aparecer na tela/tocar/abrir, nao so depois de metade
// do video (era a causa de repetir o que ele ja tinha visto).
const seenMap = () => {
  try { const v = JSON.parse(localStorage.getItem('scorp_clean_seen') || '{}');
    return v && typeof v === 'object' ? v : {}; } catch { return {}; }
};
const videoKeyOfPost = (post) => {
  const v = (post?.media || []).find(m => m?.type === 'video' && m.url);
  return v ? 'v:' + String(v.url).split('?')[0] : '';
};
function seenHistory() {
  let hist = readIdList('scorp_clean_seen_history');
  if (!hist.length) {
    // Migra o que ja existia neste aparelho: assistidos (>=metade)
    // e posts abertos (Historico) ja contam como vistos.
    hist = [...Object.keys(seenMap()),
      ...readIdList('scorp_clean_history').slice().reverse()];
    hist = [...new Set(hist)];
    if (hist.length) try { localStorage.setItem(
      'scorp_clean_seen_history', JSON.stringify(hist.slice(-1000))); } catch {}
  }
  return hist;
}
const seenVideoKeys = () => readIdList('scorp_clean_seen_videos');
export function markSeenPost(post) {
  const id = typeof post === 'string' ? post : post?.id;
  if (!id) return;
  const hist = seenHistory().filter(x => x !== id);
  hist.push(id);
  try { localStorage.setItem('scorp_clean_seen_history',
    JSON.stringify(hist.slice(-1000))); } catch {}
  const vk = typeof post === 'object' ? videoKeyOfPost(post) : '';
  if (vk) {
    const vids = seenVideoKeys().filter(x => x !== vk);
    vids.push(vk);
    try { localStorage.setItem('scorp_clean_seen_videos',
      JSON.stringify(vids.slice(-1000))); } catch {}
  }
}
const markSeen = (postId, ratio) => {
  if (!postId) return;
  const map = seenMap();
  map[postId] = Math.max(map[postId] || 0, ratio);
  const keys = Object.keys(map);
  if (keys.length > 400) for (const k of keys.slice(0, keys.length - 400)) delete map[k];
  try { localStorage.setItem('scorp_clean_seen', JSON.stringify(map)); } catch {}
};
// Particao dura da entrega: nao vistos primeiro (na ordem do
// algoritmo); vistos so depois de acabar os nao vistos, do visto
// ha mais tempo p/ o mais recente. avoidIds (fila ja na tela nos
// Curtos, em ordem) conta como visto nesta ordem. Excecao: post
// proprio e o video clicado (tratado fora, na frente).
function unseenFirst(items, { avoidIds = [], keepOwn = false } = {}) {
  const hist = seenHistory();
  const rank = new Map(hist.map((id, i) => [id, i]));
  const vids = new Set(seenVideoKeys());
  const avoidRank = new Map(avoidIds.map((id, i) => [id, i]));
  const seenRankOf = (item) => {
    const id = item?.p?.id;
    if (keepOwn && S.me && item?.p?.authorId === S.me.id) return -1;
    if (avoidRank.has(id)) return hist.length + avoidRank.get(id);
    if (rank.has(id)) return rank.get(id);
    const vk = videoKeyOfPost(item?.p);
    if (vk && vids.has(vk)) return hist.length + avoidIds.length;
    return -1;
  };
  const unseen = [], seen = [];
  for (const item of items) {
    const r = seenRankOf(item);
    (r < 0 ? unseen : seen).push({ item, r });
  }
  seen.sort((a, b) => a.r - b.r);
  return [...unseen.map(x => x.item), ...seen.map(x => x.item)];
}
// Tempo assistido é o sinal mais forte: assistiu metade ou mais
// (ou 15s+) soma até 5; pulou em menos de 2s e menos de 10%
// subtrai 1. Uma vez por post por sessão (loop não infla), com
// upgrade se depois assistir mais do mesmo vídeo.
const watchSession = new Map();
export function recordWatch(post, seconds, duration) {
  if (!post?.id || !(seconds > 0)) return;
  // Tocou/assistiu qualquer trecho = ja viu (mesmo pulando rapido):
  // nao volta nos proximos. Antes so marcava com metade/15s+.
  if (seconds >= 0.5) markSeenPost(post);
  const ratio = duration > 0 ? Math.min(1, seconds / duration) : 0;
  const prev = watchSession.get(post.id) || 0;
  const level = ratio >= 0.5 || seconds >= 15 ? 3
    : ratio >= 0.25 || seconds >= 6 ? 2
    : seconds < 2 && ratio < 0.1 ? -1 : 1;
  if (level <= prev) return;
  watchSession.set(post.id, level);
  const w = { '-1': -1, 1: 1, 2: 3, 3: 5 }[level] - ({ '-1': -1, 1: 1, 2: 3, 3: 5 }[prev] || 0);
  if (w) applyInterest(post, w);
  if (ratio >= 0.5 || seconds >= 15) markSeen(post.id, Math.max(ratio, 0.5));
}
const FRESH_HOLD_MS = 6 * 3600e3;
// Liberação escalonada: post novo entra no Para você desta pessoa
// só depois do horário dela (0–6h após publicar, por semente).
export function freshHeldForMe(post, now = Date.now()) {
  if (!post || (S.me && post.authorId === S.me.id)) return false;
  const t = Date.parse(post.createdAt || 0);
  if (!Number.isFinite(t) || now - t >= FRESH_HOLD_MS) return false;
  const releaseAt = t + hash01(deliverySeed() + '|' + post.id) * FRESH_HOLD_MS;
  return now < releaseAt;
}
export function deliveryScore(post, cur = interests(), now = Date.now(), cycle = 0) {
  const seed = deliverySeed();
  const day = Math.floor(now / 86400e3);
  // Exploração por pessoa: embaralha ordem/subconjunto desde o
  // primeiro uso; roda a cada entrada (sessão) e a cada dia, p/
  // recarregar/sair e voltar entregar outros vídeos.
  const jitter = hash01(seed + '|' + post.id + '|' + day +
    '|sessao' + deliverySession + '|ciclo' + cycle) * 18;
  const t = Date.parse(post.createdAt || 0);
  const ageH = Number.isFinite(t) ? Math.max(0, (now - t) / 3600e3) : 999;
  // Curva de idade sem pico no nascimento: sobe nas primeiras
  // horas (depois da liberação), cai devagar depois de 2 dias.
  const ageScore = ageH < 6 ? ageH * 0.5 : ageH < 48 ? 3 : Math.max(0, 3 - (ageH - 48) / 72);
  const seen = seenMap()[post.id] || 0;
  // Afinidade com teto suave: gostar muito de um tipo empurra esse
  // tipo, mas NUNCA bloqueia os outros (recomendacao discreta de
  // tipos diferentes continua furando pela exploracao/diversidade).
  // Pulo rapido conta contra, sem enterrar o tipo para sempre.
  const raw = affinityScore(post, cur);
  const affinity = Math.max(-10, raw / (1 + Math.abs(raw) / 25));
  // Topo da entrada anterior rebaixado (mais forte p/ quem abriu
  // a entrega): recarregou/voltou, vêm outros primeiro; estes
  // seguem alcançáveis rolando, nunca somem.
  const prevRank = prevDeliveredRank.get(post.id);
  const repeatPenalty = prevRank === undefined ? 0
    : Math.max(12, 34 - prevRank);
  return affinity + jitter + ageScore - seen * 30 - repeatPenalty;
}
// Brasil com mais peso: dentro dos slots de categoria, Brasil
// entra 2 p/ cada 1 de outro pais/tema (cada lista ranqueada pela
// entrega desta pessoa). Sem Brasil, ordem normal.
export function brasilWeighted(cats) {
  // Brasil com mais peso sem calar os outros temas: no máximo 2
  // do Brasil seguidos; interesse forte de outro tema fura a fila.
  const out = []; let run = 0;
  const queue = [...cats];
  while (queue.length) {
    let idx = 0;
    if (run >= 2) {
      const otherIdx = queue.findIndex(i => !isBrasilPost(i.p));
      if (otherIdx > 0) idx = otherIdx;
    }
    const [item] = queue.splice(idx, 1);
    run = isBrasilPost(item.p) ? run + 1 : 0;
    out.push(item);
  }
  return out;
}
// Diversidade discreta (sem rotulo na tela): a entrega mistura os
// tipos. Mesmo quem so assiste politica recebe, de tempos em tempos,
// novela/musica/grau/humor/esporte etc. - e vice-versa. Regras:
// nenhum tipo domina a fila (penalidade por repeticao), a cada 5
// slots de categoria 1 e exploracao de tipo pouco visto por esta
// pessoa (rodando por semente/dia/ciclo), Brasil no maximo 2 seguidos.
const TOPIC_PRIORITY = ['novela', 'geopolitica', 'policia', 'veiculos',
  'esportes', 'musica', 'cinema', 'humor', 'fofoca', 'animais',
  'culinaria', 'casal', 'games', 'design', 'economia', 'ciencia',
  'tecnologia'];
export function primaryTopic(post) {
  const { topics } = postTopics(post);
  return TOPIC_PRIORITY.find(t => topics.includes(t)) || topics[0] ||
    normTxt(postCategory(post)) || 'geral';
}
function diversifyCats(sorted, cur, cycle) {
  const seed = deliverySeed();
  const day = Math.floor(Date.now() / 86400e3);
  const queue = sorted.map(i => ({ i, score: deliveryScore(i.p, cur, Date.now(), cycle),
    topic: primaryTopic(i.p) }));
  const out = []; const pickedByTopic = {}; let brasilRun = 0;
  while (queue.length) {
    const slot = out.length;
    const exploring = slot > 0 && slot % 5 === 4;
    let bestIdx = 0, bestVal = -Infinity;
    queue.forEach((q, idx) => {
      if (brasilRun >= 2 && isBrasilPost(q.i.p) &&
          queue.some(x => !isBrasilPost(x.i.p))) return;
      let val = q.score - (pickedByTopic[q.topic] || 0) * 14;
      if (exploring) {
        // Tipo que a pessoa quase nao viu ganha a vez, sem forcar
        // tipo que ela pulou muito (afinidade bem negativa fica fora).
        const aff = cur.topics[q.topic] || 0;
        if (aff < -8) val -= 60;
        else val += Math.max(0, 18 - Math.max(0, aff)) +
          hash01(seed + '|explora|' + q.topic + '|' + day +
            '|sessao' + deliverySession + '|c' + cycle) * 10;
      }
      if (val > bestVal) { bestVal = val; bestIdx = idx; }
    });
    const [picked] = queue.splice(bestIdx, 1);
    pickedByTopic[picked.topic] = (pickedByTopic[picked.topic] || 0) + 1;
    brasilRun = isBrasilPost(picked.i.p) ? brasilRun + 1 : 0;
    out.push(picked.i);
  }
  return out;
}
const rankedCats = (items, { includeHeld = false, cycle = 0 } = {}) => {
  const cur = interests(); const now = Date.now();
  const eligible = items.filter(i => isCategoryPost(i.p) &&
    (includeHeld || !freshHeldForMe(i.p, now)));
  const sorted = eligible.sort((a, b) =>
    deliveryScore(b.p, cur, now, cycle) - deliveryScore(a.p, cur, now, cycle));
  return diversifyCats(sorted, cur, cycle);
};
// Reais no Para você também são entrega desta pessoa (afinidade +
// exploração + idade), não cronologia igual p/ todos; post próprio
// fica no topo p/ o autor ver o que acabou de publicar.
const rankedReal = (items, cycle = 0) => {
  const cur = interests(); const now = Date.now();
  return items.filter(i => !isCategoryPost(i.p)).sort((a, b) => {
    const ownA = S.me && a.p.authorId === S.me.id ? 1 : 0;
    const ownB = S.me && b.p.authorId === S.me.id ? 1 : 0;
    return ownB - ownA ||
      deliveryScore(b.p, cur, now, cycle) - deliveryScore(a.p, cur, now, cycle);
  });
};
// Intercala: reais e categoria na entrega desta pessoa, Brasil
// 2:1, 1 a cada 3 reais (deslogado: 1 a cada 2), sem despejar o
// resto no fim e sem post recém-publicado de cara. Sem post real,
// mostra os melhores de categoria já liberados p/ esta pessoa.
export function interleaveCategoryPosts(items, { loggedOut = false } = {}) {
  const real = rankedReal(items);
  let cats = rankedCats(items);
  if (!cats.length && !real.length) cats = rankedCats(items, { includeHeld: true });
  if (!cats.length) { const out = unseenFirst(real, { keepOwn: true });
    noteDelivered(out); return out; }
  if (!real.length) {
    const only = unseenFirst(cats);
    noteDelivered(only); return only;
  }
  const every = loggedOut ? 2 : 3;
  const slots = Math.min(cats.length, Math.ceil(real.length / every));
  const out = []; let ci = 0;
  real.forEach((item, idx) => {
    out.push(item);
    if ((idx + 1) % every === 0 && ci < slots) out.push(cats[ci++]);
  });
  while (ci < slots) out.push(cats[ci++]);
  // QA 31/12: com poucos posts reais o feed acabava em 9 artigos
  // (resto das categorias era descartado). O restante entra
  // depois dos reais, na ordem ranqueada — rolar carrega mais
  // (feed pagina o DOM em lotes, views.js).
  while (ci < cats.length) out.push(cats[ci++]);
  // Ja vistos nao abrem o Para voce: vao p/ depois dos nao vistos
  // (continuam alcancaveis rolando, nunca somem).
  const delivered = unseenFirst(out, { keepOwn: true });
  noteDelivered(delivered);
  return delivered;
}
// Nenhum igual na entrega: mesmo post (repost/duplicado) e mesmo
// vídeo (mesma mídia em posts diferentes) entram uma vez só.
const videoKeyOf = (p) => {
  const v = (p?.media || []).find(m => m?.type === 'video' && m.url);
  return v ? 'v:' + String(v.url).split('?')[0] : '';
};
function dedupeItems(items, { byVideo = false } = {}) {
  const seenIds = new Set(); const seenVideos = new Set(); const out = [];
  for (const item of items) {
    const id = item?.p?.id;
    if (!id || seenIds.has(id)) continue;
    const vk = byVideo ? videoKeyOf(item.p) : '';
    if (vk && seenVideos.has(vk)) continue;
    seenIds.add(id); if (vk) seenVideos.add(vk);
    out.push(item);
  }
  return out;
}
// Curtos: ordem da entrega desta pessoa (real, real, categoria;
// deslogado real, categoria), post novo só depois da liberação
// dela. startId (vídeo clicado/aberto direto) é SEMPRE o primeiro
// da lista: abrir rolando até a posição dele numa lista longa
// caía em outro vídeo (snap + altura da tela mudando no celular
// deslocam o encaixe). Primeiro = abre nele, sem rolar; o resto
// segue na ordem da entrega, sem repetir o clicado.
export function orderShorts(items, { loggedOut = false, startId = '', cycle = 0, avoidFirstId = '', avoidIds = [] } = {}) {
  // Próximos pré-escolhidos pelo algoritmo, nenhum igual: dedupe
  // por post e por vídeo (clicado tem prioridade p/ sobreviver).
  items = dedupeItems(startId
    ? [...items].sort((a, b) => (b.p.id === startId) - (a.p.id === startId))
    : items, { byVideo: true });
  const real = rankedReal(items, cycle);
  // Ciclo seguinte da rolagem infinita: quem ja rolou ate aqui
  // recebe tambem o recem-publicado ainda segurado p/ ela.
  let cats = rankedCats(items, { cycle, includeHeld: cycle > 0 });
  if (!cats.length && !real.length) cats = rankedCats(items, { includeHeld: true, cycle });
  let out;
  if (!cats.length) out = real;
  else if (!real.length) out = cats;
  else {
    const every = loggedOut ? 1 : 2;
    out = []; let ci = 0;
    real.forEach((item, idx) => {
      out.push(item);
      if ((idx + 1) % every === 0 && ci < cats.length) out.push(cats[ci++]);
    });
    while (ci < cats.length) out.push(cats[ci++]);
  }
  if (startId) {
    // Clicado pode estar segurado pela liberação escalonada ou fora
    // da intercalação: entra mesmo assim, e na frente.
    const at = out.findIndex(i => i.p.id === startId);
    const start = at >= 0 ? out.splice(at, 1)[0]
      : items.find(i => i.p.id === startId);
    if (start) out.unshift(start);
  }
  // Proximos NAO mostram o que ja foi visto: nao vistos primeiro;
  // vistos (historico deste aparelho + fila ja na tela em avoidIds)
  // so entram depois que acabam os nao vistos, do mais antigo p/
  // o mais recente — rolagem infinita nunca acaba, mas repete o
  // mais antigo, nunca o que acabou de passar. O clicado (startId)
  // e excecao e ja esta na frente.
  const startItem = startId && out[0]?.p.id === startId ? out.shift() : null;
  out = unseenFirst(out, { avoidIds: [...avoidIds,
    ...(avoidFirstId ? [avoidFirstId] : [])] });
  if (startItem) out.unshift(startItem);
  if (cycle === 0) noteDelivered(out);
  return out;
}

// Paginacao dos Curtos (meta 5.000 videos): o state traz o feed
// inteiro + 300 curtos embaralhados pela semente do aparelho;
// o resto vem em paginas de /api/posts/page conforme rola.
export function shortsSeed() {
  let seed = '';
  try { seed = localStorage.getItem('scorp_clean_persona') || ''; } catch {}
  if (!seed) {
    seed = Math.random().toString(36).slice(2) + Date.now().toString(36);
    try { localStorage.setItem('scorp_clean_persona', seed); } catch {}
  }
  return seed;
}
export async function loadMoreShorts() {
  const next = S.shortsPage?.nextOffset;
  if (next == null) return 0;
  const { data } = await api('/api/posts/page?kind=shorts&limit=300' +
    '&offset=' + next + '&seed=' + encodeURIComponent(shortsSeed()));
  const have = new Set(S.posts.map(p => p.id));
  let added = 0;
  for (const p of (Array.isArray(data.posts) ? data.posts : []))
    if (p && !have.has(p.id)) { S.posts.push(p); have.add(p.id); added++; }
  S.shortsPage = { total: data.total || S.shortsPage.total,
    nextOffset: data.nextOffset ?? null };
  return added;
}
export async function loadState() {
  const { data, headers } = await api('/api/state?shortsLimit=300' +
    '&shortsSeed=' + encodeURIComponent(shortsSeed()));
  S.users = Array.isArray(data.users) ? data.users : [];
  const prevShorts = (S.posts || []).filter(p => p.shortsOnly);
  S.posts = (Array.isArray(data.posts) ? data.posts : [])
    .slice().sort((a, b) => Date.parse(b.createdAt || 0) - Date.parse(a.createdAt || 0));
  // Paginas ja baixadas nao somem num reload de state.
  const haveNow = new Set(S.posts.map(p => p.id));
  for (const p of prevShorts) if (!haveNow.has(p.id)) S.posts.push(p);
  if (data.postsPage) {
    const knownShorts = S.posts.filter(p => p.shortsOnly).length;
    S.shortsPage = { total: data.postsPage.shortsTotal || 0,
      nextOffset: knownShorts >= (data.postsPage.shortsTotal || 0)
        ? null : (S.shortsPage?.nextOffset ?? data.postsPage.shortsNextOffset) };
  }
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
    if (data.currentUser && data.currentUser.id === data.currentUserId)
      S.me = { ...(meInState || {}), ...data.currentUser };
    else if (meInState && !S.me) S.me = meInState;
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
