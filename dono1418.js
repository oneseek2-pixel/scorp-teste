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

  /* fechamento 28/12 E: UM padrao de bloqueio deslogado
     (tela cheia com X/Esc) em toda area/acao de conta;
     gate duplicado de outra camada sai */
  var gateHash = '';
  function showGate() {
    document.querySelectorAll('.fn-visitor-gate')
      .forEach(function (g) { g.remove(); });
    gateHash = location.hash || '';
    if (document.querySelector('.d1418-gate')) { ensureGateX(); return; }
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
        rememberLoginOrigin();
        gate.remove(); location.hash = '#login';
      } else if (e.target.closest('[data-d1418-signup]')) {
        gate.remove();
        if (window.ScorpCadastro &&
            typeof window.ScorpCadastro.open === 'function')
          window.ScorpCadastro.open(2);
        else location.hash = '#signup';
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
        /* no do React: esconde, nao remove (removeChild) */
        b.style.display = 'none';
    });
    /* Aba Curtos REMOVIDA do Explorar (print do dono 23:13, riscada
       de vermelho; substitui a regra anterior de Curtos visivel).
       Curto continua acessivel pelo feed/perfil; nada inserido aqui. */
    document.querySelectorAll('[data-d1418-curtos]').forEach(function (b) {
      b.remove();
    });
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

  /* ===== home: feed vazio fecha limpo; retry so sem state =====
     Causa raiz (QA ao vivo 21:38): o teto antigo de 6s disparava
     "Feed demorando" sem saber se /api/state tinha chegado; com
     state lento ou bundle preso no skeleton de um feed legitimamente
     vazio (0 posts exibiveis), o retry ficava na tela. Agora o
     watchdog sabe se o state chegou: chegou e nao ha post nem
     estado vazio => fecha limpo com o bem-vindo; retry so quando
     o state nao chegou (rede/servidor), depois de 12s. */
  var homeSince = Date.now();
  var stateOkAt = 0, stateFailAt = 0;
  var prevFetch = window.fetch;
  if (prevFetch && !window.__D1418_FETCH__) {
    window.__D1418_FETCH__ = true;
    window.fetch = function (input, init) {
      var url = typeof input === 'string' ? input
        : (input && input.url) || '';
      var isState = /\/api\/state(\?|$)/.test(url);
      var p = prevFetch.apply(this, arguments);
      if (isState && p && p.then) {
        p.then(function (res) {
          if (res && res.ok) stateOkAt = Date.now();
          else stateFailAt = Date.now();
        }, function () { stateFailAt = Date.now(); });
      }
      return p;
    };
  }
  window.addEventListener('hashchange', function () {
    homeSince = Date.now();
    var r = document.querySelector('.d1418-retry');
    if (r) r.remove();
  });
  function clearSkeletons() {
    /* RAIZ tela preta (29/12, reproduzido): remover o skeleton do
       bundle (.scorp-skeleton-list sem .fn-skel) fazia o React
       chamar removeChild num no ja removido apos o login, a arvore
       quebrava e a tela ficava preta ate recarregar. So removemos
       o skeleton nosso (.fn-skel); o do bundle apenas esconde. */
    document.querySelectorAll('.fn-skel')
      .forEach(function (el) { el.remove(); });
    document.querySelectorAll('.scorp-skeleton-list:not(.fn-skel)')
      .forEach(function (el) { el.style.display = 'none'; });
    document.querySelectorAll('.fn-skel-on').forEach(function (el) {
      el.classList.remove('fn-skel-on');
    });
  }
  function showCleanEmpty(panel) {
    if (!panel || panel.querySelector('[data-d1418-empty]')) return;
    var box = document.createElement('div');
    box.className = 'x-home-empty';
    box.setAttribute('data-testid', 'scorp-empty-feed');
    box.setAttribute('data-d1418-empty', '1');
    box.innerHTML = logged()
      ? '<h2 class="x-home-empty-title">' +
        'Seu feed está pronto para posts reais</h2>' +
        '<p class="x-home-empty-desc">Ainda não há publicações ' +
        'para mostrar aqui.</p>'
      : '<h2 class="x-home-empty-title">Bem-vindo ao Scorp</h2>' +
        '<p class="x-home-empty-desc">Crie sua conta com @ ' +
        'exclusivo ou faça login para publicar e interagir.</p>' +
        '<div class="x-home-empty-actions">' +
        '<button type="button" class="x-btn x-btn-primary" ' +
        'data-d1418-signup2>Criar conta</button>' +
        '<button type="button" class="x-btn x-btn-outline" ' +
        'data-d1418-login2>Entrar</button></div>';
    box.addEventListener('click', function (e) {
      if (e.target.closest('[data-d1418-signup2]'))
        location.hash = '#signup';
      else if (e.target.closest('[data-d1418-login2]'))
        location.hash = '#login';
    });
    panel.appendChild(box);
  }
  function homeWatchdog() {
    if (!/^#(home)?$/.test(location.hash || '#home')) return;
    var panel = document.getElementById('home-feed-panel');
    if (!panel) return;
    var arts = panel.querySelectorAll('article.x-post-card').length;
    var empty = panel.querySelector('[data-testid="scorp-empty-feed"]');
    if (arts > 0 || empty) {
      var r = document.querySelector('.d1418-retry');
      if (r) r.remove();
      if (arts > 0) {
        var mine = panel.querySelector('[data-d1418-empty]');
        if (mine) mine.remove();
      }
      /* estado vazio nao fica escondido atras de skeleton */
      if (empty && document.querySelector('.fn-skel-on')) clearSkeletons();
      return;
    }
    var elapsed = Date.now() - homeSince;
    /* state chegou e o bundle segue no skeleton: feed vazio de
       verdade, fecha limpo rapido sem "Feed demorando" */
    if (stateOkAt && elapsed > 2500) {
      clearSkeletons();
      var r2 = document.querySelector('.d1418-retry');
      if (r2) r2.remove();
      showCleanEmpty(panel);
      return;
    }
    /* retry so quando o state nao chegou: rede/servidor fora */
    if (!stateOkAt && elapsed > 12000) {
      clearSkeletons();
      if (!document.querySelector('.d1418-retry')) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'd1418-retry';
        b.textContent = 'Feed demorando — tentar de novo';
        b.addEventListener('click', function () { location.reload(); });
        panel.appendChild(b);
      }
    }
  }

  /* ===== E: rotas/acoes de conta deslogado = mesmo gate =====
     Configuracoes publica (tema/sobre) fica; Sua conta e
     subpaginas de conta, Amigos, Escrever artigo e Criar
     comunidade pedem login do mesmo jeito. Logado intacto. */
  var GATED_ROUTE = new RegExp(
    '^#(notifications|messages|lists|bookmarks|analytics|' +
    'wallet|carteira|amigos|affiliates)(/|$)|' +
    '^#settings/(account|verification|security|privacy|' +
    'notifications|open-api)(/|$)|' +
    '^#profile/?$|^#profile/visitante(/|$)');
  function gateRoute() {
    if (logged()) return;
    if (GATED_ROUTE.test(location.hash || ''))
      setTimeout(showGate, 350);
  }
  var GATED_CLICK = [
    /* textContent cola titulo+subtitulo sem espaco
       ("Sua contaDados,..."): prefixo sem \b */
    [/^Sua conta/, 'settings'],
    [/^(Verificação e planos|Afiliados e conta secundária|Segurança e criptografia|Privacidade)/, 'settings'],
    [/^(Escrever|Escrever artigo)$/, 'articles'],
    [/^Criar comunidade$/, 'communities']
  ];
  document.addEventListener('click', function (e) {
    if (logged()) return;
    var b = e.target.closest && e.target.closest('button,a');
    if (!b || b.closest('.d1418-gate,.fn-visitor-gate,' +
        '.delta-auth-screen,#scorp-cadastro')) return;
    var t = (b.textContent || '').trim().replace(/\s+/g, ' ');
    var hit = GATED_CLICK.some(function (pair) {
      return pair[0].test(t) &&
        (pair[1] === 'settings'
          ? /^#settings/.test(location.hash || '')
          : (location.hash || '').indexOf('#' + pair[1]) === 0);
    });
    if (!hit) return;
    e.preventDefault(); e.stopPropagation();
    showGate();
  }, true);

  /* ===== E: Voltar do login volta p/ pagina anterior =====
     Login aberto de uma pagina (barra visitante/gate): o
     Voltar do bundle caia nas boas-vindas. Lembra a origem;
     boas-vindas que aparecerem logo apos o Voltar fecham
     sozinhas e a pagina anterior reaparece. Login vindo das
     boas-vindas/cadastro mantem o comportamento antigo. */
  var loginOrigin = '';
  function rememberLoginOrigin() {
    loginOrigin = location.hash || '#home';
  }
  document.addEventListener('click', function (e) {
    if (logged()) return;
    var b = e.target.closest && e.target.closest('button,a');
    if (!b) return;
    if (b.getAttribute('data-testid') ===
        'scorp-guest-login-btn' ||
        b.closest('.scorp-guest-web-bar,.scorp-guest-bar,' +
          '.fn-visitor-gate'))
      rememberLoginOrigin();
    else if (b.getAttribute('data-testid') ===
        'scorp-welcome-login-btn' ||
        b.closest('#scorp-cadastro,.scorp-welcome-screen,' +
          '[class*="welcome"]'))
      loginOrigin = '';
  }, true);
  var loginBackAt = 0;
  document.addEventListener('click', function (e) {
    if (!loginOrigin) return;
    var b = e.target.closest &&
      e.target.closest('.scorp-auth-nav-btn');
    if (!b) return;
    var title = document.querySelector('.delta-auth-step-title');
    if (title && /entrar/i.test(title.textContent || ''))
      loginBackAt = Date.now();
  }, true);
  function closeWelcomeAfterLoginBack() {
    if (!loginBackAt || Date.now() - loginBackAt > 4000) return;
    var close = document.querySelector('.scorp-welcome-close-btn');
    var welcome = document.querySelector(
      '[data-testid="scorp-welcome-login-btn"],' +
      '[data-testid="scorp-welcome-signup-btn"]');
    var cad = document.querySelector('#scorp-cadastro');
    var cadOpen = cad && cad.style.display !== 'none' &&
      cad.querySelector('.cad-welcome');
    if ((close && welcome) || cadOpen) {
      loginBackAt = 0;
      var origin = loginOrigin; loginOrigin = '';
      if (cadOpen && window.ScorpCadastro)
        window.ScorpCadastro.close();
      if (close && welcome) close.click();
      if (origin && location.hash !== origin &&
          !/^#(login|signup|welcome)/.test(location.hash || ''))
        location.hash = origin;
      else if (/^#(login|signup|welcome)/.test(
          location.hash || ''))
        location.hash = origin || '#home';
    }
  }

  function tick() {
    /* gate duplicado (fn + nosso) nunca: fica o nosso */
    if (document.querySelector('.d1418-gate'))
      document.querySelectorAll('.fn-visitor-gate')
        .forEach(function (g) { g.remove(); });
    closeWelcomeAfterLoginBack();
    ensureGateX(); exploreFix(); downloadsLink(); homeWatchdog();
  }
  setInterval(tick, 1200);
  document.addEventListener('click', function () { setTimeout(tick, 300); }, true);
  window.addEventListener('hashchange', function () {
    setTimeout(tick, 300);
    /* navegou p/ pagina publica: gate da pagina anterior sai
       (nao cobre Exibicao/Explorar) */
    if (!GATED_ROUTE.test(location.hash || '') &&
        (location.hash || '') !== gateHash) {
      var g = document.querySelector('.d1418-gate');
      if (g) g.remove();
    }
    gateRoute();
  });
  gateRoute();
  tick();
})();
