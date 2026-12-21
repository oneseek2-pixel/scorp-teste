// Scørp AMBIENTE DE TESTE descartável.
// Intercepta /api/* e responde localmente (localStorage deste aparelho).
// Contas/posts daqui NÃO são os de produção e se perdem depois.
// Quando a API de teste real subir (Render), trocar por
// window.__SCORP_API_BASE_URL__ e remover este shim.
(function () {
  var KEY = 'scorp_test_api_db_v1';
  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || null; } catch (e) { return null; }
  }
  function emptyState() {
    return { currentUserId: '', users: [], followingIds: [], followEdges: {},
      closeFriendIds: [], closeFriendOfIds: [], mutedUserIds: [], blockedUserIds: [],
      hiddenPostIds: [], hiddenTrendIds: [], deletedPostIds: [], deletedSpaceIds: [],
      deletedListIds: [], deletedMessageIds: [], clearedConversations: {},
      posts: [], eliminatedPosts: [], notifications: [], conversations: [],
      spaces: [], communities: [], lists: [], trends: [], bookmarkFolders: [],
      drafts: [], scheduledPosts: [], recentSearches: [], settings: {},
      creatorSubscriptions: [], creatorTips: [], creatorPayouts: [],
      userPreferences: {}, liveStudio: {} };
  }
  var db = load() || { accounts: [], sessions: {}, state: emptyState(), updatedAt: new Date().toISOString() };
  function save() { db.updatedAt = new Date().toISOString(); try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) {} }
  function rid(p) { return p + Math.random().toString(36).slice(2, 10) + Date.now().toString(36); }
  async function sha(s) {
    var buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
    return Array.from(new Uint8Array(buf)).map(function (b) { return b.toString(16).padStart(2, '0'); }).join('');
  }
  function pub(a) {
    return { id: a.id, name: a.name, username: a.username, email: a.email, phone: '',
      bio: a.bio || '', avatar: a.avatar || './assets/default_avatar.svg', banner: a.banner || '',
      location: '', website: '', birthDate: '', joinedDate: 'dezembro de 2026',
      verified: 'none', followersCount: 0, followingCount: 0, premiumTier: 'none',
      premiumExpiresAt: null, isBot: false, authProvider: 'email', publicKeyJwk: a.publicKeyJwk || null };
  }
  function syncUser(a) {
    var u = pub(a), i = db.state.users.findIndex(function (x) { return x.id === a.id; });
    if (i >= 0) db.state.users[i] = Object.assign({}, db.state.users[i], u); else db.state.users.push(u);
  }
  var COLS = ['posts','users','spaces','communities','lists','conversations','notifications',
    'creatorSubscriptions','creatorTips','creatorPayouts','drafts','scheduledPosts','bookmarkFolders','trends'];
  function merge(body) {
    if (!body || typeof body !== 'object') return;
    COLS.forEach(function (c) {
      if (!Array.isArray(body[c])) return;
      var map = new Map((db.state[c] || []).map(function (x) { return [x.id, x]; }));
      body[c].forEach(function (it) { if (it && it.id) map.set(it.id, Object.assign({}, map.get(it.id), it)); });
      db.state[c] = Array.from(map.values());
    });
    if (body.followEdges) db.state.followEdges = Object.assign({}, db.state.followEdges, body.followEdges);
    ['deletedPostIds','deletedSpaceIds','deletedListIds','deletedMessageIds','closeFriendIds','closeFriendOfIds','mutedUserIds','blockedUserIds','hiddenPostIds','hiddenTrendIds','recentSearches']
      .forEach(function (k) { if (Array.isArray(body[k])) db.state[k] = Array.from(new Set([].concat(db.state[k] || [], body[k]))); });
    if (body.settings) db.state.settings = Object.assign({}, db.state.settings, body.settings);
    if (body.userPreferences) db.state.userPreferences = Object.assign({}, db.state.userPreferences, body.userPreferences);
    if (body.liveStudio) db.state.liveStudio = Object.assign({}, db.state.liveStudio, body.liveStudio);
    var del = new Set(db.state.deletedPostIds || []);
    db.state.posts = db.state.posts.filter(function (p) { return !del.has(p.id); });
    db.accounts.forEach(syncUser);
  }
  function json(code, obj) {
    return new Response(JSON.stringify(obj), { status: code,
      headers: { 'Content-Type': 'application/json', 'X-State-Updated-At': db.updatedAt } });
  }
  async function handle(path, method, body, headers) {
    var auth = (headers && (headers.Authorization || headers.authorization)) || '';
    var token = /^Bearer\s+(.+)$/i.exec(auth || '');
    var me = token ? db.accounts.find(function (a) { return a.id === db.sessions[token[1].trim()]; }) : null;
    function authReply(a) {
      syncUser(a); var t = rid('tok_'); db.sessions[t] = a.id; save();
      return json(200, { authenticated: true, user: pub(a), token: t, sessionToken: t });
    }
    if (path === '/api/health') return json(200, { ok: true, status: 'test-environment', disposable: true, local: true });
    if (path === '/api/geo') return json(200, { countryCode: 'BR', language: 'pt-BR' });
    if (path === '/api/auth/providers' || path === '/api/security/status') return json(200, { providers: [], oauthProviders: [] });
    if (path.indexOf('/api/auth/check-username') === 0) {
      var u = new URLSearchParams(path.split('?')[1] || '').get('username') || '';
      u = u.replace(/^@/, '').toLowerCase();
      return json(200, { available: !!u && !db.accounts.some(function (a) { return a.username.toLowerCase() === u; }), normalized: u });
    }
    if (path === '/api/auth/register' && method === 'POST') {
      var username = String(body.username || '').replace(/^@/, '').trim();
      var email = String(body.email || '').trim().toLowerCase();
      if (!username || !email || !body.password) return json(400, { error: 'Preencha usuário, e-mail e senha.' });
      if (db.accounts.some(function (a) { return a.username.toLowerCase() === username.toLowerCase(); }))
        return json(409, { error: 'Esse @usuário já existe no teste.' });
      if (db.accounts.some(function (a) { return a.email === email; }))
        return json(409, { error: 'Esse e-mail já tem conta no teste.' });
      var a = { id: rid('u_'), name: String(body.name || username), username: username, email: email,
        bio: body.bio || '', avatar: body.avatar || './assets/default_avatar.svg',
        publicKeyJwk: body.publicKeyJwk || null, pw: await sha(email + ':' + body.password) };
      db.accounts.push(a); return authReply(a);
    }
    if ((path === '/api/auth/login' || path === '/api/auth/social') && method === 'POST') {
      var idf = String(body.identifier || body.email || '').replace(/^@/, '').trim().toLowerCase();
      var acc = db.accounts.find(function (x) { return x.email === idf || x.username.toLowerCase() === idf; });
      if (!acc || acc.pw !== await sha(acc.email + ':' + String(body.password || '')))
        return json(401, { error: 'Conta de teste não encontrada ou senha errada. Crie uma conta nova aqui no teste.' });
      return authReply(acc);
    }
    if (path === '/api/auth/me') return json(200, me ? { authenticated: true, user: pub(me) } : { authenticated: false, user: null });
    if (path === '/api/auth/logout' || path === '/api/auth/logout-all') {
      if (token) delete db.sessions[token[1].trim()]; save(); return json(200, { ok: true });
    }
    if (path === '/api/auth/profile' && method === 'PATCH') {
      if (!me) return json(401, { error: 'Não autenticado.' });
      ['name','bio','avatar','banner'].forEach(function (k) { if (typeof body[k] === 'string') me[k] = body[k]; });
      syncUser(me); save(); return json(200, { ok: true, user: pub(me) });
    }
    if (path === '/api/users/directory') return json(200, { users: db.accounts.map(pub) });
    var bh = /^\/api\/users\/by-handle\/(.+)$/.exec(path);
    if (bh) {
      var found = db.accounts.find(function (x) { return x.username.toLowerCase() === decodeURIComponent(bh[1]).replace(/^@/, '').toLowerCase(); });
      return found ? json(200, { user: pub(found) }) : json(404, { error: 'Não encontrado.' });
    }
    if (path.indexOf('/api/state') === 0 && method === 'GET') {
      db.accounts.forEach(syncUser);
      return json(200, Object.assign({}, db.state, { currentUserId: me ? me.id : '' }));
    }
    if (path === '/api/state' && method === 'PUT') { merge(body); save(); return json(200, { ok: true, state: db.state }); }
    if (path === '/api/state' && method === 'DELETE') {
      if (!me) return json(401, { error: 'Não autenticado.' });
      db.state = emptyState(); db.accounts.forEach(syncUser); save(); return json(200, { ok: true });
    }
    if (path === '/api/sync' && method === 'POST') {
      merge(body); save();
      return json(200, { ok: true, state: Object.assign({}, db.state, { currentUserId: me ? me.id : '' }) });
    }
    if (path === '/api/posts' && method === 'POST') {
      if (!me) return json(401, { error: 'Faça login para postar no teste.' });
      merge({ posts: Array.isArray(body.posts) ? body.posts : [] }); save();
      return json(200, { ok: true, posts: db.state.posts });
    }
    var pid = /^\/api\/posts\/(.+)$/.exec(path);
    if (pid && method === 'GET') {
      var p = db.state.posts.find(function (x) { return x.id === decodeURIComponent(pid[1]); });
      return p ? json(200, { post: p }) : json(404, { error: 'Post não encontrado.' });
    }
    if (path === '/api/close-friends') {
      if (method === 'PUT') { db.state.closeFriendIds = body.friendIds || []; save(); }
      return json(200, { friendIds: db.state.closeFriendIds || [] });
    }
    if (path === '/api/premium/waitlist') return json(200, { position: body.join ? 1 : null });
    if (path === '/api/premium/redeem') return json(400, { error: 'Premium não ativo no teste.', codeStatus: 'invalid' });
    if (path === '/api/upload') return json(400, { error: 'Upload de mídia não disponível no teste local.' });
    if (path === '/api/events') return json(200, { ok: true, test: true });
    return json(404, { error: 'Rota não existe na API de teste.', path: path });
  }
  var origFetch = window.fetch.bind(window);
  window.fetch = async function (input, init) {
    var urlStr = typeof input === 'string' ? input : (input && input.url) || '';
    var u;
    try { u = new URL(urlStr, location.href); } catch (e) { return origFetch(input, init); }
    var idx = u.pathname.indexOf('/api/');
    if (idx < 0) return origFetch(input, init);
    var path = u.pathname.slice(idx) + (u.search || '');
    var method = ((init && init.method) || (typeof input !== 'string' && input.method) || 'GET').toUpperCase();
    var headers = {};
    try {
      var h = (init && init.headers) || (typeof input !== 'string' && input.headers);
      if (h) { if (typeof h.forEach === 'function') h.forEach(function (v, k) { headers[k] = v; }); else headers = h; }
    } catch (e) {}
    var body = {};
    try { if (init && typeof init.body === 'string') body = JSON.parse(init.body || '{}'); } catch (e) {}
    return handle(path.split('?')[0] === '/api/auth/check-username' || path.indexOf('/api/state') === 0 ? path : path.split('?')[0], method, body, headers);
  };
  // faixa discreta de ambiente de teste
  document.addEventListener('DOMContentLoaded', function () {
    var bar = document.createElement('div');
    bar.textContent = 'AMBIENTE DE TESTE — crie uma conta nova aqui; contas e posts são descartáveis';
    bar.style.cssText = 'position:fixed;left:0;right:0;bottom:0;z-index:99998;background:#1e2126;color:#e7e9ea;' +
      'font:11px system-ui,sans-serif;text-align:center;padding:4px 8px;pointer-events:none';
    document.body.appendChild(bar);
  });
})();
