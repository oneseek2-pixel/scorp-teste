// Scørp AMBIENTE DE TESTE compartilhado.
// Encaminha /api/* para o servidor de teste (Render free): contas e posts
// aparecem para todos. Dados descartáveis: o servidor dorme após ~15 min
// sem uso (primeira abertura pode demorar ~50s) e os dados resetam ao
// religar. Contas antigas de produção NÃO existem aqui.
(function () {
  var API = 'https://scorp-teste-api.oneseek2.workers.dev';
  /* ZERO total de 2026-12-26 22:25 (ordem do dono): a purga v209
     apagava so estado/snapshot/token e NAO pegou no aparelho dele
     (prints 22:55/22:58: post "Oii" @italoo, post @scorp 24/dez,
     Quem seguir fantasma, badge DM). Causa provada: o bundle
     restaura o estado CRIPTOGRAFADO local (scorp_state_enc_v1)
     quando ele tem mais posts que o atual e re-grava o fantasma;
     contas do aparelho/credenciais offline tambem restauravam a
     sessao antiga. Correcao por EPOCA do banco: servidor manda
     epoch (health + header X-DB-Epoch); cliente de epoca anterior
     descarta TODO o estado local de dados antes do bundle pintar.
     Ficam: tema/preferencias, chaves do aparelho (Oscix/GIPHY/
     Flye), rascunhos e o token atual — se for da conta nova pos-
     zero a sessao sobrevive; se for velho, o servidor recusa e
     cai limpo em Entrar/Criar conta, sem fantasma. */
  var DB_EPOCH = '20261226zero';
  function purgeGhostState() {
    /* Tema/preferencias moram dentro do estado: guarda SO settings
       (sem sessoes) e devolve num estado minimo limpo, sem dados. */
    var savedSettings = null;
    try {
      var old = JSON.parse(localStorage.getItem('x_complete_app_state_v1') || 'null');
      if (old && old.settings && typeof old.settings === 'object') {
        savedSettings = Object.assign({}, old.settings);
        delete savedSettings.activeSessions;
      }
    } catch (e) {}
    var keys = ['x_complete_app_state_v1', 'scorp_state_enc_v1',
      'scorp_session_snapshot_v1', 'scorp_device_accounts_v1',
      'scorp_offline_creds_v1', 'delta_auth_done_v3',
      'scorp_profile_notif_v1', 'scorp_premium_local_v1',
      'fn_conv_prefs'];
    keys.forEach(function (k) {
      try { localStorage.removeItem(k); } catch (e) {}
    });
    try { sessionStorage.removeItem('scorp_session_snapshot_v1'); } catch (e) {}
    try {
      var drop = [];
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i) || '';
        if (/^fn_(dm_prefs|room_muted|room_wall)_/.test(k)) drop.push(k);
      }
      drop.forEach(function (k) { localStorage.removeItem(k); });
    } catch (e) {}
    if (savedSettings) {
      try {
        localStorage.setItem('x_complete_app_state_v1', JSON.stringify({
          currentUserId: '', users: [], posts: [], conversations: [],
          notifications: [], settings: savedSettings }));
      } catch (e) {}
    }
  }
  function applyEpoch(epoch) {
    try {
      if (!epoch || localStorage.getItem('scorp_db_epoch') === epoch) return;
      purgeGhostState();
      localStorage.setItem('scorp_db_epoch', epoch);
      localStorage.setItem('scorp_zero_epoch', epoch + '2');
      if (!sessionStorage.getItem('scorp_epoch_reload')) {
        sessionStorage.setItem('scorp_epoch_reload', epoch);
        location.reload();
      }
    } catch (e) {}
  }
  try {
    if (localStorage.getItem('scorp_zero_epoch') !== DB_EPOCH + '2') {
      purgeGhostState();
      localStorage.setItem('scorp_zero_epoch', DB_EPOCH + '2');
      localStorage.setItem('scorp_db_epoch', DB_EPOCH);
    }
  } catch (e) {}
  // Sem __SCORP_API_BASE_URL__: o bundle chamaria o servidor com
  // credentials:include e o CORS '*' recusaria. Encaminhando daqui com
  // credentials:'omit' + Bearer, funciona em qualquer origem.
  var origFetch = window.fetch.bind(window);
  if (window.EventSource) {
    var OrigES = window.EventSource;
    window.EventSource = function (url, opts) {
      var u = String(url);
      var i = u.indexOf('/api/');
      if (i >= 0 && u.indexOf(API) !== 0) u = API + u.slice(i);
      return new OrigES(u, opts);
    };
    window.EventSource.prototype = OrigES.prototype;
  }

  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  /* Perfis oficiais afiliados uns aos outros (dono 18:12). Selo
     (dono 22:50): SO @scorp e @oscix dourado; @italo, @italoe,
     @muforce e demais verificados azul; nunca os dois. So contas
     que EXISTEM no estado; nenhuma conta nova inventada, nenhuma
     conta comum ganha selo. @muforce so entra se existir. */
  var OFFICIAL_HANDLES = { scorp: 1, oscix: 1, muforce: 1, italoe: 1 };
  var GOLD_HANDLES = { scorp: 1, oscix: 1 };
  var GRAY_HANDLES = { italoo: 1 };
  function sealFor(username) {
    var h = String(username || '').toLowerCase();
    if (GOLD_HANDLES[h]) return 'gold';
    if (GRAY_HANDLES[h]) return 'gray';
    if (OFFICIAL_HANDLES[h]) return 'blue';
    return null;
  }
  function markOfficials(root) {
    if (!root) return root;
    /* Usuario solto (auth/me, by-handle, login): selo certo tambem
       fora do /api/state, senao selo alterna por superficie */
    if (root.user && sealFor(root.user.username))
      root.user.verified = sealFor(root.user.username);
    else if (root.user && (root.user.verified === 'gold' ||
        root.user.verified === 'gray'))
      root.user.verified = 'blue';
    if (root.state) markOfficials(root.state);
    if (!Array.isArray(root.users)) return root;
    /* Ninguem fora de @scorp/@oscix fica dourado/cinza no dado */
    root.users.forEach(function (u) {
      if (u && !GOLD_HANDLES[String(u.username || '').toLowerCase()] &&
          !GRAY_HANDLES[String(u.username || '').toLowerCase()] &&
          (u.verified === 'gold' || u.verified === 'gray'))
        u.verified = 'blue';
    });
    var officials = root.users.filter(function (u) {
      return u && OFFICIAL_HANDLES[String(u.username || '').toLowerCase()];
    });
    if (!officials.length) return root;
    var ids = officials.map(function (u) { return u.id; });
    officials.forEach(function (u) {
      u.verified = sealFor(u.username);
      var others = ids.filter(function (id) { return id !== u.id; });
      var cur = Array.isArray(u.affiliatedAccountIds) ? u.affiliatedAccountIds : [];
      u.affiliatedAccountIds = cur.concat(others.filter(function (id) {
        return cur.indexOf(id) < 0;
      }));
    });
    return root;
  }
  /* Fonte unica da cor do selo (dono 22:57: mesma conta azul numa
     parte e dourada em outra): QUALQUER objeto com username+verified
     em qualquer resposta/cache e marcado aqui — dourado so
     @scorp/@oscix, demais verificados azul. */
  function markDeep(node, seen) {
    if (!node || typeof node !== 'object') return false;
    seen = seen || new WeakSet();
    if (seen.has(node)) return false;
    seen.add(node);
    var changed = false;
    if (typeof node.username === 'string' && 'verified' in node) {
      var seal = sealFor(node.username);
      var next = seal || (node.verified === 'gold' ? 'blue'
        : node.verified);
      if (next !== node.verified) { node.verified = next; changed = true; }
    }
    Object.keys(node).forEach(function (k) {
      if (markDeep(node[k], seen)) changed = true;
    });
    return changed;
  }
  /* Cache local tambem (estado, snapshot de sessao, contas do
     aparelho): primeira pintura ja com a cor certa */
  try {
    for (var ci = 0; ci < localStorage.length; ci++) {
      var key = localStorage.key(ci);
      if (!key || !/scorp|x_complete|session|account/i.test(key)) continue;
      try {
        var cached = JSON.parse(localStorage.getItem(key) || 'null');
        if (cached && typeof cached === 'object') {
          var wasChanged = markDeep(cached);
          if (Array.isArray(cached.users)) markOfficials(cached);
          if (wasChanged || Array.isArray(cached.users))
            localStorage.setItem(key, JSON.stringify(cached));
        }
      } catch (e) {}
    }
  } catch (e) {}

  // Acorda o servidor free já na abertura da página: enquanto a pessoa
  // lê a tela e preenche login/cadastro, o cold start (~50s) já passou.
  // Sem isso, o primeiro clique em Entrar/Criar conta caía no servidor
  // dormindo e o bundle desistia (conta local / "conta não encontrada").
  try {
    origFetch(API + '/api/health', { cache: 'no-store' })
      .then(function (r) { return r.json(); })
      .then(function (h) { if (h && h.epoch) applyEpoch(h.epoch); })
      .catch(function () {});
  } catch (e) {}

  async function forward(path, init) {
    var lastErr = null;
    var callerSignal = init && init.signal;
    // Servidor free dormindo: tenta de novo por até ~100s enquanto acorda.
    // Cada tentativa tem timeout próprio: conexão pendurada no cold start
    // não pode travar login/cadastro para sempre nem até o navegador matar.
    var method = String((init && init.method) || 'GET').toUpperCase();
    var idempotent = ['GET', 'HEAD', 'PUT', 'DELETE', 'OPTIONS'].indexOf(method) >= 0;
    var maxAttempts = idempotent ? 12 : 1; // POST/PATCH: nunca repetir (duplicaria)
    for (var attempt = 0; attempt < maxAttempts; attempt++) {
      if (callerSignal && callerSignal.aborted) throw new Error('AbortError');
      var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
      var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, idempotent ? 25000 : 90000) : null;
      var onCallerAbort = function () { if (ctrl) ctrl.abort(); };
      if (callerSignal && ctrl) callerSignal.addEventListener('abort', onCallerAbort, { once: true });
      try {
        var opts = Object.assign({}, init || {});
        if (ctrl) opts.signal = ctrl.signal;
        var res = await origFetch(API + path, opts);
        if ((res.status === 502 || res.status === 503 || res.status === 504) && attempt < maxAttempts - 1) {
          await sleep(7000); continue;
        }
        return res;
      } catch (e) {
        lastErr = e;
        if (callerSignal && callerSignal.aborted) throw e;
        if (attempt < maxAttempts - 1) { await sleep(5000); continue; }
      } finally {
        if (timer) clearTimeout(timer);
        if (callerSignal && ctrl) callerSignal.removeEventListener('abort', onCallerAbort);
      }
    }
    throw lastErr || new Error('Servidor de teste indisponível.');
  }

  /* ===== Anti-oscilacao like/seguir (video do dono 28/12 23:53:
     Curtidas 1->2->1, coracao some/volta, Seguir->Deixar->
     Seguindo). Causa: o merge do polling no bundle atualiza
     contadores mas NAO likedByMe/follow local; aba/sessao que
     nao adotou o like/follow novo reenviava o estado inteiro
     velho no sync seguinte e revertia o servidor, e a aba
     fresca re-adicionava. Correcao aqui, sem tocar no bundle:
     1. Snapshot CONFIRMADO (ultimo state autoritativo visto,
        com X-State-Updated-At) guardado e persistido.
     2. Sync serializado e carimbado com __baseUpdatedAt
        (servidor v35 recusa desfazer aresta mais nova que a
        base).
     3. Sync de saida: aresta que diverge do confirmado sem
        ter convergido antes (local velho que nunca adotou o
        confirmado) e corrigida p/ o confirmado antes de sair;
        divergencia apos convergencia e intencao do usuario e
        passa. Primeiro sync apos abrir so passa divergindo se
        houve toque recente (toggle de verdade segue o toque).
     4. Polling/state velho (updatedAt menor que o confirmado)
        nao reverte like/follow na resposta entregue ao bundle. */
  var CONF_KEY = 'scorp_confirmed_edges_v1';
  var confirmed = null; // {updatedAt, myId, following:[], edges:{postId:[like,dislike,repost,bookmark]}}
  try {
    var savedConf = JSON.parse(localStorage.getItem(CONF_KEY) || 'null');
    if (savedConf && savedConf.myId && savedConf.updatedAt)
      confirmed = savedConf;
  } catch (e) {}
  var lastOutgoing = {}; // edgeKey -> bool (ultimo valor que o local mandou)
  var lastGestureAt = 0;
  try {
    document.addEventListener('pointerdown', function () {
      lastGestureAt = Date.now();
    }, true);
  } catch (e) {}
  var EDGE_FIELDS = [['likedByUserIds', 'likesCount', 'likedByMe'],
    ['dislikedByUserIds', 'dislikesCount', 'dislikedByMe'],
    ['repostedByUserIds', 'repostsCount', 'repostedByMe'],
    ['bookmarkedByUserIds', 'bookmarksCount', 'bookmarkedByMe']];
  function saveConfirmed() {
    try {
      if (confirmed) localStorage.setItem(CONF_KEY,
        JSON.stringify(confirmed));
    } catch (e) {}
  }
  function noteConfirmedState(root, updatedAt) {
    if (!root || !root.currentUserId || !updatedAt) return;
    if (confirmed && confirmed.myId === root.currentUserId &&
        Date.parse(updatedAt) < Date.parse(confirmed.updatedAt))
      return; // state velho nao substitui o confirmado
    var myId = root.currentUserId;
    var edges = {};
    (root.posts || []).forEach(function (p) {
      if (!p || !p.id) return;
      edges[p.id] = EDGE_FIELDS.map(function (f) {
        return Array.isArray(p[f[0]]) && p[f[0]].indexOf(myId) >= 0;
      });
    });
    var following = Array.isArray(root.followingIds)
      ? root.followingIds.slice()
      : ((root.followEdges && root.followEdges[myId]) || []).slice();
    confirmed = { updatedAt: updatedAt, myId: myId,
      following: following, edges: edges };
    saveConfirmed();
  }
  /* Decide se divergencia local-vs-confirmado e intencao. */
  function edgeIntent(key, outgoing, confVal) {
    var prev = lastOutgoing[key];
    lastOutgoing[key] = outgoing;
    if (outgoing === confVal) return true;
    if (prev === confVal) return true; // convergiu, agora mudou: toque
    if (prev === undefined && Date.now() - lastGestureAt < 2500)
      return true; // 1o sync apos abrir, logo apos toque
    return false; // local velho que nunca adotou o confirmado
  }
  function guardOutgoingSync(body) {
    if (!body || typeof body !== 'object') return body;
    if (confirmed && confirmed.updatedAt)
      body.__baseUpdatedAt = confirmed.updatedAt;
    if (!confirmed) return body;
    var myId = body.actorUserId || body.currentUserId || confirmed.myId;
    if (myId !== confirmed.myId) return body;
    if (Array.isArray(body.posts)) {
      body.posts.forEach(function (p) {
        if (!p || !p.id || !confirmed.edges[p.id]) return;
        EDGE_FIELDS.forEach(function (f, i) {
          if (!Array.isArray(p[f[0]])) return;
          var outgoing = p[f[0]].indexOf(myId) >= 0;
          var confVal = !!confirmed.edges[p.id][i];
          if (!edgeIntent('post:' + p.id + ':' + i, outgoing, confVal)) {
            p[f[0]] = p[f[0]].filter(function (id) { return id !== myId; });
            if (confVal) p[f[0]].push(myId);
            p[f[1]] = p[f[0]].length;
            p[f[2]] = confVal;
          }
        });
      });
    }
    if (body.followEdges && Array.isArray(body.followEdges[myId])) {
      var desired = body.followEdges[myId].slice();
      var confSet = {};
      confirmed.following.forEach(function (id) { confSet[id] = 1; });
      var targets = {};
      desired.forEach(function (id) { targets[id] = 1; });
      confirmed.following.forEach(function (id) { targets[id] = 1; });
      Object.keys(targets).forEach(function (target) {
        var outgoing = desired.indexOf(target) >= 0;
        var confVal = !!confSet[target];
        if (!edgeIntent('follow:' + target, outgoing, confVal)) {
          desired = desired.filter(function (id) { return id !== target; });
          if (confVal) desired.push(target);
        }
      });
      body.followEdges[myId] = desired;
      if (Array.isArray(body.followingIds))
        body.followingIds = desired.slice();
    }
    return body;
  }
  /* State velho chegando: restaura like/follow confirmados. */
  function guardIncomingState(root, updatedAt) {
    if (!root || !updatedAt) return;
    if (!confirmed || root.currentUserId !== confirmed.myId) {
      noteConfirmedState(root, updatedAt);
      return;
    }
    if (Date.parse(updatedAt) >= Date.parse(confirmed.updatedAt)) {
      noteConfirmedState(root, updatedAt);
      return;
    }
    var myId = confirmed.myId;
    (root.posts || []).forEach(function (p) {
      if (!p || !p.id || !confirmed.edges[p.id]) return;
      EDGE_FIELDS.forEach(function (f, i) {
        if (!Array.isArray(p[f[0]])) return;
        var confVal = !!confirmed.edges[p.id][i];
        p[f[0]] = p[f[0]].filter(function (id) { return id !== myId; });
        if (confVal) p[f[0]].push(myId);
        p[f[1]] = p[f[0]].length;
        p[f[2]] = confVal;
      });
    });
    root.followingIds = confirmed.following.slice();
    if (root.followEdges && typeof root.followEdges === 'object')
      root.followEdges[myId] = confirmed.following.slice();
  }
  var syncChain = Promise.resolve();
  function jsonLike(res, obj) {
    var headers = { 'Content-Type': 'application/json' };
    ['x-state-updated-at', 'etag', 'x-db-epoch'].forEach(function (name) {
      var v = res.headers.get(name);
      if (v) headers[name] = v;
    });
    return new Response(JSON.stringify(obj),
      { status: res.status, headers: headers });
  }
  async function shimFetch(input, init) {
    var urlStr = typeof input === 'string' ? input : (input && input.url) || '';
    var u;
    try { u = new URL(urlStr, location.href); } catch (e) { return origFetch(input, init); }
    if (u.origin === API) return origFetch(input, init);
    var idx = u.pathname.indexOf('/api/');
    /* Só API da Scørp: pesquisa do Oscix (Wikipedia etc.) passa direto */
    if (idx < 0 || u.origin !== location.origin) return origFetch(input, init);
    var path = u.pathname.slice(idx) + (u.search || '');
    // Trust & Safety existe no servidor de teste (/api/trust/*):
    // denúncia, recurso, controles e transparência vão para lá.
    // SSE local não é necessário: o polling de estado sincroniza tudo.
    if (path.split('?')[0] === '/api/events') {
      return new Response(JSON.stringify({ ok: true, test: true }),
        { status: 200, headers: { 'Content-Type': 'application/json' } });
    }
    var opts = Object.assign({}, init || {}, { credentials: 'omit' });
    if (!opts.method && typeof input !== 'string' && input.method) opts.method = input.method;
    if (!opts.headers && typeof input !== 'string' && input.headers) opts.headers = input.headers;
    if (!opts.body && typeof input !== 'string' && input.clone &&
        opts.method && opts.method !== 'GET' && opts.method !== 'HEAD') {
      try { opts.body = await input.clone().arrayBuffer(); } catch (e) {}
    }
    var res = await forward(path, opts);
    /* Epoca do banco mudou (zero novo): descarta fantasma e recarrega
       uma vez, antes de qualquer sync reenviar dado apagado. */
    try { applyEpoch(res.headers.get('x-db-epoch')); } catch (e) {}
    // Estado: post de autor fantasma (registro parcial pós-reset, sem
    // nome/@) virava card sem autor no feed; mídia blob: de outra
    // sessão nunca carrega e virava caixa preta. Limpa só a leitura —
    // nada é apagado no servidor.
    if (path.split('?')[0] === '/api/state' && res.ok) {
      try {
        var st = await res.clone().json();
        var root = st && st.state ? st.state : st;
        /* Polling velho nao reverte like/follow confirmado;
           state fresco vira o novo confirmado. */
        try { guardIncomingState(root,
          res.headers.get('x-state-updated-at')); } catch (e) {}
        /* Tema do aparelho sobrevive ao zero: settings do servidor
           vem vazio p/ visitante e apagava o tema local no sync. */
        try {
          if (root && (!root.settings || !root.settings.theme)) {
            var localState = JSON.parse(
              localStorage.getItem('x_complete_app_state_v1') || 'null');
            var localTheme = localState && localState.settings &&
              localState.settings.theme;
            if (localTheme) {
              root.settings = Object.assign({}, root.settings,
                { theme: localTheme });
            }
          }
        } catch (e) {}
        if (root && Array.isArray(root.users) && Array.isArray(root.posts)) {
          markOfficials(root);
          var byId = {};
          root.users.forEach(function (u) {
            if (u && !(u.name || '').trim() && (u.username || '').trim())
              u.name = u.username;
            if (u) byId[u.id] = u;
          });
          /* Uploads que o servidor descartavel perdeu no reset:
             404 em toda carga do feed/perfil. Limpa so a leitura. */
          var DEAD_UPLOADS = ['88008bb9f44ae41e74ff',
            'fda10a663ef440fc7971', 'up_4zqifdjzmxxp46pg',
            'up_lruh7u6ymxxothnx'];
          var isDead = function (url) {
            return typeof url === 'string' && DEAD_UPLOADS.some(function (id) {
              return url.indexOf(id) >= 0;
            });
          };
          root.users.forEach(function (u) {
            if (!u) return;
            if (isDead(u.avatarUrl)) u.avatarUrl = '';
            if (isDead(u.avatar)) u.avatar = '';
            if (isDead(u.bannerUrl)) u.bannerUrl = '';
            if (isDead(u.coverUrl)) u.coverUrl = '';
          });
          var seenPostIds = {};
          root.posts = root.posts.filter(function (p) {
            if (!p || !p.id) return true;
            if (seenPostIds[p.id]) return false;
            seenPostIds[p.id] = 1;
            return true;
          }).filter(function (p) {
            var a = p && byId[p.authorId];
            return !!a && (a.name || '').trim() && (a.username || '').trim();
          }).map(function (p) {
            if (Array.isArray(p.media))
              p.media = p.media.filter(function (m) {
                return !(m && typeof m.url === 'string' &&
                  (m.url.indexOf('blob:') === 0 || isDead(m.url)));
              });
            return p;
          });
          /* Badge DM fantasma: unreadCount gravado nao pode passar
             das mensagens recebidas nem contar conversa cujo outro
             participante sumiu. */
          if (Array.isArray(root.conversations)) {
            var myId = root.currentUserId || st.currentUserId || '';
            /* Solicitacao DM (dono 23:18): conversa vazia ou legada
               com isRequest sem requestForUserId aparecia como
               solicitacao para os DOIS lados. Regra: sem mensagem
               nao e solicitacao; se os dois ja falaram, nao e mais;
               sem destinatario gravado, solicitacao e de quem NAO
               mandou a primeira mensagem. Quem enviou nunca ve a
               propria conversa em Solicitacoes. */
            root.conversations.forEach(function (c) {
              if (!c || !c.isRequest) return;
              var msgs = Array.isArray(c.messages) ? c.messages : [];
              var senders = {};
              msgs.forEach(function (m) {
                var f = m && (m.senderId || m.authorId || m.userId);
                if (f) senders[f] = 1;
              });
              var senderIds = Object.keys(senders);
              if (!msgs.length || senderIds.length > 1) {
                c.isRequest = false;
                delete c.requestForUserId;
                return;
              }
              if (!c.requestForUserId) {
                var parts = c.participantIds || [];
                var other = parts.filter(function (id) {
                  return id && id !== senderIds[0];
                })[0];
                if (other) c.requestForUserId = other;
                else { c.isRequest = false; }
              }
            });
            root.conversations.forEach(function (c) {
              if (!c) return;
              var parts = c.participantIds || [];
              var others = parts.filter(function (id) {
                return id && id !== myId && byId[id]; });
              if (!myId || !parts.includes(myId) || !others.length ||
                  c.muted || c.isRequest) { c.unreadCount = 0; return; }
              var received = (c.messages || []).filter(function (m) {
                var from = m && (m.senderId || m.authorId || m.userId);
                return from && from !== myId;
              }).length;
              if (typeof c.unreadCount === 'number')
                c.unreadCount = Math.max(0, Math.min(c.unreadCount, received));
              /* Preferencias locais da conversa valem de verdade:
                 silenciar zera o badge; desaparecer esconde neste
                 aparelho mensagens mais velhas que o prazo. */
              try {
                var other = byId[others[0]] || {};
                var prefs = JSON.parse(localStorage.getItem(
                  'fn_dm_prefs_' + (other.username || '')) || '{}');
                if (prefs.muted) c.unreadCount = 0;
                var span = { '24h': 864e5, '7d': 6048e5, '90d': 7776e6 }[prefs.disappear];
                if (span && Array.isArray(c.messages)) {
                  var cut = Date.now() - span;
                  c.messages = c.messages.filter(function (m) {
                    var ts = Date.parse((m && (m.createdAt || m.timestamp)) || '');
                    return !ts || ts >= cut;
                  });
                }
              } catch (e) {}
            });
          }
          if (Array.isArray(root.notifications)) {
            var myId2 = root.currentUserId || st.currentUserId || '';
            root.notifications.forEach(function (n) {
              if (n && n.recipientId && n.recipientId !== myId2) n.read = true;
            });
          }
          return jsonLike(res, st);
        }
      } catch (e) {}
    }
    // Selo certo em QUALQUER resposta JSON da API (auth, diretorio,
    // sync, busca, DM, notificacoes): uma cor so por conta.
    if (res.ok && (res.headers.get('content-type') || '').indexOf('application/json') >= 0) {
      try {
        var data2 = await res.clone().json();
        if (data2 && typeof data2 === 'object') {
          var changed2 = markDeep(data2);
          if (data2.user || data2.users || data2.state) markOfficials(data2);
          if (changed2 || data2.user || data2.users || data2.state)
            return jsonLike(res, data2);
        }
      } catch (e) {}
    }
    // Upload: URL relativa do servidor vira absoluta para a imagem carregar.
    var ct = res.headers.get('content-type') || '';
    if (ct.indexOf('application/json') >= 0 &&
        (path.indexOf('/api/upload') === 0)) {
      try {
        var data = await res.clone().json();
        if (data && typeof data.url === 'string' && data.url.charAt(0) === '/') {
          data.url = API + data.url;
          return jsonLike(res, data);
        }
      } catch (e) {}
    }
    return res;
  };

  /* Wrapper anti-oscilacao: serializa sync (um de cada vez, na
     ordem), corrige aresta velha antes de sair, carimba a base
     e aprende o confirmado da resposta autoritativa. */
  window.fetch = function (input, init) {
    var urlStr = typeof input === 'string' ? input
      : (input && input.url) || '';
    var method = String((init && init.method) ||
      (input && input.method) || 'GET').toUpperCase();
    var pathname = '';
    try { pathname = new URL(urlStr, location.href).pathname; }
    catch (e) {}
    var isSyncWrite = (pathname === '/api/sync' && method === 'POST') ||
      (pathname === '/api/state' && method === 'PUT');
    var isEdgeWrite = method === 'POST' &&
      (pathname === '/api/follow' ||
       /^\/api\/posts\/.+\/interact$/.test(pathname));
    if (!isSyncWrite && !isEdgeWrite) return shimFetch(input, init);
    var run = function () {
      var nextInit = init;
      if (isSyncWrite && init && typeof init.body === 'string') {
        try {
          var parsed = JSON.parse(init.body);
          guardOutgoingSync(parsed);
          nextInit = Object.assign({}, init,
            { body: JSON.stringify(parsed) });
        } catch (e) {}
      }
      return shimFetch(input, nextInit).then(function (res) {
        if (res.ok) {
          try {
            res.clone().json().then(function (data) {
              var updatedAt = res.headers.get('x-state-updated-at') ||
                (data && data.updatedAt);
              if (isSyncWrite && data && data.state)
                noteConfirmedState(data.state, updatedAt);
              else if (isEdgeWrite && confirmed && data) {
                if (pathname === '/api/follow' && data.userId) {
                  confirmed.following = confirmed.following.filter(
                    function (id) { return id !== data.userId; });
                  if (data.following)
                    confirmed.following.push(data.userId);
                } else if (data.postId && data.kind) {
                  var idx = { like: 0, dislike: 1, repost: 2,
                    bookmark: 3 }[data.kind];
                  if (idx !== undefined) {
                    confirmed.edges[data.postId] =
                      confirmed.edges[data.postId] ||
                      [false, false, false, false];
                    confirmed.edges[data.postId][idx] = !!data.active;
                  }
                }
                if (updatedAt) confirmed.updatedAt = updatedAt;
                saveConfirmed();
              }
            }).catch(function () {});
          } catch (e) {}
        }
        return res;
      });
    };
    if (!isSyncWrite) return run();
    var queued = syncChain.then(run, run);
    syncChain = queued.then(function () {}, function () {});
    return queued;
  };

  // Imagens de upload salvas com o prefixo do GitHub Pages
  // (/scorp-teste/api/uploads/...) ou relativas quebram fora da origem:
  // reescreve para o servidor de teste e, se ainda assim falhar
  // (servidor descartável resetou), cai para o avatar padrão em vez
  // de mostrar o ícone de imagem quebrada com o nome da conta.
  // blob: só vale se nasceu NESTA sessão (preview de upload recém-feito).
  // blob: salvo no estado/cache — mesmo da mesma origem — é de uma
  // sessão morta e nunca carrega: virava caixa preta "Não foi possível
  // carregar este vídeo" no feed (QA 2026-12-22 15:23).
  var sessionBlobs = {};
  if (window.URL && URL.createObjectURL) {
    var origCreate = URL.createObjectURL.bind(URL);
    URL.createObjectURL = function (obj) {
      var u = origCreate(obj);
      sessionBlobs[u] = 1;
      return u;
    };
  }
  function isDeadBlob(src) {
    return !!src && src.indexOf('blob:') === 0 && !sessionBlobs[src];
  }
  function hideVideoBox(v) {
    /* Caixa fica no lugar (zero deslocamento): so o video some. */
    var item = v.closest && v.closest('.x-media-item');
    if (item) item.style.background = 'rgba(127,127,127,.12)';
    v.style.visibility = 'hidden';
    v.setAttribute('aria-label', 'Vídeo indisponível');
  }
  function killDeadVideo(v) {
    var src = v.getAttribute('src') || '';
    if (!isDeadBlob(src)) return;
    v.removeAttribute('src');
    hideVideoBox(v);
  }
  function fixImg(img) {
    var src = img.getAttribute('src') || '';
    if (isDeadBlob(src)) {
      if (/avatar/i.test(img.className || '') ||
          (img.closest && img.closest('[class*="avatar" i]')))
        img.src = './assets/default_avatar.svg';
      else img.style.visibility = 'hidden';
      return;
    }
    var i = src.indexOf('/api/uploads/');
    if (i >= 0 && src !== API + src.slice(i)) img.src = API + src.slice(i);
  }
  document.addEventListener('error', function (e) {
    var t = e.target;
    if (t && t.tagName === 'IMG' && !t.dataset.scorpImgFallback) {
      t.dataset.scorpImgFallback = '1';
      var before = t.src;
      fixImg(t);
      if (t.src === before) {
        var isAvatar = /avatar/i.test(t.className || '') ||
          (t.closest && t.closest('[class*="avatar" i]'));
        if (isAvatar) t.src = './assets/default_avatar.svg';
        else {
          /* Midia quebrada: placeholder na mesma caixa, sem colapsar
             nem deslocar o feed (maratona 2026-12-25). */
          var item = t.closest && t.closest('.x-media-item');
          if (item) item.style.background = 'rgba(127,127,127,.12)';
          t.style.visibility = 'hidden';
        }
      }
    }
  }, true);
  document.addEventListener('error', function (e) {
    var t = e.target;
    if (!t || (t.tagName !== 'VIDEO' && t.tagName !== 'SOURCE')) return;
    var v = t.tagName === 'VIDEO' ? t : (t.closest && t.closest('video'));
    if (v && !v.dataset.scorpVideoFallback) {
      v.dataset.scorpVideoFallback = '1';
      hideVideoBox(v);
    }
  }, true);
  new MutationObserver(function (muts) {
    for (var m = 0; m < muts.length; m++) {
      var mut = muts[m];
      // src pode entrar DEPOIS da inserção (React): observar atributo.
      if (mut.type === 'attributes' && mut.target) {
        if (mut.target.tagName === 'IMG') {
          delete mut.target.dataset.scorpImgFallback;
          mut.target.style.visibility = '';
          fixImg(mut.target);
        } else if (mut.target.tagName === 'VIDEO') {
          delete mut.target.dataset.scorpVideoFallback;
          mut.target.style.visibility = '';
          killDeadVideo(mut.target);
        }
        else if (mut.target.tagName === 'SOURCE' &&
                 isDeadBlob(mut.target.getAttribute('src') || '')) {
          mut.target.removeAttribute('src');
          var pv = mut.target.closest && mut.target.closest('video');
          if (pv) hideVideoBox(pv);
        }
        continue;
      }
      var nodes = mut.addedNodes;
      for (var n = 0; n < nodes.length; n++) {
        var node = nodes[n];
        if (node.tagName === 'IMG') fixImg(node);
        else if (node.tagName === 'VIDEO') killDeadVideo(node);
        else if (node.querySelectorAll) {
          var imgs = node.querySelectorAll('img');
          for (var k = 0; k < imgs.length; k++) fixImg(imgs[k]);
          var vids = node.querySelectorAll('video[src^="blob:"]');
          for (var v = 0; v < vids.length; v++) killDeadVideo(vids[v]);
        }
      }
    }
  }).observe(document.documentElement,
    { childList: true, subtree: true, attributes: true, attributeFilter: ['src'] });
})();
