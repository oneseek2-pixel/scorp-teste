/* Dono 13:38 (autorizado): faxina + prints.
   Premium sobreposto, perfil cortado, pagina preta, Notificacoes
   sobreposto, Escolher IA texto invisivel, paginas antigas fora.
   Causa: camadas antigas de CSS brigando (botao cinza claro com
   texto branco) e folha/pagina antiga viva atras do modal.
   Esta e a camada final: cor de botao legivel nos 2 temas,
   folha alta colada embaixo com fundo escurecido leve, pagina
   antiga REMOVIDA do DOM (nao escondida), exemplos do Premium
   fora, backdrop orfao (pagina preta) removido. */
(function () {
  'use strict';
  if (window.__DONO1338__) return;
  window.__DONO1338__ = true;
  var H = 'html:not(#_):not(#_):not(#_):not(#_):not(#_):not(#_):not(#_):not(#_) ';
  var D = 'html[data-theme="dim"]:not(#_):not(#_):not(#_):not(#_):not(#_):not(#_) ';
  var L = 'html[data-theme="light"]:not(#_):not(#_):not(#_):not(#_):not(#_):not(#_) ';
  var BTN = ':is(.x-btn-outline,.x-btn-secondary,.delta-btn-outline,' +
    '.sds-btn-outline,.fn-gray-btn)';
  var css = document.createElement('style');
  css.textContent =
    /* ===== botao secundario: legivel nos 2 temas, sempre =====
       (Escolher IA / Silenciar todas: cinza claro + texto branco) */
    D + BTN + '{background:rgba(255,255,255,.14)!important;' +
    'background-color:rgba(255,255,255,.14)!important;color:#fff!important;' +
    'border:none!important}' +
    L + BTN + '{background:#e7e9ea!important;background-color:#e7e9ea!important;' +
    'color:#0f1419!important;border:none!important}' +
    H + BTN + ' :is(strong,small,span){color:inherit!important}' +
    /* qualquer botao de folha/modal que nao e primario/switch */
    D + ':is(.x-modal,.fn-modal,[data-testid="settings-root"],.delta-settings-root,' +
    '#fn-settings-modal) button:not(.x-btn-primary):not([role="switch"])' +
    ':not([aria-label="Fechar"]){color:#fff!important}' +
    L + ':is(.x-modal,.fn-modal,[data-testid="settings-root"],.delta-settings-root,' +
    '#fn-settings-modal) button:not(.x-btn-primary):not([role="switch"])' +
    ':not([aria-label="Fechar"]){color:#0f1419!important}' +

    /* ===== folha (Configuracoes/Premium/modal): alta, colada
       embaixo, uma cor so (tema), cabecalho igual ao corpo ===== */
    H + ':is(#fn-settings-modal,[data-testid="settings-root"],.delta-settings-root){' +
    'height:min(92dvh,100%)!important;max-height:92dvh!important}' +
    D + ':is(#fn-settings-modal,[data-testid="settings-root"],.delta-settings-root,' +
    '.delta-set-header,.fn-set-head){background:#000!important;color:#fff!important}' +
    L + ':is(#fn-settings-modal,[data-testid="settings-root"],.delta-settings-root,' +
    '.delta-set-header,.fn-set-head){background:#fff!important;color:#0f1419!important}' +
    H + ':is(.x-modal,.fn-modal){max-height:92dvh!important}' +
    D + ':is(.x-modal,.fn-modal){background:#000!important;color:#fff!important}' +
    L + ':is(.x-modal,.fn-modal){background:#fff!important;color:#0f1419!important}' +
    H + ':is(.x-modal-header,.fn-modal-header,.delta-set-header){' +
    'background:inherit!important;color:inherit!important}' +
    /* fundo atras: escurecido leve, nunca pagina antiga aparecendo */
    H + ':is(#fn-settings-bg,.x-modal-backdrop,.fn-modal-backdrop,' +
    '.scorp-options-backdrop){background:rgba(0,0,0,.55)!important;' +
    'backdrop-filter:none!important;-webkit-backdrop-filter:none!important}' +

    /* ===== perfil: Seguindo/Seguidores e categorias sem corte ===== */
    H + ':is(.x-m4a-profile-tabs,.x-profile-tabs){overflow-x:auto!important;' +
    'overflow-y:visible!important;line-height:1.35!important}' +
    H + ':is([class*="profile-stats"],[class*="profile-follow"]){' +
    'overflow:visible!important;line-height:1.4!important;min-height:24px!important}' +
    H + 'main :is(h1,h2){line-height:1.25!important}';
  document.head.appendChild(css);

  /* ===== faxina DOM: pagina/folha antiga sai, nao fica atras ===== */
  function purge() {
    /* trocou de pagina: modal de Configuracoes nao fica por cima
       (so quando a rota anterior era Configuracoes: sem corrida
       com a abertura) */
    var curHash = location.hash || '';
    if (/^#settings(\/|$)/.test(lastHash) &&
        !/^#settings(\/|$)/.test(curHash)) {
      var sm = document.getElementById('fn-settings-modal');
      if (sm) {
        var closeBtn = sm.querySelector(
          '[aria-label="Fechar"],[data-close],.fn-set-close');
        if (closeBtn) closeBtn.click(); else sm.remove();
      }
      var sb = document.getElementById('fn-settings-bg');
      if (sb && !document.getElementById('fn-settings-modal')) sb.remove();
    }
    var deep = document.querySelector(
      '[data-testid="settings-root"], .delta-settings-root');
    var modal = document.getElementById('fn-settings-modal');
    if (deep && modal && /^#settings\//.test(location.hash || '')) {
      /* opcao profunda aberta: lista do modal atras e o que
         aparecia cortado no topo do print. Remove de vez;
         voltar recria pelo hash #settings. */
      modal.remove();
      var bg = document.getElementById('fn-settings-bg');
      if (bg) bg.remove();
    }
    /* lista antiga do bundle (com busca) nunca coexiste */
    document.querySelectorAll(
      '[data-testid="settings-root"], .delta-settings-root')
      .forEach(function (r) {
        if (r.querySelector('.delta-set-search-wrap') &&
            document.getElementById('fn-settings-modal')) r.remove();
      });
    /* Premium: exemplos/carrossel do topo fora (regra do dono) */
    document.querySelectorAll('.fn-prem *').forEach(function (el) {
      if (el.children.length === 0 &&
          /Seu perfil com selo azul/.test(el.textContent || '')) {
        var sec = el.closest('section,div');
        for (var i = 0; i < 4 && sec; i++) {
          if (/Selo azul/.test(sec.textContent || '') &&
              /Monetiza/.test(sec.textContent || '') &&
              sec.querySelectorAll('img,svg').length >= 1 &&
              sec.getBoundingClientRect().height > 200) {
            sec.remove(); break;
          }
          sec = sec.parentElement;
        }
      }
    });
    /* pagina preta: backdrop orfao tela cheia sem dialogo dentro */
    document.querySelectorAll('body > div, body > section').forEach(
      function (el) {
        var r = el.getBoundingClientRect();
        if (r.width < innerWidth * 0.9 || r.height < innerHeight * 0.9) return;
        var cs = getComputedStyle(el);
        if (cs.position !== 'fixed') return;
        if ((el.textContent || '').trim().length > 0) return;
        if (el.querySelector('button,input,[role="dialog"]')) return;
        if (/^#settings|^#premium/.test(location.hash || '')) return;
        el.remove();
      });
  }
  var lastHash = location.hash || '';
  window.addEventListener('hashchange', function () {
    setTimeout(function () { lastHash = location.hash || ''; }, 400);
  });
  var t = null;
  function schedule() {
    clearTimeout(t);
    t = setTimeout(purge, 120);
  }
  window.addEventListener('hashchange', schedule);
  document.addEventListener('click', schedule, true);
  setInterval(purge, 2000);
  schedule();
})();
