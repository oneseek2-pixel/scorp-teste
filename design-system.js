/* Design System da Scørp (especificação do Italo, 2026-12-22) — os 15
   itens aplicados em todo o site, por cima das camadas aprovadas sem
   desfazer nenhuma: topbar neblina, modal novo dos três pontinhos,
   skeleton acoplado e linha fininha só no feed/comentários continuam.
   Escala única: espaçamento 4/8/12/16/24/32/48, raios 6/10/14/20,
   tipografia título principal/seção/texto/legenda, botão principal e
   secundário padronizados, tokens de cor nos três temas. */
(function () {
  var css = [
    /* ============ TOKENS (item 9: cores com sistema) ============ */
    ':root{' +
      '--ds-4:4px;--ds-8:8px;--ds-12:12px;--ds-16:16px;--ds-24:24px;--ds-32:32px;--ds-48:48px;' +
      '--ds-r6:6px;--ds-r10:10px;--ds-r14:14px;--ds-r20:20px;' +
      '--ds-font:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;' +
      '--ds-title:24px;--ds-section:17px;--ds-body:15px;--ds-caption:13px;--ds-micro:12px;' +
      '--ds-ease:cubic-bezier(.32,.72,.24,1);--ds-fast:160ms;--ds-med:240ms;' +
      '--ds-shadow:0 8px 32px rgba(0,0,0,.28);--ds-shadow-sm:0 2px 12px rgba(0,0,0,.18);' +
      '--ds-z-nav:900;--ds-z-fab:910;--ds-z-sheet:1000;--ds-z-modal:1100;--ds-z-toast:1200;' +
      '--ds-safe-b:env(safe-area-inset-bottom,0px);--ds-safe-t:env(safe-area-inset-top,0px)}',
    /* Contraste do secundário suficiente nos três temas */
    '[data-theme="lights-out"],:root:not([data-theme]){--ds-muted:#9aa3ab;--ds-faint:#7d868f}',
    '[data-theme="dim"]{--ds-muted:#a7b0ba;--ds-faint:#8b95a1}',
    '[data-theme="light"]{--ds-muted:#536471;--ds-faint:#6b7a87;--ds-shadow:0 8px 32px rgba(15,20,25,.14);--ds-shadow-sm:0 2px 12px rgba(15,20,25,.10)}',

    /* ============ 5. TIPOGRAFIA: uma família, escala global ============ */
    'html:not(#_) body,html:not(#_) button,html:not(#_) input,html:not(#_) textarea,html:not(#_) select{' +
      'font-family:var(--ds-font)!important;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}',
    'html:not(#_) body{font-size:var(--ds-body)!important;line-height:1.5!important}',
    'html:not(#_) h1,html:not(#_) .rx4-title,html:not(#_) .s9-title{font-size:var(--ds-title)!important;' +
      'line-height:1.2!important;font-weight:800!important;letter-spacing:-.01em;text-wrap:balance}',
    'html:not(#_) h2,html:not(#_) .x-modal-section-title,html:not(#_) .x-list-section-title,' +
    'html:not(#_) .delta-set-section-label,html:not(#_) .x-shortcuts-group-title{' +
      'font-size:var(--ds-section)!important;line-height:1.3!important;font-weight:700!important;letter-spacing:-.01em}',
    'html:not(#_) .x-header-title{font-size:20px!important;line-height:1.25!important;font-weight:800!important;letter-spacing:-.01em}',
    'html:not(#_) .x-header-subtitle,html:not(#_) .x-post-handle,html:not(#_) .x-post-time,' +
    'html:not(#_) .x-user-row-handle,html:not(#_) .x-trend-meta,html:not(#_) .delta-set-row-desc,' +
    'html:not(#_) .x-list-row-meta,html:not(#_) .s9-item-meta{font-size:var(--ds-caption)!important;' +
      'line-height:1.45!important;color:var(--ds-muted)!important;font-weight:400!important}',
    'html:not(#_) .x-post-text{font-size:var(--ds-body)!important;line-height:1.5!important;overflow-wrap:break-word}',
    'html:not(#_) .scorp-article-card-title{line-height:1.3!important;text-wrap:balance}',
    'html:not(#_) .scorp-article-card-subtitle{line-height:1.5!important;color:var(--ds-muted)!important}',

    /* ============ 2. HIERARQUIA: secundário não compete ============ */
    'html:not(#_) .x-post-name,html:not(#_) .x-user-row-name,html:not(#_) .x-list-row-title,' +
    'html:not(#_) .delta-set-row-title{font-size:var(--ds-body)!important;font-weight:700!important;line-height:1.35!important}',
    'html:not(#_) .x-trend-topic{font-weight:700!important}',
    'html:not(#_) .x-explore-category-count{color:var(--ds-faint)!important;font-weight:400!important}',

    /* ============ 1. ESPAÇAMENTO: margens iguais entre páginas ============ */
    'html:not(#_) .x-main{min-width:0!important}',
    'html:not(#_) .delta-settings-root,html:not(#_) .x-settings-page,html:not(#_) .s9-wrap,' +
    'html:not(#_) .rx4-wrap,html:not(#_) .x-bookmarks-page,html:not(#_) .x-spaces-page{' +
      'padding-left:var(--ds-16)!important;padding-right:var(--ds-16)!important}',
    '@media (min-width:768px){html:not(#_) .delta-settings-root,html:not(#_) .x-settings-page,' +
      'html:not(#_) .s9-wrap,html:not(#_) .rx4-wrap{padding-left:var(--ds-24)!important;padding-right:var(--ds-24)!important}}',
    'html:not(#_) .x-form-group{margin-bottom:var(--ds-24)!important}',
    'html:not(#_) .x-form-label{margin-bottom:var(--ds-8)!important;font-size:var(--ds-caption)!important;' +
      'color:var(--ds-muted)!important;font-weight:600!important}',
    'html:not(#_) .x-modal-section{margin-bottom:var(--ds-24)!important}',
    'html:not(#_) .x-modal-section-title{margin-bottom:var(--ds-12)!important}',

    /* ============ 3. ALINHAMENTO padronizado ============ */
    'html:not(#_) .delta-set-row,html:not(#_) .x-user-row,html:not(#_) .x-list-row,' +
    'html:not(#_) .x-dm-conv-item,html:not(#_) .x-drawer-item,html:not(#_) .x-settings-item,' +
    'html:not(#_) .x-popover-item,html:not(#_) .scorp-options-item{align-items:center!important}',
    'html:not(#_) .x-nav-icon-wrap,html:not(#_) .x-notif-icon-col,html:not(#_) .delta-set-row-icon{' +
      'display:flex!important;align-items:center!important;justify-content:center!important;flex:0 0 auto!important}',
    'html:not(#_) .x-post-actions{align-items:center!important}',
    'html:not(#_) img,html:not(#_) video{vertical-align:middle}',

    /* ============ 4. SEM CAIXA DENTRO DE CAIXA ============ */
    'html:not(#_) .delta-set-card,html:not(#_) .delta-set-group,html:not(#_) .x-connect-card,' +
    'html:not(#_) .x-list-card,html:not(#_) .x-comm-card,html:not(#_) .scorp-prem-bento-card,' +
    'html:not(#_) .scorp-prem-other-card{border:none!important;box-shadow:none!important}',
    'html:not(#_) .x-modal-divider,html:not(#_) .x-popover-divider,html:not(#_) .x-settings-divider,' +
    'html:not(#_) .delta-set-divider,html:not(#_) .scorp-sheet-divider,html:not(#_) .sp-divider,' +
    'html:not(#_) .x-dm-divider{display:none!important}',
    'html:not(#_) .x-poll-box{border:none!important}',

    /* ============ 6. RESPONSIVIDADE: nada cortado nem fora da tela ============ */
    'html,body{overflow-x:clip!important;max-width:100vw}',
    'html:not(#_) img,html:not(#_) video,html:not(#_) canvas{max-width:100%!important;height:auto}',
    'html:not(#_) .x-media-item img,html:not(#_) .x-media-item video{height:100%!important;object-fit:cover}',
    'html:not(#_) .x-post-text,html:not(#_) .x-profile-bio,html:not(#_) .x-dm-bubble{overflow-wrap:anywhere}',
    'html:not(#_) button{max-width:100%}',
    '@media (min-width:768px) and (max-width:1024px){html:not(#_) .x-main{max-width:680px!important;margin-inline:auto!important}}',

    /* ============ 7. ÍCONES: família única, tamanho/stroke padrão ============ */
    'html:not(#_) .x-mobile-nav-btn svg,html:not(#_) .x-drawer-item svg{width:24px!important;height:24px!important}',
    'html:not(#_) .x-action-btn svg,html:not(#_) .x-icon-btn svg,html:not(#_) .delta-set-row-icon svg,' +
    'html:not(#_) .x-settings-row-icon svg{width:20px!important;height:20px!important}',
    'html:not(#_) .scorp-options-item svg,html:not(#_) .x-popover-item svg{width:22px!important;height:22px!important}',
    'html:not(#_) svg[stroke]{stroke-width:1.8}',

    /* ============ BOTÕES principal/secundário padronizados ============ */
    'html:not(#_) .x-btn-primary,html:not(#_) .delta-btn-solid,html:not(#_) .rx4-cta,html:not(#_) .s9-send{' +
      'min-height:48px!important;padding:0 var(--ds-24)!important;font-size:var(--ds-body)!important;' +
      'font-weight:700!important;border-radius:var(--ds-r14)!important;border:none!important}',
    'html:not(#_) .x-btn,html:not(#_) .delta-btn-outline,html:not(#_) .rx4-cta2{' +
      'min-height:44px!important;padding:0 var(--ds-16)!important;font-size:var(--ds-body)!important;' +
      'font-weight:600!important;border-radius:var(--ds-r14)!important}',
    'html:not(#_) .x-sidebar-follow-btn,html:not(#_) .x-follow-hover{min-height:36px!important;' +
      'padding:0 var(--ds-16)!important;font-size:14px!important;font-weight:700!important}',
    'html:not(#_) .delta-btn-danger{color:var(--danger,#e5484d)!important}',

    /* ============ 8. MODAIS dimensionados, scroll interno ============ */
    'html:not(#_) .x-modal{width:min(560px,calc(100vw - 32px))!important;max-height:calc(100dvh - 48px)!important;' +
      'overflow-y:auto!important;overscroll-behavior:contain;border-radius:var(--ds-r20)!important;' +
      'padding:var(--ds-24) var(--ds-16)!important;box-shadow:var(--ds-shadow)!important}',
    'html:not(#_) .x-popover{border-radius:var(--ds-r14)!important;box-shadow:var(--ds-shadow)!important;' +
      'padding:var(--ds-8)!important;max-width:calc(100vw - 32px)!important}',
    'html:not(#_) .x-modal-header{margin-bottom:var(--ds-16)!important;align-items:center!important}',
    'html:not(#_) .x-modal-title{font-size:20px!important;font-weight:800!important;line-height:1.25!important}',
    'html:not(#_) .x-modal-footer{margin-top:var(--ds-24)!important;gap:var(--ds-12)!important}',
    'html:not(#_) .x-modal-confirm-actions{gap:var(--ds-12)!important}',
    'html:not(#_) .x-modal-backdrop,html:not(#_) .scorp-sheet-backdrop,html:not(#_) .x-reply-sheet-backdrop{' +
      'backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}',

    /* ============ 10. FLUTUANTES sem cobrir conteúdo ============ */
    'html:not(#_) .x-mobile-bottom-nav{padding-bottom:var(--ds-safe-b)!important;z-index:var(--ds-z-nav)!important}',
    'html:not(#_) .scorp-android-fab{bottom:calc(88px + var(--ds-safe-b))!important;z-index:var(--ds-z-fab)!important}',
    '@media (max-width:767px){html:not(#_) .x-main{padding-bottom:calc(96px + var(--ds-safe-b))!important}}',
    'html:not(#_) .x-dm-input-pill{margin-bottom:var(--ds-safe-b)}',

    /* ============ 11. ANIMAÇÕES discretas com feedback ============ */
    'html:not(#_) button,html:not(#_) a,html:not(#_) .x-tab,html:not(#_) .delta-set-row,' +
    'html:not(#_) .x-user-row,html:not(#_) .x-trend-item{transition:background-color var(--ds-fast) ease,' +
      'opacity var(--ds-fast) ease,transform var(--ds-fast) var(--ds-ease)}',
    'html:not(#_) button:active,html:not(#_) .x-tab:active{transform:scale(.97)}',
    '@media (hover:hover){html:not(#_) .x-trend-item:hover,html:not(#_) .x-user-row:hover,' +
      'html:not(#_) .delta-set-row:hover,html:not(#_) .x-popover-item:hover{background:rgba(127,140,150,.10)!important}}',
    '@media (prefers-reduced-motion:reduce){html:not(#_) *,html:not(#_) *::before,html:not(#_) *::after{' +
      'animation-duration:.01ms!important;transition-duration:.01ms!important}}',

    /* ============ 12. DENSIDADE por componente ============ */
    'html:not(#_) .x-user-row,html:not(#_) .x-list-row,html:not(#_) .x-list-member-item{' +
      'min-height:64px!important;padding:var(--ds-12) var(--ds-16)!important;gap:var(--ds-12)!important}',
    'html:not(#_) .x-trend-item{padding:var(--ds-12) var(--ds-16)!important}',
    'html:not(#_) .x-notif-item,html:not(#_) .x-notification-item{padding:var(--ds-12) var(--ds-16)!important;gap:var(--ds-12)!important}',
    'html:not(#_) .x-dm-conv-item{min-height:72px!important;padding:var(--ds-12) var(--ds-16)!important;gap:var(--ds-12)!important}',
    'html:not(#_) .x-input,html:not(#_) .delta-select,html:not(#_) .x-list-name-input,' +
    'html:not(#_) .x-list-desc-input{min-height:48px!important;padding:0 var(--ds-16)!important;' +
      'font-size:var(--ds-body)!important;border-radius:var(--ds-r14)!important}',
    'html:not(#_) .x-poll-input-wrap{min-height:48px!important;border-radius:var(--ds-r14)!important}',

    /* ============ 13. ESTADOS previstos ============ */
    'html:not(#_) button:disabled,html:not(#_) [aria-disabled="true"]{opacity:.45!important;pointer-events:none!important}',
    'html:not(#_) :focus-visible{outline:2px solid var(--ds-muted)!important;outline-offset:2px!important}',
    'html:not(#_) .x-modal-empty,html:not(#_) .x-search-dropdown-empty,html:not(#_) .s9-empty,' +
    'html:not(#_) .x-dm-empty-chat,html:not(#_) .x-dm-gif-empty{padding:var(--ds-48) var(--ds-24)!important;' +
      'text-align:center!important;color:var(--ds-muted)!important;font-size:var(--ds-body)!important;line-height:1.55!important}',
    'html:not(#_) .x-modal-field-error,html:not(#_) .x-edit-profile-media-error{' +
      'color:var(--danger,#e5484d)!important;font-size:var(--ds-caption)!important;margin-top:var(--ds-8)!important}',
    'html:not(#_) .x-modal-field-hint{color:var(--ds-muted)!important;font-size:var(--ds-caption)!important;margin-top:var(--ds-8)!important}',
    'html:not(#_) input[aria-invalid="true"]{border-color:var(--danger,#e5484d)!important}',

    /* ============ 14/15. CONSISTÊNCIA e acabamento: raios 6/10/14/20 ============ */
    'html:not(#_) .x-media-grid,html:not(#_) .x-media-item,html:not(#_) .x-comm-card,' +
    'html:not(#_) .x-list-card,html:not(#_) .scorp-article-card,html:not(#_) .x-space-card,' +
    'html:not(#_) .x-explore-space-card{border-radius:var(--ds-r14)!important;overflow:hidden}',
    'html:not(#_) .x-eco-chip,html:not(#_) .x-space-pill,html:not(#_) .s9-chip,html:not(#_) .sp-topic-chip{' +
      'border-radius:var(--ds-r10)!important;min-height:32px!important;padding:0 var(--ds-12)!important;' +
      'font-size:var(--ds-caption)!important;font-weight:600!important}',
    'html:not(#_) .x-search-dropdown{border-radius:var(--ds-r14)!important;box-shadow:var(--ds-shadow)!important;' +
      'padding:var(--ds-8)!important}',
    'html:not(#_) .x-search-dropdown-item{min-height:56px!important;padding:var(--ds-8) var(--ds-12)!important;' +
      'border-radius:var(--ds-r10)!important;align-items:center!important}',
    'html:not(#_) .x-dm-bubble{border-radius:var(--ds-r20)!important;padding:var(--ds-12) var(--ds-16)!important;' +
      'line-height:1.45!important}',
    'html:not(#_) .x-poll-result{border-radius:var(--ds-r10)!important;min-height:40px!important}',
    'html:not(#_) ::-webkit-scrollbar{width:6px;height:6px}',
    'html:not(#_) ::-webkit-scrollbar-thumb{background:rgba(127,140,150,.35);border-radius:var(--ds-r6)}',
    'html:not(#_) ::-webkit-scrollbar-track{background:transparent}',
    'html:not(#_) .x-post-name,html:not(#_) .x-user-row-name,html:not(#_) .x-list-row-title,' +
    'html:not(#_) .x-trend-topic{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    /* Avatar com tamanho reservado: nada muda de tamanho ao carregar */
    'html:not(#_) .x-avatar,html:not(#_) .x-post-avatar{flex:0 0 auto!important;object-fit:cover}'
  ].join('\n');

  var style = document.createElement('style');
  style.id = 'scorp-design-system';
  style.textContent = css;
  document.head.appendChild(style);

  /* Imagens sem salto de layout: decodificação assíncrona e lazy fora
     da primeira tela (item 15). Não mexe em mídia de post visível. */
  function tune(img) {
    if (img.dataset.dsTuned) return;
    img.dataset.dsTuned = '1';
    img.decoding = 'async';
    var r = img.getBoundingClientRect();
    if (r.top > window.innerHeight * 1.5 && !img.loading) img.loading = 'lazy';
  }
  function scan() { document.querySelectorAll('img').forEach(tune); }
  scan();
  var pending = false;
  new MutationObserver(function () {
    if (pending) return;
    pending = true;
    requestAnimationFrame(function () { pending = false; scan(); });
  }).observe(document.body, { childList: true, subtree: true });
})();
