/* Dono 18:37 (super mudanca): tirar as abas/opcoes de feed da
   topbar da home, aumentar a logo e, ao pressionar a logo, abrir
   modal com as opcoes de feed que sairam da topbar (trocar de
   feed/aba + adicionar abas), sem perder funcao. Camada final.
   A fileira de abas continua no DOM (oculta) porque e ela que
   guarda o estado/filtro da leva-topbar; o modal clica nos
   botoes reais dela. Nada de redesenho: modal na cor do tema,
   folha colada embaixo, desliza com o dedo, fundo so escurecido
   de leve. */
(function () {
  'use strict';
  if (window.__DONO1837__) return;
  window.__DONO1837__ = true;

  var H = 'html:not(#_):not(#_):not(#_):not(#_):not(#_):not(#_)' +
    ':not(#_):not(#_) ';
  var css = document.createElement('style');
  css.id = 'dono1837-css';
  css.textContent =
    /* abas fora da topbar (funcao mora no modal da logo) */
    H + '.x-home-tabs-row{display:none!important}' +
    /* topbar limpa: logo maior e protagonista, sem espremer
       avatar (esquerda) nem sino (direita) */
    H + '.x-home-mobile-bar{height:58px!important;' +
    'min-height:58px!important}' +
    H + '.x-home-brand-btn{width:64px!important;' +
    'height:58px!important;min-width:64px!important;' +
    'display:inline-flex!important;align-items:center!important;' +
    'justify-content:center!important;background:none!important;' +
    'border:none!important;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
    H + '.x-home-brand-btn .scorp-pure-logo-svg,' +
    H + '.x-home-brand-btn svg{height:40px!important;' +
    'width:31px!important;display:block!important}' +
    'html:not(#_):not(#_) .x-home-brand-btn:active svg{' +
    'transform:scale(.94)}' +
    'html:not(#_):not(#_) .x-home-brand-btn svg{' +
    'transition:transform .16s ease}' +
    /* PC: logo da nav esquerda maior tambem */
    '@media (min-width:681px){' +
    'html:not(#_):not(#_) .x-brand-btn{width:64px!important;' +
    'height:64px!important}' +
    'html:not(#_):not(#_) .x-brand-wordmark .scorp-pure-logo-svg,' +
    'html:not(#_):not(#_) .x-brand-btn svg{height:46px!important;' +
    'width:auto!important}' +
    'html:not(#_):not(#_) .x-home-page .x-sticky-header{' +
    'border-bottom:none!important}}' +
    /* spinner do pull-to-refresh acompanha a topbar nova */
    ':root{--fn-topbar-h:58px}' +
    H + '.delta-new-posts-pill-wrap,' +
    H + '.scorp-new-posts-top-wrap{' +
    'top:calc(66px + env(safe-area-inset-top,0px))!important}' +
    '@media (min-width:681px){' +
    H + '.delta-new-posts-pill-wrap,' +
    H + '.scorp-new-posts-top-wrap{top:12px!important}}' +
    H + '#d1301-ptr{top:calc(66px + ' +
    'env(safe-area-inset-top,0px))!important}' +
    /* ---- modal da logo (mesmo desenho dos modais atuais) ---- */
    '.d1837-back{position:fixed;inset:0;z-index:1450;' +
    'background:rgba(0,0,0,.28);display:flex;align-items:flex-end;' +
    'justify-content:center}' +
    '.d1837-sheet{width:min(560px,100vw);max-height:86dvh;' +
    'overflow:auto;background:var(--bg,#000);color:inherit;' +
    'border-top:1px solid rgba(127,127,127,.4);' +
    'border-radius:22px 22px 0 0;' +
    'padding:10px 18px calc(18px + env(safe-area-inset-bottom,0px));' +
    'box-shadow:0 -12px 44px rgba(0,0,0,.35);box-sizing:border-box;' +
    'animation:d1837-up .3s cubic-bezier(.2,.8,.3,1);touch-action:pan-y}' +
    'html[data-theme="light"] .d1837-sheet{background:#fff;color:#111}' +
    '@keyframes d1837-up{from{transform:translateY(46px);opacity:.4}' +
    'to{transform:none;opacity:1}}' +
    '.d1837-grab{width:44px;height:5px;border-radius:99px;' +
    'background:rgba(127,127,127,.85);margin:2px auto 12px;' +
    'cursor:grab;touch-action:none;padding:6px 0;background-clip:content-box}' +
    '.d1837-sheet h2{font-size:19px;margin:2px 0 4px;font-weight:800}' +
    '.d1837-sheet p{opacity:.7;line-height:1.45;margin:0 0 10px;' +
    'font-size:14px}' +
    '.d1837-opt{display:flex;align-items:center;gap:12px;width:100%;' +
    'min-height:52px;padding:12px 4px;background:none;border:none;' +
    'color:inherit;font:inherit;font-size:16px;font-weight:600;' +
    'text-align:left;cursor:pointer;box-sizing:border-box;' +
    'border-bottom:1px solid rgba(127,127,127,.16);' +
    '-webkit-tap-highlight-color:transparent}' +
    '.d1837-opt:last-of-type{border-bottom:none}' +
    '.d1837-opt .d1837-check{margin-left:auto;width:26px;height:26px;' +
    'border-radius:50%;border:2px solid rgba(127,127,127,.5);' +
    'display:flex;align-items:center;justify-content:center;' +
    'color:#fff;font-size:14px;flex:0 0 26px}' +
    '.d1837-opt.on .d1837-check{background:#1d9bf0;' +
    'border-color:#1d9bf0}' +
    '.d1837-opt .d1837-plus{margin-left:auto;opacity:.75;' +
    'font-size:20px;line-height:1}' +
    '@media (prefers-reduced-motion:reduce){.d1837-sheet' +
    '{animation:none}}';
  document.head.appendChild(css);

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g,
      function (c) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;',
          '"': '&quot;' }[c];
      });
  }
  function onHome() {
    var h = location.hash || '#home';
    return h === '#home' || h === '#' || h === '' ||
      !!document.querySelector('.x-home-tabs-row');
  }
  function closeModal() {
    /* fatia 2 OpenUI: saida suave 200ms (no nosso, seguro) */
    document.querySelectorAll('.d1837-back').forEach(function (el) {
      if (el.classList.contains('ou-closing')) return;
      el.classList.add('ou-closing');
      el.style.pointerEvents = 'none';
      setTimeout(function () { el.remove(); }, 200);
    });
  }

  function openLogoModal() {
    closeModal();
    var row = document.querySelector('.x-home-tabs-row');
    var tabs = row
      ? Array.prototype.slice.call(
          row.querySelectorAll('[data-lt-cat]'))
      : [];
    var back = document.createElement('div');
    back.className = 'd1837-back';
    var opts = tabs.map(function (b) {
      var on = b.classList.contains('lt-on') ||
        b.classList.contains('active');
      return '<button type="button" class="d1837-opt' +
        (on ? ' on' : '') + '" data-d1837-cat="' +
        esc(b.getAttribute('data-lt-cat')) + '">' +
        esc((b.textContent || '').trim()) +
        '<span class="d1837-check">' + (on ? '✓' : '') +
        '</span></button>';
    }).join('');
    back.innerHTML =
      '<div class="d1837-sheet" role="dialog" aria-modal="true" ' +
      'aria-label="Timelines"><div class="d1837-grab"></div>' +
      '<h2>Timelines</h2><p>Fixe tópicos e escolha o que aparece na página inicial.</p>' + opts +
      '<button type="button" class="d1837-opt" data-d1837-add>' +
      'Adicionar abas<span class="d1837-plus">+</span></button>' +
      '<button type="button" class="d1837-opt" data-d1837-top>' +
      'Voltar ao topo</button></div>';
    back.addEventListener('click', function (e) {
      if (e.target === back) { closeModal(); return; }
      var cat = e.target.closest('[data-d1837-cat]');
      if (cat) {
        var id = cat.getAttribute('data-d1837-cat');
        var real = row && row.querySelector(
          '[data-lt-cat="' + id + '"]');
        closeModal();
        if (real) real.click();
        return;
      }
      if (e.target.closest('[data-d1837-add]')) {
        var more = row && row.querySelector('.lt-more');
        closeModal();
        if (more) more.click();
        return;
      }
      if (e.target.closest('[data-d1837-top]')) {
        closeModal();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        var sc = document.querySelector('main.x-main');
        if (sc) sc.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
    /* deslizar para baixo fecha, seguindo o dedo */
    var sheet = back.querySelector('.d1837-sheet');
    var grab = back.querySelector('.d1837-grab');
    var startY = null, dy = 0;
    grab.addEventListener('pointerdown', function (e) {
      startY = e.clientY; dy = 0;
      grab.setPointerCapture(e.pointerId);
    });
    grab.addEventListener('pointermove', function (e) {
      if (startY == null) return;
      dy = Math.max(0, e.clientY - startY);
      sheet.style.transform = 'translateY(' + dy + 'px)';
    });
    function endDrag() {
      if (startY == null) return;
      startY = null;
      if (dy > 90) { closeModal(); return; }
      sheet.style.transition = 'transform .22s ease';
      sheet.style.transform = '';
      setTimeout(function () { sheet.style.transition = ''; }, 240);
    }
    grab.addEventListener('pointerup', endDrag);
    grab.addEventListener('pointercancel', endDrag);
    document.body.appendChild(back);
    var first = back.querySelector('.d1837-opt.on') ||
      back.querySelector('.d1837-opt');
    if (first) first.focus({ preventScroll: true });
  }

  /* pressionar a logo abre o modal (mobile e PC, na home);
     fora da home a logo segue navegando como antes */
  document.addEventListener('click', function (e) {
    var brand = e.target.closest &&
      e.target.closest('.x-home-brand-btn,.x-brand-btn');
    if (!brand) return;
    if (!document.querySelector('.x-home-tabs-row')) return;
    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();
    openLogoModal();
  }, true);
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    closeModal();
    /* modal "Adicionar as abas" tambem fecha com Esc */
    document.querySelectorAll('.lt-back').forEach(function (el) {
      if (el.classList.contains('ou-closing')) return;
      el.classList.add('ou-closing');
      el.style.pointerEvents = 'none';
      setTimeout(function () { el.remove(); }, 200);
    });
  }, true);

  /* rotulo acessivel da logo acompanha a funcao nova */
  function labelBrand() {
    /* estado vazio de categoria: fica onde a leva-topbar espera
       (dentro do header); mover fazia ela criar copia sem parar.
       So remove duplicado se algum sobrar. */
    var empties = document.querySelectorAll('.lt-cat-empty');
    for (var i = 1; i < empties.length; i++) empties[i].remove();
    document.querySelectorAll(
      '.x-home-brand-btn,.x-brand-btn').forEach(function (b) {
        if (b.getAttribute('data-d1837')) return;
        b.setAttribute('data-d1837', '1');
        b.setAttribute('aria-label', 'Scorp · Escolher feed');
        b.setAttribute('title', 'Scorp · Escolher feed');
        b.setAttribute('aria-haspopup', 'dialog');
      });
  }
  var obs = new MutationObserver(function () { labelBrand(); });
  function start() {
    labelBrand();
    if (document.body) {
      obs.observe(document.body,
        { childList: true, subtree: true });
    }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else start();
  setInterval(labelBrand, 3000);
})();
