/* Tamanhos certos (pedido do Italo, 2026-12-22): botões Seu feed/
   Seguindo menores (inclusive no lugar da logo), cards de pesquisa e
   das outras páginas proporcionais, perfil corrigido. Bugs achados na
   conferência a 414px e corrigidos aqui:
   - busca com pílula dentro de pílula (input com fundo próprio);
   - botão primário e chip ativo com texto branco no fundo branco;
   - aba ativa do perfil com texto preto no fundo preto (invisível);
   - nome do perfil espremido com a pílula Premium cortada;
   - estatísticas do perfil desalinhadas (padding dobrado);
   - abas/cards/linhas grandes demais nas páginas.
   Identidade Scørp mantida, sem azul, sem linha divisória nova. */
(function () {
  var css = [
    /* ===== Seu feed / Seguindo: menores ===== */
    'html:not(#_) .x-home-tabs-row{padding:0!important}',
    'html:not(#_) .x-home-tabs-row .x-tabs{margin:2px 16px 10px!important;padding:3px!important}',
    'html:not(#_) .x-home-tabs-row .x-tab{min-height:36px!important;height:36px!important;' +
      'padding:0 12px!important;font-size:14.5px!important}',
    /* No lugar da logo: menor ainda, visível e clicável */
    'html:not(#_).scorp-topbar-compact .x-home-tabs-row .x-tabs{' +
      'transform:translate3d(0,-21px,0) scale(.56,.86)!important}',

    /* ===== Abas das outras páginas: 44px, não 52 ===== */
    'html:not(#_) .x-tab:not(.scorp-profile-tab){min-height:44px!important;height:44px!important;padding:0 14px!important;font-size:15px!important}',
    'html:not(#_) .x-dm-tabs button{min-height:44px!important;font-size:15px!important}',
    'html:not(#_) .x-home-tabs-row .x-tab:not(.scorp-profile-tab){min-height:36px!important;height:36px!important;font-size:14.5px!important}',

    /* ===== Busca: uma pílula só, tamanho certo ===== */
    'html:not(#_) .x-search-box{background:transparent!important;padding:0!important;' +
      'box-shadow:none!important;border:none!important;flex:1 1 auto!important;min-width:0!important}',
    'html:not(#_) .x-explore-search-form{width:100%!important}',
    'html:not(#_) .x-search-input-wrap,html:not(#_) .x-explore-header-bar .x-search-input-wrap{' +
      'width:100%!important;min-height:42px!important;height:42px!important;' +
      'padding:0 14px!important;gap:8px!important;border:none!important}',
    'html:not(#_) .x-search-input{background:transparent!important;padding:0!important;border:none!important;' +
      'box-shadow:none!important;height:auto!important;font-size:15px!important;min-width:0!important}',
    'html:not(#_) .delta-set-search-wrap{min-height:44px!important;height:44px!important;' +
      'padding:0 14px!important;border:none!important;box-shadow:none!important}',
    'html:not(#_) .delta-set-search-wrap input{background:transparent!important;border:none!important;' +
      'box-shadow:none!important;font-size:15px!important}',
    'html:not(#_) .x-eco-search-bar{padding:8px 16px!important}',
    'html:not(#_) .x-bm-controls{padding:12px 16px 0!important}',
    'html:not(#_) .x-bm-search-row{padding:8px 0 12px!important}',
    'html:not(#_) .x-dm-search-wrap{padding:8px 16px 10px!important}',

    /* ===== Cards/linhas de pesquisa e páginas: proporcionais ===== */
    'html:not(#_) .x-trend-item{min-height:0!important;padding:8px 16px!important;gap:1px!important}',
    'html:not(#_) .x-trend-meta,html:not(#_) .x-explore-trend-desc{line-height:1.35!important}',
    'html:not(#_) .x-trend-topic{font-size:15px!important;line-height:1.35!important}',
    'html:not(#_) .x-search-dropdown{margin:8px 12px 0!important}',
    'html:not(#_) .x-search-dropdown-item{min-height:54px!important;padding:9px 14px!important;gap:12px!important}',
    'html:not(#_) .x-user-row{min-height:0!important;padding:10px 16px!important;gap:12px!important}',
    'html:not(#_) .x-connect-card,html:not(#_) .x-comm-card,html:not(#_) .x-list-card,' +
    'html:not(#_) .x-space-card,html:not(#_) .sp-card{border-radius:16px!important}',
    'html:not(#_) .x-comm-card-body{padding:14px!important;gap:6px!important}',
    'html:not(#_) .x-comm-card-title{font-size:16px!important;line-height:1.35!important}',
    'html:not(#_) .x-comm-card-desc{font-size:14px!important;line-height:1.45!important}',
    'html:not(#_) .x-connect-card{padding:14px!important}',
    'html:not(#_) .x-space-card,html:not(#_) .sp-card{padding:14px!important;margin:10px 16px!important}',
    'html:not(#_) .scorp-article-card-title{font-size:19px!important;line-height:1.3!important}',
    'html:not(#_) .x-dm-conv-item{min-height:0!important;padding:10px 16px!important}',
    'html:not(#_) .x-notification-item{padding:12px 16px!important}',

    /* ===== Botão primário/chip ativo: texto legível no fundo claro ===== */
    'html:not(#_) .x-btn-primary,html:not(#_) .x-post-cta,html:not(#_) .x-eco-chip.active,' +
    'html:not(#_) .x-explore-media-filter-btn.active{color:var(--bg,#0b0c0e)!important}',
    'html:not(#_) .sp-page button.x-btn-primary:not(.sp-leave-btn),' +
    'html:not(#_) .sp-page button.x-eco-chip.active:not(.sp-leave-btn){color:var(--bg,#0b0c0e)!important}',
    'html:not(#_) .x-btn{min-height:38px!important;padding:0 16px!important;font-size:14.5px!important}',
    'html:not(#_) .x-eco-chip{min-height:34px!important;padding:0 14px!important;font-size:14px!important}',

    /* ===== Perfil: botões, abas e alinhamento certos ===== */
    'html:not(#_) .x-m4a-profile-actions .x-btn{min-height:36px!important;height:36px!important;' +
      'padding:0 16px!important;font-size:14.5px!important}',
    'html:not(#_) .x-m4a-profile-actions .x-m4a-profile-circle-btn,' +
    'html:not(#_) .x-m4a-profile-actions .x-icon-btn{width:36px!important;height:36px!important;' +
      'min-width:36px!important;min-height:36px!important;max-height:36px!important}',
    'html:not(#_) .x-m4a-profile-name-row{flex-wrap:wrap!important;gap:8px!important;align-items:center!important}',
    'html:not(#_) .scorp-profile-get-verified-pill{max-width:100%!important;white-space:normal!important;' +
      'font-size:13px!important;line-height:1.35!important;padding:6px 12px!important;text-align:left!important;' +
      'height:auto!important;min-height:0!important}',
    'html:not(#_) .scorp-profile-get-verified-pill *{white-space:normal!important;overflow:visible!important;' +
      'text-overflow:clip!important}',
    'html:not(#_) .x-profile-stats{padding:0!important;margin-top:10px!important;gap:24px!important}',
    'html:not(#_) .x-profile-stat-btn{min-height:36px!important;font-size:14px!important}',
    'html:not(#_) .x-m4a-profile-tabs{padding:8px 16px!important;gap:8px!important}',
    'html:not(#_) .scorp-profile-tab{min-height:36px!important;height:36px!important;max-height:36px!important;' +
      'padding:0 14px!important;font-size:14px!important}',
    /* Aba ativa visível: fundo claro, texto escuro (era preto no preto) */
    'html:not(#_) .scorp-profile-tab.active{background:var(--text-primary,#e7e9ea)!important;' +
      'color:var(--bg,#0b0c0e)!important;font-weight:800!important}',
    'html:not(#_) .scorp-profile-tab.active::after{display:none!important}',
    'html:not(#_) .x-m4a-profile-tabs .scorp-tab-glider{display:none!important}'
  ].join('\n');
  var style = document.createElement('style');
  style.id = 'tamanhos-italo';
  style.textContent = css;
  document.head.appendChild(style);
})();
