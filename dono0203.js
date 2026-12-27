/* Dono 27/12 02:03: sem botao da IA na barra (funcoes.js nao injeta
   mais) e tres temas: Cinza escuro (dim, fundo cinza escuro),
   Preto (lights-out, preto de verdade) e Branco (light).
   Camada final: superficies/modais/composer/topbar/nevoa/vidro
   acompanham o tema, vencendo as camadas que forcavam preto no dim. */
(function () {
  'use strict';
  if (window.__DONO0203__) return;
  window.__DONO0203__ = true;
  var N = ':not(#_):not(#_):not(#_):not(#_):not(#_):not(#_):not(#_):not(#_):not(#_):not(#_)';
  var G = 'html[data-theme="dim"]' + N + ' ';
  var P = 'html[data-theme="lights-out"]' + N + ' ';
  var SURF = ':is(.x-main,.x-feed-column,.x-left-nav,.x-right-rail,' +
    '.x-sticky-header:not(.scorp-profile-sticky),.x-mobile-bottom-nav,.delta-dock,' +
    '.scorp-mobile-dock-stack,.x-mobile-drawer,.scorp-subpage,' +
    '.scorp-subpage-body,.delta-settings-root,.sr-page,' +
    '.delta-set-header,.x-dm-layout,.x-dm-list-header,' +
    'article.x-post-card,' +
    '.x-post,.x-home-page,.x-profile-page,.x-m4a-profile-page)';
  var ELEV = ':is(.delta-set-card,.delta-set-group,.sr-set-section,' +
    '.x-quote-card,.scorp-link-card,.fn-emp-card,.fn-emp-org,' +
    '.fn-emp-tool,.fn-monet-card,.fn-monet-wallet>div,.fn-monet-warn,' +
    '.scorp-article-card,.fn-article-card,.x-space-embed,.lt-who-card,' +
    '.scorp-search-icon-circle,.fn-wallet-card,.scorp-premium-card)';
  var MODAL = ':is(.x-modal,.fn-modal,.x-sheet,.scorp-options-panel,' +
    '.scorp-options-sheet,.scorp-repost-sheet,.x-reply-sheet,' +
    '.x-left-more-popover,.scorp-hover-card,.fn-ctx-menu,' +
    '.scorp-short-comments-sheet,.scorp-short-more-sheet)';
  var css = document.createElement('style');
  css.textContent =
    /* ===== Cinza escuro: fundo cinza, superficie um tom acima ===== */
    'html[data-theme="dim"]{color-scheme:dark}' +
    'html[data-theme="lights-out"]{color-scheme:dark}' +
    G + 'body,' + G + '#root{background-color:#26292f!important;color:#fff!important}' +
    G + SURF + '{background-color:#26292f!important}' +
    G + ELEV + '{background-color:#2f333a!important}' +
    G + MODAL + '{background-color:#2f333a!important;color:#f5f7fa!important}' +
    G + ':is(.x-skeleton,.scorp-skeleton-post,.scorp-skeleton-line){' +
    'background-color:#2f333a!important}' +
    G + ':is(.fn-monet-field input,.x-input,.x-select,.x-search-input,' +
    '.fn-search input,.x-composer-input){background-color:#33373f!important;' +
    'color:#fff!important;border-color:rgba(255,255,255,.16)!important}' +
    G + '.x-profile-avatar-lg{border-color:#26292f!important}' +
    /* nevoa do banner dissolve ate o cinza do tema */
    G + '.x-m4a-profile-page .x-profile-banner::after{' +
    'background:linear-gradient(180deg,rgba(38,41,47,.20),transparent 34%,' +
    'transparent 52%,rgba(38,41,47,.55) 82%,#26292f 100%)!important}' +
    /* vidro desfocado no tom do cinza */
    G + ':is(.x-home-mobile-bar){' +
    'background:rgba(38,41,47,.55)!important;' +
    'backdrop-filter:blur(16px) saturate(1.5)!important;' +
    '-webkit-backdrop-filter:blur(16px) saturate(1.5)!important}' +
    'body:has(.fn-oscix-wrap){background:var(--bg)!important}' +
    /* ===== Preto: preto de verdade em tudo ===== */
    P + 'body,' + P + '#root{background-color:#000!important;color:#fff!important}' +
    P + SURF + '{background-color:#000!important}' +
    P + ELEV + '{background-color:#0d0e10!important}' +
    P + MODAL + '{background-color:#141518!important;color:#f5f7fa!important}' +
    P + ':is(.x-skeleton,.scorp-skeleton-post,.scorp-skeleton-line){' +
    'background-color:#141518!important}' +
    P + ':is(.fn-monet-field input,.x-input,.x-select,.x-search-input,' +
    '.fn-search input,.x-composer-input){background-color:#0d0e10!important;' +
    'color:#fff!important;border-color:rgba(255,255,255,.18)!important}' +
    P + '.x-profile-avatar-lg{border-color:#000!important}' +
    P + '.x-m4a-profile-page .x-profile-banner::after{' +
    'background:linear-gradient(180deg,rgba(0,0,0,.20),transparent 34%,' +
    'transparent 52%,rgba(0,0,0,.55) 82%,#000 100%)!important}' +
    P + ':is(.x-home-mobile-bar){' +
    'background:rgba(0,0,0,.55)!important;' +
    'backdrop-filter:blur(16px) saturate(1.5)!important;' +
    '-webkit-backdrop-filter:blur(16px) saturate(1.5)!important}' +
    /* regras que so existiam p/ dim valem nos dois escuros */
    P + ':is(input,textarea,select):not([type="checkbox"]):not([type="radio"])' +
    ':not([type="range"]):not([type="color"]):not([type="file"])' +
    ':not([type="hidden"]){background-color:rgba(255,255,255,.08)!important;' +
    'color:#fff!important;border:none!important;box-shadow:none!important;caret-color:#fff}' +
    P + ':is(.fn-oscix-input,.x-search-input,.fn-search input,' +
    '.fn-dm-search-input,.x-dm-textarea,.x-composer-input,' +
    '.x-composer-textarea,.x-reply-textarea){color:#fff!important;' +
    'background-color:transparent!important}' +
    'html[data-theme="lights-out"] :is(input,textarea)::placeholder{' +
    'color:rgba(255,255,255,.45)!important;opacity:1}' +
    P + ':is(.x-btn-outline,.sds-btn-outline,.delta-btn-outline,' +
    '.x-btn-inverse,.sds-btn-secondary,.fn-monet-btn){' +
    'background:#fff!important;color:#0f1419!important;border:none!important}' +
    P + '.scorp-welcome-btn-secondary{background:#fff!important;' +
    'color:#0f1419!important;border:none!important}' +
    P + '#scorp-funcoes-page :is(input,textarea,select){' +
    'background:rgba(255,255,255,.08)!important;color:#fff!important}' +
    'html[data-theme="lights-out"] input:-webkit-autofill{' +
    '-webkit-box-shadow:0 0 0 60px #000 inset!important;' +
    '-webkit-text-fill-color:#fff!important}' +
    P + '.scorp-tab-glider:not(.scorp-pill-glider){background:#1d9bf0!important}' +
    /* seletor de tema: opcao ativa legivel nos tres */
    'html' + N + ' .scorp-theme-seg-btn.active{' +
    'background:#1d9bf0!important;color:#fff!important}';
  css.textContent +=
    /* ===== Amigos (dono 27/12 02:05) ===== */
    '.fn-amigos-list{display:flex;flex-direction:column}' +
    '.fn-amigos-empty{display:flex;flex-direction:column;align-items:center;' +
    'gap:6px;padding:64px 24px;text-align:center;color:var(--text-secondary)}' +
    '.fn-amigos-empty strong{font-size:20px;color:var(--text-primary)}' +
    '.fn-friend-post{padding:14px 16px;border-bottom:1px solid var(--border);' +
    'cursor:pointer;background:transparent}' +
    '.fn-friend-head{display:flex;gap:10px;align-items:center}' +
    '.fn-friend-avatar{padding:0;border:none;background:none;cursor:pointer;' +
    'flex:0 0 40px}' +
    '.fn-friend-avatar img{border-radius:50%;object-fit:cover;display:block}' +
    '.fn-friend-who{display:flex;flex-direction:column;min-width:0}' +
    '.fn-friend-who strong{color:var(--text-primary);font-size:15px;' +
    'white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.fn-friend-who span{color:var(--text-secondary);font-size:13px}' +
    '.fn-friend-text{margin:8px 0 0 50px;color:var(--text-primary);' +
    'font-size:15px;line-height:1.45;white-space:pre-wrap;overflow-wrap:anywhere}' +
    '.fn-friend-media{margin:10px 0 0 50px;display:flex;flex-direction:column;gap:8px}' +
    '.fn-friend-media img,.fn-friend-media video{width:100%;max-height:420px;' +
    'object-fit:cover;border-radius:16px;display:block}' +
    '.fn-friend-actions{display:flex;gap:4px;margin:8px 0 0 42px}' +
    '.fn-friend-act{display:inline-flex;align-items:center;gap:5px;min-height:38px;' +
    'padding:0 10px;border:none;background:none;cursor:pointer;' +
    'color:var(--text-secondary);font-size:13px;border-radius:999px}' +
    '.fn-friend-act.is-on{color:#f91880}' +
    '.fn-friend-act[data-friend-act="repost"].is-on{color:#00ba7c}' +
    '@media (max-width:480px){.fn-friend-text,.fn-friend-media{margin-left:0}' +
    '.fn-friend-actions{margin-left:-8px}}';

  /* ===== Superficies consistentes + Configuracoes alinhada
     (dono 27/12 13:23: cores desencontradas no Cinza escuro,
     menu num tom e fundo em outro, Configuracoes cortada) =====
     Escala unica por tema: fundo -> elevado (menu, cartoes,
     secoes) -> modal. Menu lateral elevado, scrim leve (o fundo
     atras nao vira outro tema). */
  var L = 'html[data-theme="light"]' + N + ' ';
  css.textContent +=
    'html[data-theme="dim"]' + N + N + ' .x-mobile-drawer{background-color:#2f333a!important}' +
    'html[data-theme="lights-out"]' + N + N + ' .x-mobile-drawer{background-color:#0d0e10!important}' +
    'html[data-theme="light"]' + N + N + ' .x-mobile-drawer{background-color:#fff!important}' +
    'html' + N + ' .x-mobile-drawer-scrim{' +
    'background:rgba(0,0,0,.18)!important}' +
    L + '.x-mobile-drawer-scrim{background:rgba(15,20,25,.25)!important}' +
    /* Branco: mesma escala (fundo branco, elevado cinza leve) */
    L + 'body,' + L + '#root{background-color:#fff!important;color:#0f1419!important}' +
    L + SURF + '{background-color:#fff!important}' +
    L + ELEV + '{background-color:#f7f9fa!important}' +
    L + MODAL + '{background-color:#fff!important;color:#0f1419!important}' +
    /* secao de Configuracoes: cartao arredondado, grupo sem
       segundo fundo por cima do cartao */
    'html' + N + ' .sr-set-section{border-radius:16px!important;' +
    'overflow:hidden!important;margin:14px 0!important}' +
    'html' + N + ' .sr-set-section .delta-set-group{' +
    'background:transparent!important}' +
    'html' + N + ' .delta-set-section-label{padding:14px 16px 4px!important;' +
    'margin:0!important}' +
    /* linhas: icone alinhado ao titulo, titulo/subtitulo inteiros,
       valor e seta no lugar, nada cortado nem sobreposto */
    'html' + N + ' .delta-set-row{display:flex!important;' +
    'align-items:flex-start!important;gap:14px!important;' +
    'width:100%!important;min-height:64px!important;' +
    'padding:12px 16px!important;text-align:left!important;' +
    'box-sizing:border-box!important}' +
    'html' + N + ' .delta-set-row-icon{flex:0 0 32px!important;' +
    'width:32px!important;height:32px!important;margin-top:1px!important;' +
    'display:flex!important;align-items:center!important;' +
    'justify-content:center!important}' +
    'html' + N + ' .delta-set-row-body{flex:1 1 auto!important;' +
    'min-width:0!important;display:flex!important;' +
    'flex-direction:column!important;gap:2px!important}' +
    'html' + N + ' .delta-set-row-title{display:block!important;' +
    'line-height:1.3!important;white-space:normal!important;' +
    'overflow:visible!important}' +
    'html' + N + ' .delta-set-row-sub{display:block!important;' +
    'line-height:1.35!important;white-space:normal!important;' +
    'overflow:visible!important}' +
    'html' + N + ' .delta-set-row-pill{flex:0 0 auto!important;' +
    'align-self:center!important;white-space:nowrap!important;' +
    'margin-left:auto!important}' +
    'html' + N + ' .delta-set-row>svg{flex:0 0 auto!important;' +
    'align-self:center!important}' +
    /* cartao do perfil em Configuracoes: nome inteiro, sem corte */
    'html' + N + ' .delta-set-profile-card{display:flex!important;' +
    'align-items:center!important;gap:12px!important;width:100%!important;' +
    'padding:12px 16px!important;box-sizing:border-box!important}' +
    'html' + N + ' .delta-set-profile-info{flex:1 1 auto!important;' +
    'min-width:0!important;display:flex!important;' +
    'flex-direction:column!important;gap:2px!important}' +
    'html' + N + ' .delta-set-profile-info strong{display:flex!important;' +
    'align-items:center!important;gap:5px!important;line-height:1.3!important;' +
    'white-space:normal!important;overflow:visible!important}' +
    'html' + N + ' .delta-set-header-text{background:transparent!important}' +
    'html' + N + ' .delta-set-profile-info span{line-height:1.35!important;' +
    'white-space:normal!important;overflow:visible!important}';
  document.head.appendChild(css);
  /* Troca imediata dos tres temas: clique aplica na hora (o bundle
     as vezes so aplicava no reload). */
  document.addEventListener('click', function (e) {
    var b = e.target.closest &&
      e.target.closest('[data-theme-choice],[data-theme-option]');
    if (!b) return;
    var v = b.getAttribute('data-theme-choice') ||
      b.getAttribute('data-theme-option');
    if (v !== 'light' && v !== 'dim' && v !== 'lights-out') return;
    try {
      localStorage.setItem('scorp_theme_boot', v);
      localStorage.setItem('scorp_theme_choice', '1');
    } catch (err) {}
    document.documentElement.setAttribute('data-theme', v);
  }, true);
})();
