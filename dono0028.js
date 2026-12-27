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

/* ===== 00:36/00:37 categorias em icones + 00:54 perfil limpo
   (ordem do Italo: SEM status, SEM botoes de cima/moeda, banner
   no tamanho certo, botoes um de cada). Categorias: grade+
   setinha=Posts (setinha: Colab/Respostas/Midia), balao=Artigos,
   cadeado=Amigos proximos, repost=Respostas, marcador=Destaques,
   coracao=Curtidas. Nenhuma categoria some. */
(function () {
  'use strict';
  if (window.__DONO0028C__) return;
  window.__DONO0028C__ = true;
  var H = 'html:not(#_):not(#_):not(#_):not(#_):not(#_):not(#_) ';
  var HL = 'html[data-theme="light"]:not(#_):not(#_):not(#_):not(#_):not(#_):not(#_) ';
  var GLASS_D = 'background:rgba(28,30,33,.92)!important;color:#fff!important;border:1px solid rgba(255,255,255,.16)!important';
  var GLASS_L = 'background:rgba(255,255,255,.95)!important;color:#0f1419!important;border:1px solid rgba(15,20,25,.14)!important';
  var css = document.createElement('style');
  css.textContent =
    /* banner: faixa no topo com NEVOA desfocada embaixo (dono
       01:18, referencia italfoss): a imagem dissolve em degrade
       ate a cor do tema, sem corte seco na borda inferior.
       Mascara apaga a foto aos poucos + veu na cor do tema. */
    H + '.x-m4a-profile-page{position:relative!important}' +
    H + '.x-m4a-profile-page .x-profile-banner{position:relative!important;' +
    'height:196px!important;max-height:196px!important;margin-top:-44px!important;' +
    'background-size:cover!important;background-position:center 32%!important;overflow:hidden!important;' +
    '-webkit-mask-image:linear-gradient(180deg,#000 46%,rgba(0,0,0,.72) 68%,rgba(0,0,0,.34) 86%,transparent 99%)!important;' +
    'mask-image:linear-gradient(180deg,#000 46%,rgba(0,0,0,.72) 68%,rgba(0,0,0,.34) 86%,transparent 99%)!important}' +
    H + '.x-m4a-profile-page .x-profile-banner::after{content:""!important;position:absolute!important;' +
    'inset:0!important;background:linear-gradient(180deg,rgba(0,0,0,.20),transparent 34%,transparent 52%,rgba(0,0,0,.55) 82%,#000 100%)!important;pointer-events:none!important}' +
    HL + '.x-m4a-profile-page .x-profile-banner::after{' +
    'background:linear-gradient(180deg,rgba(0,0,0,.14),transparent 34%,transparent 52%,rgba(255,255,255,.55) 82%,#fff 100%)!important}' +
    '@media (min-width:1025px){' + H + '.x-m4a-profile-page .x-profile-banner{height:240px!important;max-height:240px!important}}' +
    /* foto + acoes: uma fileira so, sem duplicar */
    H + '.x-profile-top-bar{display:flex!important;flex-direction:row!important;' +
    'justify-content:space-between!important;align-items:flex-end!important;' +
    'padding:0 16px!important;margin-top:-44px!important;box-sizing:border-box!important;' +
    'position:relative!important;z-index:2!important}' +
    H + '.x-m4a-profile-avatar-btn{position:relative!important;flex:0 0 88px!important;' +
    'width:88px!important;height:88px!important;padding:0!important}' +
    H + '.x-profile-avatar-lg{width:88px!important;height:88px!important;border-radius:50%!important;' +
    'border:4px solid #000!important;object-fit:cover!important;box-sizing:border-box!important;display:block!important}' +
    HL + '.x-profile-avatar-lg{border-color:#fff!important}' +
    H + '.x-m4a-profile-actions{display:flex!important;gap:8px!important;align-items:center!important;padding-bottom:4px!important}' +
    /* botoes do perfil com contraste de verdade (dono 01:18:
       "botoes nao da pra ver nada" — escuros sobre escuro) */
    H + '.x-m4a-profile-actions .x-icon-btn{width:38px!important;height:38px!important;min-height:38px!important;' +
    'border-radius:50%!important;background:rgba(255,255,255,.14)!important;color:#fff!important;' +
    'border:1px solid rgba(255,255,255,.38)!important;display:inline-flex!important;' +
    'align-items:center!important;justify-content:center!important;padding:0!important}' +
    HL + ':not(#_):not(#_):not(#_):not(#_):not(#_):not(#_):not(#_):not(#_) .x-m4a-profile-actions .x-icon-btn{' +
    'background:rgba(15,20,25,.07)!important;color:#0f1419!important;border-color:rgba(15,20,25,.28)!important}' +
    H + '.x-m4a-profile-actions .x-btn{min-height:38px!important;border-radius:999px!important;' +
    'padding:0 16px!important;font-size:15px!important;font-weight:700!important;color:#fff!important;' +
    'background:rgba(255,255,255,.14)!important;border:1px solid rgba(255,255,255,.38)!important}' +
    HL + ':not(#_):not(#_):not(#_):not(#_):not(#_):not(#_):not(#_):not(#_) .x-m4a-profile-actions .x-btn{' +
    'background:rgba(15,20,25,.07)!important;color:#0f1419!important;border-color:rgba(15,20,25,.28)!important}' +
    H + '.x-m4a-profile-actions .x-btn-primary{background:#1d9bf0!important;color:#fff!important;border-color:#1d9bf0!important}' +
    H + '.fn-profile-cta .fn-cta-msg{background:rgba(255,255,255,.14)!important;color:#fff!important;' +
    'border:1px solid rgba(255,255,255,.38)!important}' +
    HL + '.fn-profile-cta .fn-cta-msg{background:rgba(15,20,25,.07)!important;color:#0f1419!important;' +
    'border:1px solid rgba(15,20,25,.28)!important}' +
    /* detalhes fora da foto, legiveis nos dois temas */
    H + '.x-profile-details{padding:8px 16px 4px!important;box-sizing:border-box!important;color:#fff!important}' +
    HL + '.x-profile-details{color:#0f1419!important}' +
    H + '.x-m4a-profile-name-row{font-size:26px!important;font-weight:800!important;line-height:1.15!important}' +
    H + '.x-m4a-profile-name{font-size:26px!important;font-weight:800!important}' +
    H + '.x-m4a-profile-handle{font-size:15px!important;opacity:.72!important;margin-top:2px!important}' +
    H + '.x-profile-stats{display:flex!important;gap:26px!important;margin:12px 0 6px!important;flex-wrap:wrap!important}' +
    H + '.x-profile-stat-btn{display:flex!important;flex-direction:column!important;align-items:flex-start!important;' +
    'gap:0!important;background:none!important;border:none!important;color:inherit!important;' +
    'font-size:13.5px!important;opacity:.85!important;padding:0!important;cursor:pointer!important;line-height:1.3!important}' +
    H + '.x-profile-stat-btn strong{font-size:18px!important;font-weight:800!important;opacity:1!important}' +
    /* categorias em icones */
    H + '.x-m4a-profile-tabs{justify-content:space-around!important;padding:0 6px!important}' +
    H + '.x-m4a-profile-tabs .x-tab{padding:12px 10px 10px!important;font-size:0!important}' +
    H + '.x-m4a-profile-tabs .x-tab svg{width:25px!important;height:25px!important;display:block!important}' +
    H + '.x-m4a-profile-tabs .x-tab.d28-hidden-tab{display:none!important}' +
    H + '.d28-tab-menu{position:absolute!important;z-index:1300!important;' + GLASS_D +
    ';border-radius:16px!important;padding:6px!important;display:flex!important;flex-direction:column!important;min-width:180px!important}' +
    HL + '.d28-tab-menu{' + GLASS_L + '}' +
    /* Branco: botoes do perfil claros com texto escuro (reforco
       direto, sem depender da regra com descendente) */
    'html[data-theme="light"]:not(#_):not(#_):not(#_):not(#_):not(#_):not(#_):not(#_):not(#_):not(#_):not(#_):not(#_):not(#_) .x-m4a-profile-actions :is(.x-icon-btn,.x-btn):not(.x-btn-primary){' +
    'background:rgba(15,20,25,.07)!important;color:#0f1419!important;border-color:rgba(15,20,25,.28)!important}' +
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
    heart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>'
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
  /* Um modal/folha por vez (dono 01:18): o bundle abre a folha
     "Ordenar posts" em TODO toque na aba Posts. Toque vindo de
     outra aba so troca pra Posts (folha fechada na hora); toque
     ja em Posts abre SO o menu da grade, com ordenar dentro. */
  var suppressFilterUntil = 0, pendingSort = '';
  function watchSheets() {
    var sheet = document.querySelector('.scorp-profile-filter-backdrop');
    if (sheet && pendingSort) {
      var opt = sheet.querySelector(
        '[data-testid="scorp-filter-' + pendingSort + '"]');
      if (opt) { pendingSort = ''; opt.click(); }
    } else if (sheet && Date.now() < suppressFilterUntil) {
      var close = sheet.querySelector('.scorp-profile-filter-close');
      if (close) close.click();
    }
    /* exclusividade: folha de contexto ou filtro abertos fecham
       menu da grade; menu do bundle aberto fecha menu da grade */
    var menu = document.querySelector('.d28-tab-menu');
    if (menu && (sheet || document.querySelector(
        '.fn-ctx-backdrop,.x-popover,.scorp-options-backdrop'))) {
      menu.remove();
    }
    /* folha de contexto nunca junto com popover do bundle */
    if (document.querySelector('.fn-ctx-backdrop') &&
        document.querySelector('.x-popover')) {
      var trig = document.querySelector(
        '.x-m4a-profile-actions [aria-expanded="true"]');
      if (trig) trig.click();
    }
  }
  document.addEventListener('click', function (e) {
    var old = document.querySelector('.d28-tab-menu');
    if (old && !e.target.closest('.d28-tab-menu')) old.remove();
    var tab = e.target.closest && e.target.closest('.x-m4a-profile-tabs .x-tab');
    if (!tab || tabLabel(tab) !== 'Posts') return;
    if (e.__d28sort) return; /* ordenar: bundle abre a folha */
    if (!tab.classList.contains('active')) {
      suppressFilterUntil = Date.now() + 1600;
      return; /* bundle troca pra Posts; folha e fechada */
    }
    e.preventDefault(); e.stopPropagation();
    var menu = document.createElement('div');
    menu.className = 'd28-tab-menu';
    ['Posts','Colab','Respostas','Mídia'].forEach(function (label) {
      var b = document.createElement('button');
      b.type = 'button'; b.textContent = label;
      b.addEventListener('click', function () {
        menu.remove();
        if (label === 'Posts') return; /* ja esta em Posts */
        document.querySelectorAll('.x-m4a-profile-tabs .x-tab').forEach(function (t) {
          if (tabLabel(t) === label) t.click();
        });
      });
      menu.appendChild(b);
    });
    [['recent','Ordenar: mais recentes'],['popular','Ordenar: populares']]
    .forEach(function (pair) {
      var b = document.createElement('button');
      b.type = 'button'; b.textContent = pair[1];
      b.addEventListener('click', function () {
        menu.remove();
        pendingSort = pair[0];
        suppressFilterUntil = 0;
        /* clique programatico na aba ativa abre a folha do
           bundle; watchSheets escolhe a opcao e ela fecha */
        var t = document.querySelector(
          '.x-m4a-profile-tabs .x-tab[aria-label="Posts"]');
        if (t) {
          var ev = new MouseEvent('click', { bubbles: true, cancelable: true });
          ev.__d28sort = true;
          t.dispatchEvent(ev);
        }
      });
      menu.appendChild(b);
    });
    var r = tab.getBoundingClientRect();
    menu.style.left = Math.max(8, r.left) + 'px';
    menu.style.top = (r.bottom + window.scrollY + 6) + 'px';
    document.body.appendChild(menu);
  }, true);

  var mo = new MutationObserver(function () { iconify(); watchSheets(); });
  function start() {
    if (!document.body) return;
    mo.observe(document.body, { childList: true, subtree: true });
    iconify(); watchSheets();
  }
  if (document.body) start();
  else document.addEventListener('DOMContentLoaded', start);
})();
/* reforco: composer da conversa sem barra solida atras das pilulas */
(function(){var s=document.createElement('style');s.textContent=
 'html:not(#_):not(#_):not(#_):not(#_):not(#_):not(#_):not(#_) :is(.fn-room-composer,.x-dm-composer-wrap){background:transparent!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;box-shadow:none!important}'+
 'html:not(#_):not(#_):not(#_):not(#_):not(#_):not(#_) .fn-room-head-name{font-size:15px!important}';
 document.head.appendChild(s);})();

/* ===== 01:32 time da plataforma dourado + folha do post que
   desce + conversa sem faixa preta + perfil sem barra em cima
   Ordem do Italo: perfis do time com verificado dourado e
   etiqueta do time; modal do post rolavel com Excluir; nas
   mensagens tirar barra preta e deixar desfoque; no perfil,
   em cima nao tem barra. ===== */
(function () {
  'use strict';
  if (window.__DONO0132__) return;
  window.__DONO0132__ = true;
  /* Lista UNICA do time da plataforma (manter aqui; o bundle tem
     o mesmo conjunto p/ o selo dourado nativo). Usuario comum e
     Premium nao entram: azul segue como estava. */
  var TEAM = ['scorp', 'scorpe', 'scorpsteps', 'oscix', 'muforce',
    'italo', 'italoo', 'italoyy'];
  var TEAM_SET = {};
  TEAM.forEach(function (h) { TEAM_SET[h] = 1; });
  var GOLD = '<svg viewBox="0 0 24 24" width="18" height="18" ' +
    'fill="#e3b341" aria-hidden="true"><path d="M12 1.7l2.5 2 3.1-.5 1.1 3 3 1.1-.5 3.1 2 2.5-2 2.5.5 3.1-3 1.1-1.1 3-3.1-.5-2.5 2-2.5-2-3.1.5-1.1-3-3-1.1.5-3.1-2-2.5 2-2.5-.5-3.1 3-1.1 1.1-3 3.1.5z"/>' +
    '<path d="M10.6 15.6l-3-3 1.4-1.4 1.6 1.6 4.4-4.4 1.4 1.4z" fill="#fff"/></svg>';
  var H = 'html:not(#_):not(#_):not(#_):not(#_):not(#_):not(#_) ';
  var HL = 'html[data-theme="light"]:not(#_):not(#_):not(#_):not(#_):not(#_):not(#_) ';
  var GLASS_D = 'background:rgba(28,30,33,.55)!important;backdrop-filter:blur(16px) saturate(1.5)!important;-webkit-backdrop-filter:blur(16px) saturate(1.5)!important;color:#fff!important;border:1px solid rgba(255,255,255,.14)!important;box-shadow:0 6px 24px rgba(0,0,0,.28)!important';
  var GLASS_L = 'background:rgba(255,255,255,.66)!important;backdrop-filter:blur(16px) saturate(1.5)!important;-webkit-backdrop-filter:blur(16px) saturate(1.5)!important;color:#0f1419!important;border:1px solid rgba(15,20,25,.08)!important;box-shadow:0 6px 24px rgba(15,20,25,.14)!important';
  var css = document.createElement('style');
  css.textContent =
    /* --- etiqueta do time + selo dourado injetado --- */
    H + '.d132-team-chip{display:inline-flex!important;align-items:center!important;gap:6px!important;' +
    'margin-top:8px!important;padding:5px 12px 5px 8px!important;border-radius:999px!important;' +
    'background:rgba(227,179,65,.16)!important;border:1px solid rgba(227,179,65,.55)!important;' +
    'color:#e3b341!important;font-size:13.5px!important;font-weight:700!important;cursor:pointer!important;' +
    'font-family:inherit!important}' +
    HL + '.d132-team-chip{color:#8a6508!important;background:rgba(227,179,65,.20)!important}' +
    H + '.d132-team-chip svg{width:15px!important;height:15px!important}' +
    H + '.d132-gold{display:inline-flex!important;align-items:center!important;margin-left:5px!important;vertical-align:-3px!important}' +
    /* --- folha de opcoes do post: desce ate o fim, com alca --- */
    H + '.fn-ctx-menu{overflow-y:auto!important;overflow-x:hidden!important;' +
    'overscroll-behavior:contain!important;-webkit-overflow-scrolling:touch!important;' +
    'touch-action:pan-y!important;scrollbar-width:none!important}' +
    H + '.fn-ctx-menu::-webkit-scrollbar{display:none!important}' +
    H + '.fn-ctx-handle{display:flex!important;justify-content:center!important;' +
    'padding:2px 0 8px!important;cursor:grab!important;touch-action:none!important}' +
    H + '.fn-ctx-handle span{display:block!important;width:44px!important;height:5px!important;' +
    'border-radius:99px!important;background:rgba(255,255,255,.35)!important}' +
    HL + '.fn-ctx-handle span{background:rgba(15,20,25,.30)!important}' +
    H + '.fn-ctx-menu.fn-ctx-anchored .fn-ctx-handle{display:none!important}' +
    /* confirmacao do bundle visivel quando item e escolhido */
    H + '.scorp-options-backdrop.fn-harvest-shown{visibility:visible!important;pointer-events:auto!important}' +
    /* --- conversa: fundo continuo, sem faixa preta --- */
    H + ':is(.x-dm-chat-pane,.fn-room-page,.fn-room-col){background-size:cover!important;background-position:center!important}' +
    /* DM: o papel vive na variavel --fn-dm-wall do layout e so
       pintava as mensagens; painel inteiro pinta, sem faixa */
    H + '.x-dm-chat-pane{background:var(--fn-dm-wall,transparent)!important;background-size:cover!important;background-position:center!important}' +
    H + ':is(.x-dm-messages,.fn-room-msgs).d132-wall-moved{background-image:none!important}' +
    H + ':is(.x-dm-chat-header,.fn-room-head,.x-dm-composer-wrap,.fn-room-composer){background:transparent!important;' +
    'backdrop-filter:none!important;-webkit-backdrop-filter:none!important;box-shadow:none!important;border:none!important}' +
    /* --- perfil: em cima nao tem barra, botoes flutuando --- */
    H + '.x-m4a-profile-page .scorp-profile-sticky{background:transparent!important;' +
    'backdrop-filter:none!important;-webkit-backdrop-filter:none!important;border:none!important;box-shadow:none!important}' +
    H + '.x-m4a-profile-page .scorp-profile-sticky button{' + GLASS_D + ';border-radius:50%!important}' +
    HL + '.x-m4a-profile-page .scorp-profile-sticky button{' + GLASS_L + '}' +
    H + '.x-m4a-profile-page .scorp-profile-sticky :is(h1,h2,strong,span){text-shadow:0 1px 10px rgba(0,0,0,.55)!important}' +
    HL + '.x-m4a-profile-page .scorp-profile-sticky :is(h1,h2,strong,span){text-shadow:0 1px 10px rgba(255,255,255,.65)!important}';
  document.head.appendChild(css);

  function handleOf(el) {
    return String((el && el.textContent) || '').trim()
      .replace(/^@/, '').toLowerCase();
  }
  function profileHandle() {
    var m = /#(?:\/)?(?:profile|perfil)\/([^/?#]+)/.exec(location.hash || '');
    if (m) return decodeURIComponent(m[1]).replace(/^@/, '').toLowerCase();
    var h = document.querySelector('.x-m4a-profile-handle');
    return h ? handleOf(h).split(/\s/)[0] : '';
  }
  function enhanceProfile() {
    var page = document.querySelector('.x-m4a-profile-page');
    if (!page) return;
    var who = profileHandle();
    var details = page.querySelector('.x-profile-details');
    var chip = page.querySelector('.d132-team-chip');
    if (!TEAM_SET[who]) { if (chip) chip.remove(); return; }
    var nameRow = page.querySelector('.x-m4a-profile-name-row');
    var blue = nameRow && nameRow.querySelector(
      '[data-verified="blue"]');
    if (blue) {
      /* converte o selo existente: nada de azul + dourado juntos */
      blue.setAttribute('data-verified', 'gold');
      blue.title = 'Time da Scorp (Dourado)';
      blue.querySelectorAll('svg,path').forEach(function (n) {
        n.style.fill = '#e3b341';
      });
    } else if (nameRow && !nameRow.querySelector(
        '[data-verified="gold"],.d132-gold')) {
      var g = document.createElement('span');
      g.className = 'd132-gold';
      g.title = 'Time da Scorp (Dourado)';
      g.innerHTML = GOLD;
      nameRow.appendChild(g);
    }
    if (details && !chip) {
      chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'd132-team-chip';
      chip.innerHTML = GOLD + '<span>Time Scorp · @scorp</span>';
      chip.setAttribute('aria-label', 'Time Scorp, ver perfil oficial @scorp');
      chip.addEventListener('click', function () {
        location.hash = '#profile/scorp';
      });
      var handle = details.querySelector('.x-m4a-profile-handle');
      if (handle && handle.parentNode) {
        handle.parentNode.insertBefore(chip, handle.nextSibling);
      } else details.appendChild(chip);
    }
  }
  function enhancePosts() {
    document.querySelectorAll('article.x-post-card').forEach(function (card) {
      var h = handleOf(card.querySelector('.x-post-handle'));
      if (!TEAM_SET[h]) return;
      var author = card.querySelector('.x-post-author-btn');
      if (!author || author.parentNode.querySelector(
          '[data-verified="gold"],[data-verified="blue"],.d132-gold'))
        return;
      var g = document.createElement('span');
      g.className = 'd132-gold';
      g.title = 'Time da Scorp (Dourado)';
      g.innerHTML = GOLD;
      author.parentNode.insertBefore(g, author.nextSibling);
    });
  }
  /* Fundo da conversa continuo: o papel de parede vivia so na
     area das mensagens e sobrava faixa preta atras das pilulas
     de cima e do composer de baixo (print 01:30). Copia o fundo
     pro painel inteiro; mensagens ficam transparentes e as
     pilulas de vidro desfocam por cima. */
  var lastWall = {};
  function spreadWall() {
    var pairs = [
      ['.x-dm-chat-pane', '.x-dm-messages'],
      ['.fn-room-col', '.fn-room-msgs'],
      ['.fn-room-page', '.fn-room-msgs']
    ];
    pairs.forEach(function (pair) {
      document.querySelectorAll(pair[0]).forEach(function (pane) {
        var msgs = pane.querySelector(pair[1]);
        if (!msgs) return;
        var cs = getComputedStyle(msgs);
        /* fundo personalizado mora no style inline da caixa;
           le ele primeiro p/ acompanhar troca de papel */
        var img = msgs.style.backgroundImage || cs.backgroundImage;
        var col = msgs.style.backgroundColor || cs.backgroundColor;
        if (img && img !== 'none') {
          lastWall[pair[0]] = { img: img, col: col };
        } else if (lastWall[pair[0]]) {
          /* painel recriado pelo React perdeu a copia e a caixa
             ja esta sem imagem: reaplica o ultimo fundo visto */
          img = lastWall[pair[0]].img;
          if (!col || col === 'rgba(0, 0, 0, 0)')
            col = lastWall[pair[0]].col;
        }
        var sig = img + '|' + col;
        if (pane.dataset.d132wall === sig) return;
        if (img && img !== 'none') {
          pane.style.backgroundImage = img;
          pane.style.backgroundSize = 'cover';
          pane.style.backgroundPosition = 'center';
        }
        if (col && col !== 'rgba(0, 0, 0, 0)' &&
            col !== 'transparent') {
          pane.style.backgroundColor = col;
        }
        pane.dataset.d132wall = sig;
        msgs.classList.add('d132-wall-moved');
      });
    });
  }
  /* Selo azul de conta do time vira dourado onde o bundle nao
     usa a lista (cabecalho da DM, topo do perfil). */
  function goldifyBadges() {
    document.querySelectorAll(
      '.x-dm-chat-header,.x-dm-thread-intro,' +
      '.scorp-profile-sticky,article.x-post-card'
    ).forEach(function (root) {
      var text = String(root.textContent || '');
      /* texto cola no handle ("@italoyyCriptografada"): casa
         direto com a lista do time, maior primeiro */
      var m = /@(italoyy|italoo|scorpsteps|scorpe|scorp|oscix|muforce|italo)(?![a-z0-9_])/
        .exec(text);
      if (!m) return;
      root.querySelectorAll('[data-verified="blue"]').forEach(
        function (icon) {
          icon.setAttribute('data-verified', 'gold');
          icon.title = 'Time da Scorp (Dourado)';
          icon.querySelectorAll('svg,path').forEach(function (n) {
            n.style.fill = '#e3b341';
          });
        });
    });
  }
  function tick() {
    enhanceProfile(); enhancePosts(); spreadWall(); goldifyBadges();
  }
  var mo = new MutationObserver(tick);
  function start() {
    if (!document.body) return;
    mo.observe(document.body, { childList: true, subtree: true });
    tick();
  }
  if (document.body) start();
  else document.addEventListener('DOMContentLoaded', start);
  window.addEventListener('hashchange', function () {
    setTimeout(tick, 80);
  });
  /* React troca selo/fundo sem mutacao de filhos as vezes */
  setInterval(tick, 1200);
})();
