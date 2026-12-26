/* QA 14:18: Explorar sem Curtos visivel (Videos intermitente),
   Mais sem login morto com menu aberto, gate visitante sem Esc/X,
   Premium/Empresas com menu por cima, home presa em Atualizando,
   Downloads sem link visivel. Camada final. */
(function () {
  'use strict';
  if (window.__DONO1418__) return;
  window.__DONO1418__ = true;

  function logged() {
    try { return !!localStorage.getItem('scorp_auth_token_v1'); }
    catch (e) { return false; }
  }
  function closeDrawer() {
    var scrim = document.querySelector(
      '.x-mobile-drawer-scrim.is-open,.x-mobile-drawer-backdrop.is-open');
    if (scrim) { scrim.click(); }
    setTimeout(function () {
      document.querySelectorAll(
        '.x-mobile-drawer.is-open,.x-mobile-drawer-scrim.is-open,' +
        '.x-mobile-drawer-backdrop.is-open')
        .forEach(function (el) { el.classList.remove('is-open'); });
    }, 60);
  }

  /* ===== gate visitante com X e Esc (o existente e o nosso) ===== */
  var css = document.createElement('style');
  css.textContent =
    '.d1418-gate-x{position:absolute;top:calc(12px + env(safe-area-inset-top));' +
    'left:12px;width:44px;height:44px;border:none;border-radius:50%;' +
    'background:rgba(127,127,127,.18);color:inherit;font-size:20px;' +
    'cursor:pointer;display:flex;align-items:center;justify-content:center}' +
    '.d1418-gate{position:fixed;inset:0;z-index:1300;background:var(--bg,#000);color:inherit;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;text-align:center;padding:24px;box-sizing:border-box}' +
    '.d1418-gate strong{font-size:24px;font-weight:600}' +
    '.d1418-gate>span{max-width:340px;opacity:.72;font-size:15px;line-height:1.5}' +
    '.d1418-gate .fn-visitor-gate-actions{opacity:1}' +
    '.d1418-retry{margin:18px auto;display:block;min-height:44px;' +
    'padding:0 22px;border:none;border-radius:999px;background:#1d9bf0;' +
    'color:#fff;font:600 15px system-ui;cursor:pointer}';
  document.head.appendChild(css);

  function dismissGate(gate) {
    if (gate) gate.remove();
    if (location.hash !== '#home') location.hash = '#home';
  }
  function ensureGateX() {
    document.querySelectorAll('.fn-visitor-gate,.d1418-gate').forEach(function (gate) {
      if (gate.querySelector('.d1418-gate-x')) return;
      var x = document.createElement('button');
      x.type = 'button';
      x.className = 'd1418-gate-x';
      x.setAttribute('aria-label', 'Fechar');
      x.textContent = '×';
      x.addEventListener('click', function () { dismissGate(gate); });
      gate.appendChild(x);
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var gate = document.querySelector('.fn-visitor-gate,.d1418-gate');
    if (gate) { e.preventDefault(); dismissGate(gate); }
  }, true);

  function showGate() {
    if (document.querySelector('.fn-visitor-gate,.d1418-gate')) { ensureGateX(); return; }
    var gate = document.createElement('div');
    gate.className = 'd1418-gate';
    gate.setAttribute('role', 'dialog');
    gate.setAttribute('aria-label', 'Entre para continuar');
    gate.innerHTML = '<strong>Entre para continuar</strong>' +
      '<span>Esta área é da sua conta. Visitando, você pode ' +
      'ver o feed, os vídeos e os perfis públicos.</span>' +
      '<span class="fn-visitor-gate-actions">' +
      '<button type="button" data-d1418-login>Entrar</button>' +
      '<button type="button" class="alt" data-d1418-signup>' +
      'Criar conta</button></span>' +
      '<button type="button" class="fn-visitor-gate-feed" ' +
      'data-d1418-feed>Ver o feed</button>';
    gate.addEventListener('click', function (e) {
      if (e.target.closest('[data-d1418-login]')) {
        gate.remove(); location.hash = '#login';
      } else if (e.target.closest('[data-d1418-signup]')) {
        gate.remove(); location.hash = '#signup';
      } else if (e.target.closest('[data-d1418-feed]')) {
        dismissGate(gate);
      }
    });
    document.body.appendChild(gate);
    ensureGateX();
  }

  /* ===== menu Mais: fecha sempre; conta sem login avisa ===== */
  var GATED = /^(Perfil|Artigos|Listas|História|Creator Studio|Carteira|Ads)$/;
  document.addEventListener('click', function (e) {
    var item = e.target.closest && e.target.closest(
      '.x-mobile-drawer .x-drawer-item,.x-mobile-drawer .fn-set-row');
    if (!item) return;
    var label = (item.textContent || '').trim().replace(/\s+/g, ' ');
    if (!logged() && GATED.test(label)) {
      e.preventDefault(); e.stopPropagation();
      closeDrawer();
      setTimeout(showGate, 120);
      return;
    }
    /* Premium/Empresas/Configuracoes e demais: menu nao fica por cima */
    setTimeout(closeDrawer, 80);
  }, true);

  /* ===== Explorar: Curtos visivel, Videos fora =====
     Curtos entra logo APOS a primeira aba (anexado no fim nascia
     fora da tela na fileira rolavel). Vale na fileira do Explorar
     e na de resultados de busca (#explore/<termo>); #search nao e
     rota do bundle (cai na home), mas se a fileira existir la um
     dia, entra tambem. */
  function exploreFix() {
    document.querySelectorAll('button,a').forEach(function (b) {
      /* botao Videos do Explorar: escondido por CSS (dono1322),
         no do React nao se remove (piscava) */
      if (b.getAttribute('data-testid') ===
          'scorp-explore-videos-btn') return;
      var t = (b.textContent || '').trim();
      if (t === 'Vídeos' ||
          b.getAttribute('aria-label') === 'Abrir página de Vídeos')
        b.remove();
    });
    if (!/^#(explore|search)(\/|$)/.test(location.hash || '')) return;
    var row = document.querySelector(
      '[aria-label="Categorias do Explorar"],' +
      '[aria-label="Resultados da busca"]');
    var tabs;
    if (row) {
      tabs = [...row.querySelectorAll('button')].filter(function (b) {
        return !b.hasAttribute('data-d1418-curtos');
      });
    } else {
      tabs = [...document.querySelectorAll('button')].filter(function (b) {
        return /^(Assuntos do momento|Notícias|Esportes|Entretenimento|Principais|Mais recentes|Pessoas|Mídia)$/
          .test((b.textContent || '').trim());
      });
      if (!tabs.length) return;
      row = tabs[0].parentElement;
      tabs = tabs.filter(function (b) { return b.parentElement === row; });
    }
    if (!row || !tabs.length) return;
    var curtos = row.querySelector('[data-d1418-curtos]');
    if (!curtos) {
      curtos = tabs[0].cloneNode(false);
      curtos.removeAttribute('id');
      curtos.setAttribute('data-d1418-curtos', '1');
      curtos.textContent = 'Curtos';
      curtos.setAttribute('aria-label', 'Abrir vídeos curtos');
      curtos.addEventListener('click', function () {
        location.hash = '#shorts';
      });
    }
    /* clone nao herda estado da primeira aba */
    curtos.classList.remove('active', 'is-active', 'selected');
    curtos.removeAttribute('aria-current');
    if (curtos.getAttribute('role') === 'tab')
      curtos.setAttribute('aria-selected', 'false');
    else curtos.removeAttribute('aria-selected');
    /* posicao: segunda da fileira, visivel sem rolar */
    if (curtos.previousElementSibling !== tabs[0])
      row.insertBefore(curtos, tabs[0].nextSibling);
  }

  /* ===== Downloads: link visivel no rodape do menu ===== */
  function downloadsLink() {
    document.querySelectorAll('[data-fn-footer]').forEach(function (box) {
      if (box.querySelector('[data-d1418-downloads]')) return;
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('data-d1418-downloads', '1');
      b.textContent = 'Downloads';
      b.addEventListener('click', function () {
        closeDrawer();
        location.assign('/downloads');
      });
      box.appendChild(b);
    });
  }

  /* ===== home presa em Atualizando: teto + tentar de novo ===== */
  var homeSince = Date.now();
  window.addEventListener('hashchange', function () {
    homeSince = Date.now();
    var r = document.querySelector('.d1418-retry');
    if (r) r.remove();
  });
  function homeWatchdog() {
    if (!/^#(home)?$/.test(location.hash || '#home')) return;
    var panel = document.getElementById('home-feed-panel');
    var arts = document.querySelectorAll('article').length;
    if (arts > 0) {
      var r = document.querySelector('.d1418-retry');
      if (r) r.remove();
      return;
    }
    if (Date.now() - homeSince < 6000) return;
    /* feed vazio de verdade (estado vazio/bem-vindo na tela) nao e
       travamento: sem skeleton e com conteudo, nao mostra retry */
    if (document.querySelector('[data-testid="scorp-empty-feed"]')) {
      var r3 = document.querySelector('.d1418-retry');
      if (r3) r3.remove();
      return;
    }
    var loading = document.querySelector('.fn-skel,.scorp-skeleton-list');
    var hostText = panel ? (panel.innerText || '').trim() : '';
    if (!loading && hostText.length > 20) {
      var r2 = document.querySelector('.d1418-retry');
      if (r2) r2.remove();
      return;
    }
    /* skeleton nao fica alem do teto */
    document.querySelectorAll('.fn-skel')
      .forEach(function (el) { el.remove(); });
    var host = panel || document.querySelector('main') || document.body;
    if (host && !document.querySelector('.d1418-retry')) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'd1418-retry';
      b.textContent = 'Feed demorando — tentar de novo';
      b.addEventListener('click', function () { location.reload(); });
      host.appendChild(b);
    }
  }

  function tick() { ensureGateX(); exploreFix(); downloadsLink(); homeWatchdog(); }
  setInterval(tick, 1200);
  document.addEventListener('click', function () { setTimeout(tick, 300); }, true);
  window.addEventListener('hashchange', function () {
    setTimeout(tick, 300);
    if (!logged() && /^#(profile|wallet|carteira)(\/|$)/.test(location.hash || ''))
      setTimeout(showGate, 500);
  });
  tick();
})();
