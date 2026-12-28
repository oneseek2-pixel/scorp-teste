/* Scørp — layout fixo (ordem do dono): nada desloca ao rolar, abrir
 * menu ou modal. O bundle aplica transform inline !important no dock,
 * FAB e shell (empurra a página) — CSS não vence inline !important,
 * então esta guarda desfaz na hora. Também: só vídeos curtos
 * (#videos -> #shorts, aba Longos some) e fundo travado com modal,
 * restaurando a posição exata ao fechar. */
(function () {
  'use strict';
  if (window.__SCORP_LAYOUT_FIXO__) return;
  window.__SCORP_LAYOUT_FIXO__ = true;

  /* Leva 24/12 15:49-15:53 (dono): paginas fixas sem deslizar,
     spin do topo visivel ao carregar, icones Lucide consistentes,
     Carteira/paginas com icone trabalhado (duotone), sem OBS. */
  if (!document.getElementById('fn-fixo-style')) {
    var fixoStyle = document.createElement('style');
    fixoStyle.id = 'fn-fixo-style';
    fixoStyle.textContent =
      'html,body{overflow-x:clip!important;overscroll-behavior-x:none}' +
      /* pagina nao desliza/balanca ao abrir: sem enter-right nem
         swipe; rolagem so do conteudo, topbar/dock estaveis */
      '.delta-route-view,.delta-subpage-push,.delta-subpage-pop,' +
      '.sp-chat-page{animation:none!important;transform:none!important}' +
      '#root,#root>div,.x-shell{transform:none!important}' +
      /* Lucide em tudo: traco unico 2, pontas redondas (preenchido
         de estado ativo/curtido continua preenchido) */
      'svg.lucide{stroke-width:2;stroke-linecap:round;stroke-linejoin:round}' +
      /* spin do topo: um so, discreto, fixo sob a topbar, sem
         deslocar nada; so carregando sem skeleton visivel */
      'html:not(#_):not(#_) #fn-top-spin{position:fixed;left:50%;' +
      'top:calc(var(--fn-topbar-h,86px) + 10px);width:22px;height:22px;' +
      'margin-left:-11px;z-index:80;pointer-events:none;display:none;' +
      'color:inherit;opacity:.85}' +
      'html:not(#_):not(#_) #fn-top-spin.on{display:block}' +
      '#fn-top-spin svg{width:22px;height:22px;display:block;' +
      'animation:fn-top-spin-rot .8s linear infinite}' +
      '@keyframes fn-top-spin-rot{to{transform:rotate(360deg)}}' +
      /* drawer/menu: fim da lista nunca atras do dock (68px +
         safe-area) e largura contida no celular. So isto: quadrado
         e cor do tema continuam do dono1135, sem tocar aqui. */
      'html:not(#_):not(#_):not(#_):not(#_):not(#_) .x-mobile-drawer{' +
      'box-sizing:border-box!important;max-width:min(320px,88vw)!important;' +
      'padding-bottom:calc(68px + env(safe-area-inset-bottom,0px))!important}' +
      /* icone trabalhado duotone (estilo Iconscout) Carteira/paginas */
      '.fn-ico-chip{display:inline-flex;align-items:center;justify-content:center;' +
      'width:38px;height:38px;border-radius:12px;flex:0 0 auto;' +
      'background:rgba(29,155,240,.14);color:#1d9bf0}' +
      '.fn-ico-chip svg{width:22px;height:22px;fill:none;stroke:currentColor;' +
      'stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}' +
      '.fn-ico-chip .fn-ico-soft{fill:rgba(29,155,240,.28)}' +
      '.fn-h-ico{display:flex!important;align-items:center;gap:10px}' +
      '.fn-monet-wallet{align-items:center}' +
      '.fn-illus{display:flex;justify-content:center;padding:6px 0 2px}' +
      '.fn-illus svg{width:132px;height:121px;fill:none;stroke:#1d9bf0;' +
      'stroke-width:3;stroke-linecap:round;stroke-linejoin:round}' +
      '.fn-illus .fn-ill-soft{fill:rgba(29,155,240,.16)}' +
      '.fn-illus .fn-ill-accent{fill:#1d9bf0}';
    document.head.appendChild(fixoStyle);
  }

  /* Varredura de botoes (uma passada so; antes eram duas, em
     fixObs + fixVideos, a cada tick inclusive de scroll):
     1) dono 15:49: esconde botao OBS no Ao vivo (aba OBS
        Studio/RTMP do Estudio de Live e qualquer rotulado OBS);
     2) so videos curtos: esconde a aba/botao "Longos".
     Botao novo so nasce de mutacao do DOM (nunca de scroll),
     por isso esta passada roda no tick completo (mutacao/hash,
     com throttle), nao no tick de scroll. Guarda display!=='none'
     nos dois: sem ela, reescrever o style a cada passada gerava
     mutacao nova e realimentava o MutationObserver. */
  function fixButtons() {
    document.querySelectorAll('button').forEach(function (b) {
      if (b.style.display === 'none') return;
      var label = (b.textContent || '').trim();
      if (label === 'Longos' || /\bOBS\b/.test(label))
        b.style.display = 'none';
    });
  }

  function injectCreatorIllus() {
    /* dono 03:02: ilustracao azul no topo do Creator fora */
    document.querySelectorAll('.fn-illus-creator')
      .forEach(function (el) { el.remove(); });
    return;
    if (location.hash !== '#analytics') return;
    if (document.querySelector('.fn-illus-creator')) return;
    var main = document.querySelector('main');
    if (!main || !/Creator|Analytics/i.test(main.textContent || '')) return;
    var d = document.createElement('div');
    d.className = 'fn-illus fn-illus-creator';
    d.setAttribute('aria-hidden', 'true');
    d.innerHTML = '<svg viewBox="0 0 120 110">' +
      '<rect x="16" y="26" width="88" height="62" rx="14" class="fn-ill-soft"/>' +
      '<path class="fn-ill-accent" d="M52 44l24 13-24 13Z"/>' +
      '<path d="M28 100h64M38 88v12M82 88v12"/>' +
      '<circle cx="96" cy="24" r="7" class="fn-ill-accent"/></svg>';
    main.insertBefore(d, main.firstChild);
  }

  function syncTopSpin() {
    var el = document.getElementById('fn-top-spin');
    if (!el) {
      el = document.createElement('div');
      el.id = 'fn-top-spin';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-label', 'Carregando');
      /* Lucide loader-circle */
      el.innerHTML = '<svg viewBox="0 0 24 24" fill="none" ' +
        'stroke="currentColor" stroke-width="2" stroke-linecap="round" ' +
        'aria-hidden="true"><path d="M21 12a9 9 0 1 1-6.2-8.56"/></svg>';
      document.body.appendChild(el);
    }
    /* Sem spinner duplicado: skeleton visivel ja e o indicador
       de carregamento; o spin do topo so aparece carregando
       (aria-busy) SEM skeleton na tela. Skeleton escondido
       (display:none/sem caixa) nao conta. */
    var skeletonVisible = false;
    document.querySelectorAll('.scorp-skeleton-list')
      .forEach(function (s) {
        if (s.getClientRects().length &&
            getComputedStyle(s).visibility !== 'hidden')
          skeletonVisible = true;
      });
    var loading = !skeletonVisible &&
      !!document.querySelector('[aria-busy="true"]');
    el.classList.toggle('on', loading);
  }

  function fixDock() {
    /* Dono 01:17: a barra de navegacao DESCE ao rolar p/ baixo e
       volta ao rolar p/ cima (funcoes.js controla via fn-dock-hidden).
       O is-scroll-hidden/transform inline do bundle nunca sao
       removidos por ele: desfazer sempre, senao a barra some e
       nao volta (bug 01:45). FAB sem transform inline do bundle. */
    document.querySelectorAll('.scorp-mobile-dock-stack')
      .forEach(function (el) {
        if (el.classList.contains('is-scroll-hidden'))
          el.classList.remove('is-scroll-hidden');
        if (el.style.transform) el.style.removeProperty('transform');
        if (el.style.opacity) el.style.removeProperty('opacity');
      });
    /* Menu aberto encolhia a barra (dono 01:13): o bundle poe
       transform inline !important no NAV empurrando 316px; CSS nao
       vence inline. Desfaz sempre — esconder ao rolar e do stack
       (fn-dock-hidden), nunca do nav. */
    document.querySelectorAll('nav.x-mobile-bottom-nav.delta-dock')
      .forEach(function (el) {
        if (el.style.transform) el.style.removeProperty('transform');
        if (el.style.opacity) el.style.removeProperty('opacity');
      });
    document.querySelectorAll(
      '[data-testid="scorp-home-fab"],.scorp-android-fab')
      .forEach(function (el) {
        if (el.style.transform) el.style.removeProperty('transform');
        if (el.style.opacity) el.style.removeProperty('opacity');
      });
  }

  function fixPush() {
    /* Menu aberto não empurra a página: shell fica no lugar. */
    if (!document.querySelector('.x-mobile-drawer.is-open')) return;
    document.querySelectorAll('#root > div, .x-shell, .is-behind-push, .delta-subpage-push')
      .forEach(function (el) {
        if (el.style && el.style.transform &&
            /translate3d\((?!0px)/.test(el.style.transform))
          el.style.removeProperty('transform');
      });
  }

  function fixVideos() {
    /* So o redirecionamento; esconder "Longos" e do fixButtons. */
    if (location.hash === '#videos' || location.hash.indexOf('#videos/') === 0)
      location.hash = '#shorts';
  }

  function fixGuestBadges() {
    /* Deslogado (pré-visualização) não tem mensagem/notificação própria:
       badge do bundle conta dados de exemplo e contradiz a tela vazia. */
    if (!document.querySelector('.scorp-guest-web-bar')) return;
    document.querySelectorAll('.x-nav-badge').forEach(function (el) {
      if (el.style.display !== 'none') el.style.display = 'none';
    });
  }

  /* Modal: trava fundo e restaura posição exata ao fechar. */
  var savedScroll = null;
  function scrollers() {
    var list = [document.scrollingElement];
    document.querySelectorAll('main, [class*="feed"], [class*="timeline"], #root > div')
      .forEach(function (el) {
        if (el.scrollHeight > el.clientHeight + 50) list.push(el);
      });
    return list;
  }
  function modalOpen() {
    /* fatia 2 OpenUI: qualquer folha/modal/popover trava o
       fundo (sem deslocar: posicao guardada e restaurada) */
    return !!document.querySelector(
      '.scorp-options-backdrop,.x-modal-backdrop,#scorp-funcoes-modal,' +
      '.fn-ctx-backdrop:not(.fn-ctx-closing),.d1837-back,.lt-back,' +
      '.ca-sheet-wrap,.d432-fan-modal,.x-reply-sheet-backdrop,' +
      '.scorp-short-comments-sheet,.scorp-short-more-sheet,' +
      '.x-popover,.d28-tab-menu,.ca-plus-menu');
  }
  function lockScroll() {
    if (savedScroll) return;
    /* overflow:hidden no scroller principal reseta scrollY p/ 0 no
       Chromium: guarda posição e bloqueia wheel/touch (abaixo). */
    savedScroll = scrollers().map(function (el) {
      return { el: el, top: el.scrollTop, overflow: el.style.overflow };
    });
    savedScroll.forEach(function (s) {
      if (s.el !== document.scrollingElement && s.el !== document.body)
        s.el.style.overflow = 'hidden';
    });
  }
  function unlockScroll() {
    if (!savedScroll) return;
    savedScroll.forEach(function (s) {
      s.el.style.overflow = s.overflow;
      if (Math.abs(s.el.scrollTop - s.top) > 2) s.el.scrollTop = s.top;
    });
    savedScroll = null;
  }
  function guardScroll(e) {
    if (!modalOpen() && !document.getElementById('scorp-funcoes-page')) return;
    if (e.target.closest && e.target.closest(
        '#scorp-funcoes-page,#scorp-funcoes-modal,.scorp-options-panel,' +
        '.scorp-options-sheet,.x-modal,.fn-ctx-menu,.fn-ctx-backdrop,' +
        '.d1837-sheet,.lt-sheet,.ca-sheet,.ca-sheet-body,.d432-fan-modal,' +
        '.scorp-short-comments-sheet,.scorp-short-more-sheet,' +
        '.x-reply-sheet,.scorp-repost-sheet,.x-popover,.d28-tab-menu,' +
        '.ca-plus-menu,.scorp-linked-sheet,.sds-modal-surface')) return;
    e.preventDefault();
  }
  document.addEventListener('wheel', guardScroll, { passive: false });
  document.addEventListener('touchmove', guardScroll, { passive: false });
  /* Item Vídeos do bundle abre #videos (longos): intercepta o clique
     antes dele e manda para os curtos. Hash direto já cai em fixVideos. */
  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('button, a, [role="button"]');
    if (!el || el.hasAttribute('data-fn-menu')) return;
    var label = (el.getAttribute('aria-label') || el.textContent || '').trim();
    if (label === 'Vídeos' || /^vídeos$/i.test(label)) {
      e.preventDefault(); e.stopPropagation();
      location.hash = '#shorts';
    }
  }, true);

  /* Captura posição antes do bundle resetar: clique em ⋯/compartilhar. */
  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('button');
    if (!btn) return;
    var label = btn.getAttribute('aria-label') || '';
    if (/mais opções|compartilhar|repostar/i.test(label)) lockScroll();
  }, true);

  /* Tick em dois niveis. Antes, TODO scroll (captura, a cada
     frame via rAF) varria todos os <button> duas vezes
     (OBS + Longos) mais badges/skeleton/ilustracao — trabalho
     que scroll nao muda: botao/skeleton/badge so nascem de
     mutacao do DOM. Agora:
     - rapido (scroll e mutacao, coalescido em rAF): so o que o
       scroll/menu pode quebrar na hora — dock, push do drawer
       e trava/restaura do modal;
     - completo (mutacao/hash/inicial): o resto, com throttle
       de 250ms e execucao final garantida (trailing), para
       rajada de mutacoes nao virar varredura por frame nem
       perder o estado final. */
  var scheduled = false, pendingFull = false;
  var lastFull = 0, fullTimer = null;
  function runFull() {
    lastFull = Date.now();
    fixVideos(); fixGuestBadges(); fixButtons();
    syncTopSpin(); injectCreatorIllus();
  }
  function tick(full) {
    if (full) pendingFull = true;
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(function () {
      scheduled = false;
      fixDock(); fixPush();
      if (modalOpen()) lockScroll(); else unlockScroll();
      if (!pendingFull) return;
      var wait = 250 - (Date.now() - lastFull);
      if (wait <= 0) { pendingFull = false; runFull(); return; }
      if (!fullTimer) {
        fullTimer = setTimeout(function () {
          fullTimer = null;
          if (!pendingFull) return;
          pendingFull = false;
          fixDock(); fixPush();
          runFull();
        }, wait);
      }
    });
  }
  new MutationObserver(function () { tick(true); })
    .observe(document.documentElement,
      { childList: true, subtree: true, attributes: true,
        attributeFilter: ['class', 'style'] });
  window.addEventListener('hashchange', function () {
    fixVideos(); tick(true);
  });
  window.addEventListener('scroll', function () { tick(false); },
    { capture: true, passive: true });
  tick(true);
})();
