/* Segunda leva de referências do X aplicadas à Scørp (pedido do Italo,
   2026-12-21/22) — camada sobre o design original, identidade Scørp:
   cinza/preto/branco, sem azul de destaque, modais cinza opaco.
   Space preview/por dentro/miniplayer, DM, Listas, Comunidades,
   Premium, Artigos, História, menus ancorados, skeleton e toast.
   Relatório em docs/REFERENCIA-X.md. */
(function () {
  var css = [
    /* ===== Space: preview (sheet inferior) ===== */
    'html:not(#_) .x-space-room-overlay{background:rgba(0,0,0,.65)!important;backdrop-filter:blur(4px)}',
    'html:not(#_) .x-space-room{border-radius:24px 24px 0 0!important;background:var(--bg-elevated)!important;' +
      'box-shadow:0 -16px 48px rgba(0,0,0,.45)!important;padding:12px 16px calc(20px + var(--safe-bottom,0px))!important}',
    'html:not(#_) .x-space-card{border-radius:16px!important;border:1px solid var(--border)!important;padding:16px!important}',
    'html:not(#_) .x-space-embed{border-radius:16px!important;border:1px solid var(--border)!important;padding:12px 16px!important}',
    'html:not(#_) .x-space-embed-top{gap:12px!important}',
    'html:not(#_) .x-space-embed-host-avatar{width:40px!important;height:40px!important;border-radius:50%!important}',
    'html:not(#_) .x-space-embed-title{font-size:17px!important;font-weight:700!important;line-height:1.35!important}',
    'html:not(#_) .x-space-embed-meta,html:not(#_) .x-space-embed-host{font-size:14px!important;color:var(--text-secondary)!important}',
    'html:not(#_) .x-space-embed-status,html:not(#_) .x-space-listening-tag{font-weight:700!important;letter-spacing:.04em}',
    'html:not(#_) .x-space-embed-btn{border-radius:999px!important;font-weight:700!important;min-height:40px!important;padding:0 20px!important}',
    'html:not(#_) .x-sidebar-space-item{border-radius:16px!important;padding:12px!important;gap:12px!important}',
    'html:not(#_) .x-sidebar-space-title{font-size:15px!important;font-weight:700!important;line-height:1.35!important}',
    'html:not(#_) .x-sidebar-space-meta{font-size:13px!important;color:var(--text-secondary)!important}',
    'html:not(#_) .x-spaces-page{padding-bottom:96px!important}',

    /* ===== Space: miniplayer em pílula flutuante ===== */
    'html:not(#_) .x-space-mini-dock{left:12px!important;right:12px!important;border-radius:999px!important;' +
      'border:1px solid var(--border)!important;background:color-mix(in srgb,var(--bg-elevated) 88%,transparent)!important;' +
      'backdrop-filter:blur(18px) saturate(1.4);-webkit-backdrop-filter:blur(18px) saturate(1.4);' +
      'box-shadow:0 12px 36px rgba(0,0,0,.4)!important;padding:8px 12px!important;min-height:56px!important}',
    '@media (max-width:767px){html:not(#_) .x-space-mini-dock{bottom:calc(78px + var(--safe-bottom,0px))!important}}',
    'html:not(#_) .x-sidebar-space-wave{display:inline-flex;align-items:flex-end;gap:2px;height:14px}',
    'html:not(#_) .x-sidebar-space-wave i,html:not(#_) .x-sidebar-space-wave span{width:3px;border-radius:2px;background:var(--text-primary);animation:rx-wave 1s ease-in-out infinite}',
    '@keyframes rx-wave{0%,100%{transform:scaleY(.45)}50%{transform:scaleY(1)}}',

    /* ===== DM: caixa de entrada, busca, filtro, nova mensagem ===== */
    'html:not(#_) .x-dm-list-header{padding:8px 16px!important;gap:12px!important}',
    'html:not(#_) .x-dm-search-wrap{padding:8px 16px!important}',
    'html:not(#_) .x-dm-search-wrap input,html:not(#_) .x-dm-new-modal-search input{border-radius:999px!important;' +
      'background:var(--bg-elevated)!important;border:1px solid transparent!important;min-height:40px!important;padding:0 16px!important;font-size:15px!important}',
    'html:not(#_) .x-dm-search-wrap input:focus,html:not(#_) .x-dm-new-modal-search input:focus{border-color:var(--border)!important;outline:none!important}',
    'html:not(#_) .x-dm-tabs{gap:8px!important;padding:4px 16px 8px!important}',
    'html:not(#_) .x-dm-conv-item{padding:12px 16px!important;gap:12px!important;min-height:72px!important}',
    'html:not(#_) .x-dm-conv-name{font-size:15px!important;font-weight:700!important}',
    'html:not(#_) .x-dm-conv-handle,html:not(#_) .x-dm-conv-time{font-size:14px!important;color:var(--text-secondary)!important}',
    'html:not(#_) .x-dm-conv-preview{font-size:15px!important;color:var(--text-secondary)!important;line-height:1.4!important}',
    'html:not(#_) .x-dm-unread-badge{background:var(--text-primary)!important;color:var(--bg)!important;font-weight:700!important}',
    'html:not(#_) .x-dm-empty-chat{padding:48px 32px!important;text-align:center;color:var(--text-secondary)!important;font-size:15px!important;line-height:1.5!important}',
    'html:not(#_) .x-dm-picker-panel{border-radius:24px!important}',
    'html:not(#_) .x-dm-new-user-row{min-height:64px!important;padding:10px 16px!important;gap:12px!important}',
    'html:not(#_) .x-dm-bubble{border-radius:20px!important;padding:10px 14px!important;font-size:15px!important;line-height:1.45!important}',
    'html:not(#_) .x-dm-input-pill{border-radius:999px!important;border:1px solid var(--border)!important;padding:6px 8px 6px 16px!important}',
    'html:not(#_) .x-dm-textarea{font-size:15px!important;line-height:1.4!important}',
    'html:not(#_) .x-dm-send-btn{width:36px!important;height:36px!important;border-radius:50%!important;flex:none}',
    'html:not(#_) .x-dm-thread-intro-name{font-size:20px!important;font-weight:700!important}',
    'html:not(#_) .x-dm-thread-intro-handle,html:not(#_) .x-dm-thread-intro-meta{font-size:14px!important;color:var(--text-secondary)!important}',
    'html:not(#_) .x-dm-reaction-pill{border-radius:999px!important;border:1px solid var(--border)!important;padding:2px 8px!important}',
    'html:not(#_) .x-dm-react-picker{border-radius:999px!important;box-shadow:var(--shadow-popover)!important;padding:6px 10px!important}',

    /* ===== Listas: fixadas, suas, criar ===== */
    'html:not(#_) .x-list-section{padding:16px!important}',
    'html:not(#_) .x-list-section-title{font-size:20px!important;font-weight:700!important;margin-bottom:4px!important}',
    'html:not(#_) .x-list-row{min-height:72px!important;padding:12px 16px!important;gap:12px!important}',
    'html:not(#_) .x-list-thumb{width:48px!important;height:48px!important;border-radius:12px!important;flex:none}',
    'html:not(#_) .x-list-row-title{font-size:15px!important;font-weight:700!important}',
    'html:not(#_) .x-list-row-desc,html:not(#_) .x-list-row-meta{font-size:14px!important;color:var(--text-secondary)!important;line-height:1.4!important}',
    'html:not(#_) .x-list-pinned-strip{gap:12px!important;padding:8px 16px!important;scrollbar-width:none}',
    'html:not(#_) .x-list-pinned-card{border-radius:16px!important;border:1px solid var(--border)!important;padding:12px!important}',
    'html:not(#_) .x-list-name-input,html:not(#_) .x-list-desc-input{border-radius:12px!important;border:1px solid var(--border)!important;' +
      'padding:14px 16px!important;font-size:15px!important;background:transparent!important}',
    'html:not(#_) .x-list-name-input:focus,html:not(#_) .x-list-desc-input:focus{outline:none!important;border-color:var(--text-secondary)!important}',
    'html:not(#_) .x-list-switch-row{min-height:56px!important;padding:8px 0!important;gap:16px!important}',
    'html:not(#_) .x-list-detail-hero{border-radius:0!important}',
    'html:not(#_) .x-list-detail-title{font-size:20px!important;font-weight:700!important}',
    'html:not(#_) .x-list-detail-desc{font-size:15px!important;color:var(--text-secondary)!important;line-height:1.45!important}',
    'html:not(#_) .x-list-member-item{min-height:64px!important;padding:10px 16px!important;gap:12px!important}',

    /* ===== Comunidades: explorar, página, sobre ===== */
    'html:not(#_) .x-comm-grid{gap:16px!important;padding:16px!important}',
    'html:not(#_) .x-comm-card{border-radius:16px!important;border:1px solid var(--border)!important;overflow:hidden!important}',
    'html:not(#_) .x-comm-card-body{padding:16px!important}',
    'html:not(#_) .x-comm-card-title{font-size:17px!important;font-weight:700!important;line-height:1.35!important}',
    'html:not(#_) .x-comm-card-desc{font-size:14px!important;color:var(--text-secondary)!important;line-height:1.45!important}',
    'html:not(#_) .x-comm-category-badge{border-radius:999px!important;background:var(--bg-elevated)!important;' +
      'border:1px solid var(--border)!important;padding:4px 12px!important;font-size:13px!important;font-weight:600!important}',
    'html:not(#_) .x-comm-hero-banner-wrap{border-radius:0!important}',
    'html:not(#_) .x-comm-hero-body{padding:16px!important}',
    'html:not(#_) .x-comm-hero-title{font-size:24px!important;font-weight:700!important;line-height:1.25!important}',
    'html:not(#_) .x-comm-hero-desc{font-size:15px!important;color:var(--text-secondary)!important;line-height:1.5!important}',
    'html:not(#_) .x-comm-avatar-stack img{border:2px solid var(--bg)!important;border-radius:50%!important}',
    'html:not(#_) .x-comm-joined-pill{border-radius:999px!important;font-weight:700!important;min-height:36px!important;padding:0 16px!important}',
    'html:not(#_) .x-comm-about{padding:16px!important}',
    'html:not(#_) .x-comm-about-title{font-size:20px!important;font-weight:700!important;margin:20px 0 8px!important}',
    'html:not(#_) .x-comm-rule-item{gap:12px!important;padding:12px 0!important;font-size:15px!important;line-height:1.5!important}',
    'html:not(#_) .x-comm-rule-num{font-weight:700!important;color:var(--text-secondary)!important;flex:none}',
    'html:not(#_) .x-comm-mod-list{gap:4px!important}',
    'html:not(#_) .x-comm-cat-picker{gap:8px!important;padding:8px 16px!important;scrollbar-width:none}',

    /* ===== Premium: segmentado, benefícios, preços ===== */
    'html:not(#_) .x-modal-tabs{gap:4px!important;background:var(--bg-elevated)!important;border-radius:999px!important;padding:4px!important}',
    'html:not(#_) .x-modal-tabs button{border-radius:999px!important;min-height:36px!important;padding:0 16px!important;font-weight:700!important;font-size:14px!important}',
    'html:not(#_) .x-modal-section{padding:16px!important}',
    'html:not(#_) .x-modal-section-title{font-size:17px!important;font-weight:700!important;margin-bottom:8px!important}',

    /* ===== Artigos: lista, editor, excluir ===== */
    'html:not(#_) .x-composer-article-input{font-size:17px!important;line-height:1.6!important}',
    'html:not(#_) .x-quote-article-title{font-size:17px!important;font-weight:700!important;line-height:1.35!important}',
    'html:not(#_) .x-article-badge{border-radius:999px!important;padding:2px 10px!important;font-size:12px!important;font-weight:700!important}',
    'html:not(#_) .x-modal-post-preview-article{border-radius:16px!important;border:1px solid var(--border)!important;padding:16px!important}',
    'html:not(#_) .x-modal-confirm-copy{font-size:15px!important;color:var(--text-secondary)!important;line-height:1.5!important}',
    'html:not(#_) .x-modal-confirm-actions{gap:12px!important;padding:16px!important}',
    'html:not(#_) .x-modal-confirm-actions button{border-radius:999px!important;min-height:48px!important;font-weight:700!important;width:100%}',
    'html:not(#_) .x-btn-danger{color:#e5484d!important}',

    /* ===== História: salvos e curtidas ===== */
    'html:not(#_) .x-bookmarks-page{padding-bottom:96px!important}',
    'html:not(#_) .x-bm-folders-row{gap:8px!important;padding:8px 16px!important;scrollbar-width:none}',
    'html:not(#_) .x-bm-folder-pill{border-radius:999px!important;border:1px solid var(--border)!important;' +
      'padding:8px 16px!important;font-size:14px!important;font-weight:600!important;min-height:36px!important}',
    'html:not(#_) .x-bm-search-row{padding:8px 16px!important}',
    'html:not(#_) .x-bm-search-row input{border-radius:999px!important;background:var(--bg-elevated)!important;' +
      'border:1px solid transparent!important;min-height:40px!important;padding:0 16px!important;font-size:15px!important}',
    'html:not(#_) .x-modal-empty{padding:48px 32px!important;text-align:center;color:var(--text-secondary)!important;font-size:15px!important;line-height:1.5!important}',

    /* ===== Menus flutuantes ancorados, sheet, diálogo ===== */
    'html:not(#_) .x-popover{animation:rx-pop .16s cubic-bezier(.22,1,.36,1);transform-origin:top center}',
    '@keyframes rx-pop{from{opacity:0;transform:scale(.96) translateY(-4px)}to{opacity:1;transform:none}}',
    'html:not(#_) .x-reply-sheet-backdrop{background:rgba(0,0,0,.65)!important;backdrop-filter:blur(4px)}',
    'html:not(#_) .x-reply-sheet{border-radius:24px 24px 0 0!important;background:var(--bg-elevated)!important;' +
      'box-shadow:0 -16px 48px rgba(0,0,0,.45)!important;padding:8px 16px calc(20px + var(--safe-bottom,0px))!important}',
    'html:not(#_) .x-reply-sheet-handle{width:40px!important;height:4px!important;border-radius:2px!important;' +
      'background:var(--border)!important;margin:8px auto 16px!important}',
    'html:not(#_) .x-reply-sheet-title{font-size:20px!important;font-weight:700!important}',
    'html:not(#_) .x-reply-sheet-chip{border-radius:999px!important;border:1px solid var(--border)!important;padding:8px 16px!important;font-weight:600!important}',
    'html:not(#_) .x-modal-backdrop{background:rgba(0,0,0,.65)!important;backdrop-filter:blur(4px)}',
    'html:not(#_) .x-modal{box-shadow:0 24px 64px rgba(0,0,0,.5)!important}',
    'html:not(#_) .x-detail-reply-sort-bar{padding:12px 16px!important;gap:8px!important}',
    'html:not(#_) .x-detail-reply-sort-btn{font-size:14px!important;font-weight:600!important;color:var(--text-secondary)!important}',

    /* ===== Skeleton pulsante e toast em pílula ===== */
    '.rx-skeleton-row{display:flex;gap:12px;padding:16px}',
    '.rx-skeleton-avatar{width:40px;height:40px;border-radius:50%;flex:none}',
    '.rx-skeleton-lines{flex:1;display:flex;flex-direction:column;gap:8px;padding-top:4px}',
    '.rx-skeleton-line{height:12px;border-radius:6px}',
    '.rx-toast{position:fixed;left:50%;transform:translateX(-50%) translateY(16px);z-index:99990;' +
      'bottom:calc(84px + var(--safe-bottom,0px));max-width:min(92vw,480px);padding:12px 20px;border-radius:999px;' +
      'background:color-mix(in srgb,var(--bg-elevated,#202327) 92%,transparent);color:var(--text-primary,#fff);' +
      'border:1px solid var(--border,#2f3336);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);' +
      'box-shadow:0 12px 36px rgba(0,0,0,.4);font-size:15px;font-weight:600;text-align:center;' +
      'opacity:0;pointer-events:none;transition:opacity .25s ease,transform .32s cubic-bezier(.22,1,.36,1)}',
    '.rx-toast.is-on{opacity:1;transform:translateX(-50%) translateY(0)}',
    '@media (prefers-reduced-motion:reduce){html:not(#_) .x-popover{animation:none}' +
      'html:not(#_) .x-sidebar-space-wave i,html:not(#_) .x-sidebar-space-wave span{animation:none}' +
      '.rx-toast{transition:opacity .01s}}'
  ].join('\n');
  var style = document.createElement('style');
  style.id = 'referencia-x2';
  style.textContent = css;
  document.head.appendChild(style);

  /* Toast em pílula translúcida acima da barra inferior */
  var toastEl = null, toastTimer = null;
  window.__SCORP_TOAST__ = function (msg) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'rx-toast';
      toastEl.setAttribute('role', 'status');
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    requestAnimationFrame(function () { toastEl.classList.add('is-on'); });
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('is-on'); }, 3200);
  };
})();
