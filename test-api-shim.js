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
  // Premium por token: os seis códigos limitados que o próprio app aceita
  // (validação no bundle). Resgate ativa 30 dias na conta local e persiste.
  var PREMIUM_CODES = ['SCORP-VIP-2026', 'SCORP-GOLD-91X', 'SCORP-ELITE-77K',
    'SCORP-PRIME-42M', 'SCORP-STAR-88Z', 'SCORP-FOUNDER-01'];
  var PREMIUM_DAYS = 30;
  function premiumActive(a) {
    return a.premiumTier === 'premium' && a.premiumExpiresAt &&
      Date.parse(a.premiumExpiresAt) > Date.now();
  }
  function pub(a) {
    var active = premiumActive(a);
    return { id: a.id, name: a.name, username: a.username, email: a.email, phone: '',
      bio: a.bio || '', avatar: a.avatar || './assets/default_avatar.svg', banner: a.banner || '',
      location: '', website: '', birthDate: '', joinedDate: 'dezembro de 2026',
      verified: active ? 'blue' : 'none', followersCount: 0, followingCount: 0,
      premiumTier: active ? 'premium' : 'none',
      premiumActivatedAt: a.premiumActivatedAt || null,
      premiumExpiresAt: a.premiumExpiresAt || null,
      premiumDurationDays: a.premiumDurationDays || null,
      isBot: false, authProvider: 'email', publicKeyJwk: a.publicKeyJwk || null };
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

  // Upload grande local: arquivo vai para o IndexedDB (sem o teto de ~5 MB do
  // localStorage) e é servido de volta pelo service worker em /api/uploads/.
  var UPLOAD_LIMIT = 100 * 1024 * 1024; // 100 MB por arquivo
  function idb() {
    return new Promise(function (res, rej) {
      var r = indexedDB.open('scorp_test_uploads', 1);
      r.onupgradeneeded = function () { r.result.createObjectStore('files'); };
      r.onsuccess = function () { res(r.result); };
      r.onerror = function () { rej(r.error); };
    });
  }
  async function idbPut(id, rec) {
    var dbx = await idb();
    return new Promise(function (res, rej) {
      var tx = dbx.transaction('files', 'readwrite');
      tx.objectStore('files').put(rec, id);
      tx.oncomplete = function () { res(); };
      tx.onerror = function () { rej(tx.error); };
    });
  }
  async function idbGet(id) {
    var dbx = await idb();
    return new Promise(function (res, rej) {
      var rq = dbx.transaction('files').objectStore('files').get(id);
      rq.onsuccess = function () { res(rq.result || null); };
      rq.onerror = function () { rej(rq.error); };
    });
  }
  function basePath() {
    var p = location.pathname;
    return p.slice(0, p.lastIndexOf('/') + 1);
  }
  async function storeUpload(blob, mime, name) {
    if (!blob || !blob.size) return json(400, { error: 'Arquivo vazio.' });
    if (blob.size > UPLOAD_LIMIT) return json(413, { error: 'Arquivo maior que 100 MB.' });
    var ext = (String(name || '').split('.').pop() || '').toLowerCase().replace(/[^a-z0-9]/g, '');
    if (!ext || ext.length > 5) ext = (mime.split('/')[1] || 'bin').replace(/[^a-z0-9]/g, '');
    var id = rid('up_');
    await idbPut(id, { blob: blob, type: mime || blob.type || 'application/octet-stream', name: name || '' });
    var kind = mime.indexOf('video/') === 0 ? 'video' : mime.indexOf('image/') === 0 ? 'image' : 'file';
    return json(200, { url: basePath() + 'api/uploads/' + id + '.' + ext, kind: kind,
      mimeType: mime || blob.type, size: blob.size });
  }
  var chunks = {};
  async function handle(path, method, body, headers, rawBody) {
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
        return json(409, { error: 'Esse @usuário já existe.' });
      if (db.accounts.some(function (a) { return a.email === email; }))
        return json(409, { error: 'Esse e-mail já tem conta.' });
      var a = { id: rid('u_'), name: String(body.name || username), username: username, email: email,
        bio: body.bio || '', avatar: body.avatar || './assets/default_avatar.svg',
        publicKeyJwk: body.publicKeyJwk || null, pw: await sha(email + ':' + body.password) };
      db.accounts.push(a); return authReply(a);
    }
    if ((path === '/api/auth/login' || path === '/api/auth/social') && method === 'POST') {
      var idf = String(body.identifier || body.email || '').replace(/^@/, '').trim().toLowerCase();
      var acc = db.accounts.find(function (x) { return x.email === idf || x.username.toLowerCase() === idf; });
      if (!acc || acc.pw !== await sha(acc.email + ':' + String(body.password || '')))
        return json(401, { error: 'Conta não encontrada ou senha errada.' });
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
      if (!me) return json(401, { error: 'Faça login para postar.' });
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
    if (path === '/api/premium/redeem' && method === 'POST') {
      if (!me) return json(401, { error: 'Faça login para resgatar o código.', codeStatus: 'invalid' });
      var code = String(body.code || '').trim().toUpperCase().replace(/\s+/g, '');
      if (PREMIUM_CODES.indexOf(code) < 0)
        return json(400, { error: 'Código inválido. Verifique e tente novamente.', codeStatus: 'invalid' });
      db.premiumUsedCodes = db.premiumUsedCodes || {};
      var usedBy = db.premiumUsedCodes[code];
      if (usedBy && usedBy !== me.id)
        return json(409, { error: 'Este código já foi utilizado e não está mais disponível.', codeStatus: 'already_used' });
      if (!usedBy) {
        var now = Date.now();
        me.premiumTier = 'premium';
        me.premiumActivatedAt = new Date(now).toISOString();
        me.premiumExpiresAt = new Date(now + PREMIUM_DAYS * 24 * 60 * 60 * 1000).toISOString();
        me.premiumDurationDays = PREMIUM_DAYS;
        db.premiumUsedCodes[code] = me.id;
      }
      // Mesmo código na mesma conta: responde ok sem quebrar nem duplicar prazo.
      syncUser(me); save();
      return json(200, { ok: true, codeStatus: usedBy ? 'already_redeemed' : 'redeemed',
        durationDays: me.premiumDurationDays || PREMIUM_DAYS,
        expiresAt: me.premiumExpiresAt, user: pub(me) });
    }
    if (path === '/api/upload' && method === 'POST') {
      var blob = rawBody instanceof Blob ? rawBody
        : rawBody instanceof ArrayBuffer ? new Blob([rawBody]) : null;
      return storeUpload(blob, String(headers['content-type'] || (blob && blob.type) || ''),
        String(headers['x-filename'] || ''));
    }
    if (path === '/api/upload/chunk/init' && method === 'POST') {
      var cid = rid('upc_');
      chunks[cid] = { parts: [], mime: String(body.mimeType || ''), name: String(body.filename || ''),
        total: Number(body.totalSize || 0) };
      if (chunks[cid].total > UPLOAD_LIMIT) return json(413, { error: 'Arquivo maior que 100 MB.' });
      return json(200, { uploadId: cid, chunkSize: 2 * 1024 * 1024 });
    }
    var ch = /^\/api\/upload\/chunk\/([^/]+)\/(\d+)$/.exec(path);
    if (ch && method === 'POST' && chunks[ch[1]]) {
      chunks[ch[1]].parts[Number(ch[2])] = rawBody instanceof Blob ? rawBody : new Blob([rawBody]);
      return json(200, { ok: true });
    }
    var cc = /^\/api\/upload\/chunk\/([^/]+)\/complete$/.exec(path);
    if (cc && method === 'POST' && chunks[cc[1]]) {
      var up = chunks[cc[1]]; delete chunks[cc[1]];
      return storeUpload(new Blob(up.parts.filter(Boolean), { type: up.mime }), up.mime, up.name);
    }
    var upGet = /^\/api\/uploads\/([A-Za-z0-9_-]+)\.[A-Za-z0-9]+$/.exec(path);
    if (upGet && method === 'GET') {
      var rec = await idbGet(upGet[1]);
      if (!rec) return json(404, { error: 'Arquivo não encontrado.' });
      return new Response(rec.blob, { status: 200, headers: { 'Content-Type': rec.type } });
    }
    if (path === '/api/events') return json(200, { ok: true, test: true });
    return json(404, { error: 'Rota não encontrada.', path: path });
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
    return handle(path.split('?')[0] === '/api/auth/check-username' || path.indexOf('/api/state') === 0 ? path : path.split('?')[0], method, body, headers, init && init.body);
  };
})();
