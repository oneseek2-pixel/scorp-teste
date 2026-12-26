/*
 * Scørp — reduzir uso (Fast Origin Transfer), sem mudar design nem telas.
 *
 * GET /api/state COM "since=" (o polling silencioso de 4–6s do
 * feed/mensagens/notificações), caminho original intacto:
 *  1. Uma só busca por ciclo: o primeiro poll vai à rede e os demais,
 *     durante o intervalo mínimo, recebem 304 sintético e esperam o
 *     próximo ciclo (não esperam a resposta do primeiro). O dedupe em
 *     voo abaixo só junta um poll idêntico que chegue depois do
 *     intervalo mínimo com o pedido anterior ainda em andamento.
 *  2. Intervalo mínimo adaptativo entre polls que vão à rede; no meio,
 *     responde 304 sintético (o cliente já trata 304 como "sem novidade").
 *  3. Backoff quando a API falha (5xx ou rede): 15s -> 30s -> 60s (teto),
 *     em vez de bater na origem a cada 4–6s com o banco fora.
 *
 * GET /api/state SEM "since=" e sem If-None-Match (o state inteiro,
 * ~1,5MB, que as camadas baixavam ~204x/h logado, inclusive
 * cross-origin para o Worker):
 *  4. Dedupe de pedidos em voo + cache curto de 25s servindo clone,
 *     chaveado por URL + Authorization. Visitante (sem auth) tem chave
 *     própria: nunca recebe o state de uma conta, e uma conta nunca
 *     recebe o de outra. Só respostas ok entram no cache.
 *  5. Qualquer escrita (POST/PUT/PATCH/DELETE) em /api/ invalida o
 *     cache, no início e no fim da escrita. Poll "since=" com 200 e
 *     evento SSE "state" também invalidam (há novidade no servidor).
 *  6. Para forçar fresco num chamador específico:
 *       fetch(url + '?fresh=1', ...)   // "fresh" é removido antes da rede
 *     Isso fura cache e dedupe, vai à rede e atualiza o cache com a
 *     resposta nova. Use só onde 25s de atraso não serve (ex.: logo
 *     após uma ação feita fora desta aba); o uso normal não precisa.
 *
 * O que NÃO toca: pedidos com "since=" ou If-None-Match (seguem o
 * caminho atual, 304 do servidor preservado), login em si, /api/sync,
 * posts, DM, uploads e qualquer outra rota de leitura.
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

  var STATE_CACHE_MS = 25000; /* state inteiro: 25s de cache compartilhado */

  var originalFetch = window.fetch.bind(window);
  var inflight = new Map(); // chave -> Promise<Response> (poll since=)
  var stateInflight = new Map(); // chave -> Promise<Response> (state inteiro)
  var stateCache = new Map(); // chave -> {at, res} (res nunca consumida)
  var stateGen = 0; /* sobe a cada invalidação; resposta velha não recacheia */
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

  function notModified() {
    return new Response(null, { status: 304, statusText: 'Not Modified' });
  }

  /* Lê um header em todas as formas que o fetch aceita, sempre sem
     diferenciar maiúsculas: objeto simples ({Authorization: ...}),
     array de pares ([['Authorization', 'Bearer X']]) e Headers
     (inclusive o de um Request). Sem a forma array, a conta caía na
     chave anônima compartilhada e podia receber o cache de outra. */
  function headerValue(headers, names) {
    try {
      if (!headers) return '';
      var wanted = {};
      for (var i = 0; i < names.length; i++) {
        wanted[String(names[i]).toLowerCase()] = true;
      }
      var found = [];
      function collect(name, value) {
        if (wanted[String(name).toLowerCase()] &&
            value != null && value !== '') {
          found.push(String(value));
        }
      }
      if (Array.isArray(headers)) {
        for (var k = 0; k < headers.length; k++) {
          var pair = headers[k];
          if (pair && pair.length >= 2) collect(pair[0], pair[1]);
        }
        return found.join(', ');
      }
      if (typeof headers.entries === 'function') {
        var it = headers.entries();
        if (it && typeof it.next === 'function') {
          var step;
          while (!(step = it.next()).done) {
            if (step.value && step.value.length >= 2) {
              collect(step.value[0], step.value[1]);
            }
          }
          return found.join(', ');
        }
      }
      if (typeof headers.get === 'function') {
        for (var j = 0; j < names.length; j++) {
          var v = headers.get(names[j]);
          if (v) return v;
        }
        return '';
      }
      var keys = Object.keys(headers);
      for (var m = 0; m < keys.length; m++) {
        collect(keys[m], headers[keys[m]]);
      }
      return found.join(', ');
    } catch (e) {
      return '';
    }
  }

  function authKey(headers) {
    return headerValue(headers, ['authorization']);
  }

  /* Auth pode vir no init ou num objeto Request. Se o init traz
     headers, eles SUBSTITUEM os do Request no fetch — então a chave
     tem que sair só do init, senão o cache é chaveado por uma conta
     que não foi a enviada na rede. */
  function effectiveHeaders(input, init) {
    if (init && init.headers != null) return init.headers;
    return input && input.headers;
  }

  function requestAuth(input, init) {
    return authKey(effectiveHeaders(input, init));
  }

  function hasHeader(input, init, names) {
    return !!headerValue(effectiveHeaders(input, init), names);
  }

  function invalidateStateCache() {
    stateGen += 1;
    stateCache.clear();
    stateInflight.clear();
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
          invalidateStateCache(); /* novidade: state inteiro cacheado caiu */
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

    if (url) {
      var parsed = null;
      try { parsed = new URL(url, window.location.href); } catch (e) {}
      if (parsed && parsed.pathname.indexOf('/api/') !== -1) {
        /* Escrita em /api/ invalida o state inteiro cacheado: no início
           (ninguém entra no dedupe pré-escrita) e no fim (resposta de
           leitura que saiu antes da escrita não recacheia dado velho). */
        if (method !== 'GET' && method !== 'HEAD') {
          invalidateStateCache();
          return originalFetch(input, init).then(
            function (res) { invalidateStateCache(); return res; },
            function (err) { invalidateStateCache(); throw err; }
          );
        }
        /* State inteiro (sem since=, sem If-None-Match), qualquer
           origem: dedupe em voo + cache de 25s por URL+Authorization.
           Com since=/If-None-Match cai no caminho atual, abaixo. */
        var hasSignal = !!((init && init.signal) || (input && input.signal));
        if (method === 'GET' && !hasSignal &&
            /\/api\/state$/.test(parsed.pathname) &&
            !parsed.searchParams.has('since') &&
            !hasHeader(input, init, ['if-none-match', 'If-None-Match'])) {
          var fresh = parsed.searchParams.get('fresh') === '1';
          var clean = new URL(parsed.href);
          clean.searchParams.delete('fresh');
          var skey = clean.href + '|' + requestAuth(input, init);
          if (!fresh) {
            var hitState = stateCache.get(skey);
            if (hitState && Date.now() - hitState.at < STATE_CACHE_MS) {
              return Promise.resolve(hitState.res.clone());
            }
            if (hitState) stateCache.delete(skey);
            var pendingState = stateInflight.get(skey);
            if (pendingState) {
              return pendingState.then(function (res) { return res.clone(); });
            }
          }
          var gen = stateGen;
          var networkInput = (fresh && typeof input === 'string')
            ? clean.href : input;
          var statePromise = originalFetch(networkInput, init).then(
            function (res) {
              if (stateInflight.get(skey) === statePromise) {
                stateInflight.delete(skey);
              }
              if (res.ok && gen === stateGen) {
                if (!stateCache.has(skey) && stateCache.size >= 8) {
                  stateCache.delete(stateCache.keys().next().value);
                }
                /* res fica guardada sem consumir; todo chamador, até o
                   primeiro, recebe clone — ninguém estraga o cache. */
                stateCache.set(skey, { at: Date.now(), res: res });
              }
              return res;
            },
            function (err) {
              if (stateInflight.get(skey) === statePromise) {
                stateInflight.delete(skey);
              }
              throw err;
            }
          );
          stateInflight.set(skey, statePromise);
          return statePromise.then(function (res) { return res.clone(); });
        }
      }
    }

    /* Directory repete a cada poll e o estado ja traz as contas:
       replay da ultima resposta boa por 60s, por conta. */
    if (url && method === 'GET') {
      try {
        var du = new URL(url, window.location.href);
        if (du.origin === window.location.origin &&
            du.pathname === '/api/users/directory') {
          var dkey = requestAuth(input, init);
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

    var key = url + '|' + requestAuth(input, init);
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
          else if (res.status === 200) {
            idleStreak = 0;
            invalidateStateCache(); /* mudou no servidor: state velho fora */
          }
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
