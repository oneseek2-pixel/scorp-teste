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

  var MIN_POLL_MS = 8000;
  var BACKOFF_STEPS_MS = [15000, 30000, 60000];

  var originalFetch = window.fetch.bind(window);
  var inflight = new Map(); // chave -> Promise<Response>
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

  window.fetch = function (input, init) {
    var url = typeof input === 'string' ? input : input && input.url;
    var method = (
      (init && init.method) ||
      (input && input.method) ||
      'GET'
    ).toUpperCase();

    if (!url || !isStatePoll(url, method)) {
      return originalFetch(input, init);
    }

    var now = Date.now();
    if (now < backoffUntil || now - lastNetworkPollAt < MIN_POLL_MS) {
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
        if (res.status >= 500) {
          var step = Math.min(backoffStep, BACKOFF_STEPS_MS.length - 1);
          backoffUntil = Date.now() + BACKOFF_STEPS_MS[step];
          backoffStep += 1;
        } else {
          backoffStep = 0;
          backoffUntil = 0;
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
