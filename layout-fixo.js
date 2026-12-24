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
    if (location.hash === '#videos' || location.hash.indexOf('#videos/') === 0) {
      location.hash = '#shorts';
      return;
    }
    document.querySelectorAll('button').forEach(function (b) {
      if (b.textContent.trim() === 'Longos') b.style.display = 'none';
    });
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
    return !!document.querySelector(
      '.scorp-options-backdrop,.x-modal-backdrop,#scorp-funcoes-modal');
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
        '.scorp-options-sheet,.x-modal')) return;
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

  var scheduled = false;
  function tick() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(function () {
      scheduled = false;
      fixDock(); fixPush(); fixVideos(); fixGuestBadges();
      if (modalOpen()) lockScroll(); else unlockScroll();
    });
  }
  new MutationObserver(tick).observe(document.documentElement,
    { childList: true, subtree: true, attributes: true,
      attributeFilter: ['class', 'style'] });
  window.addEventListener('hashchange', function () { fixVideos(); tick(); });
  window.addEventListener('scroll', tick, true);
  tick();
})();
