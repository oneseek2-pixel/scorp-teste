/* Capricho 2 pedido pelo Italo em 2026-12-22 (site de teste):
   1. Space: botões e cores corrigidos, reação com emojis, aparência melhor.
   2. Fechamento dos modais com animação suave (recolhendo).
   3. Linha fininha só no feed; fora de configurações e busca.
   4. Barra encolhe ao descer; expandir/encolher em quase tudo.
   5. Spinner nos botões que precisam (entrar no Space etc.).
   6. Barra de pesquisa da página de pesquisa melhor.
   7. Card de artigo profissional: foto + título.
   8. Menu lateral: sem desfoque, fundo escurecido direto + profundidade.
   9. Active Tab Indicator mais largo e linha mais fina.
   Identidade Scørp: cinza/preto/branco, modais cinza opaco, sem azul. */
(function () {
  var EASE = 'cubic-bezier(.32,.72,0,1)';
  var css = [
    /* ===== 1. SPACE: botões, cores, aparência ===== */
    /* Variáveis do Space por tema (antes: preto fixo e branco fixo,
       cor errada no tema claro/cinza e botões invisíveis) */
    'html[data-theme="lights-out"]:not(#_) .sp-page,html[data-theme="lights-out"]:not(#_) .sp-room-overlay,' +
    'html[data-theme="lights-out"]:not(#_) .sp-create-backdrop,html[data-theme="lights-out"]:not(#_) .sp-mini-dock,' +
    'html[data-theme="lights-out"]:not(#_) .x-space-room-overlay{' +
      '--sp-bg:#0b0c0e;--sp-surface:#16181c;--sp-surface-2:#202327;--sp-border:rgba(255,255,255,.09);' +
      '--sp-border-strong:rgba(255,255,255,.16);--sp-text:#e7e9ea;--sp-muted:#8b98a5;' +
      '--sp-inv-bg:#e7e9ea;--sp-inv-fg:#0b0c0e}',
    'html[data-theme="dim"]:not(#_) .sp-page,html[data-theme="dim"]:not(#_) .sp-room-overlay,' +
    'html[data-theme="dim"]:not(#_) .sp-create-backdrop,html[data-theme="dim"]:not(#_) .sp-mini-dock,' +
    'html[data-theme="dim"]:not(#_) .x-space-room-overlay{' +
      '--sp-bg:#15202b;--sp-surface:#1c2733;--sp-surface-2:#24282f;--sp-border:rgba(255,255,255,.1);' +
      '--sp-border-strong:rgba(255,255,255,.18);--sp-text:#e7e9ea;--sp-muted:#8b98a5;' +
      '--sp-inv-bg:#e7e9ea;--sp-inv-fg:#15202b}',
    'html[data-theme="light"]:not(#_) .sp-page,html[data-theme="light"]:not(#_) .sp-room-overlay,' +
    'html[data-theme="light"]:not(#_) .sp-create-backdrop,html[data-theme="light"]:not(#_) .sp-mini-dock,' +
    'html[data-theme="light"]:not(#_) .x-space-room-overlay{' +
      '--sp-bg:#ffffff;--sp-surface:#f7f9f9;--sp-surface-2:#eef1f3;--sp-border:rgba(15,20,25,.1);' +
      '--sp-border-strong:rgba(15,20,25,.18);--sp-text:#0f1419;--sp-muted:#536471;' +
      '--sp-inv-bg:#0f1419;--sp-inv-fg:#ffffff}',
    /* Sala: cantos de cima arredondados, sem borda dura, sombra suave */
    'html:not(#_) .sp-room,html:not(#_) .sp-prejoin-sheet,html:not(#_) .x-space-room{' +
      'border:none!important;border-radius:28px 28px 0 0!important;' +
      'box-shadow:0 -18px 56px rgba(0,0,0,.5)!important}',
    'html:not(#_) .sp-room-dock,html:not(#_) .x-space-controls{border-top:none!important;' +
      'background:var(--sp-surface,#16181c)!important;padding:14px 16px calc(16px + var(--safe-bottom,0px))!important;' +
      'gap:10px!important;flex-wrap:wrap!important}',
    'html:not(#_) .sp-room-hero,html:not(#_) .x-space-room-hero{border-bottom:none!important;padding:18px 20px 8px!important}',
    /* Botões do Space: tamanho certo, cor certa, sem contorno azul */
    'html:not(#_) .sp-room button,html:not(#_) .sp-prejoin-sheet button,' +
    'html:not(#_) .sp-page button,html:not(#_) .x-space-room button{' +
      '-webkit-tap-highlight-color:transparent}',
    'html:not(#_) .sp-room button:not(.sp-cta-pill):not(.sp-leave-btn),' +
    'html:not(#_) .sp-prejoin-sheet button:not(.sp-cta-pill):not(.sp-leave-btn),' +
    'html:not(#_) .sp-page button:not(.sp-cta-pill):not(.sp-leave-btn),' +
    'html:not(#_) .x-space-room button:not(.x-space-embed-btn):not(.x-btn-space){' +
      'color:var(--sp-text,#e7e9ea)!important}',
    'html:not(#_) .sp-icon-btn,html:not(#_) .sp-mini-btn,html:not(#_) .sp-rec-ctrl-btn{' +
      'width:44px!important;height:44px!important;min-width:44px!important;border-radius:50%!important;' +
      'background:var(--sp-surface-2,#202327)!important;border:none!important;' +
      'display:inline-flex!important;align-items:center!important;justify-content:center!important;' +
      'transition:transform .18s ' + EASE + ',background .18s ease!important}',
    'html:not(#_) .sp-icon-btn:active,html:not(#_) .sp-mini-btn:active,' +
    'html:not(#_) .sp-rec-ctrl-btn:active,html:not(#_) .sp-cta-pill:active,' +
    'html:not(#_) .sp-action-pill:active,html:not(#_) .sp-reaction-btn:active{transform:scale(.92)!important}',
    'html:not(#_) .sp-cta-pill,html:not(#_) .x-space-embed-btn,html:not(#_) .x-btn-space{' +
      'background:var(--sp-inv-bg,#e7e9ea)!important;color:var(--sp-inv-fg,#0b0c0e)!important;' +
      'border:none!important;border-radius:999px!important;min-height:44px!important;padding:0 22px!important;' +
      'font-weight:800!important;font-size:15px!important;' +
      'display:inline-flex!important;align-items:center!important;justify-content:center!important;gap:8px!important;' +
      'transition:transform .18s ' + EASE + ',opacity .18s ease!important}',
    'html:not(#_) .sp-action-pill,html:not(#_) .sp-audio-chip-btn,html:not(#_) .sp-topic-chip,' +
    'html:not(#_) .sp-prejoin-opt,html:not(#_) .x-space-start-chip,html:not(#_) .x-space-explore-chip{' +
      'background:var(--sp-surface-2,#202327)!important;color:var(--sp-text,#e7e9ea)!important;' +
      'border:none!important;border-radius:999px!important;min-height:40px!important;padding:0 16px!important;' +
      'font-weight:700!important;font-size:14px!important;' +
      'display:inline-flex!important;align-items:center!important;justify-content:center!important;gap:8px!important;' +
      'transition:transform .18s ' + EASE + ',background .18s ease!important}',
    'html:not(#_) .sp-leave-btn{background:#e5484d!important;color:#fff!important;border:none!important;' +
      'border-radius:999px!important;min-height:44px!important;padding:0 20px!important;font-weight:800!important}',
    'html:not(#_) .sp-primary-control{background:var(--sp-surface-2,#202327)!important;' +
      'color:var(--sp-text,#e7e9ea)!important;border:none!important;border-radius:999px!important;' +
      'min-height:48px!important;padding:0 18px!important;font-weight:700!important;' +
      'display:inline-flex!important;align-items:center!important;gap:8px!important;min-width:0!important}',
    'html:not(#_) .sp-room button:disabled,html:not(#_) .sp-prejoin-sheet button:disabled{' +
      'opacity:.45!important;pointer-events:none!important}',
    /* Palco e pessoas */
    'html:not(#_) .sp-stage-speakers-grid,html:not(#_) .sp-listeners-grid,html:not(#_) .x-space-grid{' +
      'gap:20px 12px!important;padding:8px 4px 20px!important}',
    'html:not(#_) .sp-person,html:not(#_) .x-space-person{padding:6px 2px!important;border-radius:18px!important}',
    'html:not(#_) .sp-avatar-ring,html:not(#_) .x-space-avatar-ring{width:72px!important;height:72px!important}',
    'html:not(#_) .sp-person-name{font-size:14px!important;font-weight:700!important;' +
      'max-width:96px!important;overflow:hidden!important;text-overflow:ellipsis!important;white-space:nowrap!important}',
    'html:not(#_) .sp-person-role{font-size:12px!important;color:var(--sp-muted,#8b98a5)!important}',
    'html:not(#_) .sp-room-title{font-size:22px!important;font-weight:800!important;line-height:1.25!important}',
    'html:not(#_) .sp-live-pill,html:not(#_) .x-space-live-pill,html:not(#_) .sp-room-live-pill{' +
      'background:#e5484d!important;color:#fff!important;border:none!important;border-radius:999px!important;' +
      'padding:4px 10px!important;font-size:11px!important;font-weight:800!important;letter-spacing:.06em!important}',
    'html:not(#_) .sp-card,html:not(#_) .x-space-card,html:not(#_) .x-explore-space-card,' +
    'html:not(#_) .x-explore-space-surface-card{border:none!important;border-radius:20px!important;' +
      'background:var(--sp-surface,#16181c)!important;padding:16px!important;' +
      'transition:transform .2s ' + EASE + '!important}',
    'html:not(#_) .sp-card:active,html:not(#_) .x-explore-space-card:active{transform:scale(.985)!important}',
    /* Reação com emojis: barra de emojis grande e tocável + emoji voando */
    'html:not(#_) .sp-reaction-popover{background:var(--sp-surface-2,#202327)!important;border:none!important;' +
      'border-radius:999px!important;padding:8px 12px!important;gap:4px!important;' +
      'box-shadow:0 16px 40px rgba(0,0,0,.45)!important;' +
      'animation:cap2-pop .28s ' + EASE + ' both!important}',
    '@keyframes cap2-pop{0%{opacity:0;transform:translateY(10px) scale(.9)}' +
      '70%{opacity:1;transform:translateY(-2px) scale(1.03)}100%{opacity:1;transform:none}}',
    'html:not(#_) .sp-reaction-btn{width:46px!important;height:46px!important;font-size:26px!important;' +
      'border-radius:50%!important;background:transparent!important;border:none!important;' +
      'display:inline-flex!important;align-items:center!important;justify-content:center!important;' +
      'transition:transform .16s ' + EASE + ',background .16s ease!important}',
    'html:not(#_) .sp-reaction-btn:hover{background:rgba(127,127,127,.16)!important;transform:scale(1.14)!important}',
    'html:not(#_) .x-space-floating-emoji,html:not(#_) .sp-avatar-reaction-inside{' +
      'font-size:30px!important;pointer-events:none!important;' +
      'animation:cap2-float 2.2s ease-out forwards!important}',
    '@keyframes cap2-float{0%{opacity:0;transform:translate(-50%,8px) scale(.6)}' +
      '18%{opacity:1;transform:translate(-50%,-14px) scale(1.15)}' +
      '55%{opacity:1;transform:translate(-38%,-52px) scale(1) rotate(-6deg)}' +
      '100%{opacity:0;transform:translate(-62%,-104px) scale(.92) rotate(7deg)}}',
    '.cap2-emoji-fly{position:fixed;z-index:10001;pointer-events:none;font-size:30px;line-height:1;' +
      'animation:cap2-fly 1.6s ease-out forwards;will-change:transform,opacity}',
    '@keyframes cap2-fly{0%{opacity:0;transform:translate(-50%,0) scale(.6)}' +
      '16%{opacity:1;transform:translate(-50%,-26px) scale(1.2)}' +
      '100%{opacity:0;transform:translate(calc(-50% + var(--cap2-dx,0px)),-150px) scale(.95) rotate(var(--cap2-rot,8deg))}}',

    /* ===== 2. Fechamento dos modais: recolhe suave ===== */
    '.cap2-closing{animation:cap2-modal-out .3s ' + EASE + ' both!important;pointer-events:none!important}',
    '@keyframes cap2-modal-out{0%{opacity:1;transform:translateY(0) scale(1)}' +
      '100%{opacity:0;transform:translateY(22px) scale(.94)}}',
    '.cap2-closing-topo{animation:cap2-modal-out-topo .3s ' + EASE + ' both!important;pointer-events:none!important}',
    '@keyframes cap2-modal-out-topo{0%{opacity:1;transform:translateY(0) scale(1)}' +
      '100%{opacity:0;transform:translateY(-18px) scale(.92,.88)}}',
    'html:not(#_) .scorp-sheet-backdrop,html:not(#_) .x-modal-backdrop,' +
    'html:not(#_) .sp-room-overlay,html:not(#_) .sp-create-backdrop,' +
    'html:not(#_) .x-space-room-overlay{transition:opacity .3s ease!important}',

    /* ===== 3. Linha fininha só no feed ===== */
    /* Fora: configurações e busca (e o resto), separação por respiro */
    'html:not(#_) .delta-settings-root *,html:not(#_) .x-settings-page *,' +
    'html:not(#_) .rx-settings-row,html:not(#_) .delta-set-row,html:not(#_) .delta-set-group,' +
    'html:not(#_) .x-settings-item,html:not(#_) .x-settings-row-btn,' +
    'html:not(#_) .x-explore-header-bar,html:not(#_) .x-search-dropdown,' +
    'html:not(#_) .x-search-dropdown-item,html:not(#_) .x-search-recent-row,' +
    'html:not(#_) .scorp-search-section,html:not(#_) .scorp-search-section-head,' +
    'html:not(#_) .x-explore-tabs,html:not(#_) .sr-search-bar,html:not(#_) .x-connect-search-bar{' +
      'border-top:none!important;border-bottom:none!important;box-shadow:none!important}',
    'html:not(#_) .x-search-input-wrap,html:not(#_) .sr-search-box,html:not(#_) .x-eco-search-bar{' +
      'border:none!important;box-shadow:none!important}',
    /* No feed a linha fininha fica (bem sutil, recuada) */
    'html:not(#_) .x-post,html:not(#_) .x-tweet,html:not(#_) article{' +
      'border-bottom:1px solid color-mix(in srgb,var(--text-primary,#e7e9ea) 7%,transparent)!important}',

    /* ===== 4. Barra encolhe ao descer + expandir/encolher em quase tudo ===== */
    '@media (max-width:767px){' +
      'html:not(#_) .scorp-mobile-dock-stack>nav.x-mobile-bottom-nav{' +
        'transition:transform .38s ' + EASE + ',opacity .3s ease!important;transform-origin:center bottom!important}' +
      'html.cap2-nav-shrink .scorp-mobile-dock-stack>nav.x-mobile-bottom-nav{' +
        'transform:scale(.82) translateY(6px)!important;opacity:.94!important}' +
      'html.cap2-nav-shrink .scorp-mobile-dock-stack>.sp-mini-dock.is-nav-integrated{' +
        'transform:scale(.9)!important;transform-origin:center bottom!important}' +
      'html:not(#_) .scorp-mobile-dock-stack>.sp-mini-dock.is-nav-integrated{' +
        'transition:transform .38s ' + EASE + '!important}' +
      'html:not(#_) .scorp-android-fab{transition:transform .38s ' + EASE + ',opacity .3s ease!important}' +
      'html.cap2-nav-shrink .scorp-android-fab{transform:scale(.86)!important}' +
    '}',
    /* Expandir/encolher ao tocar em botões e cards (sem exagero) */
    'html:not(#_) button{transition:transform .18s ' + EASE + '!important}',
    'html:not(#_) button:active{transform:scale(.96)!important}',
    'html:not(#_) .x-mobile-nav-btn:active,html:not(#_) .x-tab:active{transform:scale(.94)!important}',
    'html:not(#_) .x-comm-card,html:not(#_) .x-list-card,html:not(#_) .sp-card,' +
    'html:not(#_) .scorp-article-card{transition:transform .22s ' + EASE + '!important}',
    'html:not(#_) .x-comm-card:active,html:not(#_) .x-list-card:active{transform:scale(.985)!important}',

    /* ===== 5. Spinner nos botões ===== */
    '.cap2-btn-spin{display:inline-block;width:16px;height:16px;flex:none;border-radius:50%;' +
      'border:2px solid currentColor;border-top-color:transparent;opacity:.9;' +
      'animation:cap2-spin .7s linear infinite;vertical-align:-3px}',
    '@keyframes cap2-spin{to{transform:rotate(360deg)}}',
    '.cap2-btn-loading{pointer-events:none!important;opacity:.85!important}',
    'html:not(#_) button[aria-busy="true"]{pointer-events:none!important;opacity:.85!important}',

    /* ===== 6. Barra de pesquisa da página de pesquisa ===== */
    'html:not(#_) .x-explore-header-bar{padding:10px 16px!important;gap:12px!important;align-items:center!important}',
    'html:not(#_) .x-explore-header-bar .x-search-input-wrap,html:not(#_) .x-search-input-wrap{' +
      'height:48px!important;min-height:48px!important;border-radius:999px!important;border:none!important;' +
      'background:color-mix(in srgb,var(--text-primary,#e7e9ea) 9%,transparent)!important;' +
      'padding:0 8px 0 18px!important;gap:10px!important;' +
      'transition:background .2s ease,transform .22s ' + EASE + '!important}',
    'html:not(#_) .x-search-input-wrap:focus-within{' +
      'background:color-mix(in srgb,var(--text-primary,#e7e9ea) 13%,transparent)!important;transform:scale(1.012)!important}',
    'html:not(#_) .x-search-input{font-size:16px!important;background:transparent!important;' +
      'border:none!important;outline:none!important;min-width:0!important;flex:1!important}',
    'html:not(#_) .x-search-icon{width:20px!important;height:20px!important;flex:none!important;' +
      'color:var(--text-secondary,#8b98a5)!important}',
    'html:not(#_) .x-search-clear-btn{width:32px!important;height:32px!important;min-width:32px!important;' +
      'border-radius:50%!important;border:none!important;flex:none!important;' +
      'background:color-mix(in srgb,var(--text-primary,#e7e9ea) 12%,transparent)!important;' +
      'display:inline-flex!important;align-items:center!important;justify-content:center!important}',
    'html:not(#_) .x-search-dropdown{border:none!important;border-radius:24px!important;margin:8px 12px 0!important;' +
      'box-shadow:0 20px 52px rgba(0,0,0,.45)!important;overflow:hidden!important;' +
      'animation:cap2-pop .3s ' + EASE + ' both!important}',
    'html:not(#_) .x-search-dropdown-item{min-height:60px!important;padding:12px 16px!important;gap:14px!important}',
    'html:not(#_) .x-search-dropdown-item:active{background:color-mix(in srgb,var(--text-primary,#e7e9ea) 7%,transparent)!important}',

    /* ===== 7. Card de artigo profissional: foto + título ===== */
    'html:not(#_) .scorp-article-card{border:none!important;border-radius:20px!important;overflow:hidden!important;' +
      'padding:0!important;gap:0!important;margin-top:12px!important;' +
      'background:color-mix(in srgb,var(--text-primary,#e7e9ea) 5%,transparent)!important;' +
      'box-shadow:0 10px 30px rgba(0,0,0,.22)!important}',
    'html:not(#_) .scorp-article-card .cap2-article-cover{display:block;width:100%;aspect-ratio:16/9;' +
      'object-fit:cover;background:color-mix(in srgb,var(--text-primary,#e7e9ea) 10%,transparent)}',
    'html:not(#_) .scorp-article-card .scorp-article-eyebrow{padding:16px 18px 0!important;' +
      'font-size:12px!important;font-weight:800!important;letter-spacing:.08em!important;text-transform:uppercase!important;' +
      'color:var(--text-secondary,#8b98a5)!important}',
    'html:not(#_) .scorp-article-card-title{padding:8px 18px 0!important;font-size:21px!important;' +
      'font-weight:800!important;line-height:1.28!important;letter-spacing:-.02em!important}',
    'html:not(#_) .scorp-article-card-subtitle{padding:6px 18px 0!important;margin:0!important;' +
      'font-size:14.5px!important;line-height:1.5!important;color:var(--text-secondary,#8b98a5)!important;' +
      'display:-webkit-box!important;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden!important}',
    'html:not(#_) .scorp-article-card .scorp-article-read-more{padding:12px 18px 18px!important;' +
      'font-size:14px!important;font-weight:800!important}',
    'html:not(#_) .scorp-article-card>*:not(.cap2-article-cover):not(.scorp-article-eyebrow)' +
    ':not(.scorp-article-card-title):not(.scorp-article-card-subtitle):not(.scorp-article-read-more){' +
      'padding-left:18px!important;padding-right:18px!important}',

    /* ===== 8. Menu lateral: sem desfoque, escurece direto + profundidade ===== */
    'html:not(#_) .x-mobile-drawer-scrim,html:not(#_) .x-mobile-drawer-backdrop,' +
    'html:not(#_) .scorp-push-drawer-scrim{' +
      '-webkit-backdrop-filter:none!important;backdrop-filter:none!important;' +
      'background:rgba(0,0,0,.62)!important}',
    'html:not(#_) .x-mobile-drawer,html:not(#_) .scorp-native-drawer{' +
      'border-right:none!important;border-radius:0 28px 28px 0!important;' +
      'box-shadow:28px 0 72px rgba(0,0,0,.55)!important}',
    /* Profundidade: o conteúdo atrás encolhe um tico enquanto o menu está aberto */
    'html.cap2-drawer-open #root>div:first-child{transform:scale(.985)!important;' +
      'transform-origin:left center!important;transition:transform .38s ' + EASE + '!important;' +
      'border-radius:24px!important;overflow:hidden!important}',
    '#root>div:first-child{transition:transform .38s ' + EASE + '}',

    /* ===== 9. Active Tab Indicator: mais largo, linha mais fina ===== */
    'html:not(#_) .x-tabs,html:not(#_) .sp-tabs-underline{position:relative!important}',
    'html:not(#_) .x-tab,html:not(#_) .sp-tab-line{position:relative!important}',
    'html:not(#_) .x-tab.active::after,html:not(#_) .x-tab[aria-selected="true"]::after,' +
    'html:not(#_) .sp-tab-line.active::after,html:not(#_) .sp-tab-line[aria-selected="true"]::after{' +
      'content:""!important;position:absolute!important;left:50%!important;bottom:0!important;' +
      'transform:translateX(-50%)!important;width:min(88%,120px)!important;height:2px!important;' +
      'border-radius:999px!important;background:var(--text-primary,#e7e9ea)!important;' +
      'animation:cap2-tab-in .34s ' + EASE + ' both!important}',
    '@keyframes cap2-tab-in{from{width:24%;opacity:.4}to{width:min(88%,120px);opacity:1}}',
    /* Glider antigo (pílula grossa) fora; fica a linha fina larga */
    'html:not(#_) .scorp-tab-glider{height:2px!important;top:auto!important;bottom:0!important;' +
      'border-radius:999px!important;background:var(--text-primary,#e7e9ea)!important}',

    '@media (prefers-reduced-motion:reduce){' +
      '.cap2-closing,.cap2-closing-topo,.cap2-emoji-fly{animation:none!important}' +
      'html:not(#_) button,html:not(#_) .scorp-mobile-dock-stack>nav.x-mobile-bottom-nav{' +
        'transition:none!important}' +
      '.cap2-btn-spin{animation-duration:1.6s}}',
    'html[data-reduce-motion="true"]:not(#_) .cap2-closing,' +
    'html[data-reduce-motion="true"]:not(#_) .cap2-closing-topo{animation:none!important}'
  ].join('\n');
  var style = document.createElement('style');
  style.id = 'capricho2-italo';
  style.textContent = css;
  document.head.appendChild(style);

  var reduced = function () {
    return document.documentElement.getAttribute('data-reduce-motion') === 'true' ||
      (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  };

  /* ===== 4. Barra encolhe ao descer, expande ao subir/parar ===== */
  var lastY = window.scrollY || 0, shrinkTimer = null, ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var y = window.scrollY || document.documentElement.scrollTop || 0;
      var dy = y - lastY;
      if (y > 140 && dy > 6) document.documentElement.classList.add('cap2-nav-shrink');
      else if (dy < -6 || y < 60) document.documentElement.classList.remove('cap2-nav-shrink');
      lastY = y;
      clearTimeout(shrinkTimer);
      shrinkTimer = setTimeout(function () {
        document.documentElement.classList.remove('cap2-nav-shrink');
      }, 900);
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  document.addEventListener('scroll', onScroll, { passive: true, capture: true });

  /* ===== 5. Spinner nos botões que precisam ===== */
  var SPIN_TEXT = /(entrar|ouvir|comece a ouvir|participar|seguir|publicar|postar|enviar|salvar|criar|confirmar|assinar|resgatar|conectar|entrar no space)/i;
  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('button');
    if (!btn || btn.disabled || btn.classList.contains('cap2-btn-loading')) return;
    var label = (btn.getAttribute('aria-label') || btn.textContent || '').trim();
    var inSpace = !!btn.closest('.sp-room,.sp-prejoin-sheet,.sp-card,.x-space-card,.x-explore-space-card,.x-space-embed');
    if (!inSpace && !SPIN_TEXT.test(label)) return;
    if (btn.querySelector('.cap2-btn-spin')) return;
    var spin = document.createElement('span');
    spin.className = 'cap2-btn-spin';
    spin.setAttribute('aria-hidden', 'true');
    btn.insertBefore(spin, btn.firstChild);
    btn.classList.add('cap2-btn-loading');
    btn.setAttribute('aria-busy', 'true');
    setTimeout(function () {
      spin.remove();
      btn.classList.remove('cap2-btn-loading');
      btn.removeAttribute('aria-busy');
    }, 1400);
  }, true);

  /* ===== 1. Reação com emojis: emoji voa do botão ao reagir ===== */
  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('.sp-reaction-btn');
    if (!btn || reduced()) return;
    var emoji = (btn.textContent || '').trim();
    if (!emoji) return;
    var r = btn.getBoundingClientRect();
    for (var i = 0; i < 3; i++) {
      var fly = document.createElement('span');
      fly.className = 'cap2-emoji-fly';
      fly.textContent = emoji;
      fly.style.left = (r.left + r.width / 2) + 'px';
      fly.style.top = (r.top - 6) + 'px';
      fly.style.setProperty('--cap2-dx', (Math.random() * 90 - 45) + 'px');
      fly.style.setProperty('--cap2-rot', (Math.random() * 24 - 12) + 'deg');
      fly.style.animationDelay = (i * 0.12) + 's';
      document.body.appendChild(fly);
      (function (el) { setTimeout(function () { el.remove(); }, 2100); })(fly);
    }
  });

  /* ===== 7. Card de artigo: foto do artigo no topo ===== */
  function dressArticleCards(root) {
    var cards = (root || document).querySelectorAll('.scorp-article-card:not([data-cap2-cover])');
    cards.forEach(function (card) {
      card.setAttribute('data-cap2-cover', '1');
      if (card.querySelector('.cap2-article-cover')) return;
      var img = card.querySelector('img');
      var src = img && (img.currentSrc || img.src);
      if (!src) {
        var post = card.closest('article,.x-post,.x-tweet') || card.parentElement;
        var media = post && post.querySelector('img:not([alt*="avatar" i])');
        src = media && (media.currentSrc || media.src);
      }
      if (!src) return;
      var cover = document.createElement('img');
      cover.className = 'cap2-article-cover';
      cover.src = src;
      cover.alt = '';
      cover.loading = 'lazy';
      card.insertBefore(cover, card.firstChild);
    });
  }

  /* ===== 8. Menu aberto: profundidade no conteúdo atrás ===== */
  function syncDrawer() {
    var open = document.querySelector(
      '.x-mobile-drawer-scrim.is-open,.scorp-drawer-open,.scorp-push-drawer.is-open');
    document.documentElement.classList.toggle('cap2-drawer-open', !!open);
  }

  /* ===== 2. Fechamento dos modais recolhendo ===== */
  var MODAL_SEL = '.x-popover,.scorp-options-sheet,.scorp-short-more-sheet,.scorp-sheet,' +
    '.sp-room,.sp-prejoin-sheet,.x-space-room,.scorp-dm-attach-tray';
  var seenModals = new WeakSet();
  function watchModals() {
    document.querySelectorAll(MODAL_SEL).forEach(function (m) { seenModals.add(m); });
  }
  var modalRects = new WeakMap();
  function snapshotModals() {
    document.querySelectorAll(MODAL_SEL).forEach(function (m) {
      seenModals.add(m);
      var r = m.getBoundingClientRect();
      if (r.width && r.height) modalRects.set(m, { left: r.left, top: r.top, width: r.width, height: r.height });
    });
  }
  var modalObserver = new MutationObserver(function (mutations) {
    mutations.forEach(function (mu) {
      mu.removedNodes.forEach(function (node) {
        if (node.nodeType !== 1) return;
        var modal = node.matches && node.matches(MODAL_SEL) ? node :
          (node.querySelector && node.querySelector(MODAL_SEL));
        if (!modal || !seenModals.has(modal) || reduced()) return;
        if (modal.classList.contains('cap2-closing') || modal.classList.contains('cap2-closing-topo')) return;
        /* Clone recolhendo no lugar, sem segurar o app */
        var r = modalRects.get(modal) || modal.getBoundingClientRect();
        if (!r.width || !r.height) return;
        var ghost = modal.cloneNode(true);
        ghost.removeAttribute('id');
        ghost.style.cssText += ';position:fixed!important;left:' + r.left + 'px!important;top:' + r.top +
          'px!important;width:' + r.width + 'px!important;height:' + r.height +
          'px!important;margin:0!important;z-index:10000!important;pointer-events:none!important';
        ghost.classList.add(r.top < window.innerHeight / 3 ? 'cap2-closing-topo' : 'cap2-closing');
        document.body.appendChild(ghost);
        setTimeout(function () { ghost.remove(); }, 320);
      });
    });
    snapshotModals();
    dressArticleCards(document);
    syncDrawer();
  });
  modalObserver.observe(document.body, { childList: true, subtree: true });
  snapshotModals();
  dressArticleCards(document);
  syncDrawer();
})();
