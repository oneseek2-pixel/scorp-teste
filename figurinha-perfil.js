/* Dono 28/12 04:25: "sera adicionada uma figurinha ao perfil
   sera a logo do app sera estrela ou filiacao a perfils".
   Interpretacao: opcao nova no proprio perfil p/ escolher uma
   figurinha discreta junto do nome (sem cobrir foto nem selo):
   logo do app (Scorp), estrela, ou filiacao a outro perfil
   (mini avatar + @). Escolhe/troca/remove na folha propria,
   persiste no servidor (POST /api/profile/sticker, API v33),
   aparece p/ visitante no perfil e pequenininha ao lado do
   nome no feed/DM. Nao mexe em selo/avatar/tag existentes. */
(function () {
  'use strict';
  if (window.__FIGURINHA_PERFIL__) return;
  window.__FIGURINHA_PERFIL__ = true;

  var H = 'html' + ':not(#_)'.repeat(16) + ' ';
  var css = document.createElement('style');
  css.textContent =
    H + '.fp-sticker{display:inline-flex!important;' +
    'align-items:center!important;gap:5px!important;' +
    'flex:0 0 auto!important;line-height:0!important}' +
    H + '.fp-sticker img{width:20px!important;height:20px!important;' +
    'border-radius:50%!important;object-fit:cover!important;' +
    'display:block!important}' +
    H + '.fp-sticker .fp-aff{font-size:12.5px!important;' +
    'font-weight:600!important;color:#829aab!important;' +
    'line-height:1.2!important;white-space:nowrap!important}' +
    H + '.fp-sticker svg{width:19px!important;height:19px!important;' +
    'display:block!important}' +
    H + '.fp-mini{display:inline-flex!important;' +
    'align-items:center!important;margin-left:4px!important;' +
    'vertical-align:-3px!important;line-height:0!important}' +
    H + '.fp-mini img{width:15px!important;height:15px!important;' +
    'border-radius:50%!important;object-fit:cover!important}' +
    H + '.fp-mini svg{width:14px!important;height:14px!important}' +
    /* dono 28/12 04:29 (print @italoo): TODOS os perfis com
       avatar no meio; acoes EMBAIXO centradas, sem sobrepor a
       foto; Editar perfil/Adicionar afiliados = design Seguir */
    H + '.fp-center-profile .x-profile-top-bar{' +
    'flex-direction:column!important;align-items:center!important;' +
    'justify-content:flex-start!important;gap:12px!important}' +
    H + '.fp-center-profile .x-m4a-profile-avatar-btn{' +
    'position:static!important;transform:none!important;' +
    'margin:0 auto!important}' +
    /* dono 04:34: botoes mais embaixo, abaixo de nome/@/bio/tag.
       Pagina vira coluna flex e o top-bar some como caixa
       (display:contents) p/ avatar/detalhes/acoes reordenarem */
    H + '.fp-center-profile{display:flex!important;' +
    'flex-direction:column!important}' +
    H + '.fp-center-profile .x-profile-top-bar{' +
    'display:contents!important}' +
    H + '.fp-center-profile .x-m4a-profile-avatar-btn{' +
    'order:1!important}' +
    H + '.fp-center-profile .x-profile-details{order:2!important;' +
    'width:100%!important;box-sizing:border-box!important}' +
    /* fechamento 28/12 B: Editar+Afiliados UMA fileira lado a
       lado abaixo nome/@/bio/tag, estrela Amigos proximos na
       mesma fileira sem quebrar (390px: nowrap + encolhe
       padding/fonte, texto inteiro sem truncar) */
    H + '.fp-center-profile .x-m4a-profile-actions{order:3!important;' +
    'display:flex!important;gap:8px!important;' +
    'justify-content:center!important;width:100%!important;' +
    'box-sizing:border-box!important;' +
    'padding:14px 16px 4px!important;' +
    'flex-wrap:nowrap!important}' +
    H + '.fp-center-profile .x-m4a-profile-actions > *{' +
    'flex:0 1 auto!important;min-width:0!important}' +
    H + '.fp-center-profile .x-m4a-profile-actions' +
    ' .x-m4a-profile-circle-btn{flex:0 0 40px!important;' +
    'width:40px!important;height:40px!important}' +
    '@media (max-width:767px){' +
    H + '.fp-center-profile .x-m4a-profile-actions .x-btn,' +
    H + '.fp-aff-btn{padding:0 14px!important;' +
    'font-size:14.5px!important}}' +
    /* fechamento 28/12 C: placeholder conta inexistente no
       meio (era bolota vazia a esquerda) */
    H + '.fp-center-profile .x-m4a-profile-avatar-empty{' +
    'order:1!important;align-self:center!important;' +
    'margin:-46px auto 0!important;position:relative!important;' +
    'z-index:2!important;display:flex!important;' +
    'align-items:center!important;justify-content:center!important}' +
    H + '.fp-center-profile .x-m4a-profile-tabs{order:4!important}' +
    H + '.fp-center-profile .scorp-swipe-panel{order:5!important}' +
    H + '.fp-center-profile .x-profile-details{' +
    'align-items:center!important;text-align:center!important}' +
    H + '.fp-center-profile .x-m4a-profile-actions .x-btn,' +
    H + '.fp-aff-btn{min-height:44px!important;height:44px!important;' +
    'padding:0 20px!important;border-radius:999px!important;' +
    'font-size:15px!important;font-weight:800!important;' +
    'background:var(--ou-secondary,#d7dbdc)!important;' +
    'color:var(--ou-secondary-text,#0f1419)!important;' +
    'border:none!important;cursor:pointer!important;' +
    'font-family:inherit!important;display:inline-flex!important;' +
    'align-items:center!important;justify-content:center!important;' +
    'white-space:nowrap!important}' +
    H + '.fp-hide-dots{display:none!important}' +
    /* dono 04:55: Ingressou so nos detalhes do perfil */
    H + '.fp-hide-joined{display:none!important}' +
    /* dono 05:07: ao descer o perfil, avatar fica na barra
       no meio e o nome anima indo para o lado */
    '.fp-sticky-profile{position:fixed;top:0;left:0;right:0;' +
    'z-index:940;display:flex;align-items:center;' +
    'justify-content:center;gap:10px;' +
    'padding:calc(env(safe-area-inset-top,0px) + 8px) 16px 8px;' +
    'background:color-mix(in srgb,var(--ou-bg) 72%,transparent);' +
    'backdrop-filter:blur(12px) saturate(1.3);' +
    '-webkit-backdrop-filter:blur(12px) saturate(1.3);' +
    'opacity:0;pointer-events:none;transform:translateY(-8px);' +
    'transition:opacity .22s ease,transform .22s ease}' +
    '.fp-sticky-profile.on{opacity:1;transform:none}' +
    '.fp-sticky-profile img{width:36px;height:36px;' +
    'object-fit:cover;border-radius:50%}' +
    '.fp-sticky-profile.fp-gold img{border-radius:28%}' +
    '.fp-sticky-profile strong{font-size:16px;font-weight:800;' +
    'color:var(--ou-text);transform:translateX(-14px);' +
    'opacity:0;transition:transform .28s ease,opacity .28s ease;' +
    'white-space:nowrap;overflow:hidden;text-overflow:ellipsis;' +
    'max-width:55vw}' +
    '.fp-sticky-profile.on strong{transform:translateX(0);opacity:1}' +
    '@media (prefers-reduced-motion:reduce){' +
    '.fp-sticky-profile,.fp-sticky-profile strong{' +
    'transition:none!important}}' +
    /* dono 05:05: sem linha azul em Comunidades e em todas
       as abas; padrao de referencia (OpenUI, sem copiar):
       pilula de fundo suave no ativo + texto forte, apagado
       nos outros, respiro, sem indicador sublinhado */
    H + ':is(.x-tabs,.x-m4a-profile-tabs,.x-profile-tabs,' +
    '[role="tablist"]){border-bottom:none!important}' +
    H + '.scorp-tab-glider{display:none!important}' +
    H + ':is(.x-tab,[role="tab"]).active::after,' +
    H + ':is(.x-tab,[role="tab"])[aria-selected="true"]::after{' +
    'display:none!important;content:none!important}' +
    H + ':is(.x-tab,[role="tab"]){border-radius:999px!important;' +
    'border:none!important}' +
    H + ':is(.x-tab.active,[role="tab"][aria-selected="true"]){' +
    'background:color-mix(in srgb,var(--ou-chip) 78%,' +
    'transparent)!important;color:var(--ou-text)!important;' +
    'font-weight:800!important}' +
    /* dono 05:04: linhas fora da DM/grupo/canal inteira */
    H + ':is(.scorp-dm-pill,.x-dm-input-pill,.scorp-dm-pill-actions,' +
    '.scorp-dm-intro-profile-pill,.x-dm-thread-intro,' +
    '.scorp-dm-outgoing-request-note,.scorp-dm-request-hint-pill,' +
    '.x-dm-request-banner,.x-dm-confirm-strip,.x-dm-composer-wrap,' +
    '.x-dm-composer-icon-btn,.ca-plus-menu,.ca-gif-item,' +
    '.fn-room-bubble,.x-dm-bubble){border:none!important;' +
    'box-shadow:none!important}' +
    /* dono 04:59: barra de escrever da pesquisa descolada
       do topo, com safe-area e respiro */
    H + ':is(.scorp-lv-search-shell,.scorp-lv-search-expanded,' +
    '){' +
    'margin-top:calc(env(safe-area-inset-top,0px) + 14px)!important}' +
    H + '.x-explore-header-bar{padding-top:calc(' +
    'env(safe-area-inset-top,0px) + 14px)!important;' +
    'padding-bottom:12px!important;height:auto!important;' +
    'box-sizing:border-box!important}' +
    H + '.x-search-box{margin-top:0!important}' +
    H + '.fn-search-host{padding-top:0!important;' +
    'padding-bottom:0!important;height:auto!important;' +
    'min-height:0!important;box-sizing:border-box!important}' +
    H + ':is(.scorp-search-page,.x-explore-page,' +
    '[data-testid="scorp-search-page"]) ' +
    '.x-search-input-wrap{' +
    'margin-top:0!important;' +
    'min-height:48px!important}' +
    /* dono 04:58: um modal por vez no app inteiro */
    H + '.fp-modal-suppressed{display:none!important}' +
    H + '.fp-modal-parent{background:transparent!important;' +
    'border:none!important;box-shadow:none!important}' +
    H + '.fp-modal-parent > *:not(.fp-modal-keep):not(:has(.fp-modal-keep)){' +
    'display:none!important}' +
    /* dono 04:55 print conexoes: glider desalinhado/comprido
       fora; indicador centrado proporcional a aba, branco
       nos escuros e preto no Branco; abas equilibradas */
    H + '.scorp-connections-page .scorp-tab-glider,' +
    H + '.x-tabs .scorp-tab-glider{display:none!important}' +
    H + '.scorp-connections-page .x-tabs{display:flex!important;' +
    'width:100%!important}' +
    H + '.scorp-connections-page .x-tab{flex:1 1 0!important;' +
    'position:relative!important;text-align:center!important;' +
    'justify-content:center!important}' +
    H + '.scorp-connections-page .x-tab.active::after{' +
    'content:""!important;position:absolute!important;' +
    'left:50%!important;transform:translateX(-50%)!important;' +
    'bottom:0!important;width:min(56%,72px)!important;' +
    'height:3.5px!important;border-radius:99px!important;' +
    'background:#fff!important}' +
    'html[data-theme="light"]' + ':not(#_)'.repeat(16) + ' ' +
    '.scorp-connections-page .x-tab.active::after{' +
    'background:#0f1419!important}' +
    H + '.scorp-connections-page :is(.x-user-row,' +
    '.scorp-connection-row,.x-list-item){' +
    'border-bottom:none!important}' +
    /* dono 04:55: botoes azuis viram brancos; tema Branco,
       pretos. Links/hashtags e coracao Premium intactos. */
    H + ':is(.x-btn-primary,.ou-btn-primary,.fn-blue-btn,' +
    '.sds-btn-primary,.scorp-welcome-btn-primary,' +
    '.scorp-welcome-signup-btn,.scorp-guest-signup-btn,' +
    '.cad-btn:not(.cad-btn2),.fn-monet-primary,' +
    '.d432-fan-row button.primary,.fn-cta-follow,' +
    '.scorp-android-fab,.scorp-home-fab,' +
    '[data-testid="scorp-home-fab"],#fn-fab,' +
    '.x-dm-send-btn.is-ready,.scorp-dm-send-btn.is-ready,' +
    '.x-post-cta,.delta-btn-solid,.fp-row button.primary,' +
    '.fn-visitor-gate-actions button:not(.alt),' +
    '.ou-chip.is-on,.ou-chip[aria-pressed="true"],' +
    '.scorp-short-more-pill.is-active,.scorp-theme-seg-btn.active,' +
    '.fn-emp-toggle button.is-active,' +
    '.fn-room-seg button:is(.is-active,.active),' +
    '.ca-tab:is(.is-active,.active),' +
    '.scorp-mini-switch.on,.ca-switch.on,' +
    '[role="switch"][aria-checked="true"]):not(:disabled){' +
    'background:#fff!important;background-color:#fff!important;' +
    'transition:none!important;' +
    'color:#0f1419!important;-webkit-text-fill-color:#0f1419!important}' +
    'html[data-theme="light"]' + ':not(#_)'.repeat(16) + ' ' +
    ':is(.x-btn-primary,.ou-btn-primary,.fn-blue-btn,' +
    '.sds-btn-primary,.scorp-welcome-btn-primary,' +
    '.scorp-welcome-signup-btn,.scorp-guest-signup-btn,' +
    '.cad-btn:not(.cad-btn2),.fn-monet-primary,' +
    '.d432-fan-row button.primary,.fn-cta-follow,' +
    '.scorp-android-fab,.scorp-home-fab,' +
    '[data-testid="scorp-home-fab"],#fn-fab,' +
    '.x-dm-send-btn.is-ready,.scorp-dm-send-btn.is-ready,' +
    '.x-post-cta,.delta-btn-solid,.fp-row button.primary,' +
    '.fn-visitor-gate-actions button:not(.alt),' +
    '.ou-chip.is-on,.ou-chip[aria-pressed="true"],' +
    '.scorp-short-more-pill.is-active,.scorp-theme-seg-btn.active,' +
    '.fn-emp-toggle button.is-active,' +
    '.fn-room-seg button:is(.is-active,.active),' +
    '.ca-tab:is(.is-active,.active),' +
    '.scorp-mini-switch.on,.ca-switch.on,' +
    '[role="switch"][aria-checked="true"]):not(:disabled){' +
    'background:#0f1419!important;background-color:#0f1419!important;' +
    'transition:none!important;' +
    'color:#fff!important;-webkit-text-fill-color:#fff!important}' +
    /* fechamento 28/12 A: primario DESABILITADO neutro coerente
       (era azul-claro rgb142,205,248); chip do tema + texto
       apagado nos 3 temas, sem azul */
    H + ':is(.x-btn-primary,.ou-btn-primary,.fn-blue-btn,' +
    '.x-post-cta,.delta-btn-solid,.fn-monet-primary,' +
    '.fp-row button.primary):disabled{' +
    'background:var(--ou-chip)!important;' +
    'background-color:var(--ou-chip)!important;' +
    'color:var(--ou-muted)!important;' +
    '-webkit-text-fill-color:var(--ou-muted)!important;' +
    'border:none!important;opacity:1!important;cursor:default!important}' +
    /* fechamento 28/12 A/B: Seguir e acoes do perfil proprio
       (Editar/Afiliados, mesmo design) branco nos escuros,
       preto texto branco no Branco (era cinza-claro
       rgb215,219,220 nos 3 temas). Seguindo = chip neutro. */
    'html' + ':not(#_)'.repeat(28) + ' ' +
    ':is(.x-btn-inverse,.scorp-follow-morph,.lt-who-card button,' +
    '.fp-center-profile .x-m4a-profile-actions .x-btn,' +
    '.fp-aff-btn):not(.fp-following):not(.x-btn-following){' +
    'background:#fff!important;background-color:#fff!important;' +
    'color:#0f1419!important;-webkit-text-fill-color:#0f1419!important;' +
    'border:none!important}' +
    'html[data-theme="light"]' + ':not(#_)'.repeat(28) + ' ' +
    ':is(.x-btn-inverse,.scorp-follow-morph,.lt-who-card button,' +
    '.fp-center-profile .x-m4a-profile-actions .x-btn,' +
    '.fp-aff-btn):not(.fp-following):not(.x-btn-following){' +
    'background:#0f1419!important;background-color:#0f1419!important;' +
    'color:#fff!important;-webkit-text-fill-color:#fff!important;' +
    'border:none!important}' +
    'html' + ':not(#_)'.repeat(28) + ' ' +
    ':is(.x-btn-inverse,.scorp-follow-morph,.lt-who-card button,' +
    '.fp-center-profile .x-m4a-profile-actions .x-btn,' +
    '.fp-aff-btn):is(.fp-following,.x-btn-following){' +
    'background:var(--ou-chip)!important;' +
    'background-color:var(--ou-chip)!important;' +
    'color:var(--ou-text)!important;' +
    '-webkit-text-fill-color:var(--ou-text)!important;' +
    'border:none!important}' +
    /* dono 04:35 prints: cabecalho limpo, uma fileira so */
    H + '.fp-center-profile .fn-profile-cta{display:none!important}' +
    H + '.fp-center-profile .scorp-mutuals{order:8!important;' +
    'margin-top:10px!important}' +
    H + '.fp-center-profile .scorp-mutuals-text{' +
    'text-decoration:none!important;border:none!important}' +
    H + '.fp-center-profile .x-m4a-profile-avatar-btn{' +
    'margin-top:-46px!important;z-index:2!important}' +
    H + '.fp-center-profile .x-profile-details{' +
    'padding-top:10px!important;gap:2px!important}' +
    H + '.fp-center-profile .x-m4a-profile-tabs{' +
    'width:100%!important;box-sizing:border-box!important;' +
    'justify-content:space-around!important}' +
    H + '.fp-on-profile .scorp-android-fab,' +
    H + '.fp-on-profile .scorp-home-fab,' +
    H + '.fp-on-profile [data-testid="scorp-home-fab"],' +
    H + '.fp-on-profile #fn-fab,' +
    H + '.fp-on-profile .scorp-fab-speed-dial,' +
    H + '.fp-on-profile .scorp-fab-speed-menu{' +
    'display:none!important}' +
    /* dono 04:42: encaixe agradavel do perfil no meio */
    H + '.fp-center-profile .x-m4a-profile-handle *{' +
    'border:none!important;box-shadow:none!important}' +
    H + '.fp-center-profile .x-m4a-profile-bio{' +
    'max-width:92%!important;text-align:center!important;' +
    'margin-left:auto!important;margin-right:auto!important}' +
    H + '.fp-center-profile .x-profile-meta-row{' +
    'justify-content:center!important;text-align:center!important;' +
    'max-width:94%!important;margin-left:auto!important;' +
    'margin-right:auto!important}' +
    H + '.fp-center-profile .x-profile-stats{' +
    'justify-content:center!important;gap:56px!important;' +
    'width:100%!important}' +
    H + '.fp-center-profile .x-profile-stat-btn{' +
    'align-items:center!important;text-align:center!important;' +
    'min-width:92px!important}' +
    H + '.fp-center-profile .scorp-mutuals{order:3!important}' +
    H + '.fp-center-profile .x-m4a-profile-actions{' +
    'order:4!important}' +
    H + '.fp-center-profile .x-m4a-profile-tabs{' +
    'order:5!important}' +
    H + '.fp-center-profile .scorp-swipe-panel{' +
    'order:6!important}' +
    H + '.fp-btn{order:3!important;display:inline-flex!important;' +
    'align-items:center!important;gap:6px!important;' +
    'margin-top:8px!important;padding:5px 12px!important;' +
    'border-radius:999px!important;cursor:pointer!important;' +
    'border:none!important;' +
    'background:transparent!important;color:inherit!important;' +
    'font-size:12.5px!important;font-weight:600!important;' +
    'font-family:inherit!important;min-height:32px!important}' +
    /* folha de escolha: superficie do tema, um modal so */
    H + '.fp-back{position:fixed!important;inset:0!important;' +
    'z-index:1790!important;background:rgba(0,0,0,.35)!important}' +
    H + '.fp-sheet{position:fixed!important;left:10px!important;' +
    'right:10px!important;bottom:10px!important;z-index:1791!important;' +
    'max-width:480px!important;margin:0 auto!important;' +
    'background:var(--ou-surface,#2f333a)!important;' +
    'color:var(--ou-text,#fff)!important;' +
    'border:1px solid var(--ou-border,rgba(255,255,255,.12))!important;' +
    'border-radius:20px!important;padding:18px!important;' +
    'box-sizing:border-box!important}' +
    H + '.fp-sheet h3{margin:0 0 4px!important;font-size:18px!important}' +
    H + '.fp-sheet p{margin:0 0 14px!important;opacity:.7!important;' +
    'font-size:13.5px!important;line-height:1.45!important}' +
    H + '.fp-opts{display:flex!important;flex-direction:column!important;' +
    'gap:8px!important;margin-bottom:12px!important}' +
    H + '.fp-opt{display:flex!important;align-items:center!important;' +
    'gap:12px!important;padding:12px!important;cursor:pointer!important;' +
    'border-radius:14px!important;text-align:left!important;' +
    'border:1px solid var(--ou-border,rgba(255,255,255,.12))!important;' +
    'background:transparent!important;color:inherit!important;' +
    'font-family:inherit!important;font-size:15px!important;' +
    'font-weight:600!important;min-height:52px!important}' +
    H + '.fp-opt.on{border-color:#1d9bf0!important;' +
    'box-shadow:inset 0 0 0 1px #1d9bf0!important}' +
    H + '.fp-opt img{width:28px!important;height:28px!important;' +
    'border-radius:50%!important;object-fit:cover!important}' +
    H + '.fp-opt svg{width:26px!important;height:26px!important}' +
    H + '.fp-opt small{display:block!important;opacity:.65!important;' +
    'font-weight:500!important;font-size:12.5px!important}' +
    H + '.fp-sheet input{width:100%!important;box-sizing:border-box!important;' +
    'border:1px solid var(--ou-border,rgba(255,255,255,.15))!important;' +
    'background:transparent!important;color:inherit!important;' +
    'border-radius:12px!important;padding:12px!important;' +
    'font-size:15px!important;outline:none!important;' +
    'margin-bottom:12px!important;font-family:inherit!important}' +
    H + '.fp-row{display:flex!important;gap:10px!important}' +
    H + '.fp-row button{flex:1!important;border:none!important;' +
    'border-radius:999px!important;padding:13px!important;' +
    'cursor:pointer!important;font-family:inherit!important;' +
    'font-weight:700!important;font-size:14.5px!important;' +
    'background:var(--ou-chip,rgba(255,255,255,.1))!important;' +
    'color:inherit!important;min-height:48px!important}' +
    H + '.fp-row button.primary{background:#1d9bf0!important;' +
    'color:#fff!important}' +
    H + '.fp-err{color:#f4212e!important;opacity:1!important}';
  document.head.appendChild(css);

  var STAR = '<svg viewBox="0 0 24 24" fill="#e2b719" ' +
    'aria-hidden="true"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.3l-6.1 3.3 1.4-6.8L2.2 9.1l6.9-.8z"/></svg>';
  var LOGO = './assets/scorpe_avatar.svg';

  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;',
        '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function stateUsers() {
    try {
      var st = JSON.parse(localStorage.getItem(
        'x_complete_app_state_v1') || 'null');
      return (st && st.users) || [];
    } catch (e) { return []; }
  }
  function userByHandle(h) {
    h = String(h || '').toLowerCase();
    return stateUsers().find(function (u) {
      return String(u.username || '').toLowerCase() === h;
    }) || null;
  }
  /* fechamento 28/12 D: ultima figurinha salva/tirada nesta
     sessao manda sobre estado local velho (sync do bundle
     pode regravar x_complete_app_state sem ela e a folha
     reaberta vinha sem Tirar) */
  var lastSticker = undefined;
  function stickerOf(h) {
    if (lastSticker !== undefined &&
        String(h || '').toLowerCase() === myHandle())
      return lastSticker;
    var u = userByHandle(h);
    var st = u && u.profileSticker;
    if (!st || !st.type) return null;
    if (st.type === 'affiliate' && !st.handle) return null;
    return st;
  }
  function myHandle() {
    try {
      var s = JSON.parse(localStorage.getItem(
        'scorp_session_snapshot_v1') || 'null');
      if (s && s.user && s.user.username)
        return String(s.user.username).toLowerCase();
      var st = JSON.parse(localStorage.getItem(
        'x_complete_app_state_v1') || 'null');
      var me = st && (st.users || []).find(function (u) {
        return String(u.id) === String(st.currentUserId);
      });
      return me ? String(me.username).toLowerCase() : '';
    } catch (e) { return ''; }
  }
  function stickerHtml(st, mini) {
    if (!st) return '';
    var cls = mini ? 'fp-mini' : 'fp-sticker';
    if (st.type === 'logo')
      return '<span class="' + cls + '" title="Figurinha Scorp">' +
        '<img alt="" src="' + LOGO + '"></span>';
    if (st.type === 'star')
      return '<span class="' + cls + '" title="Estrela">' +
        STAR + '</span>';
    if (st.type === 'affiliate') {
      var aff = userByHandle(st.handle);
      var av = aff && aff.avatar ? aff.avatar
        : './assets/default_avatar.svg';
      return '<span class="' + cls + '" title="Filiado a @' +
        esc(st.handle) + '"><img alt="" src="' + esc(av) + '">' +
        (mini ? '' : '<span class="fp-aff">@' +
          esc(st.handle) + '</span>') + '</span>';
    }
    return '';
  }

  /* ---------- perfil: figurinha junto do nome + botao dono -- */
  function enhanceProfile() {
    var page = document.querySelector('.x-m4a-profile-page');
    if (!page) return;
    var pm = /^#profile\/([\w.]+)/.exec(location.hash || '');
    var hel = page.querySelector('.x-m4a-profile-handle');
    var hm = hel && String(hel.textContent || '')
      .match(/@([A-Za-z0-9_.]+)/);
    var h = (pm ? pm[1] : (hm ? hm[1] : '')).toLowerCase();
    if (!h) return;
    var row = page.querySelector('.x-m4a-profile-name-row');
    var st = stickerOf(h);
    var cur = row && row.querySelector('.fp-sticker');
    var sig = st ? st.type + ':' + (st.handle || '') : '';
    if (row && (!cur || cur.dataset.fpSig !== sig)) {
      if (cur) cur.remove();
      if (st) {
        var tmp = document.createElement('span');
        tmp.innerHTML = stickerHtml(st, false);
        var node = tmp.firstChild;
        node.dataset.fpSig = sig;
        row.appendChild(node);
      }
    }
    /* todos os perfis: avatar no meio (04:29) */
    page.classList.add('fp-center-profile');
    page.querySelectorAll('.x-profile-meta-item,' +
      '.x-profile-meta-row > *').forEach(function (el) {
        if (/^\s*Ingressou em/.test(el.textContent || ''))
          el.classList.add('fp-hide-joined');
      });
    var own = h === myHandle() || Array.prototype.some.call(
      page.querySelectorAll('.x-m4a-profile-actions button'),
      function (b) {
        return /editar perfil/i.test(b.textContent || '');
      });
    /* 3 pontinhos so no perfil dos outros */
    page.querySelectorAll('.x-m4a-profile-actions button')
      .forEach(function (b) {
        var t = (b.getAttribute('aria-label') || '') + ' ' +
          (b.textContent || '');
        if (/\.\.\.|…|opç|mais op|options/i.test(t) &&
            !/editar|seguir|mensagem/i.test(t))
          b.classList.toggle('fp-hide-dots', own);
      });
    /* proprio: Editar perfil + Adicionar afiliados lado a lado */
    var actions = page.querySelector('.x-m4a-profile-actions');
    var affBtn = page.querySelector('.fp-aff-btn');
    var oldBtn = page.querySelector('.fp-btn');
    if (oldBtn) oldBtn.remove();
    if (!own || !actions) {
      if (affBtn) affBtn.remove();
      return;
    }
    if (!affBtn) {
      affBtn = document.createElement('button');
      affBtn.type = 'button';
      affBtn.className = 'fp-aff-btn';
      affBtn.textContent = 'Adicionar afiliados';
      affBtn.addEventListener('click', function () {
        openPicker(stickerOf(h), 'affiliate');
      });
      var editBtn = Array.prototype.find.call(
        actions.querySelectorAll('button'), function (b) {
          return /editar perfil/i.test(b.textContent || '');
        });
      if (editBtn && editBtn.parentNode === actions)
        actions.insertBefore(affBtn, editBtn.nextSibling);
      else actions.appendChild(affBtn);
    }
  }

  /* ---------- feed/DM: mini ao lado do nome, discreta ------- */
  function enhanceLists() {
    document.querySelectorAll(
      'article .x-post-author, .x-dm-thread, .fn-room-row')
      .forEach(function (block) {
        if (block.querySelector('.fp-mini')) return;
        var hel = block.querySelector(
          '.x-post-handle,[class*="handle"]');
        var hm = hel && String(hel.textContent || '')
          .match(/@([A-Za-z0-9_.]+)/);
        if (!hm) return;
        var st = stickerOf(hm[1]);
        if (!st) return;
        var nameEl = block.querySelector(
          '.x-post-name,[class*="name"]');
        if (!nameEl) return;
        var tmp = document.createElement('span');
        tmp.innerHTML = stickerHtml(st, true);
        nameEl.appendChild(tmp.firstChild);
      });
  }

  /* ---------- folha de escolha ------------------------------ */
  function api(body, method) {
    var tok = '';
    try { tok = localStorage.getItem('scorp_auth_token_v1') || ''; }
    catch (e) {}
    return fetch('/api/profile/sticker', {
      method: method || 'POST',
      headers: { 'Content-Type': 'application/json',
        Authorization: 'Bearer ' + tok },
      body: body ? JSON.stringify(body) : undefined
    }).then(function (r) { return r.json(); });
  }
  function applyLocal(st) {
    lastSticker = st || null;
    try {
      var raw = JSON.parse(localStorage.getItem(
        'x_complete_app_state_v1') || 'null');
      if (!raw) return;
      var me = myHandle();
      (raw.users || []).forEach(function (u) {
        if (String(u.username || '').toLowerCase() === me)
          u.profileSticker = st;
      });
      localStorage.setItem('x_complete_app_state_v1',
        JSON.stringify(raw));
    } catch (e) {}
    tick();
  }
  function openPicker(current, preset) {
    document.querySelectorAll('.fp-back,.fp-sheet')
      .forEach(function (el) { el.remove(); });
    document.querySelectorAll('.fn-ctx-backdrop,.d28-tab-menu')
      .forEach(function (el) { el.remove(); });
    var back = document.createElement('div');
    back.className = 'fp-back';
    var sheet = document.createElement('div');
    sheet.className = 'fp-sheet';
    sheet.setAttribute('role', 'dialog');
    sheet.setAttribute('aria-label', 'Figurinha do perfil');
    /* D: estado atual manda; preset (afiliacao) so sem
       figurinha salva, nunca esconde a atual */
    var choice = current ? current.type : (preset || 'logo');
    sheet.innerHTML =
      '<h3>Figurinha do perfil</h3>' +
      '<p>Aparece junto do teu nome no perfil, discreta, ' +
      'sem cobrir a foto nem o selo.</p>' +
      '<div class="fp-opts">' +
      '<button type="button" class="fp-opt" data-fp="logo">' +
      '<img alt="" src="' + LOGO + '"><span>Logo do app' +
      '<small>A logo da Scorp</small></span></button>' +
      '<button type="button" class="fp-opt" data-fp="star">' +
      STAR + '<span>Estrela<small>Uma estrela dourada</small>' +
      '</span></button>' +
      '<button type="button" class="fp-opt" data-fp="affiliate">' +
      '<img alt="" src="./assets/default_avatar.svg">' +
      '<span>Filiação a um perfil<small>Mostra o @ do perfil ' +
      'afiliado</small></span></button></div>' +
      '<input maxlength="31" placeholder="@ do perfil afiliado" ' +
      'aria-label="@ do perfil afiliado" style="display:none">' +
      '<div class="fp-row">' +
      '<button type="button" data-fp-act="close">Cancelar</button>' +
      '<button type="button" data-fp-act="remove"' +
      (current ? '' : ' style="display:none"') + '>Tirar</button>' +
      '<button type="button" data-fp-act="save" ' +
      'class="primary">Salvar</button></div>';
    document.body.appendChild(back);
    document.body.appendChild(sheet);
    var input = sheet.querySelector('input');
    if (current && current.type === 'affiliate')
      input.value = '@' + current.handle;
    function paint() {
      sheet.querySelectorAll('.fp-opt').forEach(function (b) {
        b.classList.toggle('on', b.dataset.fp === choice);
      });
      input.style.display = choice === 'affiliate' ? '' : 'none';
    }
    paint();
    /* D: folha sempre le o estado ATUAL do servidor ao abrir
       (salvar/trocar e reabrir logo em seguida mostra Tirar
       e a opcao certa, mesmo com estado local velho) */
    (function refreshCurrent() {
      var tok = '';
      try { tok = localStorage.getItem('scorp_auth_token_v1') || ''; }
      catch (e) {}
      if (!tok) return;
      fetch('/api/auth/me', { headers: {
        Authorization: 'Bearer ' + tok }, cache: 'no-store' })
        .then(function (r) { return r.json(); })
        .then(function (d) {
          if (!document.body.contains(sheet)) return;
          var fresh = d && d.user && d.user.profileSticker;
          if (fresh && !fresh.type) fresh = null;
          lastSticker = fresh || null;
          current = fresh || null;
          var rm = sheet.querySelector('[data-fp-act="remove"]');
          if (rm) rm.style.display = current ? '' : 'none';
          if (current) {
            choice = current.type;
            if (current.type === 'affiliate')
              input.value = '@' + current.handle;
            paint();
          }
        }).catch(function () {});
    })();
    sheet.querySelector('.fp-opts').addEventListener('click',
      function (e) {
        var b = e.target.closest('.fp-opt');
        if (!b) return;
        choice = b.dataset.fp;
        paint();
        if (choice === 'affiliate') input.focus();
      });
    function close() {
      back.remove(); sheet.remove();
      document.removeEventListener('keydown', onKey, true);
      window.removeEventListener('hashchange', close);
    }
    function onKey(e) {
      if (e.key === 'Escape') { e.preventDefault(); close(); }
    }
    back.addEventListener('click', close);
    document.addEventListener('keydown', onKey, true);
    window.addEventListener('hashchange', close);
    function err(msg) {
      var el = sheet.querySelector('.fp-err');
      if (!el) {
        el = document.createElement('p');
        el.className = 'fp-err';
        el.setAttribute('role', 'alert');
        sheet.appendChild(el);
      }
      el.textContent = msg;
    }
    sheet.querySelector('[data-fp-act="close"]')
      .addEventListener('click', close);
    var rm = sheet.querySelector('[data-fp-act="remove"]');
    if (rm) rm.addEventListener('click', function () {
      api(null, 'DELETE').then(function (d) {
        if (d && d.ok) { applyLocal(null); close(); }
        else err((d && d.error) ||
          'Não deu para tirar agora. Tenta de novo.');
      }).catch(function () {
        err('Sem conexão agora. Tenta de novo.');
      });
    });
    sheet.querySelector('[data-fp-act="save"]')
      .addEventListener('click', function () {
        var body = { type: choice };
        if (choice === 'affiliate') {
          var h = input.value.trim().replace(/^@/, '');
          if (!h) { input.focus(); return; }
          body.handle = h;
        }
        api(body).then(function (d) {
          if (d && d.profileSticker) {
            applyLocal(d.profileSticker); close();
          } else err((d && d.error) ||
            'Não deu para salvar agora. Tenta de novo.');
        }).catch(function () {
          err('Sem conexão agora. Tenta de novo.');
        });
      });
  }

  var MODAL_SEL = '[role="dialog"],.x-modal,.x-popover,' +
    '.scorp-options-sheet,.scorp-repost-sheet,.fn-ctx-menu,' +
    '.ca-sheet,.ca-plus-menu,.fp-sheet,.d28-tab-menu,' +
    '.scorp-confirm,.x-confirm-dialog';
  function enforceSingleModal() {
    var all = Array.prototype.filter.call(
      document.querySelectorAll(MODAL_SEL), function (el) {
        if (el.classList.contains('fp-modal-suppressed'))
          return true;
        var r = el.getBoundingClientRect();
        var cs = getComputedStyle(el);
        return r.width > 40 && r.height > 40 &&
          cs.display !== 'none' && cs.visibility !== 'hidden';
      });
    /* remove aninhados da contagem de raizes, mantem o mais novo */
    if (all.length < 2) {
      all.forEach(function (el) {
        el.classList.remove('fp-modal-suppressed',
          'fp-modal-parent', 'fp-modal-keep');
      });
      return;
    }
    var keep = all[all.length - 1];
    all.forEach(function (el) {
      el.classList.toggle('fp-modal-keep', el === keep);
      if (el === keep) {
        el.classList.remove('fp-modal-suppressed',
          'fp-modal-parent');
      } else if (el.contains(keep)) {
        el.classList.add('fp-modal-parent');
        el.classList.remove('fp-modal-suppressed');
      } else {
        el.classList.add('fp-modal-suppressed');
        el.classList.remove('fp-modal-parent');
      }
    });
  }
  var stickyEl = null, stickyRaf = false;
  function updateSticky() {
    stickyRaf = false;
    var page = document.querySelector('.x-m4a-profile-page');
    if (!page || !/#profile\//.test(location.hash)) {
      if (stickyEl) stickyEl.classList.remove('on');
      return;
    }
    if (!stickyEl) {
      stickyEl = document.createElement('div');
      stickyEl.className = 'fp-sticky-profile';
      stickyEl.innerHTML = '<img alt=""><strong></strong>';
      document.body.appendChild(stickyEl);
    }
    var img = page.querySelector('img.x-profile-avatar-lg');
    var name = page.querySelector('.x-m4a-profile-name');
    var hm2 = /#profile\/([\w.]+)/.exec(location.hash || '');
    var handle = hm2 ? hm2[1].toLowerCase() : '';
    if (img && stickyEl.firstChild.src !== img.src)
      stickyEl.firstChild.src = img.src;
    var label = name ? name.textContent.trim() : '';
    if (stickyEl.lastChild.textContent !== label)
      stickyEl.lastChild.textContent = label;
    stickyEl.classList.toggle('fp-gold',
      /^(scorp|scorpe|scorpsteps|oscix|muforce|italo|italoyy)$/
        .test(handle));
    var sc = document.scrollingElement;
    var y = sc ? sc.scrollTop : window.scrollY;
    var anchor = page.querySelector('.x-m4a-profile-name-row');
    var past = anchor
      ? anchor.getBoundingClientRect().bottom < 64 : y > 320;
    stickyEl.classList.toggle('on', !!past);
  }
  function queueSticky() {
    if (stickyRaf) return;
    stickyRaf = true;
    requestAnimationFrame(updateSticky);
  }
  window.addEventListener('scroll', queueSticky,
    { passive: true, capture: true });
  var lastSig = '';
  function markFollowing() {
    document.querySelectorAll(
      '.scorp-follow-morph,.x-btn-inverse,.lt-who-card button')
      .forEach(function (b) {
      var t = (b.textContent || '').trim();
      b.classList.toggle('fp-following',
        /^Seguindo\b/.test(t));
    });
  }
  function tick() {
    queueSticky();
    try { markFollowing(); } catch (e) {}
    try { enforceSingleModal(); } catch (e) {}
    /* anti-flicker (dono 04:36 piscando ao rolar): o observer
       ouve o body inteiro e as nossas mutacoes o realimentavam;
       sem mudanca de rota/conteudo, nao tocar no DOM */
    var onProfile = /#profile\//.test(location.hash);
    if (document.documentElement.classList.contains(
        'fp-on-profile') !== onProfile)
      document.documentElement.classList.toggle(
        'fp-on-profile', onProfile);
    var sig = location.hash + '|' + document.querySelectorAll(
      '.x-m4a-profile-page,.x-post-card,.x-dm-row,' +
      '.fn-profile-cta,.scorp-mutuals').length + '|' +
      document.querySelectorAll(MODAL_SEL).length + '|' +
      ((document.querySelector('.x-m4a-profile-handle') || {})
        .textContent || '');
    if (sig === lastSig && !document.querySelector(
        '.x-m4a-profile-page:not(.fp-center-profile)')) return;
    lastSig = sig;
    enhanceProfile(); enhanceLists();
  }
  setInterval(function () {
    try { markFollowing(); } catch (e) {}
  }, 700);
  var queued = false;
  function queue() {
    if (queued) return;
    queued = true;
    setTimeout(function () { queued = false; tick(); }, 150);
  }
  function start() {
    if (!document.body) return;
    new MutationObserver(queue).observe(document.body,
      { childList: true, subtree: true });
    tick();
    setInterval(tick, 2000);
  }
  if (document.body) start();
  else document.addEventListener('DOMContentLoaded', start);
  window.addEventListener('hashchange', queue);
  window.__FP_TICK__ = tick;
  window.__FP_OPEN__ = openPicker;
})();
