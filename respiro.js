/* Respiro da Scørp (pedido do Italo, 2026-12-22) — whitespace, padding,
   margin, gap, hierarquia visual e densidade de conteúdo, página por página.
   Camada final sobre o design original e as referências já aprovadas:
   não muda função, cor nem identidade; só espaçamento e hierarquia.
   Escala única: 4 / 8 / 12 / 16 / 24 / 32.
   Regras: margem lateral 16 no celular (24 em tela maior), respiro interno
   16 nos cards/linhas, gap 12 entre itens irmãos, 24/32 entre seções,
   título > corpo (15/1.5) > secundário (13/1.45), menos informação
   espremida por tela sem esconder nenhuma função. */
(function () {
  var css = [
    /* ===== Base: escala, caixa e contenção ===== */
    ':root{--rsp-1:4px;--rsp-2:8px;--rsp-3:12px;--rsp-4:16px;--rsp-5:24px;--rsp-6:32px;' +
      '--rsp-gutter:16px;--rsp-row-y:12px;--rsp-section:24px}',
    '@media (min-width:768px){:root{--rsp-gutter:24px;--rsp-section:32px}}',
    '*,*::before,*::after{box-sizing:border-box}',
    'img,video{max-width:100%}',
    /* Hierarquia tipográfica global: título manda, secundário recua */
    'h1{font-size:24px!important;line-height:1.25!important;font-weight:800!important;letter-spacing:-.01em}',
    'h2{font-size:20px!important;line-height:1.3!important;font-weight:800!important;letter-spacing:-.01em}',
    'h3{font-size:17px!important;line-height:1.35!important;font-weight:700!important}',
    'html:not(#_) .x-header-title{font-size:20px!important;font-weight:800!important;line-height:1.3!important}',
    'html:not(#_) .x-header-subtitle{font-size:13px!important;line-height:1.45!important;color:var(--text-secondary)!important;margin-top:2px!important}',
    'html:not(#_) .x-modal-title{font-size:20px!important;font-weight:800!important;line-height:1.3!important}',
    'html:not(#_) .x-modal-section-title{font-size:13px!important;font-weight:700!important;letter-spacing:.04em;' +
      'text-transform:uppercase;color:var(--text-secondary)!important;margin:0 0 var(--rsp-3)!important}',
    /* Botões e chips: alvo confortável, padding na escala */
    'html:not(#_) .x-btn,html:not(#_) .x-btn-primary,html:not(#_) .x-btn-inverse{min-height:40px!important;padding:0 var(--rsp-4)!important;font-size:15px!important;font-weight:700!important}',
    'html:not(#_) .x-icon-btn{min-width:40px!important;min-height:40px!important}',
    /* Estados vazios respiram de verdade */
    'html:not(#_) .x-modal-empty,html:not(#_) .x-dm-empty-chat{padding:48px var(--rsp-6)!important;line-height:1.55!important}',

    /* ===== Feed / home ===== */
    'html:not(#_) .x-home-mobile-bar{padding:var(--rsp-2) var(--rsp-gutter)!important;gap:var(--rsp-3)!important}',
    'html:not(#_) .x-home-tabs-row{gap:var(--rsp-2)!important;padding:0 var(--rsp-2)!important}',
    'html:not(#_) .x-post{padding:var(--rsp-4) var(--rsp-gutter) var(--rsp-3)!important;gap:var(--rsp-3)!important}',
    'html:not(#_) .x-post + .x-post{margin-top:var(--rsp-2)!important}',
    'html:not(#_) .x-post-name{font-size:15px!important;font-weight:700!important;line-height:1.35!important}',
    'html:not(#_) .x-post-handle,html:not(#_) .x-post-time,html:not(#_) .x-post-dot{' +
      'font-size:13px!important;line-height:1.45!important;color:var(--text-secondary)!important}',
    'html:not(#_) .x-post-text{font-size:15px!important;line-height:1.5!important;margin-top:var(--rsp-1)!important;' +
      'overflow-wrap:anywhere}',
    'html:not(#_) .x-post .x-media-grid,html:not(#_) .x-post .x-media-item{margin-top:var(--rsp-3)!important}',
    'html:not(#_) .x-media-grid{gap:var(--rsp-1)!important}',
    'html:not(#_) .x-post-actions{margin-top:var(--rsp-3)!important;gap:var(--rsp-2)!important;' +
      'justify-content:space-between!important;max-width:480px}',
    'html:not(#_) .x-action-btn{gap:var(--rsp-1)!important;padding:6px 8px!important;min-height:36px!important}',
    'html:not(#_) .x-quote-article-title{font-size:15px!important;font-weight:700!important;line-height:1.4!important;margin-bottom:var(--rsp-1)!important}',
    'html:not(#_) .x-poll-box{margin-top:var(--rsp-3)!important;display:flex;flex-direction:column;gap:var(--rsp-2)!important}',
    'html:not(#_) .x-poll-footer{font-size:13px!important;color:var(--text-secondary)!important;margin-top:var(--rsp-2)!important}',

    /* ===== Post aberto / respostas ===== */
    'html:not(#_) .x-post-detail-page{padding-bottom:96px!important}',
    'html:not(#_) .x-post-detail-page .x-post-text{font-size:17px!important;line-height:1.55!important;margin-top:var(--rsp-3)!important}',
    'html:not(#_) .x-post-detail-meta{margin-top:var(--rsp-4)!important;padding:var(--rsp-3) 0!important;' +
      'font-size:13px!important;line-height:1.5!important;color:var(--text-secondary)!important;gap:var(--rsp-2)!important}',
    'html:not(#_) .x-reply-item{padding:var(--rsp-4) var(--rsp-gutter) var(--rsp-3)!important;gap:var(--rsp-3)!important}',
    'html:not(#_) .x-detail-reply-sort-bar{padding:var(--rsp-3) var(--rsp-gutter)!important;gap:var(--rsp-2)!important}',
    'html:not(#_) .x-reply-sheet{padding:var(--rsp-3) var(--rsp-gutter) calc(var(--rsp-5) + var(--safe-bottom,0px))!important}',
    'html:not(#_) .x-reply-sheet-title{font-size:17px!important;font-weight:800!important;margin-bottom:var(--rsp-3)!important}',

    /* ===== Perfil ===== */
    'html:not(#_) .x-profile-details{padding:var(--rsp-4) var(--rsp-gutter)!important;gap:var(--rsp-3)!important}',
    'html:not(#_) .x-profile-bio{font-size:15px!important;line-height:1.55!important;margin-top:var(--rsp-2)!important;overflow-wrap:anywhere}',
    'html:not(#_) .x-profile-meta-row{gap:var(--rsp-2) var(--rsp-4)!important;margin-top:var(--rsp-3)!important;flex-wrap:wrap!important}',
    'html:not(#_) .x-profile-meta-item{font-size:13px!important;line-height:1.45!important;color:var(--text-secondary)!important;gap:6px!important}',
    'html:not(#_) .x-profile-stats{gap:var(--rsp-5)!important;padding:0 var(--rsp-gutter)!important;margin-top:var(--rsp-3)!important}',
    'html:not(#_) .x-profile-categories{gap:var(--rsp-2)!important;padding:0 var(--rsp-gutter)!important;margin-top:var(--rsp-3)!important;flex-wrap:wrap!important}',
    'html:not(#_) .x-profile-top-bar{padding:var(--rsp-2) var(--rsp-gutter)!important;gap:var(--rsp-3)!important}',
    'html:not(#_) .x-edit-profile-fields{gap:var(--rsp-5)!important;padding:var(--rsp-5) var(--rsp-gutter) calc(var(--rsp-5) + var(--safe-bottom,0px))!important}',
    'html:not(#_) .x-user-row{padding:var(--rsp-3) var(--rsp-gutter)!important;gap:var(--rsp-3)!important;min-height:76px!important}',
    'html:not(#_) .x-user-row-name{font-size:15px!important;font-weight:700!important;line-height:1.35!important}',
    'html:not(#_) .x-user-row-handle{font-size:13px!important;line-height:1.45!important;color:var(--text-secondary)!important}',

    /* ===== Busca / explorar ===== */
    'html:not(#_) .x-explore-header-bar{padding:var(--rsp-3) var(--rsp-gutter)!important;gap:var(--rsp-3)!important}',
    'html:not(#_) .x-search-box,html:not(#_) .x-search-input-wrap{min-height:44px!important;padding:0 var(--rsp-4)!important;gap:var(--rsp-2)!important}',
    'html:not(#_) .x-explore-trends-list{padding:var(--rsp-2) 0 96px!important}',
    'html:not(#_) .x-trend-item{padding:var(--rsp-3) var(--rsp-gutter)!important;gap:var(--rsp-1)!important}',
    'html:not(#_) .x-trend-meta{font-size:13px!important;line-height:1.45!important;color:var(--text-secondary)!important}',
    'html:not(#_) .x-trend-topic{font-size:15px!important;font-weight:700!important;line-height:1.4!important}',
    'html:not(#_) .x-explore-category-count{font-size:13px!important;color:var(--text-secondary)!important}',
    'html:not(#_) .x-search-dropdown{padding:var(--rsp-2)!important}',
    'html:not(#_) .x-search-dropdown-item,html:not(#_) .scorp-search-dropdown-item{' +
      'padding:var(--rsp-3)!important;gap:var(--rsp-3)!important;min-height:56px!important;border-radius:12px!important}',
    'html:not(#_) .x-search-dropdown-item-title{font-size:15px!important;font-weight:600!important;line-height:1.4!important}',
    'html:not(#_) .x-search-dropdown-item-sub{font-size:13px!important;line-height:1.45!important;color:var(--text-secondary)!important;margin-top:2px!important}',
    'html:not(#_) .x-explore-media-filters{gap:var(--rsp-2)!important;padding:var(--rsp-2) var(--rsp-gutter)!important}',
    'html:not(#_) .x-explore-spaces-row{gap:var(--rsp-3)!important;padding:var(--rsp-3) var(--rsp-gutter)!important}',

    /* ===== Notificações ===== */
    'html:not(#_) .x-notif-item{padding:var(--rsp-4) var(--rsp-gutter)!important;gap:var(--rsp-3)!important;line-height:1.5!important}',
    'html:not(#_) .x-notif-icon-col{padding-top:2px!important}',

    /* ===== DM ===== */
    'html:not(#_) .x-dm-list-header{padding:var(--rsp-3) var(--rsp-gutter)!important;gap:var(--rsp-3)!important}',
    'html:not(#_) .x-dm-search-wrap{padding:var(--rsp-2) var(--rsp-gutter) var(--rsp-3)!important}',
    'html:not(#_) .x-dm-tabs{gap:var(--rsp-2)!important;padding:var(--rsp-1) var(--rsp-gutter) var(--rsp-3)!important}',
    'html:not(#_) .x-dm-conv-item{padding:var(--rsp-3) var(--rsp-gutter)!important;gap:var(--rsp-3)!important;min-height:76px!important}',
    'html:not(#_) .x-dm-new-user-row{padding:var(--rsp-3) var(--rsp-gutter)!important;gap:var(--rsp-3)!important;min-height:68px!important}',
    'html:not(#_) .x-dm-bubble{padding:var(--rsp-3) var(--rsp-4)!important;font-size:15px!important;line-height:1.5!important;max-width:78%!important;overflow-wrap:anywhere}',
    'html:not(#_) .x-dm-thread-intro-name{font-size:20px!important;font-weight:800!important;line-height:1.3!important}',
    'html:not(#_) .x-dm-thread-intro-handle,html:not(#_) .x-dm-thread-intro-meta{' +
      'font-size:13px!important;line-height:1.5!important;color:var(--text-secondary)!important;margin-top:var(--rsp-1)!important}',
    'html:not(#_) .x-dm-input-pill{padding:6px 6px 6px var(--rsp-4)!important;gap:var(--rsp-2)!important}',
    'html:not(#_) .x-dm-request-banner{margin:var(--rsp-3) var(--rsp-gutter)!important;padding:var(--rsp-4)!important}',
    'html:not(#_) .x-dm-request-banner-title{font-size:15px!important;font-weight:700!important;line-height:1.4!important}',
    'html:not(#_) .x-dm-request-banner-desc{font-size:13px!important;line-height:1.5!important;color:var(--text-secondary)!important;margin-top:var(--rsp-1)!important}',
    'html:not(#_) .x-dm-request-banner-actions{gap:var(--rsp-3)!important;margin-top:var(--rsp-3)!important}',

    /* ===== Configurações ===== */
    'html:not(#_) .sr-set-section,html:not(#_) .delta-set-group{margin-top:var(--rsp-section)!important}',
    'html:not(#_) .sr-set-section:first-child,html:not(#_) .delta-set-group:first-child{margin-top:var(--rsp-2)!important}',
    'html:not(#_) .delta-set-row,html:not(#_) .rx-settings-row,html:not(#_) .x-settings-item,html:not(#_) .x-settings-row-btn{' +
      'min-height:56px!important;padding:var(--rsp-3) var(--rsp-gutter)!important;gap:var(--rsp-4)!important}',
    'html:not(#_) .delta-set-row-title,html:not(#_) .rx-settings-row-title{font-size:15px!important;font-weight:600!important;line-height:1.4!important}',
    'html:not(#_) .delta-set-row-desc,html:not(#_) .delta-set-row-sub,html:not(#_) .rx-settings-row-sub{' +
      'font-size:13px!important;line-height:1.5!important;color:var(--text-secondary)!important;margin-top:2px!important}',
    'html:not(#_) .delta-set-row-value{font-size:13px!important;color:var(--text-secondary)!important}',

    /* ===== Premium ===== */
    'html:not(#_) .scorp-prem-page{padding:0 var(--rsp-gutter) 96px!important}',
    'html:not(#_) .scorp-prem-header{padding:var(--rsp-5) 0 var(--rsp-4)!important;gap:var(--rsp-3)!important}',
    'html:not(#_) .scorp-prem-hero-heading{font-size:28px!important;line-height:1.2!important;font-weight:800!important;letter-spacing:-.02em}',
    'html:not(#_) .scorp-prem-bento-card,html:not(#_) .scorp-prem-other-card,html:not(#_) .scorp-prem-time-card,html:not(#_) .scorp-prem-access-card{' +
      'padding:var(--rsp-4)!important;margin-top:var(--rsp-3)!important;line-height:1.5!important}',
    'html:not(#_) .x-modal-section{padding:var(--rsp-4) var(--rsp-gutter)!important}',
    'html:not(#_) .x-modal-tabs{gap:var(--rsp-1)!important;padding:var(--rsp-1)!important;margin:0 var(--rsp-gutter) var(--rsp-4)!important}',

    /* ===== S9 · Gorjetas ===== */
    'html:not(#_) .s9-wrap{padding:var(--rsp-4) var(--rsp-gutter) 96px!important}',
    'html:not(#_) .s9-hero{padding:var(--rsp-5) var(--rsp-4)!important;margin-bottom:var(--rsp-4)!important}',
    'html:not(#_) .s9-title{font-size:24px!important;line-height:1.25!important;font-weight:800!important}',
    'html:not(#_) .s9-sub,html:not(#_) .s9-note{font-size:13px!important;line-height:1.55!important;color:var(--text-secondary)!important;margin-top:var(--rsp-2)!important}',
    'html:not(#_) .s9-label{font-size:13px!important;font-weight:700!important;letter-spacing:.04em;text-transform:uppercase;' +
      'color:var(--text-secondary)!important;margin:var(--rsp-section) 0 var(--rsp-3)!important}',
    'html:not(#_) .s9-values{gap:var(--rsp-3)!important}',
    'html:not(#_) .s9-chip{min-height:44px!important;padding:0 var(--rsp-4)!important}',
    'html:not(#_) .s9-search{padding:0 var(--rsp-4)!important;min-height:48px!important;margin-bottom:var(--rsp-3)!important}',
    'html:not(#_) .s9-creators{gap:var(--rsp-3)!important}',
    'html:not(#_) .s9-creator{padding:var(--rsp-4)!important;gap:var(--rsp-3)!important}',
    'html:not(#_) .s9-cname{font-size:15px!important;font-weight:700!important;line-height:1.35!important}',
    'html:not(#_) .s9-chandle{font-size:13px!important;line-height:1.45!important;color:var(--text-secondary)!important}',
    'html:not(#_) .s9-msg{padding:var(--rsp-3) var(--rsp-4)!important;line-height:1.5!important;margin-top:var(--rsp-3)!important}',
    'html:not(#_) .s9-send{min-height:52px!important;margin-top:var(--rsp-4)!important;font-size:16px!important;font-weight:800!important}',
    'html:not(#_) .s9-hist{gap:var(--rsp-3)!important}',
    'html:not(#_) .s9-item{padding:var(--rsp-4)!important;gap:var(--rsp-3)!important}',
    'html:not(#_) .s9-item-meta,html:not(#_) .s9-item-note{font-size:13px!important;line-height:1.5!important;color:var(--text-secondary)!important;margin-top:2px!important}',
    'html:not(#_) .s9-empty{padding:48px var(--rsp-6)!important;line-height:1.55!important;text-align:center}',

    /* ===== Comunidades ===== */
    'html:not(#_) .x-comm-grid{gap:var(--rsp-4)!important;padding:var(--rsp-4) var(--rsp-gutter) 96px!important}',
    'html:not(#_) .x-comm-card-body{padding:var(--rsp-4)!important;gap:var(--rsp-2)!important}',
    'html:not(#_) .x-comm-hero-body{padding:var(--rsp-4) var(--rsp-gutter)!important;gap:var(--rsp-3)!important}',
    'html:not(#_) .x-comm-about{padding:var(--rsp-4) var(--rsp-gutter) 96px!important;line-height:1.55!important}',
    'html:not(#_) .x-comm-rule-item{gap:var(--rsp-3)!important;padding:var(--rsp-3) 0!important;line-height:1.55!important}',
    'html:not(#_) .x-comm-cat-picker{gap:var(--rsp-2)!important;padding:var(--rsp-3) var(--rsp-gutter)!important}',

    /* ===== Listas ===== */
    'html:not(#_) .x-list-section{padding:var(--rsp-4) var(--rsp-gutter)!important}',
    'html:not(#_) .x-list-section-title{font-size:17px!important;font-weight:800!important;line-height:1.35!important;margin-bottom:var(--rsp-3)!important}',
    'html:not(#_) .x-list-row{padding:var(--rsp-3) var(--rsp-gutter)!important;gap:var(--rsp-3)!important;min-height:76px!important}',
    'html:not(#_) .x-list-row-title{font-size:15px!important;font-weight:700!important;line-height:1.4!important}',
    'html:not(#_) .x-list-row-desc,html:not(#_) .x-list-row-meta{font-size:13px!important;line-height:1.5!important;color:var(--text-secondary)!important;margin-top:2px!important}',
    'html:not(#_) .x-list-pinned-strip{gap:var(--rsp-3)!important;padding:var(--rsp-2) var(--rsp-gutter) var(--rsp-4)!important}',
    'html:not(#_) .x-list-pinned-card{padding:var(--rsp-4)!important}',
    'html:not(#_) .x-list-detail-hero{padding:var(--rsp-5) var(--rsp-gutter) var(--rsp-4)!important;gap:var(--rsp-3)!important}',
    'html:not(#_) .x-list-detail-title{font-size:24px!important;font-weight:800!important;line-height:1.25!important}',
    'html:not(#_) .x-list-detail-desc{font-size:15px!important;line-height:1.55!important;color:var(--text-secondary)!important;margin-top:var(--rsp-2)!important}',
    'html:not(#_) .x-list-member-item{padding:var(--rsp-3) var(--rsp-gutter)!important;gap:var(--rsp-3)!important;min-height:68px!important}',
    'html:not(#_) .x-list-switch-row{min-height:56px!important;padding:var(--rsp-3) 0!important;gap:var(--rsp-4)!important}',

    /* ===== Spaces ===== */
    'html:not(#_) .x-spaces-page{padding:var(--rsp-2) 0 96px!important}',
    'html:not(#_) .x-space-card{padding:var(--rsp-4)!important;margin:var(--rsp-3) var(--rsp-gutter)!important}',
    'html:not(#_) .x-space-embed{padding:var(--rsp-4)!important;margin-top:var(--rsp-3)!important}',
    'html:not(#_) .x-space-embed-title{font-size:17px!important;font-weight:800!important;line-height:1.35!important;margin-top:var(--rsp-2)!important}',
    'html:not(#_) .x-space-embed-meta,html:not(#_) .x-space-embed-status{font-size:13px!important;line-height:1.5!important;color:var(--text-secondary)!important}',
    'html:not(#_) .x-space-room{padding:var(--rsp-4) var(--rsp-gutter) calc(var(--rsp-5) + var(--safe-bottom,0px))!important}',
    'html:not(#_) .x-sidebar-space-item{padding:var(--rsp-3)!important;gap:var(--rsp-3)!important}',
    'html:not(#_) .x-sidebar-space-title{font-size:15px!important;font-weight:700!important;line-height:1.4!important}',
    'html:not(#_) .x-sidebar-space-meta{font-size:13px!important;line-height:1.45!important;color:var(--text-secondary)!important}',

    /* ===== Compor / formulários / modais ===== */
    'html:not(#_) .x-modal{padding:var(--rsp-4) var(--rsp-gutter) calc(var(--rsp-5) + var(--safe-bottom,0px))!important}',
    'html:not(#_) .x-form-group{margin-bottom:var(--rsp-5)!important}',
    'html:not(#_) .x-form-label,html:not(#_) .x-modal-field-head{font-size:13px!important;font-weight:700!important;' +
      'color:var(--text-secondary)!important;margin-bottom:var(--rsp-2)!important}',
    'html:not(#_) .x-input,html:not(#_) .x-list-name-input,html:not(#_) .x-list-desc-input{' +
      'min-height:52px!important;padding:var(--rsp-3) var(--rsp-4)!important;font-size:15px!important;line-height:1.5!important}',
    'html:not(#_) .x-modal-field-hint,html:not(#_) .x-modal-char-count{font-size:13px!important;color:var(--text-secondary)!important;margin-top:var(--rsp-2)!important}',
    'html:not(#_) .x-poll-editor{margin-top:var(--rsp-4)!important;display:flex;flex-direction:column;gap:var(--rsp-3)!important}',
    'html:not(#_) .x-poll-input-wrap{gap:var(--rsp-2)!important}',
    'html:not(#_) .x-poll-input{min-height:48px!important;padding:0 var(--rsp-4)!important;font-size:15px!important}',
    'html:not(#_) .x-modal-confirm-copy{font-size:15px!important;line-height:1.55!important;color:var(--text-secondary)!important;margin-top:var(--rsp-2)!important}',
    'html:not(#_) .x-modal-confirm-actions{gap:var(--rsp-3)!important;padding:var(--rsp-4) 0 0!important}',
    'html:not(#_) .x-popover{padding:var(--rsp-2)!important}',
    'html:not(#_) .x-popover-item{min-height:52px!important;padding:var(--rsp-3)!important;gap:var(--rsp-3)!important;font-size:15px!important;line-height:1.4!important}',
    'html:not(#_) .x-drawer-item{min-height:56px!important;padding:var(--rsp-2) var(--rsp-3)!important;gap:var(--rsp-4)!important}',
    'html:not(#_) .x-bookmarks-page{padding-bottom:96px!important}',
    'html:not(#_) .x-bm-folders-row{gap:var(--rsp-2)!important;padding:var(--rsp-3) var(--rsp-gutter)!important}',
    'html:not(#_) .x-bm-search-row{padding:var(--rsp-2) var(--rsp-gutter) var(--rsp-3)!important}',

    /* Densidade no celular: respiro sem empurrar função para fora da tela */
    '@media (max-width:767px){' +
      'html:not(#_) .x-post-actions{max-width:none}' +
      'html:not(#_) .x-dm-bubble{max-width:82%!important}' +
      'html:not(#_) .scorp-prem-hero-heading{font-size:26px!important}' +
    '}',
    '@media (prefers-reduced-motion:reduce){*{scroll-behavior:auto!important}}'
  ].join('\n');
  var style = document.createElement('style');
  style.id = 'respiro';
  style.textContent = css;
  document.head.appendChild(style);
})();
