/* Confete dourado na logo (ordem do Italo 2026-12-28 02:51):
   ao abrir o site, confetes dourados caindo/se mexendo ao redor
   da logo por 6 segundos, depois somem e volta ao normal.
   So na abertura: roda uma vez por carregamento da pagina, nao
   repete ao navegar (se a logo some da tela, encerra; voltar
   pra home nao recria). Logo principal da abertura, uma so sem
   duplicar: visitante ve as boas-vindas primeiro, entao a logo
   grande dela (#scorp-cadastro .cad-logo); logado (sem boas-
   vindas) e a topbar do celular (.x-home-brand-btn) ou a nav
   do PC (.x-brand-btn), a que estiver visivel.
   Leve: 34 pecas CSS transform/opacity, sem canvas, container
   fixo pointer-events:none (logo continua clicavel, nada cobre
   botao nem bloqueia toque, zero deslocamento de layout).
   prefers-reduced-motion: nao cria nada. Camada final. */
(function () {
  'use strict';
  if (window.__SCORP_CONFETE_LOGO__) return;
  window.__SCORP_CONFETE_LOGO__ = true;
  if (window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var DURATION = 6000;
  var COLORS = ['#e2b719', '#f5d76e', '#c99612', '#ffe9a8', '#d4a017'];
  var started = false;
  var box = null;
  var logoEl = null;
  var timers = [];

  var css = document.createElement('style');
  css.id = 'confete-logo-css';
  css.textContent =
    '.confete-logo{position:fixed;z-index:2147483200;width:190px;height:132px;' +
    'pointer-events:none;overflow:visible;opacity:1;' +
    'transition:opacity .55s ease}' +
    '.confete-logo.confete-logo-out{opacity:0}' +
    '.confete-logo i{position:absolute;top:-8px;display:block;' +
    'pointer-events:none;opacity:0;will-change:transform,opacity;' +
    'animation-name:confete-logo-fall;animation-timing-function:linear;' +
    'animation-iteration-count:2;animation-fill-mode:forwards}' +
    '@keyframes confete-logo-fall{' +
    '0%{transform:translate3d(0,-10px,0) rotate(0deg);opacity:0}' +
    '8%{opacity:1}' +
    '45%{transform:translate3d(var(--sway),58px,0) ' +
    'rotate(calc(var(--spin) * .55));opacity:1}' +
    '88%{opacity:1}' +
    '100%{transform:translate3d(calc(var(--sway) * -0.6),128px,0) ' +
    'rotate(var(--spin));opacity:0}}' +
    '@media (prefers-reduced-motion:reduce){.confete-logo{display:none}}';
  document.head.appendChild(css);

  function visibleLogo() {
    var sels = ['#scorp-cadastro .cad-welcome-logo .cad-logo',
      '.x-home-brand-btn', '.x-brand-btn'];
    for (var s = 0; s < sels.length; s++) {
      var els = document.querySelectorAll(sels[s]);
      for (var i = 0; i < els.length; i++) {
        var r = els[i].getBoundingClientRect();
        if (r.width < 8 || r.height < 8) continue;
        if (r.bottom < 0 || r.top > window.innerHeight) continue;
        var cs = window.getComputedStyle(els[i]);
        if (cs.display === 'none' || cs.visibility === 'hidden') continue;
        return els[i];
      }
    }
    return null;
  }

  function place() {
    if (!box || !logoEl) return false;
    var r = logoEl.getBoundingClientRect();
    if (r.width < 8 || r.height < 8 || r.bottom < 0) return false;
    var cx = r.left + r.width / 2;
    var left = Math.max(0, Math.min(cx - 95, window.innerWidth - 190));
    box.style.left = left + 'px';
    box.style.top = Math.max(0, r.top + r.height / 2 - 66) + 'px';
    return true;
  }

  function cleanup() {
    timers.forEach(clearTimeout);
    timers = [];
    window.removeEventListener('resize', place);
    if (box && box.parentNode) box.parentNode.removeChild(box);
    box = null;
  }

  function start(el) {
    started = true;
    logoEl = el;
    box = document.createElement('div');
    box.className = 'confete-logo';
    box.setAttribute('aria-hidden', 'true');
    box.setAttribute('data-confete-logo', '1');
    for (var i = 0; i < 34; i++) {
      var p = document.createElement('i');
      var w = 4 + (i * 7) % 5;              /* 4-8px */
      var ribbon = i % 3 === 0;
      p.style.left = ((i * 37) % 182) + 'px';
      p.style.width = w + 'px';
      p.style.height = (ribbon ? w * 2 : w) + 'px';
      p.style.background = COLORS[i % COLORS.length];
      p.style.borderRadius = i % 4 === 1 ? '50%' : '1.5px';
      p.style.setProperty('--sway', (((i * 53) % 41) - 20) + 'px');
      p.style.setProperty('--spin', (240 + (i * 97) % 420) + 'deg');
      p.style.animationDuration = (2.1 + ((i * 29) % 12) / 10) + 's';
      p.style.animationDelay = (((i * 41) % 15) / 10) + 's';
      box.appendChild(p);
    }
    document.body.appendChild(box);
    place();
    window.addEventListener('resize', place);
    /* se navegar e a logo sumir da tela, encerra (nao volta) */
    var watch = setInterval(function () {
      if (!box) { clearInterval(watch); return; }
      if (!logoEl.isConnected || !place()) { clearInterval(watch); cleanup(); }
    }, 300);
    timers.push(setTimeout(function () {
      if (box) box.classList.add('confete-logo-out');
    }, DURATION - 550));
    timers.push(setTimeout(function () {
      clearInterval(watch);
      cleanup();
    }, DURATION));
  }

  /* espera a logo da abertura aparecer (bundle renderiza depois);
     teto de 10s — depois disso nao e mais "abertura" */
  var waited = 0;
  var poll = setInterval(function () {
    if (started) { clearInterval(poll); return; }
    var el = visibleLogo();
    if (el) { clearInterval(poll); start(el); return; }
    waited += 60;
    if (waited >= 10000) clearInterval(poll);
  }, 60);
})();
