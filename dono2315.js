/* Dono 23:12-23:15 (prints iPhone Branco/Escuro): menu/modal nao
   desloca a pagina de tras; folhas de comentarios/opcoes do video
   legiveis nos dois temas; Carteira alinhada sem corte; Personalizar
   legivel e sem conteudo cortado sob o cabecalho. */
(function () {
  'use strict';
  if (window.__DONO2315__) return;
  window.__DONO2315__ = true;
  var H = 'html:not(#_):not(#_):not(#_):not(#_):not(#_):not(#_) ';
  var HL = 'html[data-theme="light"]:not(#_):not(#_):not(#_):not(#_):not(#_):not(#_) ';
  var css = document.createElement('style');
  css.textContent =
    /* 1) Trava de rolagem SEM deslocar: reserva da scrollbar sempre
       (scrollbar-gutter) + compensacao medida ao travar. */
    'html{scrollbar-gutter:stable}' +
    'body.scorp-modal-open{overflow:hidden!important;' +
    'padding-right:var(--scorp-sbw,0px)!important}' +
    /* 2) Folha de comentarios do curto: cor do tema, composer legivel */
    H + '.scorp-short-comments-sheet{background:#000!important;color:#fff!important}' +
    HL + '.scorp-short-comments-sheet{background:#fff!important;color:#0f1419!important}' +
    H + '.scorp-short-comments-sheet :is(input,textarea,[contenteditable]){' +
    'color:#fff!important;background:transparent!important}' +
    HL + '.scorp-short-comments-sheet :is(input,textarea,[contenteditable]){color:#0f1419!important}' +
    H + '.scorp-short-comments-sheet :is(input,textarea)::placeholder{color:#8b98a5!important;opacity:1!important}' +
    HL + '.scorp-short-comments-sheet :is(input,textarea)::placeholder{color:#536471!important}' +
    H + '.scorp-short-comments-sheet .scorp-pub-right-footer{background:inherit!important;' +
    'padding-bottom:calc(12px + env(safe-area-inset-bottom,0px))!important}' +
    /* controles do video nunca sobre a folha */
    H + ':is(.scorp-short-comments-sheet,.scorp-short-more-sheet){z-index:1200!important}' +
    H + ':is(.scorp-short-mini-controls,.scorp-short-controls-modal,.scorp-short-center-indicator){z-index:60!important}' +
    /* 3) Folha de opcoes do video: texto/icone na cor do tema */
    H + '.scorp-short-more-sheet{background:#000!important;color:#fff!important}' +
    HL + '.scorp-short-more-sheet{background:#fff!important;color:#0f1419!important}' +
    /* onda 2a: button/span fora daqui — color:inherit pintava o
       chip selecionado de branco sobre fundo claro (ilegivel) */
    H + '.scorp-short-more-sheet :is(.scorp-short-more-row,.scorp-short-more-row-copy,' +
    '.scorp-short-more-group-head,small){color:inherit!important}' +
    H + '.scorp-short-more-sheet small{opacity:.72!important}' +
    HL + '.scorp-short-more-sheet .scorp-short-more-pill{' +
    'background:#e7ecf0!important;color:#0f1419!important}' +
    HL + '.scorp-short-more-sheet .scorp-short-more-pill[aria-pressed="true"]{' +
    'background:#0f1419!important;color:#fff!important}' +
    /* 5) Carteira: grade sem corte, botoes padrao, respiro inferior */
    H + '.fn-wallet-page{box-sizing:border-box!important;max-width:100%!important;' +
    'overflow-x:hidden!important;padding-bottom:calc(96px + env(safe-area-inset-bottom,0px))!important}' +
    H + '.fn-wallet-stats{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:10px!important}' +
    H + '.fn-wallet-stats>div{min-width:0!important;box-sizing:border-box!important;padding:12px 10px!important}' +
    H + '.fn-wallet-stats small{display:block!important;white-space:normal!important;' +
    'overflow-wrap:anywhere!important;line-height:1.25!important;letter-spacing:.02em!important}' +
    H + '.fn-wallet-stats strong{white-space:nowrap!important}' +
    H + '.fn-wallet-quick{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:10px!important}' +
    H + '.fn-wallet-quick .fn-monet-btn{min-height:52px!important;border-radius:14px!important;' +
    'padding:8px 6px!important;font-size:14px!important;line-height:1.25!important;' +
    'display:flex!important;align-items:center!important;justify-content:center!important;text-align:center!important}' +
    H + '.fn-wallet-premium h3{white-space:normal!important;overflow-wrap:anywhere!important;line-height:1.3!important}' +
    H + '.fn-wallet-premium .fn-news-ctas{display:flex!important;flex-wrap:wrap!important;gap:10px!important}' +
    H + '.fn-wallet-premium .fn-news-ctas>*{flex:1 1 160px!important;min-height:48px!important;' +
    'display:flex!important;align-items:center!important;justify-content:center!important}' +
    /* 6) Personalizar: legivel nos dois temas, nada sob o cabecalho */
    H + '.fn-pers{padding-top:18px!important;box-sizing:border-box!important;max-width:100%!important}' +
    H + '.fn-pers .fn-pers-opt{background:#d7dbdc!important;color:#0f1419!important;' +
    'border:none!important;font-weight:700!important;min-height:48px!important}' +
    H + '.fn-pers .fn-pers-opt[aria-pressed="true"]{background:#1d9bf0!important;color:#fff!important}' +
    H + '.fn-pers :is(h3,p){color:inherit!important}' +
    H + '.fn-pers .fn-pers-swatch{flex:0 0 auto!important}';
  document.head.appendChild(css);

  /* Trava o fundo enquanto houver modal/folha/menu aberto, sem
     mudar largura/posicao do conteudo atras. */
  var SEL = '[role="dialog"],.x-modal,.lt-sheet,.d1837-sheet,.ca-sheet,' +
    '.scorp-short-comments-sheet,.scorp-short-more-sheet,' +
    '.fn-room-details,#scorp-funcoes-modal,.scorp-sheet,' +
    '.scorp-options-sheet,.scorp-repost-sheet';
  function anyOpen() {
    var els = document.querySelectorAll(SEL);
    for (var i = 0; i < els.length; i++) {
      var r = els[i].getBoundingClientRect();
      var st = getComputedStyle(els[i]);
      if (r.width > 0 && r.height > 0 && st.display !== 'none' &&
          st.visibility !== 'hidden') return true;
    }
    return false;
  }
  var locked = false;
  function syncLock() {
    var open = anyOpen();
    if (open === locked) return;
    locked = open;
    if (open) {
      var sbw = Math.max(0, window.innerWidth -
        document.documentElement.clientWidth);
      document.body.style.setProperty('--scorp-sbw', sbw + 'px');
      document.body.classList.add('scorp-modal-open');
    } else {
      document.body.classList.remove('scorp-modal-open');
      document.body.style.removeProperty('--scorp-sbw');
    }
  }
  new MutationObserver(function () {
    requestAnimationFrame(syncLock);
  }).observe(document.documentElement,
    { childList: true, subtree: true, attributes: true,
      attributeFilter: ['style', 'class', 'hidden'] });
  syncLock();
})();
