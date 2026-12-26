/* Dono 13:01-13:04: voltar das Configuracoes sem fundo preto,
   botoes Carteira/baixo padronizados, categoria perfil legivel
   com contorno/linha de antes. Design revertido mantido. */
(function () {
  'use strict';
  if (window.__DONO1301__) return;
  window.__DONO1301__ = true;
  var H = 'html:not(#_):not(#_):not(#_):not(#_):not(#_):not(#_) ';
  var css = document.createElement('style');
  css.textContent =
    /* categoria do perfil: contorno/linha embaixo de antes,
       texto legivel nos dois temas (nada tudo preto) */
    H + '.x-m4a-profile-tabs{border-bottom:1px solid rgba(127,127,127,.35)!important;' +
    'background:transparent!important}' +
    H + '.x-m4a-profile-tabs .x-tab.scorp-profile-tab{' +
    'color:#8b98a5!important;opacity:1!important;background:transparent!important}' +
    'html[data-theme="light"] ' + H + '.x-m4a-profile-tabs .x-tab.scorp-profile-tab{color:#536471!important}' +
    H + '.x-m4a-profile-tabs .x-tab.scorp-profile-tab.active{color:#fff!important}' +
    'html[data-theme="light"] ' + H + '.x-m4a-profile-tabs .x-tab.scorp-profile-tab.active{color:#0f1419!important}' +
    H + '.x-m4a-profile-tabs .x-tab.scorp-profile-tab.active::after{' +
    'content:""!important;position:absolute!important;left:10px!important;right:10px!important;' +
    'bottom:0!important;height:3.5px!important;border-radius:99px!important;background:#1d9bf0!important}' +
    /* Carteira: botoes padronizados, cinza leve/azul, sem exagero */
    H + '.fn-wallet-page .fn-wallet-sacar{min-height:52px!important;border-radius:999px!important;' +
    'font-size:16px!important;font-weight:800!important;background:#1d9bf0!important;color:#fff!important;border:none!important}' +
    H + '.fn-wallet-quick{display:grid!important;grid-template-columns:repeat(3,1fr)!important;gap:10px!important}' +
    H + '.fn-wallet-quick .fn-monet-btn{min-height:52px!important;border-radius:14px!important;' +
    'background:#d7dbdc!important;color:#0f1419!important;border:none!important;' +
    'font-size:14px!important;font-weight:700!important;line-height:1.25!important;' +
    'padding:8px 6px!important;display:flex!important;align-items:center!important;justify-content:center!important;text-align:center!important}' +
    'html[data-theme="light"] ' + H + '.fn-wallet-quick .fn-monet-btn{background:#cfd6da!important}' +
    H + '.fn-wallet-page .fn-monet-btn{min-height:48px!important;border-radius:999px!important;' +
    'font-weight:700!important;border:none!important}' +
    H + '.fn-wallet-page .fn-monet-btn.fn-gray-btn{background:#d7dbdc!important;color:#0f1419!important}' +
    'html[data-theme="light"] ' + H + '.fn-wallet-page .fn-monet-btn.fn-gray-btn{background:#cfd6da!important}' +
    H + '.fn-wallet-page .fn-monet-primary{background:#1d9bf0!important;color:#fff!important}' +
    H + '.fn-wallet-page .fn-news-ctas .x-btn{min-height:48px!important;border-radius:999px!important;font-weight:700!important}' +
    /* botoes de baixo: barra padronizada, cor do tema, linha em cima */
    H + ':is(.x-mobile-bottom-nav,.delta-dock){border-top:1px solid rgba(127,127,127,.28)!important;' +
    'background:#000!important}' +
    'html[data-theme="light"] ' + H + ':is(.x-mobile-bottom-nav,.delta-dock){background:#fff!important}' +
    H + ':is(.x-mobile-bottom-nav,.delta-dock) button{min-height:52px!important;' +
    'border-radius:0!important;background:transparent!important;color:inherit!important}' +
    H + ':is(.x-mobile-bottom-nav,.delta-dock) button svg{width:24px!important;height:24px!important}' +
    /* fundo clonado das Configuracoes nunca fica por cima */
    '#fn-settings-bg{pointer-events:none!important}' +
    /* topbar Feed/Politica/Noticias/Esportes desliza com dedo ate
       o + (abas nao encolhem pra caber; transborda e rola) */
    H + '.x-home-tabs-row{display:flex!important;flex-wrap:nowrap!important;' +
    'overflow-x:auto!important;overflow-y:hidden!important;scrollbar-width:none!important;' +
    '-webkit-overflow-scrolling:touch!important;touch-action:pan-x pan-y!important;' +
    'overscroll-behavior-x:contain!important;scroll-behavior:smooth!important}' +
    H + '.x-home-tabs-row::-webkit-scrollbar{display:none!important}' +
    H + '.x-home-tabs-row .x-tab{flex:0 0 auto!important;width:auto!important;' +
    'min-width:0!important;white-space:nowrap!important;touch-action:pan-x pan-y!important}' +
    H + '.x-home-tabs-row .lt-more{flex:0 0 52px!important;width:52px!important;' +
    'min-width:52px!important;touch-action:pan-x pan-y!important}' +
    /* composer DM: icones mesmo tamanho/estilo, sem figurinha canto */
    '.ca-dm-sticker{display:none!important}' +
    H + ':is(.x-dm-input-bar,.fn-room-composer) :is(.ca-round,.ca-clip,.ca-sticker-btn){' +
    'width:40px!important;height:40px!important;flex:0 0 40px!important;' +
    'display:flex!important;align-items:center!important;justify-content:center!important}' +
    H + ':is(.x-dm-input-bar,.fn-room-composer) :is(.ca-round,.ca-clip,.ca-sticker-btn) svg{' +
    'width:24px!important;height:24px!important}';
  document.head.appendChild(css);

  /* Voltar (botao voltar/gesto) saindo das Configuracoes: o clone
     de fundo + backdrop ficavam e a tela voltava toda preta.
     Limpa tudo que e das Configuracoes quando a rota sai dela. */
  function cleanSettingsLeftovers() {
    if (/^#settings(\/|$)/.test(location.hash || '')) return;
    if (document.getElementById('fn-settings-modal')) return;
    var bg = document.getElementById('fn-settings-bg');
    if (bg) bg.remove();
    var back = document.getElementById('fn-settings-backdrop');
    if (back) back.remove();
    document.querySelectorAll('.fn-settings-sheet').forEach(function (el) {
      el.classList.remove('fn-settings-sheet', 'fn-closing');
      el.style.removeProperty('transform');
    });
    document.querySelectorAll('.x-shell.fn-settings-open').forEach(function (el) {
      el.classList.remove('fn-settings-open');
    });
    document.body.style.removeProperty('background');
    document.documentElement.style.removeProperty('background');
  }
  window.addEventListener('hashchange', function () {
    setTimeout(cleanSettingsLeftovers, 60);
    setTimeout(cleanSettingsLeftovers, 400);
  });
  window.addEventListener('popstate', function () {
    setTimeout(cleanSettingsLeftovers, 60);
    setTimeout(cleanSettingsLeftovers, 400);
  });
  setInterval(cleanSettingsLeftovers, 1200);
  cleanSettingsLeftovers();

  /* Deslizar pra atualizar o feed: bolinha visivel em cima,
     cor certa nos dois temas, sem travar a rolagem normal. */
  var ptrCss = document.createElement('style');
  ptrCss.textContent =
    '#d1301-ptr{position:fixed;left:50%;top:calc(64px + env(safe-area-inset-top));' +
    'z-index:1500;width:38px;height:38px;border-radius:50%;' +
    'display:flex;align-items:center;justify-content:center;' +
    'background:#2b2b2e;color:#fff;box-shadow:0 8px 28px rgba(0,0,0,.45);' +
    'transform:translate(-50%,-70px);opacity:0;visibility:hidden;pointer-events:none;' +
    'transition:transform .25s cubic-bezier(.2,.8,.3,1),opacity .2s}' +
    'html[data-theme="light"] #d1301-ptr{background:#fff;color:#0f1419;' +
    'box-shadow:0 8px 28px rgba(0,0,0,.22)}' +
    '#d1301-ptr svg{width:20px;height:20px}' +
    '#d1301-ptr.spin svg{animation:d1301spin .7s linear infinite}' +
    '@keyframes d1301spin{to{transform:rotate(360deg)}}';
  document.head.appendChild(ptrCss);
  var ptr = document.createElement('div');
  ptr.id = 'd1301-ptr';
  ptr.setAttribute('aria-hidden', 'true');
  ptr.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
    'stroke-width="2.4" stroke-linecap="round"><path d="M21 12a9 9 0 1 1-2.64-6.36"/>' +
    '<path d="M21 3v6h-6"/></svg>';
  document.body.appendChild(ptr);
  var ptrY = null, ptrX = null, ptrDy = 0, ptrBusy = false;
  function ptrShow(dy) {
    var p = Math.min(dy / 80, 1);
    ptr.style.visibility = 'visible';
    ptr.style.opacity = String(p);
    ptr.style.transform = 'translate(-50%,' + (-70 + p * 78) + 'px)';
    ptr.querySelector('svg').style.transform =
      'rotate(' + (p * 270) + 'deg)';
  }
  function ptrHide() {
    ptr.classList.remove('spin');
    ptr.style.opacity = '0';
    ptr.style.visibility = 'hidden';
    ptr.style.transform = 'translate(-50%,-70px)';
    ptr.querySelector('svg').style.transform = '';
  }
  /* Cancela o gesto sem atualizar: zera o estado e esconde a
     bolinha. Nao mexe em ptrBusy (atualizacao ja disparada). */
  function ptrCancel() {
    ptrY = null; ptrX = null; ptrDy = 0;
    if (!ptrBusy) ptrHide();
  }
  document.addEventListener('touchstart', function (e) {
    /* multitoque nao e pull-to-refresh */
    if (e.touches.length !== 1) { ptrCancel(); return; }
    if (ptrBusy || !/^#(home)?$/.test(location.hash || '#home')) {
      ptrY = null; ptrX = null; return;
    }
    var sc = document.scrollingElement;
    if (sc && sc.scrollTop > 2) { ptrY = null; ptrX = null; return; }
    if (e.target.closest &&
        e.target.closest('.x-home-tabs-row,.x-m4a-profile-tabs,' +
          'button,a,input,textarea,.fn-ctx-backdrop')) {
      ptrY = null; ptrX = null; return;
    }
    ptrY = e.touches[0].clientY;
    ptrX = e.touches[0].clientX; ptrDy = 0;
  }, { passive: true });
  document.addEventListener('touchmove', function (e) {
    if (ptrY === null || ptrBusy) return;
    /* segundo dedo no meio do gesto: cancela */
    if (e.touches.length !== 1) { ptrCancel(); return; }
    ptrDy = e.touches[0].clientY - ptrY;
    var dx = e.touches[0].clientX - ptrX;
    /* gesto predominantemente horizontal (abas/carrossel):
       cancela de vez, nao dispara ao soltar */
    if (Math.abs(dx) > 24 && Math.abs(dx) > Math.abs(ptrDy)) {
      ptrCancel(); return;
    }
    if (ptrDy > 8) ptrShow(ptrDy);
    else if (ptrDy <= 0) ptrHide();
  }, { passive: true });
  document.addEventListener('touchend', function (e) {
    if (ptrY === null) return;
    /* ainda ha dedo na tela: nao e o fim do gesto */
    if (e.touches && e.touches.length > 0) { ptrCancel(); return; }
    var dy = ptrDy; ptrY = null; ptrX = null; ptrDy = 0;
    if (dy < 80 || ptrBusy) { ptrHide(); return; }
    ptrBusy = true;
    ptr.classList.add('spin');
    ptr.style.opacity = '1';
    ptr.style.transform = 'translate(-50%,8px)';
    /* Mantido location.reload(): neste arquivo nao ha caminho
       provado de refresh de estado do feed (nenhuma API/evento
       do bundle exposto aqui); trocar sem prova arrisca gesto
       que gira e nao atualiza. Revisar se o bundle expuser um. */
    setTimeout(function () { location.reload(); }, 650);
  }, { passive: true });
  /* Sistema interrompeu o toque (ligacao, gesto do SO, etc.):
     sem isto a bolinha ficava visivel e o estado preso. */
  document.addEventListener('touchcancel', function () {
    ptrCancel();
  }, { passive: true });
})();

/* Dono 13:09: clicar no perfil/nome/foto do topo da conversa abre
   os Detalhes (onde fica o Tema). Antes so o (i) abria. */
(function () {
  'use strict';
  var st = document.createElement('style');
  st.textContent =
    '.x-dm-chat-header .x-avatar,.x-dm-chat-user-name,' +
    '.x-dm-chat-user-handle{cursor:pointer}';
  document.head.appendChild(st);
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    if (t.closest('button,a,input,textarea')) return;
    var hit = t.closest('.x-dm-chat-header .x-avatar,' +
      '.x-dm-chat-user-name,.x-dm-chat-user-handle,' +
      '.x-dm-thread-intro .x-avatar');
    if (!hit) return;
    var btn = document.querySelector('[data-fn-dm-details]');
    if (btn) { e.preventDefault(); btn.click(); }
  }, true);
})();
