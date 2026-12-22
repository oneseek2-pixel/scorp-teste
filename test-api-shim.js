// Scørp AMBIENTE DE TESTE compartilhado.
// Encaminha /api/* para o servidor de teste (Render free): contas e posts
// aparecem para todos. Dados descartáveis: o servidor dorme após ~15 min
// sem uso (primeira abertura pode demorar ~50s) e os dados resetam ao
// religar. Contas antigas de produção NÃO existem aqui.
(function () {
  var API = 'https://scorp-teste-api.onrender.com';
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

  async function forward(path, init) {
    var lastErr = null;
    // Servidor free dormindo: tenta de novo por até ~90s enquanto acorda.
    for (var attempt = 0; attempt < 12; attempt++) {
      try {
        var res = await origFetch(API + path, init);
        if ((res.status === 502 || res.status === 503) && attempt < 11) {
          await sleep(7000); continue;
        }
        return res;
      } catch (e) {
        lastErr = e;
        if (attempt < 11) { await sleep(7000); continue; }
      }
    }
    throw lastErr || new Error('Servidor de teste indisponível.');
  }

  window.fetch = async function (input, init) {
    var urlStr = typeof input === 'string' ? input : (input && input.url) || '';
    var u;
    try { u = new URL(urlStr, location.href); } catch (e) { return origFetch(input, init); }
    if (u.origin === API) return origFetch(input, init);
    var idx = u.pathname.indexOf('/api/');
    if (idx < 0) return origFetch(input, init);
    var path = u.pathname.slice(idx) + (u.search || '');
    // Trust & Safety não existe no servidor de teste: responde vazio
    // em vez de 404 no console a cada abertura.
    if (path.indexOf('/api/trust/') === 0 && (!init || !init.method || init.method === 'GET')) {
      return new Response(JSON.stringify({ ok: true, test: true, standing: null,
        staff: null, myTickets: [], myReports: [], myAppeals: [], safetyControls: null }),
        { status: 200, headers: { 'Content-Type': 'application/json' } });
    }
    // SSE local não é necessário: o polling de estado sincroniza tudo.
    if (path.split('?')[0] === '/api/events') {
      return new Response(JSON.stringify({ ok: true, test: true }),
        { status: 200, headers: { 'Content-Type': 'application/json' } });
    }
    var opts = Object.assign({}, init || {}, { credentials: 'omit' });
    if (!opts.method && typeof input !== 'string' && input.method) opts.method = input.method;
    if (!opts.headers && typeof input !== 'string' && input.headers) opts.headers = input.headers;
    var res = await forward(path, opts);
    // Upload: URL relativa do servidor vira absoluta para a imagem carregar.
    var ct = res.headers.get('content-type') || '';
    if (ct.indexOf('application/json') >= 0 &&
        (path.indexOf('/api/upload') === 0)) {
      try {
        var data = await res.clone().json();
        if (data && typeof data.url === 'string' && data.url.charAt(0) === '/') {
          data.url = API + data.url;
          return new Response(JSON.stringify(data), { status: res.status,
            headers: { 'Content-Type': 'application/json' } });
        }
      } catch (e) {}
    }
    return res;
  };

  // Imagens de upload salvas com o prefixo do GitHub Pages
  // (/scorp-teste/api/uploads/...) ou relativas quebram fora da origem:
  // reescreve para o servidor de teste e, se ainda assim falhar
  // (servidor descartável resetou), cai para o avatar padrão em vez
  // de mostrar o ícone de imagem quebrada com o nome da conta.
  function fixImg(img) {
    var src = img.getAttribute('src') || '';
    // blob: salvo de outra origem (estado antigo) nunca carrega aqui.
    if (src.indexOf('blob:') === 0 && src.indexOf('blob:' + location.origin) !== 0) {
      img.src = './assets/default_avatar.svg';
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
      if (t.src === before) t.src = './assets/default_avatar.svg';
    }
  }, true);
  new MutationObserver(function (muts) {
    for (var m = 0; m < muts.length; m++) {
      var nodes = muts[m].addedNodes;
      for (var n = 0; n < nodes.length; n++) {
        var node = nodes[n];
        if (node.tagName === 'IMG') fixImg(node);
        else if (node.querySelectorAll) {
          var imgs = node.querySelectorAll('img');
          for (var k = 0; k < imgs.length; k++) fixImg(imgs[k]);
          var vids = node.querySelectorAll('video[src^="blob:"], source[src^="blob:"]');
          for (var v = 0; v < vids.length; v++) {
            var vs = vids[v].getAttribute('src') || '';
            if (vs.indexOf('blob:' + location.origin) !== 0) vids[v].removeAttribute('src');
          }
        }
      }
    }
  }).observe(document.documentElement, { childList: true, subtree: true });
})();
