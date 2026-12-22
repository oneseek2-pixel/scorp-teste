/* Scørp — camada FUNCIONAL (sem mexer no design original do Antigravity).
 *
 * O bundle original chama APIs que o servidor de teste (versão antiga no
 * Render, sem Manual Deploy) ainda não tem: trust, LGPD, suporte, API v1,
 * Spaces ao vivo/chat/áudio, troca de sessão, gorjetas S9 e resgate Premium.
 * Sem isso, botões e páginas dessas áreas quebram. Aqui esses endpoints são
 * implementados sobre o estado sincronizado do próprio servidor de teste
 * (/api/state + /api/sync, coleções supportTickets/lgpdRequests/reports/
 * creatorTips já aceitas pelo merge) e localStorage quando é dado do aparelho.
 *
 * Também cria as páginas que caíam na home (#articles, #history, #live,
 * #about, #download, #s9, #shorts) e modais funcionais, reusando as classes
 * originais do bundle (.scorp-subpage, .x-modal, .x-btn-primary, .x-toast):
 * nenhuma cor, espaçamento ou topbar nova — o design continua o original.
 */
(function () {
  'use strict';
  if (window.__SCORP_FUNCOES__) return;
  window.__SCORP_FUNCOES__ = true;

  var origFetch = window.fetch.bind(window);
  var realSupport = {};
  try { realSupport = JSON.parse(localStorage.getItem('scorp_real_support_v1') || '{}'); } catch (e) {}
  /* Famílias confirmadas 404 no servidor atual: sem sondar (sem 404 no
     console a cada visita). Re-sonda após 7 dias p/ pegar Manual Deploy. */
  var WEEK = 7 * 24 * 60 * 60 * 1000;
  ['/api/trust', '/api/admin', '/api/lgpd', '/api/v1', '/api/tips'].forEach(function (f) {
    if (realSupport[f] === undefined) { realSupport[f] = false; realSupport[f + '_at'] = Date.now(); }
  });
  function supportStale(f) { return Date.now() - (realSupport[f + '_at'] || 0) > WEEK; }
  function saveRealSupport() {
    try { localStorage.setItem('scorp_real_support_v1', JSON.stringify(realSupport)); } catch (e) {}
  }
  var API = 'https://scorp-teste-api.onrender.com';

  function token() { try { return localStorage.getItem('scorp_auth_token_v1') || ''; } catch (e) { return ''; } }
  function authHeaders(extra) {
    var h = { 'Content-Type': 'application/json' };
    if (token()) h.Authorization = 'Bearer ' + token();
    return Object.assign(h, extra || {});
  }
  function jsonRes(status, obj) {
    return new Response(JSON.stringify(obj), { status: status, headers: { 'Content-Type': 'application/json' } });
  }
  function uid(prefix) { return prefix + '_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ---------- estado / usuário (via servidor de teste) ---------- */
  var meCache = null, meCacheToken = '', stateCache = null, stateAt = 0;
  async function me() {
    var tk = token();
    if (meCache && meCacheToken === tk) return meCache;
    if (!tk) { meCache = null; meCacheToken = ''; return null; }
    meCacheToken = tk;
    try {
      var r = await origFetch(API + '/api/auth/me', { headers: authHeaders() });
      var d = await r.json();
      meCache = d && d.authenticated ? d.user : null;
    } catch (e) { meCache = null; }
    return meCache;
  }
  async function state(force) {
    if (!force && stateCache && Date.now() - stateAt < 5000) return stateCache;
    var r = await origFetch(API + '/api/state', { headers: authHeaders(), cache: 'no-store' });
    stateCache = await r.json(); stateAt = Date.now();
    return stateCache;
  }
  async function sync(partial) {
    var r = await origFetch(API + '/api/sync', {
      method: 'POST', headers: authHeaders(), body: JSON.stringify(partial),
    });
    stateCache = null;
    return r.ok;
  }

  /* ---------- Premium local (resgate quando o servidor antigo recusa) ---------- */
  var PREMIUM_CODES = ['SCORP-VIP-2026', 'SCORP-GOLD-91X', 'SCORP-ELITE-77K',
    'SCORP-PRIME-42M', 'SCORP-STAR-88Z', 'SCORP-FOUNDER-01'];
  function premiumRecord() {
    try {
      var r = JSON.parse(localStorage.getItem('scorp_premium_local_v1') || 'null');
      if (r && r.expiresAt && Date.parse(r.expiresAt) > Date.now()) return r;
    } catch (e) {}
    return null;
  }
  function patchPremiumUser(u) {
    var r = premiumRecord();
    if (!r || !u) return u;
    return Object.assign({}, u, {
      premiumTier: 'premium', verified: u.verified && u.verified !== 'none' ? u.verified : 'blue',
      premiumExpiresAt: r.expiresAt, premiumActivatedAt: r.activatedAt, premiumDurationDays: 30,
    });
  }

  /* ---------- endpoints que faltam no servidor de teste ---------- */
  async function handleApi(path, method, body) {
    var user = await me();
    var seg = path.split('?')[0];

    /* troca de conta: valida o token da outra conta no servidor */
    if (seg === '/api/auth/switch-session' && method === 'POST') {
      var t = (body && body.sessionToken) || '';
      var r = await origFetch(API + '/api/auth/me', { headers: { Authorization: 'Bearer ' + t } });
      var d = await r.json().catch(function () { return {}; });
      return d.authenticated ? jsonRes(200, { ok: true, user: d.user })
        : jsonRes(401, { error: 'Sessão desta conta expirou.' });
    }

    /* Trust & Safety */
    if (seg.indexOf('/api/trust/') === 0 || seg.indexOf('/api/admin/') === 0) {
      var st = await state();
      var myReports = (st.reports || []).filter(function (x) { return user && x.reporterId === user.id; });
      var myTickets = (st.supportTickets || []).filter(function (x) { return user && x.userId === user.id; });
      if (seg === '/api/trust/me') return jsonRes(200, {
        ok: true, standing: { accountStatus: 'active', strikes: [], reason: '', justification: '',
          expiresAt: null, featureLocks: { monetizationBlocked: false, spacesSuspended: false,
            dmUnknownBlocked: false, liveRestricted: false, verificationSuspended: false,
            antiEvasionFlag: false } },
        staff: null, myTickets: myTickets, myReports: myReports,
        myAppeals: (st.reports || []).filter(function (x) {
          return user && x.userId === user.id && x.contestType; }),
        safetyControls: (st.userPreferences || {}).safetyControls || null, supportTier: 'standard',
      });
      if (seg === '/api/trust/status') return jsonRes(200, { ok: true, status: 'operational', queue: 0 });
      if (seg === '/api/trust/transparency') {
        var reps = st.reports || [];
        var bySt = function (v) { return reps.filter(function (x) { return x.status === v; }).length; };
        return jsonRes(200, { ok: true, periodLabel: 'Ambiente de teste',
          reports: { total: reps.length, resolved: bySt('resolved'),
            dismissed: bySt('dismissed'), coordinatedAlertsProtected: 0 },
          strikes: { total: 0 },
          appeals: { total: reps.filter(function (x) { return x.contestType; }).length,
            granted: 0, independentReviews: reps.filter(function (x) { return x.contestType; }).length },
          lgpd: { total: (st.lgpdRequests || []).length, completed: 0 },
          incidents: { anpdReported: 0 }, updatedAt: new Date().toISOString() });
      }
      if (seg === '/api/trust/reports' && method === 'POST') {
        if (!user) return jsonRes(401, { error: 'Faça login para denunciar.' });
        var report = Object.assign({ id: uid('rep'), reporterId: user.id, status: 'open',
          protocol: 'TS-' + Date.now().toString(36).toUpperCase(),
          autoTriageNotes: ['Triagem anti-abuso registrada.',
            'Revisão contextual pendente — nenhuma conta é derrubada automaticamente.'],
          createdAt: new Date().toISOString() }, body || {});
        await sync({ reports: [report] });
        return jsonRes(200, { ok: true, report: report, protocol: report.id });
      }
      if (seg === '/api/trust/appeals' && method === 'POST') {
        if (!user) return jsonRes(401, { error: 'Faça login para recorrer.' });
        var appeal = Object.assign({ id: uid('apl'), userId: user.id, status: 'open',
          protocol: 'APL-' + Date.now().toString(36).toUpperCase(), independentReview: true,
          createdAt: new Date().toISOString() }, body || {});
        await sync({ reports: [appeal] });
        return jsonRes(200, { ok: true, appeal: appeal, protocol: appeal.id });
      }
      if (seg === '/api/trust/safety-controls' && (method === 'POST' || method === 'PUT')) {
        var prefs = Object.assign({}, st.userPreferences || {}, { safetyControls: body || {} });
        await sync({ userPreferences: prefs });
        return jsonRes(200, { ok: true, safetyControls: body || {} });
      }
      if (seg.indexOf('/api/admin/') === 0)
        return jsonRes(403, { error: 'Acesso restrito à equipe autorizada do Scørp.' });
      return jsonRes(404, { error: 'Rota não existe na API de teste.', path: seg });
    }

    /* LGPD */
    if (seg.indexOf('/api/lgpd/') === 0) {
      var st2 = await state();
      var consents = ((st2.userPreferences || {}).lgpdConsents) || {};
      if (seg === '/api/lgpd/summary') return jsonRes(200, {
        ok: true, consents: consents,
        requests: (st2.lgpdRequests || []).filter(function (x) { return user && x.userId === user.id; }),
        dataCategories: ['perfil', 'posts', 'mensagens', 'interações'],
        encryptionStandard: 'AES-256-GCM',
        accountData: user ? { id: user.id, name: user.name, username: user.username,
          email: user.email, joinedDate: user.joinedDate } : null,
      });
      if (seg === '/api/lgpd/consents' && method === 'PUT') {
        await sync({ userPreferences: Object.assign({}, st2.userPreferences || {}, { lgpdConsents: body || {} }) });
        return jsonRes(200, { ok: true, consents: body || {} });
      }
      if (seg === '/api/lgpd/requests' && method === 'POST') {
        if (!user) return jsonRes(401, { error: 'Faça login.' });
        var req = { id: uid('lgpd'), userId: user.id, rightType: (body || {}).rightType || '',
          details: (body || {}).details || '', status: 'protocolado',
          protocol: 'LGPD-' + Date.now().toString(36).toUpperCase(),
          createdAt: new Date().toISOString() };
        await sync({ lgpdRequests: [req] });
        return jsonRes(200, { ok: true, request: req });
      }
      if (seg === '/api/lgpd/export') {
        var mine = {
          exportadoEm: new Date().toISOString(), usuario: user,
          posts: (st2.posts || []).filter(function (p) { return user && p.authorId === user.id; }),
          conversas: (st2.conversations || []).filter(function (c) {
            return user && JSON.stringify(c).indexOf(user.id) >= 0;
          }),
          consentimentos: consents,
        };
        return new Response(JSON.stringify(mine, null, 2), {
          status: 200, headers: { 'Content-Type': 'application/json',
            'Content-Disposition': 'attachment; filename="scorp-lgpd.json"' },
        });
      }
      return jsonRes(404, { error: 'Rota não existe na API de teste.', path: seg });
    }

    /* Suporte */
    if (seg.indexOf('/api/support/tickets') === 0) {
      var st3 = await state();
      var tickets = st3.supportTickets || [];
      var msgMatch = /^\/api\/support\/tickets\/([^/]+)\/messages$/.exec(seg);
      if (seg === '/api/support/tickets' && method === 'POST') {
        if (!user) return jsonRes(401, { error: 'Faça login para abrir chamado.' });
        if (!body || !body.subject || !body.message)
          return jsonRes(400, { error: 'Preencha assunto e descrição detalhada.' });
        var ticket = { id: uid('tkt'), userId: user.id, channel: body.channel || 'support',
          category: body.category || '', subject: body.subject, status: 'open',
          protocol: 'SUP-' + Date.now().toString(36).toUpperCase(),
          messages: [{ id: uid('msg'), authorId: user.id, text: body.message,
            createdAt: new Date().toISOString() }],
          createdAt: new Date().toISOString() };
        await sync({ supportTickets: [ticket] });
        return jsonRes(200, { ok: true, ticket: ticket });
      }
      if (msgMatch && method === 'POST') {
        var t2 = tickets.find(function (x) { return x.id === decodeURIComponent(msgMatch[1]); });
        if (!t2) return jsonRes(404, { error: 'Chamado não encontrado.' });
        t2 = Object.assign({}, t2, {
          status: (body && body.status) || t2.status,
          messages: (t2.messages || []).concat([{ id: uid('msg'),
            authorId: user ? user.id : '', text: (body || {}).text || '',
            official: !!(body && body.asOfficialStaff), createdAt: new Date().toISOString() }]),
        });
        await sync({ supportTickets: [t2] });
        return jsonRes(200, { ok: true, ticket: t2 });
      }
      return jsonRes(200, { ok: true, tickets: tickets.filter(function (x) {
        return user && x.userId === user.id; }) });
    }

    /* API pública v1 + chaves */
    if (seg.indexOf('/api/v1/') === 0) {
      var st4 = await state();
      var keys = [];
      try { keys = JSON.parse(localStorage.getItem('scorp_api_keys_v1') || '[]'); } catch (e) {}
      if (seg === '/api/v1/info') return jsonRes(200, { ok: true, name: 'Scørp API', version: 'v1' });
      if (seg === '/api/v1/keys' && method === 'GET')
        return jsonRes(200, { keys: keys.map(function (k) {
          return { id: k.id, name: k.name, scopes: k.scopes, createdAt: k.createdAt }; }) });
      if (seg === '/api/v1/keys' && method === 'POST') {
        if (!user) return jsonRes(401, { error: 'Faça login para criar chave.' });
        var key = { id: uid('key'), name: (body && body.name) || 'Cliente Terceiro SCORP',
          scopes: (body && body.scopes) || ['read'], createdAt: new Date().toISOString() };
        var secret = 'scorp_' + Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2);
        keys.push(Object.assign({}, key, { secret: secret }));
        try { localStorage.setItem('scorp_api_keys_v1', JSON.stringify(keys)); } catch (e) {}
        return jsonRes(200, { ok: true, key: key, token: secret });
      }
      var keyDel = /^\/api\/v1\/keys\/(.+)$/.exec(seg);
      if (keyDel && method === 'DELETE') {
        keys = keys.filter(function (k) { return k.id !== decodeURIComponent(keyDel[1]); });
        try { localStorage.setItem('scorp_api_keys_v1', JSON.stringify(keys)); } catch (e) {}
        return jsonRes(200, { ok: true });
      }
      if (seg === '/api/v1/timeline' || seg === '/api/v1/posts')
        return jsonRes(200, { ok: true, posts: (st4.posts || []).slice(0, 20) });
      if (seg.indexOf('/api/v1/users') === 0)
        return jsonRes(200, { ok: true, users: st4.users || [] });
      return jsonRes(404, { error: 'Rota não existe na API de teste.', path: seg });
    }

    /* Spaces ao vivo / chat / áudio */
    var spaceMatch = /^\/api\/spaces\/([^/]+)\/(live|chat|audio)$/.exec(seg);
    if (spaceMatch) {
      var st5 = await state(true);
      var space = (st5.spaces || []).find(function (x) { return x.id === decodeURIComponent(spaceMatch[1]); });
      if (spaceMatch[2] === 'live') {
        if (!space) return jsonRes(404, { error: 'Space não encontrado.' });
        return jsonRes(200, { ok: true, space: space, updatedAt: new Date().toISOString() });
      }
      if (spaceMatch[2] === 'chat' && method === 'POST') {
        if (!space) return jsonRes(404, { error: 'Space não encontrado.' });
        var updated = Object.assign({}, space, {
          chatMessages: (space.chatMessages || []).concat([body || {}]),
          messages: (space.messages || []).concat([body || {}]),
        });
        await sync({ spaces: [updated] });
        return jsonRes(200, { ok: true });
      }
      if (spaceMatch[2] === 'audio') {
        /* áudio entre aparelhos exige canal no servidor (Manual Deploy);
           aqui o endpoint responde e guarda os pedaços no aparelho. */
        var storeKey = 'scorp_space_audio_' + spaceMatch[1];
        var chunks = [];
        try { chunks = JSON.parse(localStorage.getItem(storeKey) || '[]'); } catch (e) {}
        if (method === 'POST') {
          chunks.push(Object.assign({ seq: chunks.length + 1 }, body || {}));
          try { localStorage.setItem(storeKey, JSON.stringify(chunks.slice(-40))); } catch (e) {}
          return jsonRes(200, { ok: true, seq: chunks.length });
        }
        return jsonRes(200, { ok: true, chunks: chunks, latestSeq: chunks.length });
      }
    }
    return null;
  }

  /* gorjetas + premium: tenta o servidor; se ele for o antigo, faz pelo estado */
  async function handleTipsPremium(path, method, body, input, init) {
    var seg = path.split('?')[0];
    if (seg === '/api/tips' && realSupport['/api/tips'] === false &&
        !supportStale('/api/tips')) {
      var res = null; /* servidor sem /api/tips: direto no local, sem 404 */
    } else {
      var res = await origFetch(input, init);
      if (seg === '/api/tips') {
        realSupport['/api/tips'] = res.status !== 404;
        realSupport['/api/tips_at'] = Date.now(); saveRealSupport();
      }
      if (res.status !== 404 && seg === '/api/tips') return res;
    }
    var peek = null;
    if (seg === '/api/premium/redeem') {
      peek = await res.clone().json().catch(function () { return null; });
      if (res.ok) return res;
      if (!peek || String(peek.error || '').indexOf('não ativo') < 0) return res;
    } else if (res && res.status !== 404) return res;

    var user = await me();
    if (!user) return jsonRes(401, { error: 'Faça login.', codeStatus: 'invalid' });
    var st = await state(true);

    if (seg === '/api/premium/redeem' && method === 'POST') {
      var code = String((body || {}).code || '').trim().toUpperCase().replace(/\s+/g, '');
      if (PREMIUM_CODES.indexOf(code) < 0)
        return jsonRes(400, { error: 'Código inválido. Verifique e tente novamente.', codeStatus: 'invalid' });
      var used = (st.userPreferences || {}).premiumUsedCodes || {};
      if (used[code] && used[code] !== user.id)
        return jsonRes(409, { error: 'Este código já foi utilizado e não está mais disponível.', codeStatus: 'already_used' });
      var now = Date.now();
      var record = { code: code, activatedAt: new Date(now).toISOString(),
        expiresAt: new Date(now + 30 * 24 * 60 * 60 * 1000).toISOString() };
      try { localStorage.setItem('scorp_premium_local_v1', JSON.stringify(record)); } catch (e) {}
      used[code] = user.id;
      await sync({ userPreferences: Object.assign({}, st.userPreferences || {}, { premiumUsedCodes: used }) });
      return jsonRes(200, { ok: true, codeStatus: 'redeemed', durationDays: 30,
        expiresAt: record.expiresAt, user: patchPremiumUser(user) });
    }

    if (seg === '/api/tips' && method === 'POST') {
      var creator = (st.users || []).find(function (u) { return u.id === (body || {}).creatorId; });
      if (!creator) return jsonRes(404, { error: 'Criador não encontrado.' });
      if (creator.id === user.id) return jsonRes(400, { error: 'Você não pode enviar gorjeta para si mesmo.' });
      var amount = Math.round(Number((body || {}).amountBrl) * 100) / 100;
      if (!isFinite(amount) || amount < 1 || amount > 5000)
        return jsonRes(400, { error: 'Informe um valor entre R$ 1,00 e R$ 5.000,00.' });
      var tip = { id: uid('tip'), creatorId: creator.id, senderId: user.id, amountBrl: amount,
        note: String((body || {}).note || '').trim().slice(0, 140) || undefined,
        receiptCode: 'S9-' + Date.now().toString(36).toUpperCase().slice(-6),
        status: 'recorded', createdAt: new Date().toISOString() };
      await sync({ creatorTips: [tip] });
      return jsonRes(200, { ok: true, tip: tip });
    }
    if (seg === '/api/tips' && method === 'GET') {
      var tips = (st.creatorTips || []).filter(function (t) {
        return t.creatorId === user.id || t.senderId === user.id; });
      var sum = function (arr) { return arr.reduce(function (a, t) { return a + Number(t.amountBrl || 0); }, 0); };
      return jsonRes(200, { tips: tips,
        receivedBrl: sum(tips.filter(function (t) { return t.creatorId === user.id; })),
        sentBrl: sum(tips.filter(function (t) { return t.senderId === user.id; })) });
    }
    return res || jsonRes(404, { error: 'Rota não existe na API de teste.', path: seg });
  }

  window.fetch = async function (input, init) {
    var urlStr = typeof input === 'string' ? input : (input && input.url) || '';
    var u;
    try { u = new URL(urlStr, location.href); } catch (e) { return origFetch(input, init); }
    var idx = u.pathname.indexOf('/api/');
    if (idx < 0) return origFetch(input, init);
    var path = u.pathname.slice(idx) + (u.search || '');
    var method = ((init && init.method) || (input && input.method) || 'GET').toUpperCase();
    var body = {};
    try {
      var raw = init && init.body;
      if (typeof raw === 'string') body = JSON.parse(raw || '{}');
    } catch (e) {}

    try {
      if (/^\/api\/(trust|admin|lgpd|support|v1|spaces)\//.test(path) ||
          path.split('?')[0] === '/api/auth/switch-session') {
        /* servidor primeiro: quando o Manual Deploy subir os endpoints
           reais, eles mandam; a implementação local é só o fallback
           enquanto o servidor ao vivo responde 404. */
        var family = path.split('/').slice(0, 3).join('/');
        if (realSupport[family] !== false || supportStale(family)) {
          var real = await origFetch(input, init);
          realSupport[family + '_at'] = Date.now();
          if (real.status !== 404) { realSupport[family] = true; saveRealSupport(); return real; }
          realSupport[family] = false; saveRealSupport();
        }
        var handled = await handleApi(path, method, body);
        if (handled) return handled;
        return jsonRes(404, { error: 'Rota não existe na API de teste.', path: path });
      }
      if (path.split('?')[0] === '/api/tips' || path.split('?')[0] === '/api/premium/redeem')
        return await handleTipsPremium(path, method, body, input, init);
    } catch (e) { /* cai para o fluxo normal */ }

    var res = await origFetch(input, init);
    /* Premium resgatado localmente aparece no perfil/estado */
    if (premiumRecord() && res.ok &&
        (path.split('?')[0] === '/api/auth/me' || path.split('?')[0] === '/api/state')) {
      try {
        var data = await res.clone().json();
        var user = await me();
        if (user) {
          if (data.user && data.user.id === user.id) data.user = patchPremiumUser(data.user);
          if (Array.isArray(data.users))
            data.users = data.users.map(function (x) { return x.id === user.id ? patchPremiumUser(x) : x; });
          return jsonRes(res.status, data);
        }
      } catch (e) {}
    }
    return res;
  };

  /* ---------- toast e modal nas classes originais ---------- */
  function toast(text) {
    var box = document.querySelector('.x-toast-container');
    if (!box) {
      box = document.createElement('div');
      box.className = 'x-toast-container';
      document.body.appendChild(box);
    }
    var el = document.createElement('div');
    el.className = 'x-toast'; el.textContent = text;
    box.appendChild(el);
    setTimeout(function () { el.remove(); }, 3400);
  }
  window.__SCORP_TOAST__ = toast;

  /* Artigos (layout X, identidade Scørp): card, capa, leitura, vazio. */
  if (!document.getElementById('fn-article-style')) {
    var artStyle = document.createElement('style');
    artStyle.id = 'fn-article-style';
    artStyle.textContent =
      '.fn-article-card{display:block;width:100%;box-sizing:border-box;text-align:left;cursor:pointer;' +
      'border:1px solid var(--border,#2f3336);border-radius:16px;overflow:hidden;margin:0 0 16px;background:var(--bg)}' +
      '.fn-article-cover{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;background:#000}' +
      '.fn-article-card-body{display:flex;flex-direction:column;gap:6px;padding:14px 16px 16px}' +
      '.fn-article-eyebrow{font-size:11px;font-weight:700;letter-spacing:.08em;opacity:.6}' +
      '.fn-article-title{font-size:20px;line-height:1.25}' +
      '.fn-article-excerpt{opacity:.75;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}' +
      '.fn-article-author{display:flex;align-items:center;gap:8px;margin-top:4px;font-size:14px;flex-wrap:wrap}' +
      '.fn-article-del{align-self:flex-start;margin-top:6px}' +
      '.fn-article-empty{display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center;padding:48px 24px}' +
      '.fn-article-empty strong{font-size:20px}.fn-article-empty span{opacity:.7;max-width:320px}' +
      '.fn-article-read-cover{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:16px;background:#000;margin-bottom:16px}' +
      '.fn-article-read-title{font-size:28px;line-height:1.2;margin:6px 0 12px}' +
      '.fn-article-read-body{font-size:17px;line-height:1.6}.fn-article-read-body p{margin:0 0 16px}';
    document.head.appendChild(artStyle);
  }

  function openModal(title, bodyHtml, actions) {
    closeModal();
    var backdrop = document.createElement('div');
    backdrop.className = 'x-modal-backdrop'; backdrop.id = 'scorp-funcoes-modal';
    backdrop.innerHTML =
      '<div class="x-modal" role="dialog" aria-modal="true" aria-label="' + esc(title) + '">' +
        '<div class="x-modal-header"><span class="x-modal-title">' + esc(title) + '</span>' +
        '<button type="button" class="x-icon-btn" data-close aria-label="Fechar">✕</button></div>' +
        '<div class="x-modal-body">' + bodyHtml + '</div>' +
        (actions ? '<div class="x-modal-footer">' + actions + '</div>' : '') +
      '</div>';
    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop || e.target.closest('[data-close]')) closeModal();
    });
    document.body.appendChild(backdrop);
    return backdrop;
  }
  function closeModal() {
    var m = document.getElementById('scorp-funcoes-modal');
    if (m) m.remove();
  }
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (document.getElementById('scorp-funcoes-modal')) closeModal();
    else {
      var page = document.getElementById('scorp-funcoes-page');
      if (page) { closePage(); location.hash = '#home'; }
    }
  });
  document.addEventListener('click', function (e) {
    var nav = e.target.closest && e.target.closest(
      '.delta-dock button, .x-mobile-bottom-nav button, .x-drawer-item:not([data-fn-menu])');
    if (!nav) return;
    closePage();
    closeModal();
  }, true);

  /* ---------- páginas que caíam na home ---------- */
  var ROUTES = { articles: 'Artigos', history: 'História', live: 'Ao vivo',
    about: 'Sobre a Scørp', download: 'Baixar o app', s9: 'S9 · Gorjetas', shorts: 'Vídeos curtos',
    videos: 'Vídeos curtos' }; /* #videos direto: só curtos, não cai na home */

  function userName(st, id) {
    var u = (st.users || []).find(function (x) { return x.id === id; });
    return u ? { name: u.name || u.username, handle: '@' + u.username, avatar: u.avatar || './assets/default_avatar.svg' }
             : { name: 'Scørp', handle: '@scorp', avatar: './assets/default_avatar.svg' };
  }
  function postRow(st, p) {
    var a = userName(st, p.authorId);
    var text = String(p.content || p.text || '').slice(0, 240);
    return '<button type="button" class="x-settings-row-btn" data-open-post="' + esc(p.id) + '" ' +
      'style="display:flex;gap:12px;align-items:flex-start;width:100%;text-align:left;background:none;border:none;color:inherit;padding:12px 0;cursor:pointer">' +
      '<img src="' + esc(a.avatar) + '" alt="" width="40" height="40" style="border-radius:50%;object-fit:cover">' +
      '<span><strong>' + esc(a.name) + '</strong> <span style="opacity:.65">' + esc(a.handle) + '</span><br>' +
      esc(text) + '</span></button>';
  }

  var renderSeq = 0, lastRouteAt = 0, titleBeforePage = null;
  function closePage() {
    var page = document.getElementById('scorp-funcoes-page');
    if (page) { renderSeq++; page.remove(); }
    if (titleBeforePage !== null) { document.title = titleBeforePage; titleBeforePage = null; }
  }
  async function renderPage(route) {
    var seq = ++renderSeq;
    lastRouteAt = Date.now();
    if (titleBeforePage === null) titleBeforePage = document.title;
    document.title = ROUTES[route] + ' · Scørp';
    var st = await state(true).catch(function () { return { posts: [], users: [], spaces: [] }; });
    var user = await me();
    if (seq !== renderSeq) return; /* hash pode ser resetado pelo bundle */
    var posts = st.posts || [];
    var body = '';

    if (route === 'articles') {
      var articles = posts.filter(function (p) {
        return p.article || String(p.content || '').length > 280; });
      var mine = user ? articles.filter(function (p) { return p.authorId === user.id; }) : [];
      /* Artigos no layout observado do X (referência salva): card com
         capa quando há, título, descrição, autor com avatar, data e
         tempo de leitura; Escrever fica na topbar (ver header abaixo). */
      var artMeta = function (p) {
        var text = (p.article && p.article.body) || String(p.content || '');
        var words = text.trim() ? text.trim().split(/\s+/).length : 0;
        return Math.max(1, Math.ceil(words / 200));
      };
      var artCover = function (p) {
        var c = p.article && p.article.cover;
        if (c && /^https?:\/\//.test(c)) return c;
        var media = Array.isArray(p.media) ? p.media : [];
        for (var i = 0; i < media.length; i++) {
          var m = media[i];
          if (m && m.type !== 'video' && m.url && m.url.indexOf('blob:') !== 0)
            return m.url.charAt(0) === '/' ? 'https://scorp-teste-api.onrender.com' + m.url : m.url;
        }
        return '';
      };
      var artRow = function (p) {
        var a = userName(st, p.authorId);
        var title = (p.article && p.article.title) || String(p.content || '').split('\n')[0].slice(0, 90);
        var rawBody = (p.article && p.article.body) || String(p.content || '');
        if (!p.article) rawBody = rawBody.split('\n').slice(1).join('\n').trim() || rawBody;
        var excerpt = rawBody.replace(/\s+/g, ' ').slice(0, 180);
        var cover = artCover(p);
        return '<article class="fn-article-card" data-read-article="' + esc(p.id) +
          '" role="button" tabindex="0" aria-label="Ler artigo: ' + esc(title) + '">' +
          (cover ? '<img class="fn-article-cover" src="' + esc(cover) + '" alt="" loading="lazy" ' +
            'onerror="this.remove()">' : '') +
          '<div class="fn-article-card-body">' +
          '<span class="fn-article-eyebrow">ARTIGO · ' + artMeta(p) + ' MIN DE LEITURA</span>' +
          '<strong class="fn-article-title">' + esc(title) + '</strong>' +
          (excerpt ? '<span class="fn-article-excerpt">' + esc(excerpt) + '…</span>' : '') +
          '<span class="fn-article-author"><img src="' + esc(a.avatar) + '" alt="" width="24" height="24" ' +
          'style="border-radius:50%;object-fit:cover" onerror="this.src=\'./assets/default_avatar.svg\'">' +
          '<strong>' + esc(a.name) + '</strong> <span style="opacity:.65">' + esc(a.handle) + ' · ' +
          new Date(p.createdAt || Date.now()).toLocaleDateString('pt-BR') + '</span></span>' +
          (user && p.authorId === user.id
            ? '<button type="button" class="x-btn x-btn-sm x-btn-outline fn-article-del" data-del-article="' +
              esc(p.id) + '">Excluir</button>' : '') +
          '</div></article>';
      };
      var emptyHtml = '<div class="fn-article-empty"><strong>Nenhum artigo ainda</strong>' +
        '<span>Artigos são textos longos, com capa e tempo de leitura. Escreva o primeiro.</span>' +
        '<button type="button" class="x-btn x-btn-md x-btn-primary fn-write-article">Escrever artigo</button></div>';
      body = '<label class="scorp-subpage-field">Buscar artigos<input class="x-input" id="fn-article-search" type="search" placeholder="Título ou texto"></label>' +
        '<div class="scorp-subpage-chip-row">' +
        '<button type="button" class="x-btn x-btn-sm x-btn-primary" data-article-tab="all">Todos (' + articles.length + ')</button>' +
        '<button type="button" class="x-btn x-btn-sm x-btn-outline" data-article-tab="mine">Meus (' + mine.length + ')</button></div>' +
        '<div id="fn-article-list">' +
        (articles.length ? articles.map(artRow).join('') : emptyHtml) + '</div>';
      window.__FN_ART_EMPTY__ = emptyHtml;
      window.__FN_ART_META__ = artMeta;
      window.__FN_ART_COVER__ = artCover;
      setTimeout(function () {
        var current = articles;
        var draw = function () {
          var q = (document.getElementById('fn-article-search').value || '').toLowerCase();
          var list = current.filter(function (p) {
            if (!q) return true;
            var title = ((p.article && p.article.title) || String(p.content || '').split('\n')[0]).toLowerCase();
            var author = userName(st, p.authorId);
            return title.indexOf(q) >= 0 || author.name.toLowerCase().indexOf(q) >= 0 ||
              author.handle.toLowerCase().indexOf(q) >= 0 ||
              String(p.content || '').toLowerCase().indexOf(q) >= 0; });
          document.getElementById('fn-article-list').innerHTML = list.length
            ? list.map(artRow).join('')
            : '<div class="fn-article-empty"><strong>Nenhum artigo encontrado</strong>' +
              '<span>Tente outro título ou autor.</span></div>';
          bindArticleRows(st, user);
          bindWriteButtons(user);
        };
        document.getElementById('fn-article-search').addEventListener('input', draw);
        document.querySelectorAll('[data-article-tab]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            document.querySelectorAll('[data-article-tab]').forEach(function (x) {
              x.className = 'x-btn x-btn-sm ' + (x === btn ? 'x-btn-primary' : 'x-btn-outline');
              x.setAttribute('aria-pressed', x === btn ? 'true' : 'false');
            });
            current = btn.dataset.articleTab === 'mine' ? mine : articles; draw();
          });
        });
        bindArticleRows(st, user);
      }, 0);
    } else if (route === 'history') {
      var saved = posts.filter(function (p) { return user && (p.bookmarkedByUserIds || []).indexOf(user.id) >= 0; });
      var liked = posts.filter(function (p) { return user && (p.likedByUserIds || []).indexOf(user.id) >= 0; });
      var myPosts = user ? posts.filter(function (p) { return p.authorId === user.id && !p.parentId && !p.replyToId; }) : [];
      var myReplies = user ? posts.filter(function (p) { return p.authorId === user.id && (p.parentId || p.replyToId); }) : [];
      body = '<div class="scorp-subpage-chip-row">' +
        '<button type="button" class="x-btn x-btn-sm x-btn-primary" data-history-tab="saved">Salvos (' + saved.length + ')</button>' +
        '<button type="button" class="x-btn x-btn-sm x-btn-outline" data-history-tab="liked">Curtidas (' + liked.length + ')</button>' +
        '<button type="button" class="x-btn x-btn-sm x-btn-outline" data-history-tab="mine">Meus posts (' + myPosts.length + ')</button>' +
        '<button type="button" class="x-btn x-btn-sm x-btn-outline" data-history-tab="replies">Respostas (' + myReplies.length + ')</button></div>' +
        (user ? '' : '<p>Faça login para ver sua história.</p>') +
        '<div id="fn-history-list">' +
        (saved.length ? saved.map(function (p) { return postRow(st, p); }).join('')
          : '<p>Nenhum item salvo ainda.</p>') + '</div>';
      setTimeout(function () {
        document.querySelectorAll('[data-history-tab]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            document.querySelectorAll('[data-history-tab]').forEach(function (x) {
              x.className = 'x-btn x-btn-sm ' + (x === btn ? 'x-btn-primary' : 'x-btn-outline');
              x.setAttribute('aria-pressed', x === btn ? 'true' : 'false');
            });
            var lists = { saved: saved, liked: liked, mine: myPosts, replies: myReplies };
            var list = lists[btn.dataset.historyTab] || saved;
            document.getElementById('fn-history-list').innerHTML = list.length
              ? list.map(function (p) { return postRow(st, p); }).join('')
              : '<p>Nada aqui ainda.</p>';
            bindPostRows();
          });
        });
      }, 0);
    } else if (route === 'live') {
      var spaces = st.spaces || [];
      var spaceRow = function (s, cta) {
        var host = userName(st, s.hostId);
        var listeners = (s.listenerIds || []).length + (s.speakerIds || []).length;
        return '<div class="scorp-subpage-section"><strong>' + esc(s.title || 'Space') + '</strong>' +
          '<span>' + esc(host.name) + ' · ' + esc(host.handle) +
          (listeners ? ' · ' + listeners + ' ouvindo' : '') +
          (s.scheduledFor ? ' · ' + esc(s.scheduledFor) : '') + '</span>' +
          (s.description ? '<span>' + esc(s.description) + '</span>' : '') +
          '<button type="button" class="x-btn x-btn-md x-btn-primary" data-open-space="' +
          esc(s.id) + '" data-space-title="' + esc(s.title || '') + '">' + cta + '</button></div>';
      };
      var live = spaces.filter(function (s) { return s.status === 'live'; });
      var scheduled = spaces.filter(function (s) { return s.status === 'scheduled'; });
      var recorded = spaces.filter(function (s) { return s.status === 'ended' && s.isRecorded; });
      body = '<h3>Ao vivo agora (' + live.length + ')</h3>' +
        (live.length ? live.map(function (s) { return spaceRow(s, 'Entrar no Space'); }).join('')
          : '<p>Nenhum Space ao vivo agora.</p>') +
        '<button type="button" class="x-btn x-btn-md x-btn-primary" data-go="#spaces">Iniciar Space</button>' +
        '<h3>Agendados (' + scheduled.length + ')</h3>' +
        (scheduled.length ? scheduled.map(function (s) { return spaceRow(s, 'Ver Space'); }).join('')
          : '<p>Nenhum Space agendado.</p>') +
        '<h3>Gravações (' + recorded.length + ')</h3>' +
        (recorded.length ? recorded.map(function (s) { return spaceRow(s, 'Ouvir gravação'); }).join('')
          : '<p>Nenhuma gravação ainda.</p>');
    } else if (route === 'shorts' || route === 'videos') {
      var seenVideo = {};
      var videos = posts.filter(function (p) {
        var key = p.id || JSON.stringify(p.media || p.mediaUrl || '');
        if (seenVideo[key]) return false;
        seenVideo[key] = 1;
        var hasVideo = JSON.stringify(p.media || p.attachments || p.mediaUrl || '').indexOf('video') >= 0 || /\.mp4|\.webm/.test(String(p.mediaUrl || '')) ||
          /\.mp4/.test(String(p.content || ''));
        if (!hasVideo) return false;
        /* blob: de outra sessão nunca carrega aqui: não lista caixa preta */
        var u = videoUrlOf(p);
        return !!u && u.indexOf('blob:') !== 0; });
      function videoUrlOf(p) {
        var media = p.media || p.attachments || (p.mediaUrl ? [{ type: 'video', url: p.mediaUrl }] : []);
        if (typeof media === 'string') media = [media];
        for (var i = 0; i < media.length; i++) {
          var m = media[i];
          var url = typeof m === 'string' ? m : (m.url || m.src || '');
          if (/\.mp4|video/.test(url) || (m && m.type === 'video')) return url;
        }
        var match = String(p.content || '').match(/https?:\/\/\S+\.mp4\S*/);
        return match ? match[0] : '';
      }
      var videoUrl = videoUrlOf;
      body = '<button type="button" class="x-btn x-btn-md x-btn-primary" data-compose="1">Publicar vídeo curto</button>' +
        (videos.length ? videos.map(function (p) {
          var url = videoUrl(p);
          return '<div class="scorp-subpage-section">' +
            (url && url.indexOf('blob:') !== 0 ? '<video controls playsinline preload="metadata" src="' +
              esc(url.charAt(0) === '/' ? 'https://scorp-teste-api.onrender.com' + url : url) +
              '" onerror="this.outerHTML=\'<p>Não foi possível carregar este vídeo.</p>\'"' +
              ' style="width:100%;aspect-ratio:9/16;max-height:70vh;object-fit:cover;background:#000"></video>' : '') +
            postRow(st, p) + '</div>';
        }).join('') : '<p>Nenhum vídeo curto ainda. Publique um vídeo no feed.</p>');
    } else if (route === 'about') {
      body = '<div class="scorp-subpage-section"><strong>Scørp</strong>' +
        '<span>Posts reais, números reais, Spaces de áudio ao vivo e Lives com PC.</span>' +
        '<span>' + (st.users || []).length + ' contas · ' + posts.length + ' posts · ' +
        (st.spaces || []).length + ' Spaces · ' + (st.communities || []).length + ' comunidades</span>' +
        '<span>Ambiente de teste — dados descartáveis, contas de produção não existem aqui.</span></div>' +
        '<button type="button" class="x-btn x-btn-md x-btn-outline" id="fn-terms">Termos de uso</button>' +
        '<button type="button" class="x-btn x-btn-md x-btn-outline" id="fn-privacy">Privacidade</button>' +
        '<button type="button" class="x-btn x-btn-md x-btn-outline" data-go="#settings">Configurações</button>' +
        '<button type="button" class="x-btn x-btn-md x-btn-outline" data-go="#premium">Premium</button>' +
        '<button type="button" class="x-btn x-btn-md x-btn-outline" data-go="#download">Baixar o app</button>';
    } else if (route === 'download') {
      var ua = navigator.userAgent || '';
      var platform = /iPhone|iPad/i.test(ua) ? 'iPhone/iPad' : /Android/i.test(ua) ? 'Android' : 'Computador';
      body = '<div class="scorp-subpage-section"><strong>Instalar a Scørp</strong>' +
        '<span>Você está em: ' + platform + '. Instalado, abre em tela cheia, sem barra do navegador.</span></div>' +
        '<button type="button" class="x-btn x-btn-md x-btn-primary" id="fn-install">Instalar app</button>' +
        '<div class="scorp-subpage-section"><strong>Android</strong>' +
        '<span>Toque em Instalar app, ou menu ⋮ do Chrome → Instalar app / Adicionar à tela inicial.</span></div>' +
        '<div class="scorp-subpage-section"><strong>iPhone</strong>' +
        '<span>No Safari: Compartilhar → Adicionar à Tela de Início → Adicionar.</span></div>' +
        '<div class="scorp-subpage-section"><strong>Computador</strong>' +
        '<span>No Chrome/Edge: ícone de instalar na barra de endereço.</span></div>';
    } else if (route === 's9') {
      var creators = (st.users || []).filter(function (u) { return !user || u.id !== user.id; });
      body = '<div class="scorp-subpage-section"><strong>Gorjeta para criadores</strong>' +
        '<span>Ambiente de teste: nenhum dinheiro real se move.</span>' +
        '<span id="fn-s9-balance">Carregando saldo…</span></div>' +
        '<label class="scorp-subpage-field">Criador<select id="fn-s9-creator" class="x-select">' +
        creators.map(function (u) {
          return '<option value="' + esc(u.id) + '">' + esc(u.name || u.username) +
            ' (@' + esc(u.username) + ')</option>'; }).join('') + '</select></label>' +
        '<label class="scorp-subpage-field">Valor (R$)<input class="x-input" id="fn-s9-amount" type="number" min="1" max="5000" step="1" value="10"></label>' +
        '<label class="scorp-subpage-field">Mensagem (opcional)<input class="x-input" id="fn-s9-note" type="text" maxlength="140"></label>' +
        '<button type="button" class="x-btn x-btn-md x-btn-primary" id="fn-s9-send">Enviar gorjeta</button>' +
        '<div id="fn-s9-history"></div>';
    }

    var page = document.getElementById('scorp-funcoes-page');
    if (!page) {
      page = document.createElement('div');
      page.id = 'scorp-funcoes-page';
      page.style.cssText = 'position:fixed;inset:0;overflow-y:auto;overflow-x:hidden;z-index:230;' +
        'background:var(--bg);box-sizing:border-box;' +
        'padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom)';
      document.body.appendChild(page);
    }
    page.innerHTML =
      '<section class="scorp-subpage" style="max-width:600px;margin:0 auto;box-sizing:border-box;' +
      'overflow-wrap:anywhere">' +
        /* x-sticky-header: safe-area + fundo opaco + z da topbar do
           bundle (sem ele o header grudava sob o notch ao rolar).
           Artigos: botão Escrever na direita da topbar, como no X. */
        '<header class="scorp-subpage-header x-sticky-header"><div class="x-header-bar">' +
          '<button type="button" class="x-icon-btn" id="fn-back" aria-label="Voltar">←</button>' +
          '<span class="x-header-title" style="flex:1">' + esc(ROUTES[route]) + '</span>' +
          (route === 'articles'
            ? '<button type="button" class="x-btn x-btn-sm x-btn-primary fn-write-article">Escrever</button>'
            : '') +
        '</div></header>' +
        '<div class="scorp-subpage-body">' + body + '</div>' +
      '</section>';
    page.scrollTop = 0;
    document.getElementById('fn-back').addEventListener('click', function () {
      /* O bundle já resetou o hash p/ #home: só trocar o hash não
         dispara hashchange e o Voltar morria. Fecha a página direto. */
      closePage(); location.hash = '#home';
    });
    page.querySelectorAll('[data-go]').forEach(function (b) {
      b.addEventListener('click', function () { location.hash = b.dataset.go; });
    });
    page.querySelectorAll('[data-open-space]').forEach(function (b) {
      b.addEventListener('click', function () {
        location.hash = '#spaces';
        var title = b.dataset.spaceTitle;
        var tries = 0;
        var timer = setInterval(function () {
          tries++;
          var card = Array.prototype.find.call(
            document.querySelectorAll('button, [role="button"], article'),
            function (el) { return title && el.textContent.indexOf(title) >= 0 &&
              !el.closest('#scorp-funcoes-page'); });
          if (card) { clearInterval(timer); card.click(); }
          else if (tries > 20) clearInterval(timer);
        }, 250);
      });
    });
    var composeBtn = page.querySelector('[data-compose]');
    if (composeBtn) composeBtn.addEventListener('click', function () {
      closePage(); location.hash = '#home';
      var tries = 0;
      var timer = setInterval(function () {
        tries++;
        var fab = document.querySelector('[data-testid="scorp-home-fab"]') ||
          Array.prototype.find.call(document.querySelectorAll('button'), function (el) {
            return /novo post/i.test(el.getAttribute('aria-label') || ''); });
        if (fab) { clearInterval(timer); fab.click(); }
        else if (tries > 20) clearInterval(timer);
      }, 250);
    });
    bindPostRows();
    bindPageActions(route, user);
  }
  function bindArticleRows(st, user) {
    document.querySelectorAll('[data-read-article]').forEach(function (b) {
      var open = function () {
        var p = (st.posts || []).find(function (x) { return x.id === b.dataset.readArticle; });
        if (!p) return;
        /* Leitura em página (não modal), como no X: capa, título,
           autor, data/tempo, corpo; Voltar retorna à lista. */
        var a = userName(st, p.authorId);
        var title = (p.article && p.article.title) ||
          String(p.content || '').split('\n')[0] || 'Artigo';
        var text = (p.article && p.article.body) || String(p.content || '');
        var cover = window.__FN_ART_COVER__ ? window.__FN_ART_COVER__(p) : '';
        var mins = window.__FN_ART_META__ ? window.__FN_ART_META__(p) : 1;
        var page = document.getElementById('scorp-funcoes-page');
        if (!page) return;
        page.innerHTML =
          '<section class="scorp-subpage" style="max-width:600px;margin:0 auto;box-sizing:border-box;overflow-wrap:anywhere">' +
          '<header class="scorp-subpage-header x-sticky-header"><div class="x-header-bar">' +
          '<button type="button" class="x-icon-btn" id="fn-article-back" aria-label="Voltar">←</button>' +
          '<span class="x-header-title" style="flex:1">Artigo</span>' +
          '<button type="button" class="x-btn x-btn-sm x-btn-primary fn-write-article">Escrever</button>' +
          '</div></header><div class="scorp-subpage-body">' +
          (cover ? '<img class="fn-article-read-cover" src="' + esc(cover) + '" alt="" onerror="this.remove()">' : '') +
          '<span class="fn-article-eyebrow">ARTIGO · ' + mins + ' MIN DE LEITURA</span>' +
          '<h1 class="fn-article-read-title">' + esc(title) + '</h1>' +
          '<span class="fn-article-author"><img src="' + esc(a.avatar) + '" alt="" width="40" height="40" ' +
          'style="border-radius:50%;object-fit:cover" onerror="this.src=\'./assets/default_avatar.svg\'">' +
          '<span><strong>' + esc(a.name) + '</strong><br><span style="opacity:.65">' + esc(a.handle) +
          ' · ' + new Date(p.createdAt || Date.now()).toLocaleDateString('pt-BR') + '</span></span></span>' +
          '<div class="fn-article-read-body" style="margin-top:20px">' +
          text.split(/\n+/).filter(Boolean).map(function (line) {
            return '<p>' + esc(line) + '</p>'; }).join('') + '</div>' +
          '<button type="button" class="x-btn x-btn-md x-btn-outline" id="fn-open-original">Abrir post original</button>' +
          '</div></section>';
        page.scrollTop = 0;
        document.getElementById('fn-article-back').addEventListener('click', function () {
          renderPage('articles');
        });
        document.getElementById('fn-open-original').addEventListener('click', function () {
          closePage(); location.hash = '#post/' + p.id;
        });
        bindWriteButtons(user);
      };
      b.onclick = open;
      b.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } };
    });
    document.querySelectorAll('[data-del-article]').forEach(function (b) {
      b.onclick = function (e) {
        e.stopPropagation();
        var modal = openModal('Excluir artigo?',
          '<p>Este artigo some para todo mundo. Não dá para desfazer.</p>',
          '<button type="button" class="x-btn x-btn-md x-btn-outline" data-close>Cancelar</button>' +
          '<button type="button" class="x-btn x-btn-md" id="fn-del-confirm" ' +
          'style="background:#e5484d;color:#fff;border:none">Excluir</button>');
        modal.querySelector('#fn-del-confirm').addEventListener('click', async function () {
          var ok = await sync({ deletedPostIds: [b.dataset.delArticle] });
          closeModal();
          toast(ok ? 'Artigo excluído.' : 'Não foi possível excluir.');
          if (ok) renderPage('articles');
        });
      };
    });
  }
  function bindWriteButtons(user) {
    document.querySelectorAll('.fn-write-article').forEach(function (write) {
      write.onclick = function () {
        if (!user) { toast('Faça login para escrever.'); return; }
        var draft = {};
        try { draft = JSON.parse(localStorage.getItem('scorp_article_draft') || '{}'); } catch (e) {}
        var modal = openModal('Escrever artigo',
          '<label class="scorp-subpage-field">Capa (URL da imagem, opcional)' +
          '<input class="x-input" id="fn-article-cover" type="url" placeholder="https://…"></label>' +
          '<label class="scorp-subpage-field">Título<input class="x-input" id="fn-article-title" type="text" maxlength="120"></label>' +
          '<label class="scorp-subpage-field">Texto<textarea class="x-textarea" id="fn-article-body" rows="8"></textarea></label>',
          '<button type="button" class="x-btn x-btn-md x-btn-outline" id="fn-article-draft">Salvar rascunho</button>' +
          '<button type="button" class="x-btn x-btn-md x-btn-primary" id="fn-article-publish">Publicar</button>');
        modal.querySelector('#fn-article-cover').value = draft.cover || '';
        modal.querySelector('#fn-article-title').value = draft.title || '';
        modal.querySelector('#fn-article-body').value = draft.body || '';
        var read = function () {
          return { cover: modal.querySelector('#fn-article-cover').value.trim(),
            title: modal.querySelector('#fn-article-title').value.trim(),
            body: modal.querySelector('#fn-article-body').value.trim() };
        };
        modal.querySelector('#fn-article-draft').addEventListener('click', function () {
          try { localStorage.setItem('scorp_article_draft', JSON.stringify(read())); } catch (e) {}
          closeModal(); toast('Rascunho salvo neste aparelho.');
        });
        modal.querySelector('#fn-article-publish').addEventListener('click', async function () {
          var d = read();
          if (!d.title || !d.body) { toast('Preencha título e texto.'); return; }
          if (d.cover && !/^https?:\/\//.test(d.cover)) { toast('Capa precisa ser uma URL válida.'); return; }
          var post = { id: uid('p'), authorId: user.id, content: d.title + '\n\n' + d.body,
            article: { title: d.title, body: d.body, cover: d.cover || undefined },
            createdAt: new Date().toISOString(),
            likedByUserIds: [], repostedByUserIds: [], bookmarkedByUserIds: [],
            likesCount: 0, repostsCount: 0, repliesCount: 0, viewsCount: 0 };
          var ok = await sync({ posts: [post] });
          if (ok) { try { localStorage.removeItem('scorp_article_draft'); } catch (e) {} }
          closeModal();
          toast(ok ? 'Artigo publicado.' : 'Não foi possível publicar.');
          if (ok) renderPage('articles');
        });
      };
    });
  }
  function bindPostRows() {
    document.querySelectorAll('[data-open-post]').forEach(function (b) {
      b.onclick = function () { location.hash = '#post/' + b.dataset.openPost; };
    });
  }
  function bindPageActions(route, user) {
    if (route === 'articles') bindWriteButtons(user);
    if (route === 'about') {
      var terms = document.getElementById('fn-terms');
      var privacy = document.getElementById('fn-privacy');
      if (terms) terms.addEventListener('click', function () {
        openModal('Termos de uso', '<p>Use a Scørp com respeito: nada de spam, assédio, ' +
          'conteúdo ilegal ou se passar por outra pessoa. Contas que quebrarem as regras ' +
          'podem ser restringidas. Ambiente de teste: dados são descartáveis.</p>');
      });
      if (privacy) privacy.addEventListener('click', function () {
        openModal('Privacidade', '<p>Seus dados ficam na sua conta. Você pode exportar e ' +
          'pedir exclusão em Configurações → Privacidade e seus dados (LGPD).</p>');
      });
    }
    if (route === 'download') {
      var install = document.getElementById('fn-install');
      if (install) install.addEventListener('click', async function () {
        if (window.__SCORP_INSTALL_PROMPT__) {
          window.__SCORP_INSTALL_PROMPT__.prompt();
        } else {
          openModal('Instalar a Scørp', '<p>Android: menu do navegador → Instalar app.<br>' +
            'iPhone: Compartilhar → Adicionar à Tela de Início.</p>');
        }
      });
    }
    if (route === 's9') {
      var load = async function () {
        try {
          var r = await window.fetch('/api/tips', { headers: authHeaders() });
          var d = await r.json();
          var bal = document.getElementById('fn-s9-balance');
          if (bal) bal.textContent = 'Recebido: R$ ' + Number(d.receivedBrl || 0).toFixed(2) +
            ' · Enviado: R$ ' + Number(d.sentBrl || 0).toFixed(2);
          var hist = document.getElementById('fn-s9-history');
          if (hist) hist.innerHTML = '<h3>Histórico (' + (d.tips || []).length + ')</h3>' +
            ((d.tips || []).length ? (d.tips || []).map(function (t) {
              var other = t.senderId === (user && user.id) ? t.creatorId : t.senderId;
              return '<div class="scorp-subpage-section"><span>' +
                (t.senderId === (user && user.id) ? 'Enviada' : 'Recebida') + ' · R$ ' +
                Number(t.amountBrl).toFixed(2) + ' · ' + esc(t.receiptCode || '') +
                ' · ' + new Date(t.createdAt || Date.now()).toLocaleDateString('pt-BR') +
                (t.note ? ' · ' + esc(t.note) : '') + '</span></div>';
            }).join('') : '<p>Nenhuma gorjeta ainda.</p>');
        } catch (e) {}
      };
      load(); setTimeout(load, 2500);
      var send = document.getElementById('fn-s9-send');
      if (send) send.addEventListener('click', async function () {
        if (!user) { toast('Faça login para enviar gorjeta.'); return; }
        var amount = Number(document.getElementById('fn-s9-amount').value);
        if (!document.getElementById('fn-s9-creator').value) { toast('Escolha um criador.'); return; }
        if (!isFinite(amount) || amount < 1 || amount > 5000) {
          toast('Informe um valor entre R$ 1,00 e R$ 5.000,00.'); return; }
        send.disabled = true;
        try {
          var r = await window.fetch('/api/tips', { method: 'POST', headers: authHeaders(),
            body: JSON.stringify({
              creatorId: document.getElementById('fn-s9-creator').value,
              amountBrl: Number(document.getElementById('fn-s9-amount').value),
              note: document.getElementById('fn-s9-note').value,
            }) });
          var d = await r.json();
          if (!r.ok) throw new Error(d.error || 'Falha ao enviar.');
          toast('Gorjeta enviada · ' + (d.tip.receiptCode || ''));
          load();
        } catch (e) { toast(e.message); }
        send.disabled = false;
      });
    }
  }

  function currentRoute() {
    var h = (location.hash || '').replace(/^#\/?/, '').split('/')[0];
    return ROUTES[h] ? h : null;
  }
  function onHash() {
    var route = currentRoute();
    var page = document.getElementById('scorp-funcoes-page');
    if (route) { renderPage(route); return; }
    /* O bundle reseta hash desconhecido p/ #home logo após abrirmos a
       página: esse reset não é navegação do usuário, não fecha nem
       cancela o render. Navegação real fecha via dock/menu/Escape ou
       hash de outra rota conhecida. */
    if ((location.hash === '#home' || location.hash === '') &&
        Date.now() - lastRouteAt < 2500) return;
    if (page) closePage();
  }
  window.addEventListener('hashchange', onHash);
  if (currentRoute()) renderPage(currentRoute());
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault(); window.__SCORP_INSTALL_PROMPT__ = e;
  });

  /* entradas no menu lateral, clonando o item original */
  var ICONS = {
    artigos: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
    historia: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/>',
    aovivo: '<path d="M4.93 19.07a10 10 0 0 1 0-14.14"/><path d="M7.76 16.24a6 6 0 0 1 0-8.49"/><circle cx="12" cy="12" r="2"/><path d="M16.24 7.76a6 6 0 0 1 0 8.49"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>',
    gorjetas: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    shorts: '<polygon points="6 3 20 12 6 21 6 3"/>',
    listas: '<line x1="8" x2="21" y1="6" y2="6"/><line x1="8" x2="21" y1="12" y2="12"/><line x1="8" x2="21" y1="18" y2="18"/><line x1="3" x2="3.01" y1="6" y2="6"/><line x1="3" x2="3.01" y1="12" y2="12"/><line x1="3" x2="3.01" y1="18" y2="18"/>',
    baixar: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
    sobre: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>'
  };
  var MENU = [['Artigos', '#articles', ICONS.artigos], ['História', '#history', ICONS.historia],
    ['Ao vivo', '#live', ICONS.aovivo], /* sem 'Vídeos curtos' clonado: o item original Vídeos já abre os curtos */
    ['S9 · Gorjetas', '#s9', ICONS.gorjetas],
    ['Listas', '#lists', ICONS.listas],
    ['Baixar o app', '#download', ICONS.baixar], ['Sobre', '#about', ICONS.sobre]];
  function closeDrawer() {
    var scrim = document.querySelector('.x-mobile-drawer-scrim.is-open') ||
      document.querySelector('.x-mobile-drawer-backdrop');
    var closeBtn = document.querySelector('.x-mobile-drawer .x-drawer-close-btn');
    if (closeBtn) closeBtn.click();
    else if (scrim) scrim.click();
  }
  function injectMenu() {
    var drawer = document.querySelector('.x-mobile-drawer');
    if (!drawer || drawer.querySelector('[data-fn-menu]')) return;
    var items = Array.prototype.slice.call(drawer.querySelectorAll('.x-drawer-item'));
    if (!items.length) return;
    /* Clona item PRIMÁRIO (Perfil), não o secundário "Trocar de conta";
       insere na nav primária, antes de Configurações. */
    var template = items[0];
    var anchor = items.find(function (el) {
      return /configura/i.test(el.textContent || ''); }) || null;
    MENU.forEach(function (entry) {
      var clone = template.cloneNode(true);
      clone.dataset.fnMenu = '1';
      clone.removeAttribute('aria-current');
      clone.classList.remove('is-active', 'active', 'is-current');
      clone.querySelectorAll('.is-active, .active').forEach(function (x) {
        x.classList.remove('is-active', 'active'); });
      var label = clone.querySelector('span:last-child') || clone;
      label.textContent = entry[0];
      var svg = clone.querySelector('svg');
      if (svg && entry[2]) {
        svg.setAttribute('width', '24'); svg.setAttribute('height', '24');
        svg.setAttribute('viewBox', '0 0 24 24'); svg.setAttribute('fill', 'none');
        svg.setAttribute('stroke', 'currentColor'); svg.setAttribute('stroke-width', '2');
        svg.setAttribute('stroke-linecap', 'round'); svg.setAttribute('stroke-linejoin', 'round');
        svg.innerHTML = entry[2];
      }
      clone.addEventListener('click', function () {
        closeDrawer();
        /* Render direto: o bundle reseta hash desconhecido p/ #home
           ao fechar o drawer, então não dependemos só do hash. */
        setTimeout(function () {
          location.hash = entry[1];
          if (ROUTES[entry[1].replace('#', '')])
            renderPage(entry[1].replace('#', ''));
        }, 120);
      });
      if (anchor) anchor.parentNode.insertBefore(clone, anchor);
      else template.parentNode.appendChild(clone);
    });
  }
  new MutationObserver(function () { injectMenu(); })
    .observe(document.documentElement, { childList: true, subtree: true });

  if (document.readyState === 'loading')
    document.addEventListener('DOMContentLoaded', onHash);
  else onHash();
})();
