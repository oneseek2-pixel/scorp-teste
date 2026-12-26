/*
 * Scørp — reduzir uso (Fast Origin Transfer), sem mudar design nem telas.
 *
 * O que faz, só em GET /api/state COM "since=" (o polling silencioso de
 * 4–6s do feed/mensagens/notificações):
 *  1. Deduplica pedidos idênticos em andamento (mesma URL + mesmo auth).
 *  2. Intervalo mínimo de 8s entre polls que vão à rede; no meio, responde
 *     304 sintético (o cliente já trata 304 como "sem novidade").
 *  3. Backoff quando a API falha (5xx ou rede): 15s -> 30s -> 60s (teto),
 *     em vez de bater na origem a cada 4–6s com o banco fora.
 *
 * O que NÃO toca: login, troca de conta, carregamento inicial e refresh
 * forçado (esses pedem /api/state sem "since="), PUT/DELETE /api/state,
 * /api/sync, posts, DM, uploads e qualquer outra rota.
 */
(function () {
  'use strict';
  if (typeof window === 'undefined' || !window.fetch) return;
  if (window.__SCORP_REDUZIR_USO__) return;
  window.__SCORP_REDUZIR_USO__ = true;

  /* Adaptativo (maratona 2026-12-25): DM aberta precisa de resposta
     rápida; feed visível pode esperar um pouco mais; aba escondida
     quase não precisa de rede. Conta do teto grátis (~100 mil
     req/dia): visível 10s = máx. ~8,6 mil/dia por pessoa o dia todo;
     escondida 60s = ~1,4 mil/dia; DM 3s só enquanto a conversa
     está aberta na tela. */
  var MIN_POLL_MS = 10000;
  var MIN_POLL_DM_MS = 3000;
  var MIN_POLL_HIDDEN_MS = 60000;
  var BACKOFF_STEPS_MS = [15000, 30000, 60000];
  var idleStreak = 0; /* 304 seguidos: feed parado espaça até 30s */

  function minPollMs() {
    if (document.hidden) return MIN_POLL_HIDDEN_MS;
    var h = window.location.hash || '';
    if (h.indexOf('#messages') === 0) return MIN_POLL_DM_MS;
    return MIN_POLL_MS * Math.min(3, 1 + idleStreak);
  }

  var originalFetch = window.fetch.bind(window);
  var inflight = new Map(); // chave -> Promise<Response>
  var directoryCache = new Map(); // auth -> {at, status, body}
  var lastNetworkPollAt = 0;
  var backoffUntil = 0;
  var backoffStep = 0;

  function isStatePoll(url, method) {
    if (method !== 'GET') return false;
    try {
      var u = new URL(url, window.location.href);
      return (
        u.origin === window.location.origin &&
        u.pathname === '/api/state' &&
        u.searchParams.has('since')
      );
    } catch (e) {
      return false;
    }
  }

  function authKey(headers) {
    try {
      if (!headers) return '';
      if (typeof Headers !== 'undefined' && headers instanceof Headers) {
        return headers.get('authorization') || '';
      }
      return headers.Authorization || headers.authorization || '';
    } catch (e) {
      return '';
    }
  }

  function notModified() {
    return new Response(null, { status: 304, statusText: 'Not Modified' });
  }

  /* Voltou para a aba: o próximo poll vai à rede na hora, sem
     esperar o intervalo de aba escondida. */
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden) { lastNetworkPollAt = 0; idleStreak = 0; }
  });
  /* Uso real zera o espaçamento de feed parado; nao fura o minimo
     de 10s desde o ultimo poll de rede. */
  ['pointerdown', 'keydown'].forEach(function (ev) {
    document.addEventListener(ev, function () { idleStreak = 0; }, true);
  });
  window.addEventListener('focus', function () { idleStreak = 0; });
  /* SSE de estado (Worker v8): novidade empurra o proximo poll para
     a rede na hora, sem esperar o intervalo do feed parado. */
  if (window.EventSource) {
    var OrigEventSource = window.EventSource;
    window.EventSource = function (url, opts) {
      var es = new OrigEventSource(url, opts);
      try {
        es.addEventListener('state', function () {
          lastNetworkPollAt = 0; idleStreak = 0;
        });
      } catch (e) {}
      return es;
    };
    window.EventSource.prototype = OrigEventSource.prototype;
  }

  window.fetch = function (input, init) {
    var url = typeof input === 'string' ? input : input && input.url;
    var method = (
      (init && init.method) ||
      (input && input.method) ||
      'GET'
    ).toUpperCase();

    /* Directory repete a cada poll e o estado ja traz as contas:
       replay da ultima resposta boa por 60s, por conta. */
    if (url && method === 'GET') {
      try {
        var du = new URL(url, window.location.href);
        if (du.origin === window.location.origin &&
            du.pathname === '/api/users/directory') {
          var dkey = authKey(init && init.headers);
          var hit = directoryCache.get(dkey);
          if (hit && Date.now() - hit.at < 60000) {
            return Promise.resolve(new Response(hit.body, {
              status: hit.status,
              headers: { 'Content-Type': 'application/json' } }));
          }
          return originalFetch(input, init).then(function (res) {
            if (res.ok) {
              res.clone().text().then(function (body) {
                directoryCache.set(dkey,
                  { at: Date.now(), status: res.status, body: body });
              }).catch(function () {});
            }
            return res;
          });
        }
      } catch (e) {}
    }
    if (!url || !isStatePoll(url, method)) {
      return originalFetch(input, init);
    }

    var now = Date.now();
    if (now < backoffUntil || now - lastNetworkPollAt < minPollMs()) {
      return Promise.resolve(notModified());
    }

    var key = url + '|' + authKey(init && init.headers);
    var pending = inflight.get(key);
    if (pending) {
      return pending.then(function (res) {
        return res.clone();
      });
    }

    lastNetworkPollAt = now;
    var promise = originalFetch(input, init).then(
      function (res) {
        inflight.delete(key);
        if (res.status >= 500 || res.status === 429) {
          var step = Math.min(backoffStep, BACKOFF_STEPS_MS.length - 1);
          backoffUntil = Date.now() + BACKOFF_STEPS_MS[step];
          backoffStep += 1;
        } else {
          backoffStep = 0;
          backoffUntil = 0;
          if (res.status === 304) idleStreak += 1;
          else if (res.status === 200) idleStreak = 0;
        }
        return res;
      },
      function (err) {
        inflight.delete(key);
        var step = Math.min(backoffStep, BACKOFF_STEPS_MS.length - 1);
        backoffUntil = Date.now() + BACKOFF_STEPS_MS[step];
        backoffStep += 1;
        throw err;
      }
    );
    inflight.set(key, promise);
    return promise.then(function (res) {
      return res.clone();
    });
  };
})();
