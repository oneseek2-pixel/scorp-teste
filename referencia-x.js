/* Referências do X aplicadas à Scørp (pedido do Italo, 2026-12-21) —
   camada sobre o design original, identidade Scørp preservada:
   cinza/preto/branco, sem azul de destaque, modais cinza opaco.
   Relatório em docs/REFERENCIA-X.md. */
(function () {
  var css = [
    /* ===== Base ===== */
    ':root{--rx-avatar:40px;--rx-gap:12px;--rx-media-radius:16px;--rx-name:15px;--rx-body:15px;--rx-meta:14px;--rx-title:20px}',
    'html:not(#_) .x-post{padding:12px 16px!important}',
    'html:not(#_) .x-post-avatar,html:not(#_) .x-post-avatar-btn img{width:var(--rx-avatar)!important;height:var(--rx-avatar)!important;border-radius:50%!important}',
    'html:not(#_) .x-post-name{font-size:var(--rx-name)!important;font-weight:700!important}',
    'html:not(#_) .x-post-handle,html:not(#_) .x-post-time,html:not(#_) .x-post-dot{font-size:var(--rx-meta)!important;color:var(--text-secondary)!important}',
    'html:not(#_) .x-post-text{font-size:var(--rx-body)!important;line-height:1.45!important}',
    'html:not(#_) .x-header-title{font-size:var(--rx-title)!important;font-weight:700!important}',
    /* Mídia: cantos 16, borda fina, largura da coluna */
    'html:not(#_) .x-media-grid{border-radius:var(--rx-media-radius)!important;border:1px solid var(--border)!important;margin-top:12px!important}',
    'html:not(#_) .x-media-item{border-radius:0!important}',
    /* Ações: outline, contador cinza, respiro */
    'html:not(#_) .x-post-actions{margin-top:8px!important;max-width:425px!important}',
    'html:not(#_) .x-action-btn{font-size:13px!important;color:var(--text-secondary)!important;gap:4px!important;padding:6px 8px 6px 4px!important}',
    'html:not(#_) .x-action-icon svg,html:not(#_) .x-action-btn svg{width:19px!important;height:19px!important}',

    /* ===== Home: topbar e abas ===== */
    'html:not(#_) .x-home-mobile-bar{padding:8px 16px!important}',
    'html:not(#_) .x-home-tabs-row{border-bottom:1px solid var(--border-subtle)!important}',
    /* Faixa de Spaces rolável */
    'html:not(#_) .x-explore-spaces-row,html:not(#_) .x-space-pill{scrollbar-width:none}',
    'html:not(#_) .x-explore-spaces-row::-webkit-scrollbar{display:none}',
    'html:not(#_) .x-space-live-pill,html:not(#_) .x-explore-space-live-tag{background:#e5484d!important;color:#fff!important;border-radius:4px!important;font-weight:700!important;letter-spacing:.04em}',

    /* ===== Barra inferior flutuante em pílula (celular) ===== */
    '@media (max-width:767px){' +
      'html:not(#_) .x-mobile-bottom-nav{left:12px!important;right:12px!important;bottom:calc(10px + var(--safe-bottom,0px))!important;' +
      'height:58px!important;padding:0 8px!important;border-radius:999px!important;border:1px solid var(--border)!important;' +
      'background:color-mix(in srgb,var(--bg) 82%,transparent)!important;backdrop-filter:blur(18px) saturate(1.4);-webkit-backdrop-filter:blur(18px) saturate(1.4);' +
      'box-shadow:0 10px 32px rgba(0,0,0,.35);transition:transform .32s cubic-bezier(.22,1,.36,1),opacity .25s ease}' +
      'html:not(#_) .x-mobile-nav-btn{height:58px!important;flex:1!important}' +
      'html:not(#_) .x-mobile-nav-btn svg{width:25px!important;height:25px!important}' +
      /* Ativo: halo oval atrás do ícone */
      'html:not(#_) .x-mobile-nav-btn[aria-current="page"]::before,html:not(#_) .x-mobile-nav-btn.active::before,' +
      'html:not(#_) .x-mobile-nav-btn.is-active::before{content:"";position:absolute;width:52px;height:34px;border-radius:999px;' +
      'background:color-mix(in srgb,var(--text-primary) 12%,transparent)}' +
      'html:not(#_) .x-mobile-nav-btn[aria-current="page"],html:not(#_) .x-mobile-nav-btn.active,html:not(#_) .x-mobile-nav-btn.is-active{color:var(--text-primary)!important}' +
      /* FAB compor 56 acima da barra */
      'html:not(#_) .x-mobile-fab{width:56px!important;height:56px!important;right:16px!important;' +
      'bottom:calc(80px + var(--safe-bottom,0px))!important;box-shadow:0 8px 24px rgba(0,0,0,.4)!important;' +
      'transition:transform .32s cubic-bezier(.22,1,.36,1),opacity .25s ease}' +
      /* Recolhida ao rolar para baixo: encolhe até só home */
      'html.rx-nav-collapsed .x-mobile-bottom-nav{transform:scale(.86) translateY(6px);opacity:.96}' +
      'html.rx-nav-collapsed .x-mobile-nav-btn:not(:first-child){opacity:0;pointer-events:none;flex:0.001!important;overflow:hidden;transition:opacity .2s ease,flex .32s cubic-bezier(.22,1,.36,1)}' +
      'html.rx-nav-collapsed .x-mobile-fab{transform:translateY(14px) scale(.92)}' +
      'html:not(.rx-nav-collapsed) .x-mobile-nav-btn{transition:opacity .2s ease,flex .32s cubic-bezier(.22,1,.36,1)}' +
    '}',

    /* ===== Menus flutuantes (três pontinhos/compartilhar/repost) ===== */
    'html:not(#_) .x-popover{border-radius:16px!important;background:var(--bg-elevated)!important;border:1px solid var(--border)!important;box-shadow:var(--shadow-popover)!important;padding:6px!important;min-width:240px}',
    'html:not(#_) .x-popover-item{min-height:48px!important;padding:10px 12px!important;font-size:15px!important;font-weight:500!important;border-radius:10px!important;gap:12px!important}',
    'html:not(#_) .x-popover-item svg{width:20px!important;height:20px!important;flex:none}',
    'html:not(#_) .x-popover-divider{height:1px!important;background:var(--border-subtle)!important;margin:6px 4px!important;border:none!important}',

    /* ===== Modais grandes arredondados (timelines/configurações) ===== */
    'html:not(#_) .x-modal{border-radius:24px!important}',
    'html:not(#_) .x-modal-title{font-size:20px!important;font-weight:700!important}',
    'html:not(#_) .x-settings-row-btn,html:not(#_) .x-settings-item{min-height:52px!important}',
    'html:not(#_) .x-settings-row-icon svg{width:22px!important;height:22px!important}',

    /* ===== Post aberto ===== */
    'html:not(#_) .x-post-detail-page .x-post-text{font-size:17px!important;line-height:1.5!important}',
    'html:not(#_) .x-post-detail-meta{font-size:14px!important;color:var(--text-secondary)!important}',
    'html:not(#_) .x-detail-reply-dock{border-top:1px solid var(--border-subtle)!important}',
    'html:not(#_) .x-reply-send-btn:disabled{opacity:.4!important}',
    /* Thread com linha vertical */
    'html:not(#_) .x-reply-item{position:relative}',
    'html:not(#_) .x-reply-item::before{content:"";position:absolute;left:35px;top:52px;bottom:-4px;width:2px;background:var(--border);border-radius:2px}',
    'html:not(#_) .x-reply-item:last-child::before{display:none}',

    /* ===== Compor ===== */
    'html:not(#_) .x-composer-textarea{font-size:19px!important;line-height:1.4!important}',
    'html:not(#_) .x-composer-tool-btn{width:40px!important;height:40px!important;border-radius:50%!important}',
    'html:not(#_) .x-composer-tool-btn svg{width:20px!important;height:20px!important}',
    'html:not(#_) .x-composer-audience-row{min-height:48px!important}',

    /* ===== Menu lateral (drawer 72%) ===== */
    'html:not(#_) .x-mobile-drawer{width:min(72vw,320px)!important;max-width:72vw!important;border-right:none!important;box-shadow:16px 0 48px rgba(0,0,0,.4)}',
    'html:not(#_) .x-drawer-item{min-height:56px!important;padding:8px 10px!important;font-size:19px!important;font-weight:700!important;gap:20px!important}',
    'html:not(#_) .x-drawer-item svg{width:24px!important;height:24px!important;flex:none}',
    'html:not(#_) .x-drawer-name{font-size:17px!important;font-weight:700!important}',
    'html:not(#_) .x-drawer-stats{font-size:14px!important;color:var(--text-secondary)!important}',

    /* ===== Perfil ===== */
    'html:not(#_) .x-profile-top-bar button,html:not(#_) .x-profile-banner button{' +
      'background:rgba(15,20,25,.55)!important;color:#fff!important;border-radius:50%!important;backdrop-filter:blur(6px)}',
    'html:not(#_) .x-btn-following,html:not(#_) .x-profile-details .x-btn{border-radius:999px!important;font-weight:700!important}',
    'html:not(#_) .x-profile-bio{font-size:15px!important;line-height:1.45!important}',
    'html:not(#_) .x-profile-meta-row{font-size:14px!important;color:var(--text-secondary)!important}',

    /* ===== Busca ===== */
    'html:not(#_) .x-search-input-wrap,html:not(#_) .x-search-box input{border-radius:999px!important}',
    'html:not(#_) .x-search-dropdown{border-radius:16px!important}',
    'html:not(#_) .x-explore-trend-desc{color:var(--text-secondary)!important;font-size:13px!important}',
    'html:not(#_) .x-search-dropdown-item-title{font-weight:700!important;font-size:15px!important}',
    'html:not(#_) .x-search-dropdown-item-sub{color:var(--text-secondary)!important;font-size:13px!important}',

    /* ===== Notificações ===== */
    'html:not(#_) .x-notif-item{padding:12px 16px!important;gap:12px!important}',
    'html:not(#_) .x-notif-icon-col{width:28px!important;flex:none!important;text-align:right}',
    'html:not(#_) .x-notif-icon svg{width:24px!important;height:24px!important}',
    'html:not(#_) .x-notif-unread-dot{background:var(--text-primary)!important}',

    /* ===== Vídeo/imagem fullscreen ===== */
    'html:not(#_) .x-lightbox{background:#000!important}',
    'html:not(#_) .x-lightbox-topbar{padding:12px 16px!important}',
    'html:not(#_) .x-lightbox-btn{width:40px!important;height:40px!important;border-radius:50%!important;background:rgba(15,20,25,.55)!important;color:#fff!important;backdrop-filter:blur(6px)}',
    'html:not(#_) .x-lightbox-caption{font-size:15px!important;line-height:1.45!important}',

    /* ===== Space preview (sheet inferior) ===== */
    'html:not(#_) .x-space-pill{border-radius:16px!important}',
    'html:not(#_) .x-space-room{border-radius:24px 24px 0 0!important}',
    'html:not(#_) .x-btn-space{border-radius:999px!important;font-weight:700!important;min-height:44px!important}',

    /* ===== Estados: spinner cinza, skeleton pulsante ===== */
    '.rx-spinner{width:28px;height:28px;border-radius:50%;border:3px solid var(--border);border-top-color:var(--text-secondary);animation:rx-spin .8s linear infinite;margin:24px auto}',
    '@keyframes rx-spin{to{transform:rotate(360deg)}}',
    '.rx-skeleton{border-radius:12px;background:color-mix(in srgb,var(--text-primary) 8%,transparent);animation:rx-pulse 1.4s ease-in-out infinite}',
    '@keyframes rx-pulse{0%,100%{opacity:.55}50%{opacity:1}}',
    '@media (prefers-reduced-motion:reduce){.rx-spinner,.rx-skeleton{animation:none}}'
  ].join('\n');
  var style = document.createElement('style');
  style.id = 'referencia-x';
  style.textContent = css;
  document.head.appendChild(style);

  /* Barra recolhe ao rolar para baixo, volta ao subir/parar (celular) */
  var lastY = window.scrollY || 0, timer = null, ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var y = window.scrollY || 0;
      if (window.innerWidth <= 767) {
        if (y > lastY + 8 && y > 120) document.documentElement.classList.add('rx-nav-collapsed');
        else if (y < lastY - 4 || y < 60) document.documentElement.classList.remove('rx-nav-collapsed');
      }
      lastY = y;
      clearTimeout(timer);
      timer = setTimeout(function () {
        document.documentElement.classList.remove('rx-nav-collapsed');
      }, 900);
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  /* Autoplay mudo de vídeo no feed quando visível, pausa fora da tela */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var v = e.target;
        if (e.isIntersecting && e.intersectionRatio >= 0.6) {
          v.muted = true; v.playsInline = true;
          var p = v.play(); if (p && p.catch) p.catch(function () {});
        } else if (!v.paused && v.dataset.rxUser !== '1') {
          v.pause();
        }
      });
    }, { threshold: [0, 0.6] });
    var seen = new WeakSet();
    function scan() {
      document.querySelectorAll('.x-home-feed video, .x-post video').forEach(function (v) {
        if (!seen.has(v)) { seen.add(v); io.observe(v); }
      });
    }
    scan();
    new MutationObserver(scan).observe(document.body, { childList: true, subtree: true });
  }
})();
