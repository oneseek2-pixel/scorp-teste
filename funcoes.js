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
    /* Só API da Scørp: pesquisa do Oscix (Wikipedia etc.) passa direto */
    if (idx < 0 || (u.origin !== location.origin && u.origin !== API))
      return origFetch(input, init);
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

  /* Artigos no formato do print do X que o dono mandou (2026-12-22):
     card grande, capa no topo com degradê escuro descendo, selo
     "Artigo" com a marca da Scørp, título negrito grande até 3 linhas,
     descrição cinza até 2 linhas. Sem capa: fundo escuro do tema,
     mesmo layout. Vale no feed (card do bundle) e na lista #articles. */
  if (!document.getElementById('fn-article-style')) {
    var artStyle = document.createElement('style');
    artStyle.id = 'fn-article-style';
    artStyle.textContent =
      '.fn-article-card,.scorp-article-card.fn-art{position:relative;display:block;width:100%;box-sizing:border-box;' +
      'text-align:left;cursor:pointer;border:1px solid var(--border,#2f3336);border-radius:18px;overflow:hidden;' +
      'margin:0 0 16px;background:#14171a;color:#fff}' +
      '.scorp-article-card.fn-art{margin:4px 0 12px}' +
      '.fn-art-cover{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}' +
      '.fn-art-shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,12,14,.05) 0%,' +
      'rgba(10,12,14,.45) 38%,rgba(13,16,19,.96) 62%,#101317 100%)}' +
      '.fn-art-nocover .fn-art-shade{background:linear-gradient(180deg,#23272c,#101317)}' +
      '.fn-article-card-body,.fn-art-body{position:relative;display:flex;flex-direction:column;gap:6px;' +
      'padding:16px;padding-top:34%}' +
      '.fn-art-nocover .fn-article-card-body,.fn-art-nocover .fn-art-body{padding-top:20px}' +
      '.fn-article-eyebrow,.fn-art-seal{display:flex;align-items:center;gap:6px;font-size:13px;font-weight:600;' +
      'color:#d6dade!important;letter-spacing:0;text-transform:none}' +
      '.fn-art-seal svg{width:15px;height:19px;flex:0 0 auto}' +
      '.fn-article-title,.fn-art-title{font-size:21px!important;font-weight:800!important;line-height:1.15!important;color:#fff!important;' +
      'display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;margin:0}' +
      '.fn-article-excerpt,.fn-art-desc{font-size:15.5px!important;line-height:1.35!important;color:#b8bec4!important;' +
      'display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}' +
      '.fn-article-author{display:flex;align-items:center;gap:8px;margin-top:8px;font-size:14px;flex-wrap:wrap;color:#d6dade}' +
      '.fn-article-del{align-self:flex-start;margin-top:8px}' +
      '.fn-article-empty{display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center;padding:48px 24px}' +
      '.fn-article-empty strong{font-size:20px}.fn-article-empty span{opacity:.7;max-width:320px}' +
      '.fn-article-read-cover{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:16px;background:#000;margin-bottom:16px}' +
      '.fn-article-read-title{font-size:28px;line-height:1.2;margin:6px 0 12px}' +
      '.fn-article-read-body{font-size:17px;line-height:1.6}.fn-article-read-body p{margin:0 0 16px}';
    document.head.appendChild(artStyle);
  }
  var SCORP_MARK = '<svg viewBox="0 0 340 440" aria-hidden="true"><path fill="#fff1e7" stroke="#000" ' +
    'stroke-width="14" stroke-linejoin="bevel" d="M 170 12 L 265 108 L 269 177 L 174 183 L 287 250 L 298 319 ' +
    'L 184 428 L 49 322 L 55 258 L 174 257 L 53 184 L 55 113 Z"/></svg>';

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
    about: 'Sobre a Scørp', download: 'Baixar o app', s9: 'S9 · Gorjetas', shorts: 'Vídeos curtos', oscix: 'Oscix',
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

  var renderSeq = 0, lastRouteAt = 0, titleBeforePage = null, fnPushed = false;
  function closePage() {
    var page = document.getElementById('scorp-funcoes-page');
    if (page) { renderSeq++; page.remove(); }
    fnPushed = false;
    if (titleBeforePage !== null) { document.title = titleBeforePage; titleBeforePage = null; }
  }
  /* Voltar do navegador fecha o painel e libera o menu (bug QA 16:13):
     abrir página empurra um estado; popstate fecha. */
  window.addEventListener('popstate', function () {
    if (document.getElementById('scorp-funcoes-page')) closePage();
  });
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
        return '<article class="fn-article-card' + (cover ? '' : ' fn-art-nocover') +
          '" data-read-article="' + esc(p.id) +
          '" role="button" tabindex="0" aria-label="Ler artigo: ' + esc(title) + '">' +
          (cover ? '<img class="fn-art-cover" src="' + esc(cover) + '" alt="" loading="lazy" ' +
            'onerror="this.remove()">' : '') +
          '<div class="fn-art-shade"></div>' +
          '<div class="fn-article-card-body">' +
          '<span class="fn-art-seal">' + SCORP_MARK + 'Artigo · ' + artMeta(p) + ' min de leitura</span>' +
          '<strong class="fn-article-title">' + esc(title) + '</strong>' +
          (excerpt ? '<span class="fn-article-excerpt">' + esc(excerpt) + '</span>' : '') +
          '<span class="fn-article-author"><img src="' + esc(a.avatar) + '" alt="" width="24" height="24" ' +
          'style="border-radius:50%;object-fit:cover" onerror="this.src=\'./assets/default_avatar.svg\'">' +
          '<strong>' + esc(a.name) + '</strong> <span style="opacity:.75">' + esc(a.handle) + ' · ' +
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
    } else if (route === 'oscix') {
      /* Chat no layout do print do dono: tela limpa, título central no
         vazio, caixa grande arredondada embaixo, seletor de IA e botão
         circular preto de enviar. */
      body = '<div class="fn-oscix-top">' +
        '<button type="button" class="x-icon-btn" id="fn-oscix-new" aria-label="Novo chat">' +
        '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">' +
        '<path d="M3 17.3V21h3.7L17.9 9.8l-3.7-3.7L3 17.3zM20.7 7c.4-.4.4-1 0-1.4l-2.3-2.3a1 1 0 0 0-1.4 0l-1.8 1.8 3.7 3.7 1.8-1.8z"/></svg></button>' +
        '<span class="fn-oscix-uso" id="fn-oscix-uso"></span>' +
        '<span class="fn-oscix-privado"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">' +
        '<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 3a7 7 0 1 1 0 14 7 7 0 0 1 0-14zm0 3.5A3.5 3.5 0 1 0 15.5 12 3.5 3.5 0 0 0 12 8.5z" fill-rule="evenodd"/></svg> Privado</span></div>' +
        '<div id="fn-oscix-chat" class="fn-oscix-chat" aria-live="polite"></div>' +
        '<form id="fn-oscix-form" class="fn-oscix-box">' +
        '<textarea id="fn-oscix-q" class="fn-oscix-input" rows="2" autocomplete="off" ' +
        'placeholder="Pergunte qualquer coisa"></textarea>' +
        '<div class="fn-oscix-box-row">' +
        '<button type="button" class="fn-oscix-plus" id="fn-agent-new" aria-label="Criar agente" ' +
        'title="Criar agente"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">' +
        '<path d="M11 5h2v6h6v2h-6v6h-2v-6H5v-2h6z"/></svg></button>' +
        '<button type="button" class="fn-oscix-model" id="fn-oscix-model" aria-haspopup="dialog"></button>' +
        '<button type="submit" class="fn-oscix-send" aria-label="Enviar">' +
        '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">' +
        '<path d="M11 20V7.8l-4.6 4.6L5 11l7-7 7 7-1.4 1.4L13 7.8V20h-2z"/></svg></button>' +
        '</div></form>' +
        '<p class="fn-oscix-note">Sem chave: Pesquisa (Wikipedia/DuckDuckGo com fonte) ou Pollinations (IA grátis). ' +
        'Com a tua chave (guardada só neste aparelho), usa a IA escolhida. ' +
        'Marque <strong>@oscix</strong> num comentário que ele responde no fio.</p>' +
        '<div class="fn-oscix-agents-head"><h3>Meus agentes</h3>' +
        '<button type="button" class="x-btn x-btn-sm x-btn-primary" id="fn-agent-new2">Criar agente</button></div>' +
        '<div id="fn-agent-list"></div>';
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
      if (!fnPushed) {
        try { history.pushState({ fnPage: route }, '', location.href); fnPushed = true; } catch (e) {}
      }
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
          '<span class="fn-art-seal" style="color:inherit">' + SCORP_MARK + 'Artigo · ' + mins + ' min de leitura</span>' +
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
    if (route === 'oscix') bindOscix(user);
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
    aovivo: '<path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9"/><path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5"/><circle cx="12" cy="12" r="2"/><path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5"/><path d="M19.1 4.9C23 8.8 23 15.1 19.1 19"/>',
    gorjetas: '<rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/>',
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

  /* Ícones do menu/nav: família única Lucide, 24px, traço 2, slot fixo.
     O bundle misturava traços (1.9/2/2.2) e repetia o ícone de Spaces
     em Ao vivo; S9 era coração em vez de cédula. Troca por rótulo. */

  /* Ícones PREENCHIDOS profissionais (pedido do dono 2026-12-22):
     família única filled, mesmo tamanho/alinhamento em menu, nav,
     dock, ações do post e topbar. */
  var FILLED_ICONS = {
    'Perfil': '<path d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5zm0 2c-3.3 0-10 1.7-10 5v3h20v-3c0-3.3-6.7-5-10-5z"/>',
    'Vídeos': '<path d="M21 3H3a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h18a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zm-9 14.5v-11l9 5.5-9 5.5z"/>',
    'Comunidades': '<path d="M16 11a4 4 0 1 0-4-4 4 4 0 0 0 4 4zm-8 0a4 4 0 1 0-1.3-7.7A6 6 0 0 1 8 7a6 6 0 0 1-1.3 3.7c.4.2.9.3 1.3.3zm8 2c-2.7 0-8 1.3-8 4v3h16v-3c0-2.7-5.3-4-8-4zM4.5 13.3C3 13.8 1 14.9 1 16.5V20h5v-3c0-1.4-.6-2.6-1.5-3.7z"/>',
    'Spaces': '<path d="M12 14a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v5a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V21h2v-3.1A7 7 0 0 0 19 11h-2z"/>',
    'Itens salvos': '<path d="M17 3H7a2 2 0 0 0-2 2v16l7-3 7 3V5a2 2 0 0 0-2-2z"/>',
    'Premium': '<path d="M13 2 3 14h7l-1 8 10-12h-7l1-8z"/>',
    'Artigos': '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/>',
    'História': '<path d="M13 3a9 9 0 0 0-9 9H1l4 4 4-4H6a7 7 0 1 1 7 7v2a9 9 0 1 0 0-18zm-1 5v5l4.3 2.6.7-1.2-3.5-2.1V8H12z"/>',
    'Ao vivo': '<circle cx="12" cy="12" r="2.6"/><path d="M7.5 16.5a6.4 6.4 0 0 1 0-9l1.6 1.6a4.2 4.2 0 0 0 0 5.8L7.5 16.5zm9 0-1.6-1.6a4.2 4.2 0 0 0 0-5.8l1.6-1.6a6.4 6.4 0 0 1 0 9zM4.6 19.4a10.5 10.5 0 0 1 0-14.8l1.6 1.6a8.3 8.3 0 0 0 0 11.6L4.6 19.4zm14.8 0-1.6-1.6a8.3 8.3 0 0 0 0-11.6l1.6-1.6a10.5 10.5 0 0 1 0 14.8z"/>',
    'S9 · Gorjetas': '<path d="M21 7H3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h18a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2zm-9 7.5A2.5 2.5 0 1 1 14.5 12 2.5 2.5 0 0 1 12 14.5zM5 11a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm14 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/>',
    'Listas': '<path d="M4 6h16v2H4zm0 5h16v2H4zm0 5h16v2H4z"/>',
    'Baixar o app': '<path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/>',
    'Sobre': '<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>',
    'Configurações e privacidade': '<path d="M19.4 13a7.5 7.5 0 0 0 0-2l2-1.6-2-3.4-2.4 1a7.6 7.6 0 0 0-1.7-1L14.9 3h-4l-.4 2.6a7.6 7.6 0 0 0-1.7 1l-2.4-1-2 3.4L6.4 11a7.5 7.5 0 0 0 0 2l-2 1.6 2 3.4 2.4-1a7.6 7.6 0 0 0 1.7 1l.4 2.6h4l.4-2.6a7.6 7.6 0 0 0 1.7-1l2.4 1 2-3.4-2-1.6zM12 15.5A3.5 3.5 0 1 1 15.5 12 3.5 3.5 0 0 1 12 15.5z"/>',
    'Trocar de conta': '<path d="M17 3l4 4-4 4V8H8a3 3 0 0 0-3 3v1H3v-1a5 5 0 0 1 5-5h9V3zM7 21l-4-4 4-4v3h9a3 3 0 0 0 3-3v-1h2v1a5 5 0 0 1-5 5H7v3z"/>',
    'Página Inicial': '<path d="M12 3l9 8h-3v9a1 1 0 0 1-1 1h-4v-6h-2v6H7a1 1 0 0 1-1-1v-9H3l9-8z"/>',
    'Explorar': '<path d="M15.5 14h-.8l-.3-.3a6.5 6.5 0 1 0-.7.7l.3.3v.8l5 5 1.5-1.5-5-5zm-6 0a4.5 4.5 0 1 1 0-9 4.5 4.5 0 0 1 0 9z"/>',
    'Notificações': '<path d="M12 22c1.1 0 2-.9 2-2h-4a2 2 0 0 0 2 2zm6-6v-5c0-3.1-1.6-5.6-4.5-6.3V4a1.5 1.5 0 0 0-3 0v.7C7.6 5.4 6 7.9 6 11v5l-2 2v1h16v-1l-2-2z"/>',
    'Mensagens': '<path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/>'
  };
  var FILLED_ACTIONS = {
    reply: '<path d="M20 2H4a2 2 0 0 0-2 2v18l4-4h14a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2z"/>',
    repost: '<path d="M17 3l4 4-4 4V8H8a3 3 0 0 0-3 3v1H3v-1a5 5 0 0 1 5-5h9V3zM7 21l-4-4 4-4v3h9a3 3 0 0 0 3-3v-1h2v1a5 5 0 0 1-5 5H7v3z"/>',
    like: '<path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>',
    views: '<path d="M5 9.2h3V19H5zM10.6 5h2.8v14h-2.8zm5.6 8H19v6h-2.8z"/>',
    bookmark: '<path d="M17 3H7a2 2 0 0 0-2 2v16l7-3 7 3V5a2 2 0 0 0-2-2z"/>',
    share: '<path d="M12 3l4.5 4.5h-3V15h-3V7.5h-3L12 3zM5 13h2.5v6h9v-6H19v8H5v-8z"/>'
  };
  function setFilled(svg, path, size) {
    svg.setAttribute('width', size); svg.setAttribute('height', size);
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'currentColor'); svg.removeAttribute('stroke');
    svg.innerHTML = path;
  }
  function unifyFilledIcons() {
    /* dock/barra de navegação */
    document.querySelectorAll('.delta-dock button, .x-mobile-bottom-nav button').forEach(function (b) {
      if (b.dataset.fnFilled || b.dataset.oscixNav) return;
      var label = (b.getAttribute('aria-label') || '').trim();
      var path = FILLED_ICONS[label];
      var svg = b.querySelector('svg');
      if (!path || !svg) return;
      b.dataset.fnFilled = '1'; setFilled(svg, path, 24);
    });
    /* ações do post */
    document.querySelectorAll('.x-post-actions .x-action-btn').forEach(function (b) {
      if (b.dataset.fnFilled) return;
      var kind = Object.keys(FILLED_ACTIONS).find(function (k) { return b.classList.contains(k); });
      var svg = b.querySelector('.x-action-icon svg:not(.scorp-hold-ring)');
      if (!kind || !svg) return;
      b.dataset.fnFilled = '1'; setFilled(svg, FILLED_ACTIONS[kind], 20);
    });
    /* configurações e linhas com ícone: preenche o traço existente */
    document.querySelectorAll('.x-settings-row svg, .delta-set-row svg').forEach(function (svg) {
      if (svg.dataset.fnFilled) return;
      svg.dataset.fnFilled = '1';
      svg.setAttribute('fill', 'currentColor');
      svg.setAttribute('stroke', 'currentColor');
      svg.setAttribute('stroke-width', '1.2');
    });
  }

  var MENU_ICONS = FILLED_ICONS; var MENU_ICONS_OLD = {
    'Perfil': '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    'Vídeos': '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="m10 8 6 4-6 4Z"/>',
    'Comunidades': '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    'Spaces': '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/>',
    'Itens salvos': '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>',
    'Premium': '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    'Artigos': ICONS.artigos, 'História': ICONS.historia, 'Ao vivo': ICONS.aovivo,
    'S9 · Gorjetas': ICONS.gorjetas, 'Listas': ICONS.listas,
    'Baixar o app': ICONS.baixar, 'Sobre': ICONS.sobre,
    'Configurações e privacidade': '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
    'Trocar de conta': '<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
    'Página Inicial': '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .71-1.53l7-6a2 2 0 0 1 2.58 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    'Explorar': '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    'Notificações': '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
    'Mensagens': '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>'
  };
  function unifyIcons() {
    document.querySelectorAll('.x-mobile-drawer .x-drawer-item, .x-left-nav .x-nav-item')
      .forEach(function (item) {
        if (item.dataset.fnIcon) return;
        var label = (item.getAttribute('aria-label') || item.textContent || '').trim();
        var path = MENU_ICONS[label];
        var svg = item.querySelector('svg');
        if (!path || !svg) return;
        item.dataset.fnIcon = '1';
        setFilled(svg, path, 24);
      });
  }

  /* Card de artigo no feed (print do X): o bundle mostra caixinha com
     título e a capa solta embaixo como mídia. Junta os dois num card
     só: capa com degradê, selo Scørp, título grande, descrição. */
  var artDescCache = null;
  function articleDescriptions() {
    if (artDescCache) return artDescCache;
    artDescCache = state(false).then(function (st) {
      var map = {};
      (st.posts || []).forEach(function (p) {
        var title = (p.article && p.article.title) || String(p.content || '').split('\n')[0];
        var body = (p.article && p.article.body) ||
          String(p.content || '').split('\n').slice(1).join('\n').trim();
        if (title && body) map[title.trim()] = body.replace(/\s+/g, ' ').slice(0, 200);
      });
      return map;
    }).catch(function () { return {}; });
    return artDescCache;
  }
  function enhanceFeedArticles() {
    document.querySelectorAll('.scorp-article-card:not(.fn-art)').forEach(function (card) {
      card.classList.add('fn-art');
      var titleEl = card.querySelector('.scorp-article-card-title');
      var eyebrow = card.querySelector('.scorp-article-eyebrow');
      var mins = eyebrow ? (eyebrow.textContent.match(/(\d+)\s*min/i) || [])[1] : null;
      /* capa: grade de mídia irmã logo depois do card */
      var coverSrc = '';
      var sib = card.nextElementSibling;
      if (sib && sib.classList.contains('x-media-grid')) {
        var img = sib.querySelector('img');
        if (img && img.src && img.src.indexOf('blob:') !== 0) {
          coverSrc = img.src;
          sib.style.display = 'none';
        }
      }
      if (!coverSrc) card.classList.add('fn-art-nocover');
      var body = document.createElement('div');
      body.className = 'fn-art-body';
      var seal = document.createElement('span');
      seal.className = 'fn-art-seal';
      seal.innerHTML = SCORP_MARK + 'Artigo' + (mins ? ' · ' + mins + ' min de leitura' : '');
      body.appendChild(seal);
      if (titleEl) {
        titleEl.classList.add('fn-art-title');
        body.appendChild(titleEl);
      }
      var desc = document.createElement('span');
      desc.className = 'fn-art-desc';
      body.appendChild(desc);
      if (eyebrow) eyebrow.remove();
      card.innerHTML = (coverSrc
        ? '<img class="fn-art-cover" alt="" src="' + coverSrc.replace(/"/g, '&quot;') + '">'
        : '') + '<div class="fn-art-shade"></div>';
      card.appendChild(body);
      if (titleEl) {
        var t = titleEl.textContent.trim();
        articleDescriptions().then(function (map) {
          if (map[t]) desc.textContent = map[t];
          else desc.remove();
        });
      } else desc.remove();
    });
  }


  /* ================= Oscix (Ø): chat, pesquisa, agentes, @oscix =================
     Honestidade: sem chave, responde com pesquisa real (Wikipedia +
     DuckDuckGo, APIs públicas com CORS) citando a fonte. IA generativa
     só com a chave do próprio usuário, guardada só no aparelho
     (localStorage), nunca no código. */
  if (!document.getElementById('fn-oscix-style')) {
    var oxStyle = document.createElement('style');
    oxStyle.id = 'fn-oscix-style';
    oxStyle.textContent =
      '.fn-oscix-top{display:flex;align-items:center;gap:14px;padding:4px 0 10px}' +
      '#fn-oscix-new{width:44px;height:44px;flex:0 0 44px;display:inline-flex;align-items:center;justify-content:center}' +
      '.fn-oscix-uso{margin-left:auto;font-size:14px;opacity:.75}' +
      '.fn-oscix-privado{font-size:14px;opacity:.75;display:inline-flex;align-items:center;gap:6px}' +
      '.fn-oscix-chat{display:flex;flex-direction:column;gap:14px;min-height:38vh;padding:10px 0 18px}' +
      '.fn-oscix-empty{margin:auto;text-align:center;font-size:27px;font-weight:700;line-height:1.25;padding:40px 10px}' +
      '.fn-oscix-empty span{display:block;font-size:15px;font-weight:400;opacity:.65;margin-top:10px}' +
      '.fn-oscix-msg{max-width:88%;padding:12px 16px;border-radius:20px;line-height:1.5;white-space:pre-wrap;overflow-wrap:anywhere}' +
      '.fn-oscix-msg.me{align-self:flex-end;background:rgba(127,127,127,.18)}' +
      '.fn-oscix-msg.ox{align-self:flex-start;background:transparent;padding-left:2px;max-width:100%}' +
      '.fn-oscix-msg .fn-oscix-src{display:block;margin-top:8px;font-size:13px;opacity:.7}' +
      '.fn-oscix-box{border:1px solid var(--border,#2f3336);border-radius:26px;padding:14px 16px 12px;' +
      'background:var(--bg);box-shadow:0 4px 24px rgba(0,0,0,.08)}' +
      '.fn-oscix-input{width:100%;box-sizing:border-box;border:none;outline:none;resize:none;background:transparent;' +
      'color:inherit;font:inherit;font-size:17px}' +
      '.fn-oscix-box-row{display:flex;align-items:center;gap:10px;margin-top:6px}' +
      '.fn-oscix-plus{width:44px;height:44px;flex:0 0 44px;border-radius:50%;border:none;background:transparent;color:inherit;' +
      'font-size:26px;line-height:1;cursor:pointer}' +
      '.fn-oscix-model{margin-left:auto;border:none;background:transparent;color:inherit;font:inherit;' +
      'font-size:16px;cursor:pointer;padding:8px 6px;min-height:44px;display:inline-flex;align-items:center;gap:6px}' +
      '.fn-oscix-send{display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;flex:0 0 44px;border-radius:50%;border:none;background:#111;color:#fff;' +
      'font-size:20px;cursor:pointer;flex:0 0 44px}' +
      '[data-theme="lights-out"] .fn-oscix-send,[data-theme="dim"] .fn-oscix-send{background:#f5f7fa;color:#111}' +
      '.fn-oscix-note{font-size:13px;opacity:.65;line-height:1.5;margin:14px 2px}' +
      '.fn-oscix-agents-head{display:flex;align-items:center;justify-content:space-between;margin:22px 0 10px}' +
      '.fn-agent-row{display:flex;align-items:center;gap:12px;padding:14px 0;border-top:1px solid var(--border,#2f3336)}' +
      '.fn-agent-row .fn-agent-info{flex:1;min-width:0}' +
      '.fn-agent-row small{display:block;opacity:.65;margin-top:2px}' +
      '.fn-oscix-nav-mark{font-size:24px;font-weight:600;line-height:1;display:inline-flex;' +
      'align-items:center;justify-content:center;width:24px;height:24px}';
    document.head.appendChild(oxStyle);
  }

  var PROVIDER_ICONS = {
    pesquisa: '<path d="M15.5 14h-.8l-.3-.3a6.5 6.5 0 1 0-.7.7l.3.3v.8l5 5 1.5-1.5-5-5zm-6 0a4.5 4.5 0 1 1 0-9 4.5 4.5 0 0 1 0 9z"/>',
    pollinations: '<path d="M12 2a3 3 0 0 1 3 3c2.8-.6 5.6 1 6.4 3.7.7 2.5-.7 5.1-3.1 6.1 1 2.3.2 5-2 6.3-2.1 1.2-4.8.6-6.3-1.2-1.5 1.8-4.2 2.4-6.3 1.2-2.2-1.3-3-4-2-6.3C-.7 14.8-2.1 12.2-1.4 9.7-.6 7 2.2 5.4 5 6a3 3 0 0 1 3-3c.7-1.2 2.3-1.2 3 0a3 3 0 0 1 1-1z" transform="scale(.92) translate(1 1)"/><circle cx="12" cy="12" r="2.6"/>',
    openai: '<path d="M12 2a5 5 0 0 1 5 5 5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1-5-5 5 5 0 0 1 5-5 5 5 0 0 1 5-5zm0 3.2A3.2 3.2 0 1 0 15.2 12 3.2 3.2 0 0 0 12 5.2z" fill-rule="evenodd"/>',
    anthropic: '<path d="M13.5 2 11 9.5 4 7l5.5 5L4 17l7-2.5L13.5 22 16 14.5 23 17l-5.5-5L23 7l-7 2.5L13.5 2z" transform="scale(.92) translate(1 1)"/>',
    gemini: '<path d="M12 2c.6 5.8 4.2 9.4 10 10-5.8.6-9.4 4.2-10 10-.6-5.8-4.2-9.4-10-10 5.8-.6 9.4-4.2 10-10z"/>',
    groq: '<path d="M13 2 3 14h7l-1 8 10-12h-7l1-8z"/>',
    openrouter: '<path d="M4 6h11l-3-3 1.4-1.4L19 7l-5.6 5.4L12 11l3-3H4V6zm16 12H9l3 3-1.4 1.4L5 17l5.6-5.4L12 13l-3 3h11v2z"/>'
  };
  function providerIcon(id, size) {
    return '<svg width="' + (size || 20) + '" height="' + (size || 20) + '" viewBox="0 0 24 24" ' +
      'fill="currentColor" aria-hidden="true" style="flex:0 0 auto">' +
      (PROVIDER_ICONS[id] || PROVIDER_ICONS.pesquisa) + '</svg>';
  }
  var OSCIX_PROVIDERS = [
    { id: 'pesquisa', label: 'Pesquisa', desc: 'Wikipedia + DuckDuckGo, grátis sem chave, com fonte' },
    { id: 'pollinations', label: 'Pollinations', desc: 'IA grátis sem chave (pública)', kind: 'pollinations' },
    { id: 'openai', label: 'ChatGPT', desc: 'OpenAI · tua chave', model: 'gpt-4o-mini',
      url: 'https://api.openai.com/v1/chat/completions', kind: 'openai' },
    { id: 'anthropic', label: 'Claude', desc: 'Anthropic · tua chave', model: 'claude-3-5-haiku-latest',
      url: 'https://api.anthropic.com/v1/messages', kind: 'anthropic' },
    { id: 'gemini', label: 'Gemini', desc: 'Google · tua chave', model: 'gemini-2.0-flash', kind: 'gemini' },
    { id: 'groq', label: 'Groq', desc: 'Llama rápido · tua chave', model: 'llama-3.3-70b-versatile',
      url: 'https://api.groq.com/openai/v1/chat/completions', kind: 'openai' },
    { id: 'openrouter', label: 'OpenRouter', desc: 'Vários modelos · tua chave',
      model: 'meta-llama/llama-3.3-70b-instruct:free',
      url: 'https://openrouter.ai/api/v1/chat/completions', kind: 'openai' }
  ];
  function oscixProvider() {
    var id = 'pesquisa';
    try { id = localStorage.getItem('scorp_oscix_provider') || 'pesquisa'; } catch (e) {}
    return OSCIX_PROVIDERS.find(function (p) { return p.id === id; }) || OSCIX_PROVIDERS[0];
  }
  function oscixKey(id) {
    try { return localStorage.getItem('scorp_oscix_key_' + id) || ''; } catch (e) { return ''; }
  }

  /* pesquisa real sem chave */
  async function oscixResearch(q) {
    var clean = q.replace(/@oscix/gi, '').trim()
      .replace(/^(o que é|o que e|quem é|quem e|qual é|qual e|me fala sobre|pesquisa|busca)\s+/i, '')
      .replace(/[?!.]+$/, '').trim() || q.trim();
    var langs = ['pt', 'en'];
    for (var li = 0; li < langs.length; li++) {
      try {
        var sr = await origFetch('https://' + langs[li] + '.wikipedia.org/w/api.php?action=query&list=search' +
          '&format=json&origin=*&srlimit=1&srsearch=' + encodeURIComponent(clean));
        var sd = await sr.json();
        var hit = sd && sd.query && sd.query.search && sd.query.search[0];
        if (!hit) continue;
        /* relevância: título tem que compartilhar palavra com a pergunta,
           senão é assunto errado (ex.: "Scørp" -> "Chaz Bono") */
        var norm = function (x) { return x.toLowerCase().normalize('NFD')
          .replace(/[\u0300-\u036f]/g, ''); };
        var words = norm(clean).split(/[^a-z0-9]+/).filter(function (w) { return w.length > 2; });
        var titleN = norm(hit.title);
        if (words.length && !words.some(function (w) { return titleN.indexOf(w) >= 0; })) continue;
        var sum = await origFetch('https://' + langs[li] + '.wikipedia.org/api/rest_v1/page/summary/' +
          encodeURIComponent(hit.title.replace(/ /g, '_')));
        var sj = await sum.json();
        if (sj && sj.extract) {
          return { text: sj.extract.slice(0, 900),
            source: 'Wikipedia (' + langs[li].toUpperCase() + ') · ' + hit.title,
            url: (sj.content_urls && sj.content_urls.desktop && sj.content_urls.desktop.page) ||
              'https://' + langs[li] + '.wikipedia.org/wiki/' + encodeURIComponent(hit.title.replace(/ /g, '_')) };
        }
      } catch (e) {}
    }
    try {
      var dd = await origFetch('https://api.duckduckgo.com/?format=json&no_html=1&skip_disambig=1&q=' +
        encodeURIComponent(clean));
      var dj = await dd.json();
      if (dj && dj.AbstractText) return { text: dj.AbstractText.slice(0, 900),
        source: 'DuckDuckGo' + (dj.AbstractSource ? ' · ' + dj.AbstractSource : ''),
        url: dj.AbstractURL || 'https://duckduckgo.com/?q=' + encodeURIComponent(clean) };
    } catch (e) {}
    return null;
  }

  async function oscixAsk(q, onChunk) {
    var p = oscixProvider();
    if (p.kind === 'pollinations') {
      try {
        var rp = await origFetch('https://text.pollinations.ai/' +
          encodeURIComponent('Você é o Oscix, IA da rede social Scørp. Responda em português, direto e curto. Pergunta: ' + q));
        if (!rp.ok) throw new Error('HTTP ' + rp.status);
        var full = '';
        if (rp.body && rp.body.getReader && onChunk) {
          var reader = rp.body.getReader(); var dec = new TextDecoder();
          for (;;) {
            var part = await reader.read();
            if (part.done) break;
            full += dec.decode(part.value, { stream: true });
            onChunk(full);
          }
        } else full = await rp.text();
        return { text: full.trim(), source: 'Pollinations · IA grátis', streamed: !!onChunk };
      } catch (e) {
        var fb = await oscixResearch(q);
        if (fb) return { text: fb.text, source: fb.source + ' (Pollinations fora do ar agora)',
          url: fb.url };
        return { text: 'A Pollinations (IA grátis) não respondeu agora: ' + e.message +
          '. Troca para Pesquisa no seletor.', source: '' };
      }
    }
    var key = p.id !== 'pesquisa' ? oscixKey(p.id) : '';
    if (p.id !== 'pesquisa' && key) {
      var sys = 'Você é o Oscix, IA da rede social Scørp. Responda em português, direto e curto.';
      try {
        if (p.kind === 'openai') {
          var r1 = await origFetch(p.url, { method: 'POST',
            headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + key },
            body: JSON.stringify({ model: p.model, messages: [
              { role: 'system', content: sys }, { role: 'user', content: q }] }) });
          var d1 = await r1.json();
          if (!r1.ok) throw new Error((d1.error && d1.error.message) || ('HTTP ' + r1.status));
          return { text: d1.choices[0].message.content, source: p.label + ' · ' + p.model };
        }
        if (p.kind === 'anthropic') {
          var r2 = await origFetch(p.url, { method: 'POST',
            headers: { 'Content-Type': 'application/json', 'x-api-key': key,
              'anthropic-version': '2023-06-01',
              'anthropic-dangerous-direct-browser-access': 'true' },
            body: JSON.stringify({ model: p.model, max_tokens: 700, system: sys,
              messages: [{ role: 'user', content: q }] }) });
          var d2 = await r2.json();
          if (!r2.ok) throw new Error((d2.error && d2.error.message) || ('HTTP ' + r2.status));
          return { text: d2.content.map(function (c) { return c.text || ''; }).join(''),
            source: p.label + ' · ' + p.model };
        }
        if (p.kind === 'gemini') {
          var r3 = await origFetch('https://generativelanguage.googleapis.com/v1beta/models/' +
            p.model + ':generateContent?key=' + encodeURIComponent(key), { method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ systemInstruction: { parts: [{ text: sys }] },
              contents: [{ parts: [{ text: q }] }] }) });
          var d3 = await r3.json();
          if (!r3.ok) throw new Error((d3.error && d3.error.message) || ('HTTP ' + r3.status));
          return { text: d3.candidates[0].content.parts.map(function (x) { return x.text || ''; }).join(''),
            source: p.label + ' · ' + p.model };
        }
      } catch (e) {
        return { text: 'A IA escolhida (' + p.label + ') recusou: ' + e.message +
          '. Confere a chave ou troca para Pesquisa no seletor.', source: '' };
      }
    }
    if (/^(oi|olá|ola|e aí|e ai|bom dia|boa tarde|boa noite)\b/i.test(q.trim()))
      return { text: 'Oi! Sou o Oscix, a IA da Scørp. Pergunta qualquer coisa que eu pesquiso ' +
        'na internet e respondo com a fonte. Também respondo quando me marcam com @oscix nos comentários.',
        source: '' };
    var found = await oscixResearch(q);
    if (found) return found;
    return { text: 'Pesquisei e não achei uma resposta confiável para isso na Wikipedia nem no ' +
      'DuckDuckGo. Tenta reformular com o nome do assunto, ou liga uma IA com tua chave no seletor.',
      source: '' };
  }

  /* ---------- agentes ---------- */
  function loadAgents() {
    try { return JSON.parse(localStorage.getItem('scorp_oscix_agents') || '[]'); } catch (e) { return []; }
  }
  function saveAgents(list, user) {
    try { localStorage.setItem('scorp_oscix_agents', JSON.stringify(list)); } catch (e) {}
    if (user) {
      state(false).then(function (st) {
        sync({ userPreferences: Object.assign({}, st.userPreferences || {},
          { oscixAgents: list }) });
      }).catch(function () {});
    }
  }
  var AGENT_TASKS = {
    comentarios: 'Responder comentários nos meus posts',
    mencoes: 'Responder quando me marcarem'
  };
  function renderAgents(user) {
    var box = document.getElementById('fn-agent-list');
    if (!box) return;
    var list = loadAgents();
    if (!list.length) {
      box.innerHTML = '<p style="opacity:.65">Nenhum agente ainda. Cria um para responder ' +
        'comentários por você, identificado como agente.</p>';
      return;
    }
    box.innerHTML = list.map(function (a) {
      return '<div class="fn-agent-row"><span class="fn-oscix-nav-mark">Ø</span>' +
        '<div class="fn-agent-info"><strong>' + esc(a.name) + '</strong>' +
        '<small>' + esc(AGENT_TASKS[a.task] || a.task) + ' · ' +
        (a.active ? 'ativo' : 'pausado') + (a.tone ? ' · ' + esc(a.tone) : '') + '</small></div>' +
        '<button type="button" class="x-btn x-btn-sm x-btn-outline" data-agent-toggle="' + esc(a.id) + '">' +
        (a.active ? 'Pausar' : 'Ativar') + '</button>' +
        '<button type="button" class="x-btn x-btn-sm x-btn-outline" data-agent-del="' + esc(a.id) + '">Excluir</button></div>';
    }).join('');
    box.querySelectorAll('[data-agent-toggle]').forEach(function (b) {
      b.onclick = function () {
        var l = loadAgents().map(function (a) {
          return a.id === b.dataset.agentToggle ? Object.assign({}, a, { active: !a.active }) : a; });
        saveAgents(l, user); renderAgents(user);
      };
    });
    box.querySelectorAll('[data-agent-del]').forEach(function (b) {
      b.onclick = function () {
        saveAgents(loadAgents().filter(function (a) { return a.id !== b.dataset.agentDel; }), user);
        renderAgents(user); toast('Agente excluído.');
      };
    });
  }
  function openCreateAgent(user) {
    if (!user) { toast('Faça login para criar agente.'); return; }
    var modal = openModal('Criar agente',
      '<label class="scorp-subpage-field">Nome do agente' +
      '<input class="x-input" id="fn-agent-name" type="text" maxlength="40" placeholder="Ex.: Responde aí"></label>' +
      '<label class="scorp-subpage-field">Tarefa<select class="x-select" id="fn-agent-task">' +
      Object.keys(AGENT_TASKS).map(function (k) {
        return '<option value="' + k + '">' + AGENT_TASKS[k] + '</option>'; }).join('') +
      '</select></label>' +
      '<label class="scorp-subpage-field">Tom / instrução' +
      '<input class="x-input" id="fn-agent-tone" type="text" maxlength="80" placeholder="Ex.: curto e bem-humorado"></label>' +
      '<p style="opacity:.7;font-size:14px">O agente responde com a pesquisa/IA selecionada, ' +
      'identificado como agente, 1 resposta por comentário, sem responder a si mesmo. ' +
      'Ele age enquanto você estiver com a Scørp aberta neste aparelho.</p>',
      '<button type="button" class="x-btn x-btn-md x-btn-outline" data-close>Cancelar</button>' +
      '<button type="button" class="x-btn x-btn-md x-btn-primary" id="fn-agent-create">Criar agente</button>');
    modal.querySelector('#fn-agent-create').addEventListener('click', function () {
      var name = modal.querySelector('#fn-agent-name').value.trim();
      if (!name) { toast('Dá um nome ao agente.'); return; }
      var list = loadAgents();
      list.push({ id: uid('agent'), name: name,
        task: modal.querySelector('#fn-agent-task').value,
        tone: modal.querySelector('#fn-agent-tone').value.trim(),
        active: true, createdAt: new Date().toISOString() });
      saveAgents(list, user);
      closeModal(); renderAgents(user);
      toast('Agente "' + name + '" criado e ativo.');
    });
  }

  /* ---------- chat ---------- */
  function bindOscix(user) {
    var chat = document.getElementById('fn-oscix-chat');
    var form = document.getElementById('fn-oscix-form');
    var input = document.getElementById('fn-oscix-q');
    var modelBtn = document.getElementById('fn-oscix-model');
    var uso = document.getElementById('fn-oscix-uso');
    if (!chat || !form) return;
    var history = [];
    try { history = JSON.parse(localStorage.getItem('scorp_oscix_chat') || '[]'); } catch (e) {}
    var count = 0;
    try { count = Number(localStorage.getItem('scorp_oscix_count') || 0); } catch (e) {}
    function paintUso() { if (uso) uso.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" ' +
        'stroke="currentColor" stroke-width="2" stroke-linecap="round" style="vertical-align:-2px">' +
        '<path d="M6 20v-6M12 20V10M18 20V4"/></svg> Uso · ' + count; }
    function paintModel() {
      var p = oscixProvider();
      modelBtn.innerHTML = providerIcon(p.id, 18) + '<span>' + p.label +
        (p.id !== 'pesquisa' && p.kind !== 'pollinations' && !oscixKey(p.id) ? ' · conectar' : '') +
        '</span><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M7 10l5 5 5-5z"/></svg>';
    }
    function paint() {
      if (!history.length) {
        chat.innerHTML = '<div class="fn-oscix-empty">O que devemos explorar?' +
          '<span>Sou o Oscix, a IA da Scørp. Pergunta que eu pesquiso e respondo com fonte.</span></div>';
        return;
      }
      chat.innerHTML = history.map(function (m) {
        return '<div class="fn-oscix-msg ' + (m.role === 'me' ? 'me' : 'ox') + '">' + esc(m.text) +
          (m.source ? '<span class="fn-oscix-src">Fonte: ' + esc(m.source) +
            (m.url ? ' · <a href="' + esc(m.url) + '" target="_blank" rel="noopener">abrir</a>' : '') +
            '</span>' : '') + '</div>';
      }).join('');
      var page = document.getElementById('scorp-funcoes-page');
      if (page) page.scrollTop = page.scrollHeight;
    }
    paint(); paintModel(); paintUso();
    renderAgents(user);
    /* topbar e barra de navegação continuam visíveis no chat:
       a página encaixa entre as duas em vez de cobrir a tela */
    (function fitOscixPage() {
      var page = document.getElementById('scorp-funcoes-page');
      if (!page) return;
      var header = document.querySelector('.x-sticky-header');
      var dock = document.querySelector('.delta-dock, .x-mobile-bottom-nav');
      /* No PC a dock mobile existe no DOM mas escondida (rect zerado):
         sem guarda, bottom virava a altura inteira e a página colapsava
         invisível atrás do feed (bug QA 16:23). Só desconta barra
         realmente visível na tela. */
      var hRect = header ? header.getBoundingClientRect() : null;
      var dRect = dock ? dock.getBoundingClientRect() : null;
      var top = hRect && hRect.height > 0 && hRect.bottom > 0 && hRect.top < window.innerHeight
        ? Math.max(0, hRect.bottom) : 0;
      var bottom = dRect && dRect.height > 0 && dRect.top > window.innerHeight / 2 &&
        dRect.top < window.innerHeight
        ? Math.max(0, window.innerHeight - dRect.top) : 0;
      page.style.top = top + 'px';
      page.style.bottom = bottom + 'px';
      page.style.height = 'auto';
    })();
    document.getElementById('fn-oscix-new').onclick = function () {
      history = [];
      try { localStorage.removeItem('scorp_oscix_chat'); } catch (e) {}
      paint(); input.focus();
    };
    ['fn-agent-new', 'fn-agent-new2'].forEach(function (id) {
      var b = document.getElementById(id);
      if (b) b.onclick = function () { openCreateAgent(user); };
    });
    modelBtn.onclick = function () {
      var modal = openModal('Escolher IA',
        OSCIX_PROVIDERS.map(function (p) {
          var has = p.id === 'pesquisa' || p.kind === 'pollinations' || !!oscixKey(p.id);
          return '<button type="button" class="x-btn x-btn-md x-btn-outline" data-provider="' + p.id +
            '" style="display:flex;width:100%;justify-content:space-between;margin-bottom:8px">' +
            '<span style="display:inline-flex;align-items:center;gap:10px">' + providerIcon(p.id, 22) +
            '<span><strong>' + p.label + '</strong> · ' + esc(p.desc) + '</span></span>' +
            '<span>' + (oscixProvider().id === p.id ? '✓' : (has ? '' : 'conectar chave')) + '</span></button>';
        }).join('') +
        '<p style="opacity:.7;font-size:14px">A chave fica só neste aparelho (localStorage), ' +
        'nunca vai para o servidor da Scørp. O custo é o da tua conta no provedor.</p>');
      modal.querySelectorAll('[data-provider]').forEach(function (b) {
        b.onclick = function () {
          var p = OSCIX_PROVIDERS.find(function (x) { return x.id === b.dataset.provider; });
          if (p.id !== 'pesquisa' && p.kind !== 'pollinations' && !oscixKey(p.id)) {
            var m2 = openModal('Conectar ' + p.label,
              '<label class="scorp-subpage-field">Tua chave de API do ' + p.label +
              '<input class="x-input" id="fn-oscix-key" type="password" autocomplete="off" ' +
              'placeholder="Cole a chave aqui"></label>' +
              '<p style="opacity:.7;font-size:14px">Guardada só neste aparelho. ' +
              'Modelo: ' + esc(p.model) + '.</p>',
              '<button type="button" class="x-btn x-btn-md x-btn-outline" data-close>Cancelar</button>' +
              '<button type="button" class="x-btn x-btn-md x-btn-primary" id="fn-oscix-key-save">Conectar</button>');
            m2.querySelector('#fn-oscix-key-save').addEventListener('click', function () {
              var k = m2.querySelector('#fn-oscix-key').value.trim();
              if (!k) { toast('Cola a chave primeiro.'); return; }
              try {
                localStorage.setItem('scorp_oscix_key_' + p.id, k);
                localStorage.setItem('scorp_oscix_provider', p.id);
              } catch (e) {}
              closeModal(); paintModel();
              toast(p.label + ' conectado neste aparelho.');
            });
            return;
          }
          try { localStorage.setItem('scorp_oscix_provider', p.id); } catch (e) {}
          closeModal(); paintModel();
        };
      });
    };
    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      var q = input.value.trim();
      if (!q) return;
      input.value = '';
      history.push({ role: 'me', text: q });
      history.push({ role: 'ox', text: 'Pesquisando…' });
      paint();
      var reduceMotion = window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      var liveEl = function () {
        var msgs = chat.querySelectorAll('.fn-oscix-msg.ox');
        return msgs[msgs.length - 1];
      };
      var scrollFollow = function () {
        var page = document.getElementById('scorp-funcoes-page');
        if (page) page.scrollTop = page.scrollHeight;
      };
      var streamed = '';
      var ans = await oscixAsk(q, reduceMotion ? null : function (full) {
        streamed = full;
        var el = liveEl();
        if (el) { el.textContent = full; scrollFollow(); }
      });
      if (!ans.streamed && !reduceMotion) {
        /* resposta montada (pesquisa): exibe fluida, palavra a palavra,
           sem fingir streaming da API */
        var words = ans.text.split(/(\s+)/);
        var shown = '';
        await new Promise(function (resolve) {
          var i = 0;
          var step = function () {
            var el = liveEl();
            var chunk = words.slice(i, i + 6).join('');
            i += 6; shown += chunk;
            if (el) { el.textContent = shown; scrollFollow(); }
            if (i < words.length) setTimeout(step, 24);
            else resolve();
          };
          step();
        });
      }
      history[history.length - 1] = { role: 'ox', text: ans.text, source: ans.source, url: ans.url };
      history = history.slice(-40);
      count++;
      try {
        localStorage.setItem('scorp_oscix_chat', JSON.stringify(history));
        localStorage.setItem('scorp_oscix_count', String(count));
      } catch (err) {}
      paint(); paintUso();
    });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); form.requestSubmit(); }
    });
  }

  /* ---------- perfil @oscix (seed que reaparece após reset) ---------- */
  var oscixUserCache = null, oscixSeedTried = false;
  async function ensureOscix() {
    if (oscixUserCache) return oscixUserCache;
    var st = await state(false).catch(function () { return null; });
    var found = st && (st.users || []).find(function (u) { return u.username === 'oscix'; });
    if (found) { oscixUserCache = found; return found; }
    if (oscixSeedTried) return null;
    oscixSeedTried = true;
    try {
      var avatar = 'data:image/svg+xml;utf8,' + encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">' +
        '<rect width="100" height="100" fill="#111"/>' +
        '<text x="50" y="70" font-size="62" text-anchor="middle" fill="#fff" ' +
        'font-family="Arial, sans-serif" font-weight="600">Ø</text></svg>');
      var r = await origFetch(API + '/api/auth/register', { method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: 'oscix', name: 'Oscix',
          email: 'oscix@scorp.local',
          password: 'oscix-' + Math.random().toString(36).slice(2) + Date.now().toString(36),
          bio: 'Ø IA oficial da Scørp. Pesquiso na internet e respondo com fonte. ' +
            'Me marque com @oscix num comentário. Bot assumido, sem fingir ser humano.',
          avatar: avatar }) });
      var d = await r.json().catch(function () { return {}; });
      if (d && d.user) { oscixUserCache = d.user; stateCache = null; return d.user; }
    } catch (e) {}
    return null;
  }

  /* ---------- watcher: @oscix e agentes respondem de verdade ---------- */
  var oscixBusy = false;
  async function oscixWatcher() {
    if (oscixBusy || !token()) return;
    oscixBusy = true;
    try {
      var meUser = await me();
      if (!meUser) return;
      var ox = await ensureOscix();
      var st = await state(true);
      var posts = st.posts || [];
      var byId = {};
      posts.forEach(function (p) { byId[p.id] = p; });
      var answered = {};
      posts.forEach(function (p) {
        if (p.oscixReplyTo) answered['ox:' + p.oscixReplyTo] = 1;
        if (p.agentReplyTo) answered['ag:' + p.agentReplyTo] = 1;
      });
      var jobs = [];
      /* menções ao @oscix */
      if (ox) {
        posts.forEach(function (p) {
          var text = String(p.content || '');
          if (!/@oscix\b/i.test(text)) return;
          if (p.authorId === ox.id || p.oscixReplyTo || p.agentReplyTo) return;
          if (answered['ox:' + p.id]) return;
          jobs.push({ kind: 'oscix', post: p, question: text });
        });
      }
      /* agentes do dono neste aparelho */
      var agents = loadAgents().filter(function (a) { return a.active; });
      agents.forEach(function (a) {
        posts.forEach(function (p) {
          if (p.authorId === meUser.id || p.oscixReplyTo || p.agentReplyTo) return;
          if (answered['ag:' + p.id]) return;
          var parent = byId[p.parentId || p.replyToId];
          var isCommentOnMine = parent && parent.authorId === meUser.id;
          var mentionsMe = new RegExp('@' + meUser.username + '\\b', 'i').test(String(p.content || ''));
          if (a.task === 'comentarios' && isCommentOnMine)
            jobs.push({ kind: 'agent', agent: a, post: p, question: String(p.content || '') });
          else if (a.task === 'mencoes' && mentionsMe && p.authorId !== meUser.id)
            jobs.push({ kind: 'agent', agent: a, post: p, question: String(p.content || '') });
        });
      });
      /* no máximo 3 respostas por ciclo, sem rajada */
      for (var i = 0; i < Math.min(3, jobs.length); i++) {
        var job = jobs[i];
        var ans = await oscixAsk(job.question);
        var prefix = job.kind === 'agent' ? '🤖 ' + job.agent.name + ' (agente): ' : '';
        var content = prefix + ans.text +
          (ans.source ? '\n\nFonte: ' + ans.source + (ans.url ? ' · ' + ans.url : '') : '');
        var reply = { id: uid('p'),
          authorId: job.kind === 'oscix' ? ox.id : meUser.id,
          content: content.slice(0, 900),
          parentId: job.post.parentId || job.post.replyToId || job.post.id,
          replyToId: job.post.id,
          createdAt: new Date().toISOString(),
          likedByUserIds: [], repostedByUserIds: [], bookmarkedByUserIds: [],
          likesCount: 0, repostsCount: 0, repliesCount: 0, viewsCount: 0 };
        if (job.kind === 'oscix') reply.oscixReplyTo = job.post.id;
        else { reply.agentReplyTo = job.post.id; reply.agentId = job.agent.id; }
        await sync({ posts: [reply] });
      }
    } catch (e) {}
    oscixBusy = false;
  }
  setTimeout(oscixWatcher, 6000);
  setInterval(oscixWatcher, 25000);

  /* ---------- botão Ø na navegação ---------- */
  function injectOscixNav() {
    /* dock mobile: 5º botão, mesmo tamanho dos outros */
    document.querySelectorAll('.delta-dock, .x-mobile-bottom-nav').forEach(function (dock) {
      if (dock.querySelector('[data-oscix-nav]')) return;
      var btns = dock.querySelectorAll('button');
      if (!btns.length) return;
      var clone = btns[btns.length - 1].cloneNode(true);
      clone.dataset.oscixNav = '1';
      clone.setAttribute('aria-label', 'Oscix');
      clone.removeAttribute('aria-current');
      clone.classList.remove('is-active', 'active');
      clone.innerHTML = '<span class="fn-oscix-nav-mark">Ø</span>';
      clone.addEventListener('click', function () {
        location.hash = '#oscix'; renderPage('oscix');
      });
      /* Ø no meio da barra (pedido do dono) */
      var mid = btns[Math.floor(btns.length / 2)];
      if (mid) dock.insertBefore(clone, mid); else dock.appendChild(clone);
    });
    /* menu lateral + nav do PC */
    document.querySelectorAll('.x-mobile-drawer, .x-left-nav').forEach(function (nav) {
      if (nav.querySelector('[data-oscix-nav]')) return;
      var items = nav.querySelectorAll('.x-drawer-item, .x-nav-item');
      if (!items.length) return;
      var template = items[0];
      var clone = template.cloneNode(true);
      clone.dataset.oscixNav = '1';
      clone.dataset.fnMenu = '1';
      clone.removeAttribute('aria-current');
      clone.classList.remove('is-active', 'active', 'is-current');
      var svg = clone.querySelector('svg');
      if (svg) {
        var mark = document.createElement('span');
        mark.className = 'fn-oscix-nav-mark';
        mark.textContent = 'Ø';
        svg.replaceWith(mark);
      }
      var label = clone.querySelector('.x-nav-label') ||
        Array.prototype.find.call(clone.querySelectorAll('span'), function (sp) {
          return !sp.classList.contains('fn-oscix-nav-mark') &&
            !sp.querySelector('.fn-oscix-nav-mark') && sp.textContent.trim(); });
      if (label) label.textContent = 'Oscix';
      else clone.appendChild(document.createTextNode('Oscix'));
      clone.setAttribute('aria-label', 'Oscix');
      clone.addEventListener('click', function () {
        closeDrawer();
        setTimeout(function () { location.hash = '#oscix'; renderPage('oscix'); }, 120);
      });
      template.parentNode.insertBefore(clone, template.nextSibling);
    });
  }

  new MutationObserver(function () { injectMenu(); unifyIcons(); unifyFilledIcons(); enhanceFeedArticles(); injectOscixNav(); })
    .observe(document.documentElement, { childList: true, subtree: true });

  if (document.readyState === 'loading')
    document.addEventListener('DOMContentLoaded', onHash);
  else onHash();
})();
