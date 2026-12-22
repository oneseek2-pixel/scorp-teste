/* Terceira leva de referências do X aplicadas à Scørp (pedido do Italo,
   2026-12-22) — camada sobre o design original, identidade Scørp:
   cinza/preto/branco, sem azul de destaque, modais cinza opaco.
   Contas, editar perfil, seguidores/seguindo, perfil alheio, busca
   digitando, enquete, GIF/agendar, vídeo expandido, configurações
   internas e DM nova UI. Relatório em docs/REFERENCIA-X.md. */
(function () {
  var css = [
    /* ===== Contas: sheet, conta atual com check, sair em vermelho ===== */
    'html:not(#_) .x-account-modal-list{gap:4px!important;padding:8px 0!important}',
    'html:not(#_) .x-account-modal-row{min-height:72px!important;padding:12px 16px!important;gap:12px!important;' +
      'border-radius:16px!important;align-items:center!important}',
    'html:not(#_) .x-account-modal-row:active{background:var(--bg-elevated)!important}',
    'html:not(#_) .x-account-active-check{margin-left:auto!important;flex:none;width:24px!important;height:24px!important;' +
      'border-radius:50%!important;background:var(--text-primary)!important;color:var(--bg)!important;' +
      'display:flex!important;align-items:center!important;justify-content:center!important;font-weight:700!important}',
    'html:not(#_) .x-account-modal-badge{border-radius:999px!important;background:var(--bg-elevated)!important;' +
      'border:1px solid var(--border)!important;padding:2px 10px!important;font-size:12px!important;font-weight:700!important}',
    'html:not(#_) .x-account-modal-active-meta,html:not(#_) .x-account-modal-sub,html:not(#_) .x-account-modal-note' +
      '{font-size:14px!important;color:var(--text-secondary)!important;line-height:1.45!important}',
    'html:not(#_) .x-account-modal-title{font-size:20px!important;font-weight:700!important}',
    'html:not(#_) .x-account-modal-actions{gap:8px!important;padding:12px 16px calc(16px + var(--safe-bottom,0px))!important}',
    'html:not(#_) .x-account-modal-full-btn{border-radius:999px!important;min-height:48px!important;font-weight:700!important;width:100%}',
    'html:not(#_) .x-account-modal-signout-btn{color:#e5484d!important;border-radius:999px!important;' +
      'min-height:48px!important;font-weight:700!important;width:100%}',
    'html:not(#_) .x-account-pill{border-radius:999px!important;padding:8px 12px!important;gap:12px!important}',
    'html:not(#_) .x-account-pill-name{font-size:15px!important;font-weight:700!important}',
    'html:not(#_) .x-account-pill-handle,html:not(#_) .x-account-pill-meta{font-size:14px!important;color:var(--text-secondary)!important}',

    /* ===== Editar perfil: tela cheia, capa/avatar com câmera, campos ===== */
    'html:not(#_) .x-edit-profile-banner{border-radius:0!important;min-height:160px!important}',
    'html:not(#_) .x-edit-profile-banner-empty{background:var(--bg-elevated)!important}',
    'html:not(#_) .x-edit-profile-banner-overlay,html:not(#_) .x-edit-profile-avatar-overlay' +
      '{background:rgba(0,0,0,.45)!important;backdrop-filter:blur(2px)}',
    'html:not(#_) .x-edit-profile-cam-btn{width:44px!important;height:44px!important;border-radius:50%!important;' +
      'background:rgba(0,0,0,.55)!important;color:#fff!important;backdrop-filter:blur(6px);' +
      'display:flex!important;align-items:center!important;justify-content:center!important}',
    'html:not(#_) .x-edit-profile-avatar-row{padding:0 16px!important;margin-top:-40px!important}',
    'html:not(#_) .x-edit-profile-avatar-wrap{border:4px solid var(--bg)!important;border-radius:50%!important;overflow:hidden!important}',
    'html:not(#_) .x-edit-profile-banner-pill{border-radius:999px!important;background:rgba(0,0,0,.55)!important;' +
      'color:#fff!important;padding:8px 16px!important;font-weight:600!important;backdrop-filter:blur(6px)}',
    'html:not(#_) .x-edit-profile-fields{gap:20px!important;padding:20px 16px calc(24px + var(--safe-bottom,0px))!important}',
    'html:not(#_) .x-form-group{gap:6px!important}',
    'html:not(#_) .x-form-label{font-size:13px!important;font-weight:600!important;color:var(--text-secondary)!important}',
    'html:not(#_) .x-input,html:not(#_) .x-modal-field-head{font-size:15px!important}',
    'html:not(#_) .x-input{border-radius:12px!important;border:1px solid var(--border)!important;' +
      'padding:14px 16px!important;background:transparent!important;min-height:52px!important}',
    'html:not(#_) .x-input:focus{outline:none!important;border-color:var(--text-secondary)!important}',
    'html:not(#_) .x-modal-char-count{font-size:13px!important;color:var(--text-secondary)!important;text-align:right!important}',
    'html:not(#_) .x-modal-field-hint{font-size:13px!important;color:var(--text-secondary)!important;line-height:1.45!important}',
    'html:not(#_) .x-modal-field-error,html:not(#_) .x-edit-profile-media-error{color:#e5484d!important;font-size:13px!important}',
    'html:not(#_) .x-edit-birthdate{gap:12px!important}',
    'html:not(#_) .x-edit-profile-preset-toggles{gap:8px!important;flex-wrap:wrap!important}',
    'html:not(#_) .x-edit-profile-preset-toggle{border-radius:999px!important;border:1px solid var(--border)!important;' +
      'padding:8px 16px!important;font-size:14px!important;font-weight:600!important;min-height:36px!important}',
    /* Salvar desabilitado sem mudança */
    'html:not(#_) .x-btn-primary:disabled,html:not(#_) .x-btn-inverse:disabled{opacity:.45!important;pointer-events:none!important}',

    /* ===== Seguidores/seguindo: abas, célula, chip, bio 2 linhas ===== */
    'html:not(#_) .x-tabs{gap:0!important;border-bottom:1px solid var(--border)!important}',
    'html:not(#_) .x-tab:not(.scorp-profile-tab){min-height:52px!important;padding:0 16px!important;font-size:15px!important;font-weight:600!important;' +
      'color:var(--text-secondary)!important;position:relative!important}',
    /* Abas em pílula do perfil mantêm a altura original (38px) */
    'html:not(#_) .scorp-profile-tab{min-height:38px!important;height:38px!important;max-height:38px!important;font-size:14px!important}',
    'html:not(#_) .x-user-row{min-height:76px!important;padding:12px 16px!important;gap:12px!important;align-items:flex-start!important}',
    'html:not(#_) .x-user-row-name{font-size:15px!important;font-weight:700!important;line-height:1.35!important}',
    'html:not(#_) .x-user-row-handle{font-size:14px!important;color:var(--text-secondary)!important}',
    'html:not(#_) .x-user-row-info{min-width:0!important;flex:1!important}',
    'html:not(#_) .x-connect-card{border-radius:16px!important;border:1px solid var(--border)!important;padding:16px!important}',
    'html:not(#_) .x-connect-card-top{gap:12px!important;align-items:flex-start!important}',
    'html:not(#_) .x-connect-name{font-size:15px!important;font-weight:700!important}',
    'html:not(#_) .x-connect-handle-row{gap:8px!important;align-items:center!important;flex-wrap:wrap!important}',
    'html:not(#_) .x-connect-category-pill{border-radius:999px!important;background:var(--bg-elevated)!important;' +
      'border:1px solid var(--border)!important;padding:2px 10px!important;font-size:12px!important;font-weight:600!important;' +
      'color:var(--text-secondary)!important}',
    'html:not(#_) .x-connect-bio{font-size:14px!important;line-height:1.45!important;margin-top:8px!important;' +
      'display:-webkit-box!important;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden!important}',
    'html:not(#_) .x-connect-meta{gap:16px!important;margin-top:8px!important}',
    'html:not(#_) .x-connect-meta-item{font-size:13px!important;color:var(--text-secondary)!important}',
    'html:not(#_) .x-sidebar-follow-btn,html:not(#_) .x-btn-following{border-radius:999px!important;min-height:36px!important;' +
      'padding:0 20px!important;font-weight:700!important;font-size:14px!important;flex:none}',
    'html:not(#_) .x-follow-hover,html:not(#_) .x-blocked-hover{color:#e5484d!important}',

    /* ===== Perfil alheio: ações circulares, mensagem/seguindo, sobre ===== */
    'html:not(#_) .x-m4a-profile-actions{gap:8px!important;align-items:center!important;padding:0 16px!important}',
    'html:not(#_) .x-m4a-profile-circle-btn{width:40px!important;height:40px!important;border-radius:50%!important;' +
      'border:1px solid var(--border)!important;background:transparent!important;flex:none;' +
      'display:flex!important;align-items:center!important;justify-content:center!important}',
    'html:not(#_) .x-m4a-profile-circle-btn:active{background:var(--bg-elevated)!important}',
    'html:not(#_) .x-profile-details{padding:16px!important;gap:12px!important}',
    'html:not(#_) .x-profile-meta-row{gap:16px!important;flex-wrap:wrap!important}',
    'html:not(#_) .x-profile-meta-item{gap:6px!important;font-size:14px!important;color:var(--text-secondary)!important;' +
      'align-items:center!important;line-height:1.45!important}',
    'html:not(#_) .x-profile-categories{gap:8px!important;flex-wrap:wrap!important}',
    'html:not(#_) .x-profile-stats{gap:20px!important;padding:0 16px!important}',
    'html:not(#_) .x-profile-stat-btn{font-size:14px!important;color:var(--text-secondary)!important;min-height:44px!important}',
    'html:not(#_) .x-m4a-blocked-guard{padding:32px!important;text-align:center!important}',
    'html:not(#_) .x-m4a-blocked-guard-title{font-size:20px!important;font-weight:700!important}',
    'html:not(#_) .x-m4a-blocked-guard-desc{font-size:15px!important;color:var(--text-secondary)!important;line-height:1.5!important}',
    'html:not(#_) .x-m4a-blocked-pill-btn{border-radius:999px!important;min-height:44px!important;padding:0 24px!important;font-weight:700!important}',

    /* ===== Busca digitando: sugestões, limpar, explorar, placar ===== */
    'html:not(#_) .x-search-box,html:not(#_) .x-search-input-wrap{border-radius:999px!important;' +
      'background:var(--bg-elevated)!important;border:1px solid transparent!important;min-height:44px!important;' +
      'padding:0 8px 0 16px!important;gap:10px!important;align-items:center!important}',
    'html:not(#_) .x-search-box:focus-within,html:not(#_) .x-search-input-wrap:focus-within{border-color:var(--border)!important;background:transparent!important}',
    'html:not(#_) .x-search-input{font-size:15px!important;background:transparent!important;border:none!important;outline:none!important;flex:1!important;min-width:0!important}',
    'html:not(#_) .x-search-icon{color:var(--text-secondary)!important;flex:none}',
    'html:not(#_) .x-search-clear-btn,html:not(#_) .x-eco-search-clear,html:not(#_) .x-share-search-clear' +
      '{width:28px!important;height:28px!important;border-radius:50%!important;flex:none;' +
      'background:var(--text-primary)!important;color:var(--bg)!important;' +
      'display:flex!important;align-items:center!important;justify-content:center!important;font-size:14px!important;font-weight:700!important}',
    'html:not(#_) .x-search-dropdown{border-radius:16px!important;border:1px solid var(--border)!important;' +
      'background:var(--bg-elevated)!important;box-shadow:0 16px 48px rgba(0,0,0,.45)!important;' +
      'padding:8px 0!important;overflow:hidden!important;animation:rx-pop .16s cubic-bezier(.22,1,.36,1)}',
    'html:not(#_) .x-search-dropdown-item{min-height:56px!important;padding:10px 16px!important;gap:12px!important;' +
      'font-size:15px!important;align-items:center!important}',
    'html:not(#_) .x-search-dropdown-item:active{background:color-mix(in srgb,var(--text-primary) 6%,transparent)!important}',
    'html:not(#_) .x-search-dropdown-empty{padding:32px!important;text-align:center;color:var(--text-secondary)!important;font-size:15px!important}',
    'html:not(#_) .x-search-dropdown-clear,html:not(#_) .x-search-recent-remove{color:var(--text-secondary)!important;' +
      'font-size:14px!important;font-weight:600!important;min-height:44px!important;padding:0 16px!important}',
    'html:not(#_) .x-explore-header-bar{padding:8px 16px!important;gap:12px!important;align-items:center!important}',
    'html:not(#_) .x-explore-media-filters{gap:8px!important;padding:8px 16px!important;overflow-x:auto!important;scrollbar-width:none}',
    'html:not(#_) .x-explore-media-filter-btn{border-radius:999px!important;border:1px solid var(--border)!important;' +
      'padding:8px 16px!important;font-size:14px!important;font-weight:600!important;min-height:36px!important;white-space:nowrap!important}',
    'html:not(#_) .x-explore-trends-list{gap:0!important}',
    'html:not(#_) .x-trend-item{min-height:64px!important;padding:12px 16px!important;gap:12px!important}',
    'html:not(#_) .x-trend-meta{font-size:13px!important;color:var(--text-secondary)!important}',
    'html:not(#_) .x-trend-topic{font-size:15px!important;font-weight:700!important;line-height:1.35!important}',
    'html:not(#_) .x-explore-trend-desc{font-size:14px!important;color:var(--text-secondary)!important;line-height:1.45!important}',
    'html:not(#_) .x-explore-category-count{font-size:13px!important;color:var(--text-secondary)!important}',
    'html:not(#_) .x-explore-people-preview{gap:4px!important;padding:8px 0!important}',

    /* ===== Enquete: pílulas, adicionar, duração, descarte ===== */
    'html:not(#_) .x-poll-editor{border:1px solid var(--border)!important;border-radius:16px!important;padding:16px!important;gap:12px!important}',
    'html:not(#_) .x-poll-editor-header{font-size:15px!important;font-weight:700!important}',
    'html:not(#_) .x-poll-opt-row{gap:8px!important;align-items:center!important}',
    'html:not(#_) .x-poll-input-wrap{flex:1!important;border:1px solid var(--border)!important;border-radius:999px!important;' +
      'padding:0 16px!important;min-height:48px!important;display:flex!important;align-items:center!important;gap:8px!important}',
    'html:not(#_) .x-poll-input-wrap:focus-within{border-color:var(--text-secondary)!important}',
    'html:not(#_) .x-poll-input{flex:1!important;background:transparent!important;border:none!important;outline:none!important;font-size:15px!important;min-width:0!important}',
    'html:not(#_) .x-poll-opt-counter{font-size:13px!important;color:var(--text-secondary)!important;flex:none}',
    'html:not(#_) .x-poll-opt-btn{border-radius:999px!important;min-height:44px!important;padding:0 20px!important;' +
      'font-weight:700!important;font-size:14px!important}',
    'html:not(#_) .x-poll-duration-grid{gap:12px!important}',
    'html:not(#_) .x-poll-duration-field{gap:6px!important}',
    'html:not(#_) .x-poll-footer{gap:12px!important;align-items:center!important;padding-top:4px!important}',
    'html:not(#_) .x-poll-box{gap:8px!important}',
    'html:not(#_) .x-poll-result{border-radius:999px!important;min-height:44px!important;padding:0 16px!important;' +
      'border:1px solid var(--border)!important;position:relative!important;overflow:hidden!important}',
    'html:not(#_) .x-poll-result-bar{background:color-mix(in srgb,var(--text-primary) 14%,transparent)!important;border-radius:999px!important}',
    'html:not(#_) .x-poll-result-label{font-size:15px!important;font-weight:600!important}',
    'html:not(#_) .x-poll-result-pct{font-size:15px!important;font-weight:700!important;margin-left:auto!important}',
    'html:not(#_) .x-compose-discard-overlay{background:rgba(0,0,0,.65)!important;backdrop-filter:blur(4px)}',
    'html:not(#_) .x-compose-page-discard-bar{border-radius:24px!important;background:var(--bg-elevated)!important;padding:24px!important}',
    'html:not(#_) .x-compose-page-discard-copy{font-size:15px!important;color:var(--text-secondary)!important;line-height:1.5!important}',
    'html:not(#_) .x-compose-page-discard-actions{gap:12px!important;margin-top:20px!important}',
    'html:not(#_) .x-compose-page-discard-actions button{border-radius:999px!important;min-height:48px!important;font-weight:700!important;width:100%}',

    /* ===== GIF masonry 3 colunas e agendar com calendário ===== */
    'html:not(#_) .x-dm-gif-grid{column-count:3!important;column-gap:4px!important;padding:8px!important;display:block!important}',
    'html:not(#_) .x-dm-gif-tile{break-inside:avoid!important;margin-bottom:4px!important;border-radius:12px!important;overflow:hidden!important;width:100%!important}',
    'html:not(#_) .x-dm-gif-tile img{width:100%!important;height:auto!important;display:block!important}',
    'html:not(#_) .x-dm-gif-label{font-size:13px!important;color:var(--text-secondary)!important;padding:8px 16px!important}',
    'html:not(#_) .x-dm-gif-empty{padding:48px 32px!important;text-align:center;color:var(--text-secondary)!important;font-size:15px!important}',
    'html:not(#_) .x-media-gif-badge{border-radius:6px!important;padding:2px 8px!important;font-size:11px!important;font-weight:700!important;' +
      'background:rgba(0,0,0,.65)!important;color:#fff!important}',
    'html:not(#_) .x-composer-schedule-row{gap:12px!important;align-items:center!important;padding:12px 16px!important;' +
      'border:1px solid var(--border)!important;border-radius:16px!important}',
    'html:not(#_) .x-composer-queue-list{gap:8px!important;padding:8px 16px!important}',
    'html:not(#_) .x-composer-queue-item{border-radius:16px!important;border:1px solid var(--border)!important;padding:12px 16px!important;gap:12px!important}',
    'html:not(#_) .x-composer-queue-meta{font-size:13px!important;color:var(--text-secondary)!important}',
    'html:not(#_) .x-composer-queue-actions{gap:8px!important}',
    'html:not(#_) input[type="date"],html:not(#_) input[type="datetime-local"],html:not(#_) input[type="time"]' +
      '{border-radius:12px!important;border:1px solid var(--border)!important;padding:12px 16px!important;' +
      'font-size:15px!important;background:transparent!important;color:var(--text-primary)!important;min-height:48px!important;color-scheme:dark light}',

    /* ===== Vídeo expandido: controles somem e voltam ao tocar ===== */
    'html:not(#_) .x-video-top-controls,html:not(#_) .x-video-bottom-controls' +
      '{transition:opacity .3s ease!important;opacity:1}',
    'html:not(#_) .rx-controls-hidden .x-video-top-controls,html:not(#_) .rx-controls-hidden .x-video-bottom-controls' +
      '{opacity:0!important;pointer-events:none!important}',
    'html:not(#_) .x-video-center-play{width:64px!important;height:64px!important;border-radius:50%!important;' +
      'background:rgba(0,0,0,.55)!important;color:#fff!important;backdrop-filter:blur(6px);' +
      'display:flex!important;align-items:center!important;justify-content:center!important;' +
      'transition:opacity .25s ease,transform .25s ease!important}',
    'html:not(#_) .rx-controls-hidden .x-video-center-play{opacity:0!important;transform:scale(.9)!important;pointer-events:none!important}',
    'html:not(#_) .x-video-icon-pill,html:not(#_) .x-video-pill,html:not(#_) .x-video-play-pill' +
      '{border-radius:999px!important;background:rgba(0,0,0,.55)!important;color:#fff!important;' +
      'padding:6px 12px!important;font-size:13px!important;font-weight:600!important;backdrop-filter:blur(6px)}',
    'html:not(#_) .x-lightbox{background:#000!important}',
    'html:not(#_) .x-lightbox-caption{font-size:15px!important;line-height:1.5!important;padding:12px 16px!important}',

    /* ===== Configurações internas: categorias, privacidade, silenciar ===== */
    'html:not(#_) .x-modal-section{padding:8px 0!important}',
    'html:not(#_) .x-modal-section-title{font-size:13px!important;font-weight:700!important;letter-spacing:.04em;' +
      'text-transform:uppercase;color:var(--text-secondary)!important;padding:16px 16px 8px!important}',
    'html:not(#_) .x-switch{flex:none!important}',
    'html:not(#_) .x-shortcuts-group{padding:8px 0!important}',
    'html:not(#_) .x-shortcuts-group-title{font-size:17px!important;font-weight:700!important;padding:16px 16px 4px!important}',
    'html:not(#_) .x-shortcuts-group-sub{font-size:14px!important;color:var(--text-secondary)!important;padding:0 16px 8px!important;line-height:1.45!important}',
    '.rx-settings-row{display:flex;align-items:center;gap:16px;min-height:64px;padding:12px 16px;cursor:pointer}',
    '.rx-settings-row:active{background:color-mix(in srgb,var(--text-primary,#fff) 6%,transparent)}',
    '.rx-settings-row-main{flex:1;min-width:0}',
    '.rx-settings-row-title{font-size:15px;font-weight:600;line-height:1.4}',
    '.rx-settings-row-sub{font-size:14px;color:var(--text-secondary,#71767b);line-height:1.45;margin-top:2px}',
    '.rx-settings-chevron{flex:none;color:var(--text-secondary,#71767b);font-size:20px;line-height:1}',

    /* ===== DM nova UI: título, filtro, sugeridos, sheet com alça, grupo ===== */
    'html:not(#_) .x-dm-list-header{padding:12px 16px 4px!important;align-items:center!important}',
    'html:not(#_) .x-dm-list-header-left{gap:12px!important;align-items:center!important}',
    'html:not(#_) .x-dm-list-header-actions{gap:8px!important}',
    'html:not(#_) .x-dm-tabs{padding:8px 16px!important;gap:8px!important;overflow-x:auto!important;scrollbar-width:none}',
    'html:not(#_) .x-dm-tabs button,html:not(#_) .x-dm-tab-badge{border-radius:999px!important}',
    'html:not(#_) .x-dm-picker-panel{border-radius:24px 24px 0 0!important;background:var(--bg-elevated)!important;' +
      'box-shadow:0 -16px 48px rgba(0,0,0,.45)!important;padding-top:8px!important}',
    'html:not(#_) .x-dm-picker-panel::before{content:"";display:block;width:40px;height:4px;border-radius:2px;' +
      'background:var(--border);margin:8px auto 12px}',
    'html:not(#_) .x-dm-picker-header{padding:4px 16px 12px!important;align-items:center!important;gap:12px!important}',
    'html:not(#_) .x-dm-new-modal-search{padding:0 16px 12px!important}',
    'html:not(#_) .x-dm-new-user-row{min-height:72px!important;border-radius:16px!important}',
    'html:not(#_) .x-dm-new-user-row:active{background:color-mix(in srgb,var(--text-primary) 6%,transparent)!important}',
    'html:not(#_) .x-share-user-row{min-height:64px!important;padding:10px 16px!important;gap:12px!important}',
    'html:not(#_) .x-dm-conv-name-group{font-size:15px!important;font-weight:700!important}',
    'html:not(#_) .x-dm-chat-header{padding:8px 16px!important;gap:12px!important;align-items:center!important}',
    'html:not(#_) .x-dm-chat-user-name{font-size:17px!important;font-weight:700!important}',
    'html:not(#_) .x-dm-chat-user-handle,html:not(#_) .x-dm-chat-user-meta{font-size:13px!important;color:var(--text-secondary)!important}',
    'html:not(#_) .x-dm-e2ee-bar{padding:8px 16px!important;font-size:13px!important;color:var(--text-secondary)!important;' +
      'text-align:center!important;line-height:1.45!important}',
    'html:not(#_) .x-dm-request-banner{border-radius:16px!important;border:1px solid var(--border)!important;padding:16px!important;margin:12px 16px!important}',
    'html:not(#_) .x-dm-request-banner-title{font-size:15px!important;font-weight:700!important}',
    'html:not(#_) .x-dm-request-banner-desc{font-size:14px!important;color:var(--text-secondary)!important;line-height:1.5!important}',
    'html:not(#_) .x-dm-request-banner-actions{gap:12px!important;margin-top:12px!important}',
    'html:not(#_) .x-dm-blocked-banner{padding:16px!important;text-align:center;color:var(--text-secondary)!important;font-size:14px!important;line-height:1.5!important}',
    '@media (prefers-reduced-motion:reduce){html:not(#_) .x-search-dropdown{animation:none}' +
      'html:not(#_) .x-video-top-controls,html:not(#_) .x-video-bottom-controls,html:not(#_) .x-video-center-play{transition:none!important}}'
  ].join('\n');
  var style = document.createElement('style');
  style.id = 'referencia-x3';
  style.textContent = css;
  document.head.appendChild(style);

  /* Vídeo expandido: controles somem após 2,5s e voltam ao tocar/mover.
     Delegação leve, sem MutationObserver pesado. */
  var hideTimers = new WeakMap();
  function videoRoot(el) {
    var node = el;
    for (var i = 0; i < 6 && node; i++) {
      if (node.querySelector && node.querySelector('.x-video-top-controls,.x-video-bottom-controls')) return node;
      node = node.parentElement;
    }
    return null;
  }
  function pokeControls(root) {
    if (!root) return;
    root.classList.remove('rx-controls-hidden');
    clearTimeout(hideTimers.get(root));
    hideTimers.set(root, setTimeout(function () {
      var v = root.querySelector('video');
      if (!v || (!v.paused && !v.ended)) root.classList.add('rx-controls-hidden');
    }, 2500));
  }
  document.addEventListener('pointerdown', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    if (t.closest('.x-video-top-controls,.x-video-bottom-controls,button,a,input,textarea,select')) {
      var r1 = videoRoot(t);
      if (r1) pokeControls(r1);
      return;
    }
    var root = videoRoot(t);
    if (root && (t.tagName === 'VIDEO' || t.closest('.x-lightbox'))) pokeControls(root);
  }, true);
  document.addEventListener('play', function (e) {
    if (e.target && e.target.tagName === 'VIDEO') pokeControls(videoRoot(e.target));
  }, true);
})();
