/* Dono 00:28-00:30 (print iPhone Branco + ordem seguinte):
   1) categorias do perfil comecando do inicio, ativa clara,
      cabecalho legivel; 2) video/foto fullscreen QUADRADO e
      completo (cantos retos, tela inteira); 3) barra de escrever
      embaixo e parte de cima transparentes com desfoque atras. */
(function () {
  'use strict';
  if (window.__DONO0028__) return;
  window.__DONO0028__ = true;
  var H = 'html:not(#_):not(#_):not(#_):not(#_):not(#_):not(#_) ';
  var HL = 'html[data-theme="light"]:not(#_):not(#_):not(#_):not(#_):not(#_):not(#_) ';
  var BLUR = 'blur(14px) saturate(1.4)';
  var css = document.createElement('style');
  css.textContent =
    /* ===== 1) abas do perfil: do inicio, inteiras, ativa clara ===== */
    H + ':is(.x-m4a-profile-tabs,.x-profile-tabs){display:flex!important;' +
    'flex-wrap:nowrap!important;justify-content:flex-start!important;' +
    'overflow-x:auto!important;overflow-y:hidden!important;max-width:100%!important;' +
    'box-sizing:border-box!important;gap:2px!important;padding:0 8px!important;' +
    'scroll-padding-left:8px!important;scrollbar-width:none!important;' +
    '-webkit-overflow-scrolling:touch!important;overscroll-behavior-x:contain!important;' +
    'border-bottom:1px solid rgba(127,127,127,.35)!important}' +
    H + ':is(.x-m4a-profile-tabs,.x-profile-tabs)::-webkit-scrollbar{display:none!important}' +
    H + ':is(.x-m4a-profile-tabs,.x-profile-tabs) .x-tab{flex:0 0 auto!important;' +
    'width:auto!important;min-width:0!important;max-width:none!important;' +
    'padding:15px 14px 13px!important;white-space:nowrap!important;' +
    'overflow:visible!important;text-overflow:clip!important;font-size:15.5px!important;' +
    'font-weight:650!important;background:none!important;border:none!important;' +
    'border-radius:0!important;position:relative!important;color:#8b98a5!important;' +
    'opacity:1!important;touch-action:pan-x pan-y!important}' +
    HL + ':is(.x-m4a-profile-tabs,.x-profile-tabs) .x-tab{color:#536471!important}' +
    H + ':is(.x-m4a-profile-tabs,.x-profile-tabs) .x-tab.active{' +
    'color:#fff!important;font-weight:800!important}' +
    HL + ':is(.x-m4a-profile-tabs,.x-profile-tabs) .x-tab.active{color:#0f1419!important}' +
    H + ':is(.x-m4a-profile-tabs,.x-profile-tabs) .x-tab.active::after{' +
    'content:""!important;position:absolute!important;left:10px!important;right:10px!important;' +
    'bottom:0!important;height:3.5px!important;border-radius:99px!important;' +
    'background:#1d9bf0!important}' +
    H + ':is(.x-m4a-profile-tabs,.x-profile-tabs) .scorp-tab-glider{display:none!important}' +

    /* ===== 3a) parte de cima: transparente desfocada, legivel =====
       (vale home/perfil/paginas; cabecalho do perfil sem o veu do
       banner lavando o texto no Branco) */
    H + ':is(.x-sticky-header,.scorp-profile-sticky,.x-home-mobile-bar,' +
    '.x-dm-list-header,.x-dm-chat-header,.fn-room-header){' +
    'background:rgba(0,0,0,.55)!important;' +
    'backdrop-filter:' + BLUR + '!important;-webkit-backdrop-filter:' + BLUR + '!important;' +
    'color:#fff!important}' +
    HL + ':is(.x-sticky-header,.scorp-profile-sticky,.x-home-mobile-bar,' +
    '.x-dm-list-header,.x-dm-chat-header,.fn-room-header){' +
    'background:rgba(255,255,255,.72)!important;color:#0f1419!important}' +
    H + '.scorp-profile-sticky .scorp-profile-sticky-banner-bg{' +
    'opacity:0!important;display:none!important}' +
    H + '.scorp-profile-sticky :is(h1,h2,strong,span,small){color:#fff!important;' +
    'text-shadow:none!important}' +
    HL + '.scorp-profile-sticky :is(h1,h2,strong,span,small){color:#0f1419!important}' +
    H + '.scorp-profile-sticky small{color:#8b98a5!important}' +
    HL + '.scorp-profile-sticky small{color:#536471!important}' +

    /* ===== 2) fullscreen quadrado e completo ===== */
    H + ':is(.scorp-shorts-overlay,.x-lightbox){position:fixed!important;inset:0!important;left:0!important;top:0!important;right:0!important;bottom:0!important;transform:none!important;scale:1!important;' +
    'width:100dvw!important;height:100dvh!important;max-width:none!important;' +
    'max-height:none!important;margin:0!important;padding:0!important;' +
    'border-radius:0!important;background:#000!important}' +
    H + ':is(.scorp-shorts-overlay,.x-lightbox) :is(.scorp-shorts-feed,' +
    '.scorp-short-slide,.scorp-short-item,.scorp-short-stage,' +
    '.scorp-short-video-viewport,.x-lightbox-stage){border-radius:0!important;' +
    'width:100%!important;height:100%!important;max-width:none!important;' +
    'max-height:none!important;margin:0!important}' +
    H + '.scorp-shorts-overlay .scorp-short-video{border-radius:0!important;' +
    'width:100%!important;height:100%!important;max-width:none!important;' +
    'max-height:none!important;object-fit:cover!important;background:#000!important}' +
    H + '.x-lightbox-stage :is(img,video){border-radius:0!important;' +
    'width:100%!important;height:100%!important;max-width:none!important;' +
    'max-height:none!important;object-fit:contain!important;background:#000!important}' +

    /* ===== 3b) barra de escrever embaixo: transparente desfocada =====
       comentarios do curto, DM/grupo/canal e dock do composer.
       A folha de comentarios continua na cor do tema (correcao
       anterior); so a barra de escrever dentro dela vira vidro. */
    H + ':is(.x-dm-composer-wrap,.fn-room-composer,.x-composer-bottom-dock,' +
    '.scorp-short-comments-sheet .scorp-pub-right-footer){' +
    'background:rgba(0,0,0,.45)!important;' +
    'backdrop-filter:' + BLUR + '!important;-webkit-backdrop-filter:' + BLUR + '!important;' +
    'color:#fff!important}' +
    HL + ':is(.x-dm-composer-wrap,.fn-room-composer,.x-composer-bottom-dock,' +
    '.scorp-short-comments-sheet .scorp-pub-right-footer){' +
    'background:rgba(255,255,255,.68)!important;color:#0f1419!important}' +
    H + ':is(.x-dm-composer-wrap,.fn-room-composer) :is(textarea,input,[contenteditable]){' +
    'color:#fff!important}' +
    HL + ':is(.x-dm-composer-wrap,.fn-room-composer) :is(textarea,input,[contenteditable]){' +
    'color:#0f1419!important}' +
    H + ':is(.x-dm-composer-wrap,.fn-room-composer) :is(textarea,input)::placeholder{' +
    'color:#8b98a5!important;opacity:1!important}' +
    HL + ':is(.x-dm-composer-wrap,.fn-room-composer) :is(textarea,input)::placeholder{' +
    'color:#536471!important;opacity:1!important}';
  document.head.appendChild(css);

  /* Abas do perfil: ao abrir um perfil (troca de @), comecar do
     inicio — o print mostrava as primeiras abas fora da tela por
     rolagem herdada. Nao mexe enquanto a pessoa usa as abas. */
  var lastProfile = '';
  function fixTabs() {
    var m = /#(?:\/)?(?:profile|perfil)\/([^/?#]+)|#@?([A-Za-z0-9_]+)$/.exec(location.hash || '');
    var who = m ? (m[1] || m[2] || '') : '';
    document.querySelectorAll('.x-m4a-profile-tabs,.x-profile-tabs').forEach(function (row) {
      if (who && row.dataset.d28who !== who) {
        row.dataset.d28who = who;
        row.scrollLeft = 0;
      }
    });
    if (who) lastProfile = who;
    return lastProfile;
  }
  /* arrastar as abas nao dispara clique na aba ao soltar */
  var drag = null;
  document.addEventListener('pointerdown', function (e) {
    if (e.target.closest && e.target.closest('.x-m4a-profile-tabs,.x-profile-tabs')) {
      drag = { x: e.clientX, moved: false };
    }
  }, true);
  document.addEventListener('pointermove', function (e) {
    if (drag && Math.abs(e.clientX - drag.x) > 8) drag.moved = true;
  }, true);
  document.addEventListener('click', function (e) {
    if (drag && drag.moved && e.target.closest &&
        e.target.closest('.x-m4a-profile-tabs,.x-profile-tabs')) {
      e.preventDefault(); e.stopPropagation();
    }
    drag = null;
  }, true);

  var mo = new MutationObserver(function () { fixTabs(); });
  function start() {
    if (!document.body) return;
    mo.observe(document.body, { childList: true, subtree: true });
    fixTabs();
  }
  if (document.body) start();
  else document.addEventListener('DOMContentLoaded', start);
  window.addEventListener('hashchange', function () { setTimeout(fixTabs, 60); });
})();

/* ===== 00:31 acabamento profissional + 00:33 conversa flutuante
   (referencia do Italo; mesmo desenho vale p/ tela de mensagem
   do APK React Native quando ele for feito) ===== */
(function () {
  'use strict';
  if (window.__DONO0028B__) return;
  window.__DONO0028B__ = true;
  var H = 'html:not(#_):not(#_):not(#_):not(#_):not(#_):not(#_) ';
  var HL = 'html[data-theme="light"]:not(#_):not(#_):not(#_):not(#_):not(#_):not(#_) ';
  var GLASS_D = 'background:rgba(28,30,33,.55)!important;backdrop-filter:blur(16px) saturate(1.5)!important;-webkit-backdrop-filter:blur(16px) saturate(1.5)!important;color:#fff!important;border:1px solid rgba(255,255,255,.14)!important;box-shadow:0 6px 24px rgba(0,0,0,.28)!important';
  var GLASS_L = 'background:rgba(255,255,255,.66)!important;backdrop-filter:blur(16px) saturate(1.5)!important;-webkit-backdrop-filter:blur(16px) saturate(1.5)!important;color:#0f1419!important;border:1px solid rgba(15,20,25,.08)!important;box-shadow:0 6px 24px rgba(15,20,25,.14)!important';
  var css = document.createElement('style');
  css.textContent =
    /* --- conversa flutuante: topo sem barra, pilulas de vidro --- */
    H + '.fn-room-head{background:transparent!important;backdrop-filter:none!important;' +
    '-webkit-backdrop-filter:none!important;gap:8px!important;' +
    'padding:calc(10px + env(safe-area-inset-top,0px)) 12px 6px!important}' +
    H + '.fn-room-head .fn-room-icon-btn{' + GLASS_D + ';border-radius:50%!important;' +
    'width:44px!important;height:44px!important;flex:0 0 44px!important}' +
    HL + '.fn-room-head .fn-room-icon-btn{' + GLASS_L + '}' +
    H + '.fn-room-head-main{' + GLASS_D + ';border-radius:999px!important;flex:1 1 auto!important;' +
    'min-width:0!important;padding:4px 14px 4px 5px!important;gap:9px!important}' +
    HL + '.fn-room-head-main{' + GLASS_L + '}' +
    H + '.fn-room-head-ava{flex:0 0 36px!important;width:36px!important;height:36px!important}' +
    H + '.d28-call-pill{' + GLASS_D + ';border-radius:999px!important;display:flex!important;' +
    'align-items:center!important;gap:2px!important;padding:3px!important;flex:0 0 auto!important}' +
    HL + '.d28-call-pill{' + GLASS_L + '}' +
    H + '.d28-call-pill button{background:transparent!important;border:none!important;' +
    'color:inherit!important;width:38px!important;height:38px!important;border-radius:50%!important;' +
    'display:inline-flex!important;align-items:center!important;justify-content:center!important;cursor:pointer!important}' +
    /* DM do bundle: mesmo desenho */
    H + '.x-dm-chat-header{background:transparent!important;backdrop-filter:none!important;' +
    '-webkit-backdrop-filter:none!important;gap:8px!important;padding:10px 12px 6px!important}' +
    H + '.x-dm-chat-user-btn{' + GLASS_D + ';border-radius:999px!important;padding:4px 14px 4px 5px!important}' +
    HL + '.x-dm-chat-user-btn{' + GLASS_L + '}' +
    H + '.x-dm-chat-header-actions{' + GLASS_D + ';border-radius:999px!important;padding:3px!important}' +
    HL + '.x-dm-chat-header-actions{' + GLASS_L + '}' +
    /* --- conversa flutuante: baixo + circular, pilula vidro, mic --- */
    H + ':is(.fn-room-composer,.x-dm-composer-wrap){background:transparent!important;' +
    'backdrop-filter:none!important;-webkit-backdrop-filter:none!important;gap:8px!important;' +
    'padding:6px 12px calc(10px + env(safe-area-inset-bottom,0px))!important;box-shadow:none!important}' +
    H + ':is(.fn-room-pill,.x-dm-input-pill){' + GLASS_D + ';border-radius:999px!important}' +
    HL + ':is(.fn-room-pill,.x-dm-input-pill){' + GLASS_L + '}' +
    H + ':is(.fn-room-composer .ca-round,.fn-room-send,.x-dm-composer-icon-btn,.x-dm-send-btn){' +
    GLASS_D + ';border-radius:50%!important;width:46px!important;height:46px!important;flex:0 0 46px!important}' +
    HL + ':is(.fn-room-composer .ca-round,.fn-room-send,.x-dm-composer-icon-btn,.x-dm-send-btn){' + GLASS_L + '}' +
    H + '.d28-scroll-down{' + GLASS_D + ';position:absolute!important;right:16px!important;' +
    'bottom:92px!important;width:42px!important;height:42px!important;border-radius:50%!important;' +
    'display:none;align-items:center!important;justify-content:center!important;cursor:pointer!important;z-index:30!important}' +
    HL + '.d28-scroll-down{' + GLASS_L + '}' +
    H + '.d28-scroll-down.on{display:inline-flex!important}' +
    /* --- Configuracoes: alinhamento profissional --- */
    H + '.delta-settings-root{box-sizing:border-box!important;max-width:680px!important;' +
    'margin:0 auto!important;padding:0 16px calc(96px + env(safe-area-inset-bottom,0px))!important}' +
    H + '.delta-set-search-wrap{margin:12px 0 16px!important}' +
    H + '.delta-set-section-label{font-size:13px!important;font-weight:700!important;' +
    'letter-spacing:.04em!important;text-transform:uppercase!important;opacity:.65!important;' +
    'margin:22px 4px 8px!important}' +
    H + ':is(.delta-set-group,.delta-set-card,.delta-set-profile-card){border-radius:18px!important;' +
    'overflow:hidden!important;margin:0 0 14px!important}' +
    H + '.delta-set-row{min-height:58px!important;padding:10px 16px!important;gap:14px!important;' +
    'align-items:center!important;box-sizing:border-box!important}' +
    H + '.delta-set-row-title{font-size:16px!important;font-weight:600!important;line-height:1.3!important}' +
    H + '.delta-set-row-sub{font-size:13.5px!important;line-height:1.35!important;opacity:.72!important}' +
    H + '.delta-set-row-icon{flex:0 0 24px!important;width:24px!important;height:24px!important}' +
    /* --- Carteira: mesma grade/margens --- */
    H + '.fn-wallet-page{box-sizing:border-box!important;max-width:680px!important;margin:0 auto!important;' +
    'padding-left:16px!important;padding-right:16px!important}' +
    H + '.fn-wallet-sacar{min-height:52px!important;border-radius:999px!important;' +
    'font-size:16px!important;font-weight:800!important;width:100%!important}' +
    H + '.fn-wallet-stats>div{border-radius:16px!important}' +
    /* --- demais paginas: respiro e largura consistentes --- */
    H + ':is(.fn-news-page,.fn-help-page,.fn-status-page,.fn-creators-page){' +
    'box-sizing:border-box!important;max-width:680px!important;margin:0 auto!important;' +
    'padding-left:16px!important;padding-right:16px!important;' +
    'padding-bottom:calc(96px + env(safe-area-inset-bottom,0px))!important}';
  document.head.appendChild(css);

  var ICON_VIDEO = '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 8-6 4 6 4V8Z"/><rect width="14" height="12" x="2" y="6" rx="2"/></svg>';
  var ICON_PHONE = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>';
  var ICON_DOWN = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M19 12l-7 7-7-7"/></svg>';

  function openReuniaoViaPlus() {
    var plus = document.querySelector('.fn-room-composer .ca-clip,.x-dm-composer-wrap [aria-label="Mais opções"]');
    if (!plus) return;
    plus.click();
    setTimeout(function () {
      var item = document.querySelector('[data-ca-plus="reuniao"]');
      if (item) item.click();
    }, 120);
  }
  function enhance() {
    document.querySelectorAll('.fn-room-head').forEach(function (head) {
      if (head.querySelector('.d28-call-pill')) return;
      if (!head.querySelector('[data-fn-room-menu]')) return; /* detalhes: sem chamada */
      var pill = document.createElement('span');
      pill.className = 'd28-call-pill';
      pill.innerHTML =
        '<button type="button" data-d28-call="video" aria-label="Reunião por vídeo">' + ICON_VIDEO + '</button>' +
        '<button type="button" data-d28-call="audio" aria-label="Reunião por áudio">' + ICON_PHONE + '</button>';
      pill.addEventListener('click', function (e) {
        if (e.target.closest('[data-d28-call]')) openReuniaoViaPlus();
      });
      var dots = head.querySelector('[data-fn-room-menu]');
      head.insertBefore(pill, dots);
    });
    document.querySelectorAll('.fn-room-page,.x-dm-chat-pane').forEach(function (page) {
      var msgs = page.querySelector('.fn-room-msgs,.x-dm-messages');
      if (!msgs || page.querySelector('.d28-scroll-down')) return;
      if (getComputedStyle(page).position === 'static') page.style.position = 'relative';
      var btn = document.createElement('button');
      btn.type = 'button'; btn.className = 'd28-scroll-down';
      btn.setAttribute('aria-label', 'Descer para o fim');
      btn.innerHTML = ICON_DOWN;
      btn.addEventListener('click', function () {
        msgs.scrollTo({ top: msgs.scrollHeight, behavior: 'smooth' });
      });
      msgs.addEventListener('scroll', function () {
        var far = msgs.scrollHeight - msgs.scrollTop - msgs.clientHeight > 240;
        btn.classList.toggle('on', far);
      }, { passive: true });
      page.appendChild(btn);
    });
  }
  var mo = new MutationObserver(enhance);
  function start() {
    if (!document.body) return;
    mo.observe(document.body, { childList: true, subtree: true });
    enhance();
  }
  if (document.body) start();
  else document.addEventListener('DOMContentLoaded', start);
})();

/* ===== 00:36/00:37 novo perfil (referencia TikTok) + categorias
   em icones: grade+setinha, balao, cadeado, repost, marcador,
   coracao. Mapa: grade=Posts (setinha: Colab/Respostas/Midia),
   balao=Artigos, cadeado=Amigos proximos, repost=Respostas,
   marcador=Destaques, coracao=Curtidas. Nenhuma categoria some. */
(function () {
  'use strict';
  if (window.__DONO0028C__) return;
  window.__DONO0028C__ = true;
  var H = 'html:not(#_):not(#_):not(#_):not(#_):not(#_):not(#_) ';
  var HL = 'html[data-theme="light"]:not(#_):not(#_):not(#_):not(#_):not(#_):not(#_) ';
  var GLASS_D = 'background:rgba(28,30,33,.5)!important;backdrop-filter:blur(14px) saturate(1.5)!important;-webkit-backdrop-filter:blur(14px) saturate(1.5)!important;color:#fff!important;border:1px solid rgba(255,255,255,.16)!important';
  var GLASS_L = 'background:rgba(255,255,255,.6)!important;backdrop-filter:blur(14px) saturate(1.5)!important;-webkit-backdrop-filter:blur(14px) saturate(1.5)!important;color:#0f1419!important;border:1px solid rgba(15,20,25,.08)!important';
  var css = document.createElement('style');
  css.textContent =
    H + '.x-m4a-profile-page{position:relative!important}' +
    H + '.x-m4a-profile-page .x-profile-banner{position:absolute!important;top:0!important;left:0!important;' +
    'right:0!important;height:400px!important;max-height:400px!important;z-index:0!important;' +
    'background-size:cover!important;background-position:center!important}' +
    H + '.x-m4a-profile-page .x-profile-banner::after{content:""!important;position:absolute!important;' +
    'inset:0!important;background:linear-gradient(180deg,rgba(0,0,0,.18),transparent 34%,rgba(0,0,0,.55) 78%,#000)!important}' +
    HL + '.x-m4a-profile-page .x-profile-banner::after{background:linear-gradient(180deg,rgba(255,255,255,.12),transparent 34%,rgba(255,255,255,.55) 78%,#fff)!important}' +
    H + '.x-m4a-profile-page :is(.x-profile-top-bar,.x-profile-details,.x-m4a-profile-tabs,.scorp-swipe-panel){position:relative!important;z-index:1!important}' +
    H + '.x-profile-top-bar{display:flex!important;flex-direction:row-reverse!important;' +
    'justify-content:space-between!important;align-items:flex-end!important;' +
    'padding:150px 16px 0!important;box-sizing:border-box!important}' +
    H + '.x-m4a-profile-avatar-btn{position:relative!important;flex:0 0 96px!important}' +
    H + '.x-profile-avatar-lg{width:96px!important;height:96px!important;border-radius:50%!important;' +
    'border:3px solid rgba(255,255,255,.85)!important;object-fit:cover!important}' +
    H + '.x-m4a-profile-actions{display:flex!important;gap:8px!important;align-items:center!important}' +
    H + '.x-m4a-profile-actions :is(.x-icon-btn,.x-btn){' + GLASS_D + ';border-radius:999px!important;min-height:42px!important}' +
    HL + '.x-m4a-profile-actions :is(.x-icon-btn,.x-btn){' + GLASS_L + '}' +
    H + '.x-profile-details{padding:10px 16px 4px!important;box-sizing:border-box!important}' +
    H + '.x-m4a-profile-name-row{font-size:27px!important;font-weight:800!important;line-height:1.15!important}' +
    H + '.x-m4a-profile-handle{font-size:15px!important;opacity:.78!important;margin-top:2px!important}' +
    H + '.x-profile-stats{display:flex!important;gap:26px!important;margin:14px 0 6px!important}' +
    H + '.x-profile-stat-btn{display:flex!important;flex-direction:column!important;align-items:flex-start!important;' +
    'gap:1px!important;background:none!important;border:none!important;color:inherit!important;' +
    'font-size:13px!important;opacity:.85!important;padding:0!important;cursor:pointer!important}' +
    H + '.x-profile-stat-btn strong{font-size:19px!important;font-weight:800!important;opacity:1!important}' +
    H + '.d28-prof-top{position:absolute!important;top:calc(58px + env(safe-area-inset-top,0px))!important;' +
    'left:14px!important;right:14px!important;z-index:3!important;display:flex!important;' +
    'justify-content:space-between!important;pointer-events:none!important}' +
    H + '.d28-prof-top .grp{display:flex!important;gap:10px!important;pointer-events:auto!important}' +
    H + '.d28-prof-top button{' + GLASS_D + ';width:42px!important;height:42px!important;' +
    'border-radius:50%!important;display:inline-flex!important;align-items:center!important;' +
    'justify-content:center!important;cursor:pointer!important}' +
    HL + '.d28-prof-top button{' + GLASS_L + '}' +
    H + '.d28-status-bubble{position:absolute!important;top:-14px!important;right:64px!important;' +
    GLASS_D + ';border-radius:999px!important;padding:6px 12px!important;font-size:12.5px!important;' +
    'font-weight:600!important;white-space:nowrap!important;max-width:170px!important;' +
    'overflow:hidden!important;text-overflow:ellipsis!important;cursor:pointer!important;z-index:2!important}' +
    HL + '.d28-status-bubble{' + GLASS_L + '}' +
    H + '.d28-avatar-plus{position:absolute!important;right:-2px!important;bottom:2px!important;' +
    'width:28px!important;height:28px!important;border-radius:50%!important;background:#1d9bf0!important;' +
    'color:#fff!important;border:2px solid #fff!important;font-size:18px!important;font-weight:800!important;' +
    'display:inline-flex!important;align-items:center!important;justify-content:center!important;cursor:pointer!important;z-index:2!important}' +
    /* categorias em icones */
    H + '.x-m4a-profile-tabs{justify-content:space-around!important;padding:0 6px!important}' +
    H + '.x-m4a-profile-tabs .x-tab{padding:12px 10px 10px!important;font-size:0!important}' +
    H + '.x-m4a-profile-tabs .x-tab svg{width:25px!important;height:25px!important;display:block!important}' +
    H + '.x-m4a-profile-tabs .x-tab.d28-hidden-tab{display:none!important}' +
    H + '.d28-tab-menu{position:absolute!important;z-index:1300!important;' + GLASS_D +
    ';border-radius:16px!important;padding:6px!important;display:flex!important;flex-direction:column!important;min-width:180px!important}' +
    HL + '.d28-tab-menu{' + GLASS_L + '}' +
    H + '.d28-tab-menu button{background:transparent!important;border:none!important;color:inherit!important;' +
    'text-align:left!important;padding:11px 14px!important;font-size:15px!important;font-weight:600!important;' +
    'border-radius:11px!important;cursor:pointer!important}';
  document.head.appendChild(css);

  var I = {
    grid:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>',
    note:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8z"/></svg>',
    lock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
    repost:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m17 1 4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><path d="m7 23-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>',
    mark:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>',
    heart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>',
    pencil:'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>',
    coin:'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v10M15 9.5c-.6-1-1.7-1.5-3-1.5-1.7 0-3 .9-3 2.2 0 3 6 1.6 6 4.1 0 1.3-1.3 2.2-3 2.2-1.3 0-2.4-.6-3-1.5"/></svg>',
    add:'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M19 8v6M22 11h-6"/></svg>',
    menu:'<svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg>'
  };
  var MAP = { 'Posts':['grid',1], 'Artigos':['note',2], 'Amigos próximos':['lock',3],
    'Respostas':['repost',4], 'Destaques':['mark',5], 'Curtidas':['heart',6] };
  var HIDDEN = { 'Colab':1, 'Mídia':1 };

  function tabLabel(t) { return (t.getAttribute('aria-label') || t.textContent || '').trim(); }
  function iconify() {
    document.querySelectorAll('.x-m4a-profile-tabs').forEach(function (row) {
      row.querySelectorAll('.x-tab').forEach(function (t) {
        var label = tabLabel(t);
        if (!MAP[label] && !HIDDEN[label]) return;
        if (!t.getAttribute('aria-label')) t.setAttribute('aria-label', label);
        t.title = label;
        if (HIDDEN[label]) { t.classList.add('d28-hidden-tab'); return; }
        t.style.order = MAP[label][1];
        if (!t.dataset.d28icon) {
          t.dataset.d28icon = '1';
          var chev = label === 'Posts' ? '<span style="font-size:11px;margin-left:2px">▾</span>' : '';
          t.innerHTML = I[MAP[label][0]] + chev;
          t.style.display = 'inline-flex'; t.style.alignItems = 'center';
        }
      });
    });
  }
  /* setinha da grade: menu com categorias escondidas */
  document.addEventListener('click', function (e) {
    var old = document.querySelector('.d28-tab-menu');
    if (old && !e.target.closest('.d28-tab-menu')) old.remove();
    var tab = e.target.closest && e.target.closest('.x-m4a-profile-tabs .x-tab');
    if (!tab || tabLabel(tab) !== 'Posts') return;
    /* segundo toque na grade ativa abre as opcoes */
    if (!tab.classList.contains('active')) return;
    e.preventDefault(); e.stopPropagation();
    var menu = document.createElement('div');
    menu.className = 'd28-tab-menu';
    ['Posts','Colab','Respostas','Mídia'].forEach(function (label) {
      var b = document.createElement('button');
      b.type = 'button'; b.textContent = label;
      b.addEventListener('click', function () {
        menu.remove();
        document.querySelectorAll('.x-m4a-profile-tabs .x-tab').forEach(function (t) {
          if (tabLabel(t) === label) t.click();
        });
      });
      menu.appendChild(b);
    });
    var r = tab.getBoundingClientRect();
    menu.style.left = Math.max(8, r.left) + 'px';
    menu.style.top = (r.bottom + window.scrollY + 6) + 'px';
    document.body.appendChild(menu);
  }, true);

  function enhanceProfile() {
    iconify();
    var page = document.querySelector('.x-m4a-profile-page');
    if (!page) return;
    var who = (/#(?:\/)?profile\/([^/?#]+)/.exec(location.hash || '') || [])[1] || '';
    if (!page.querySelector('.d28-prof-top')) {
      var top = document.createElement('div');
      top.className = 'd28-prof-top';
      top.innerHTML =
        '<span class="grp"><button type="button" data-d28="edit" aria-label="Editar perfil">' + I.pencil + '</button>' +
        '<button type="button" data-d28="coin" aria-label="Carteira">' + I.coin + '</button></span>' +
        '<span class="grp"><button type="button" data-d28="add" aria-label="Encontrar pessoas">' + I.add + '</button>' +
        '<button type="button" data-d28="menu" aria-label="Opções do perfil">' + I.menu + '</button></span>';
      top.addEventListener('click', function (e) {
        var b = e.target.closest('[data-d28]'); if (!b) return;
        var act = b.dataset.d28;
        if (act === 'coin') location.hash = '#carteira';
        else if (act === 'add') location.hash = '#explore';
        else if (act === 'edit') {
          var ed = [...page.querySelectorAll('.x-m4a-profile-actions button')]
            .find(function (x) { return /Editar perfil/.test(x.textContent); });
          if (ed) ed.click(); else location.hash = '#settings';
        } else if (act === 'menu') {
          var dots = page.querySelector('.x-m4a-profile-actions .x-icon-btn');
          if (dots) dots.click();
        }
      });
      page.appendChild(top);
    }
    var avaBtn = page.querySelector('.x-m4a-profile-avatar-btn');
    if (avaBtn && !avaBtn.querySelector('.d28-status-bubble')) {
      var own = !!page.querySelector('.x-m4a-profile-actions .x-btn');
      var saved = '';
      try { saved = localStorage.getItem('d28_status_' + who) || ''; } catch (e) {}
      var bubble = document.createElement('span');
      bubble.className = 'd28-status-bubble';
      bubble.textContent = saved || (own ? 'Conte uma fofoca' : '');
      bubble.style.display = bubble.textContent ? '' : 'none';
      bubble.addEventListener('click', function (e) {
        e.preventDefault(); e.stopPropagation();
        if (!own) return;
        var v = prompt('Seu status', saved || '');
        if (v == null) return;
        saved = v.trim().slice(0, 60);
        try { localStorage.setItem('d28_status_' + who, saved); } catch (err) {}
        bubble.textContent = saved || 'Conte uma fofoca';
      });
      avaBtn.appendChild(bubble);
      if (own) {
        var plus = document.createElement('span');
        plus.className = 'd28-avatar-plus'; plus.textContent = '+';
        plus.setAttribute('aria-label', 'Trocar foto ou status');
        plus.addEventListener('click', function (e) {
          e.preventDefault(); e.stopPropagation(); bubble.click();
        });
        avaBtn.appendChild(plus);
      }
    }
  }
  var mo = new MutationObserver(enhanceProfile);
  function start() {
    if (!document.body) return;
    mo.observe(document.body, { childList: true, subtree: true });
    enhanceProfile();
  }
  if (document.body) start();
  else document.addEventListener('DOMContentLoaded', start);
})();
/* reforco: composer da conversa sem barra solida atras das pilulas */
(function(){var s=document.createElement('style');s.textContent=
 'html:not(#_):not(#_):not(#_):not(#_):not(#_):not(#_):not(#_) :is(.fn-room-composer,.x-dm-composer-wrap){background:transparent!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;box-shadow:none!important}'+
 'html:not(#_):not(#_):not(#_):not(#_):not(#_):not(#_) .fn-room-head-name{font-size:15px!important}';
 document.head.appendChild(s);})();
