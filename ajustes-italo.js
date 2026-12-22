/* Ajustes pedidos pelo Italo em 2026-12-21 (site de teste):
   1. Premium limpo: O sem risco, sem logo no topo, sem bloco "30 dias grátis
      código único", sem título repetido embaixo, sem caixas/cards — só
      ícones com textos. Campo/botão de token intactos.
   2. Pesquisa: sem ícone de vídeos, barra esticada até o lugar dele.
   3. Modal dos três pontinhos do post: cinza opaco arredondado, backdrop
      escurecido/borrado, @ e categoria legíveis.
   4. Barra fixa do perfil ao rolar: fundo opaco do tema, nome e total de
      posts legíveis (sem a foto do banner atrás do texto).
   5. TODOS os modais/sheets/dropdowns/toasts: cinza opaco arredondado
      (inclusive no tema preto — cinza, nunca preto nem transparente),
      backdrop escurecido + blur, botões cinza sem contorno, nada de azul.
      Inclui o modal de ordenar posts do perfil.
   6. Acessibilidade: opção "Ocultar métricas no feed" (desligada por
      padrão, persiste no aparelho, só feed — post aberto mostra tudo). */
(function () {
  var SURFACES = [
    '.x-modal', '.x-reply-sheet', '.scorp-repost-sheet', '.scorp-options-sheet',
    '.scorp-profile-filter-sheet', '.scorp-timelines-sheet', '.scorp-boost-sheet',
    '.scorp-native-sheet', '.x-popover', '.scorp-ios-sheet', '.scorp-pf-sheet',
    '.scorp-linked-sheet', '.scorp-linked-account-sheet', '.scorp-algo-sheet',
    '.scorp-profile-share-sheet', '.scorp-switch-sheet', '.scorp-short-more-sheet',
    '.scorp-sheet', '.sds-modal-surface', '.sp-create-sheet', '.sp-prejoin-sheet',
    '.x-search-dropdown', '.x-left-more-popover', '.x-toast', '.delta-top-toast',
    '.scorp-short-comments-sheet', '.x-mobile-drawer'
  ].join(',');
  var css = [
    /* --- Premium --- */
    '.scorp-prem-hero-mark,.scorp-prem-eyebrow-pill,.scorp-prem-hero-heading{display:none!important}',
    '.scorp-prem-header .x-header-subtitle{display:none!important}',
    '.scorp-prem-access-card,.scorp-prem-bento-card,.scorp-prem-other-card,.scorp-prem-time-card{background:transparent!important;border:none!important;box-shadow:none!important;border-radius:0!important}',
    '.scorp-prem-bento-ico{background:transparent!important;border:none!important;box-shadow:none!important}',
    '.scorp-prem-single-use-pill{background:transparent!important;border:none!important;padding-left:0!important}',
    /* --- Pesquisa --- */
    '[data-testid="scorp-explore-videos-btn"]{display:none!important}',
    '.x-explore-header-bar .x-search-box{flex:1 1 auto!important;min-width:0!important}',
    '.x-explore-header-bar .x-explore-search-form,.x-explore-header-bar .x-search-input-wrap{width:100%!important}',
    /* --- Todos os modais/sheets: cinza opaco, backdrop escurecido+blur --- */
    'html:not(#_) [class*="backdrop"]{background:rgba(0,0,0,.62)!important;-webkit-backdrop-filter:blur(8px)!important;backdrop-filter:blur(8px)!important}',
    'html[data-theme="light"]:not(#_) [class*="backdrop"]{background:rgba(15,20,25,.45)!important}',
    /* Sem opacity!important: ele matava o fade de abertura dos modais
       (o fundo cinza opaco já garante que nada fica transparente). */
    'html:not(#_) ' + SURFACES.split(',').join(',html:not(#_) ') + '{background:#202327!important;border:none!important;color:var(--text-primary)!important}',
    'html[data-theme="dim"]:not(#_) ' + SURFACES.split(',').join(',html[data-theme="dim"]:not(#_) ') + '{background:#24282f!important}',
    'html[data-theme="light"]:not(#_) ' + SURFACES.split(',').join(',html[data-theme="light"]:not(#_) ') + '{background:#eef1f3!important}',
    /* botões/itens dentro dos modais: cinza sem contorno */
    '.x-modal-post-preview,.scorp-profile-filter-option,.scorp-repost-sheet-item,.x-popover-item,.sds-dropdown-item,.scorp-search-dropdown-item{background:rgba(255,255,255,.06)!important;border:none!important;box-shadow:none!important;color:var(--text-primary)!important}',
    '[data-theme="light"] .x-modal-post-preview,[data-theme="light"] .scorp-profile-filter-option,[data-theme="light"] .scorp-repost-sheet-item,[data-theme="light"] .x-popover-item,[data-theme="light"] .sds-dropdown-item,[data-theme="light"] .scorp-search-dropdown-item{background:rgba(15,20,25,.05)!important}',
    '.scorp-profile-filter-option.is-selected{background:rgba(255,255,255,.15)!important}',
    '[data-theme="light"] .scorp-profile-filter-option.is-selected{background:rgba(15,20,25,.11)!important}',
    '.scorp-profile-filter-option-icon{border:none!important;background:rgba(255,255,255,.08)!important;color:var(--text-primary)!important}',
    '[data-theme="light"] .scorp-profile-filter-option-icon{background:rgba(15,20,25,.07)!important}',
    '.scorp-profile-filter-option.is-selected .scorp-profile-filter-option-icon{background:#fff!important;color:#000!important}',
    '[data-theme="light"] .scorp-profile-filter-option.is-selected .scorp-profile-filter-option-icon{background:#0f1419!important;color:#fff!important}',
    '.scorp-profile-filter-option-desc{color:#c9ced4!important}',
    '[data-theme="light"] .scorp-profile-filter-option-desc{color:#3f4750!important}',
    '.scorp-repost-sheet-cancel{background:rgba(255,255,255,.08)!important;border:none!important;color:var(--text-primary)!important}',
    '[data-theme="light"] .scorp-repost-sheet-cancel{background:rgba(15,20,25,.07)!important}',
    /* --- Modal opções do post (cabeçalho) --- */
    'html:not(#_) .scorp-options-head{background:transparent!important;border-bottom:1px solid rgba(255,255,255,.09)!important}',
    'html[data-theme="light"]:not(#_) .scorp-options-head{border-bottom-color:rgba(0,0,0,.09)!important}',
    '.scorp-options-head .scorp-repost-sheet-handle{color:var(--text-primary)!important;font-weight:700!important}',
    '.scorp-options-head .scorp-options-meta-plain,.scorp-options-head .scorp-options-meta-dot{color:#c9ced4!important;font-weight:600!important}',
    '[data-theme="light"] .scorp-options-head .scorp-options-meta-plain,[data-theme="light"] .scorp-options-head .scorp-options-meta-dot{color:#3f4750!important}',
    /* --- Barra fixa do perfil ao rolar: fundo opaco do tema --- */
    'html:not(#_) .scorp-profile-sticky.show-name{background:var(--bg)!important;border-bottom:1px solid var(--border)!important;overflow:hidden!important}',
    '.scorp-profile-sticky.show-name .scorp-profile-sticky-banner-bg,.scorp-profile-sticky.show-name .scorp-profile-sticky-bg,.scorp-profile-sticky.show-name .scorp-profile-sticky-scrim{display:none!important;opacity:0!important}',
    'html:not(#_) .scorp-profile-sticky.show-name .x-header-title{color:var(--text-primary)!important;text-shadow:none!important}',
    'html:not(#_) .scorp-profile-sticky.show-name .x-header-subtitle{color:var(--text-secondary)!important;text-shadow:none!important}',
    'html:not(#_) .scorp-profile-sticky.show-name .x-icon-btn,html:not(#_) .scorp-profile-sticky.show-name .scorp-profile-nav-pill{color:var(--text-primary)!important;background:transparent!important;border:none!important;box-shadow:none!important;text-shadow:none!important}',
    /* --- Ocultar métricas do feed (só home; post aberto intacto) --- */
    'html[data-ajustes-hide-metrics="1"] .x-home-feed .x-post-actions{display:none!important}'
  ].join('\n');
  var style = document.createElement('style');
  style.id = 'ajustes-italo';
  style.textContent = css;
  document.head.appendChild(style);

  /* --- Opção de acessibilidade: ocultar métricas do feed --- */
  var KEY = 'ajustes_hide_feed_metrics';
  function metricsHidden() { try { return localStorage.getItem(KEY) === '1'; } catch (e) { return false; } }
  function applyMetrics() {
    document.documentElement.setAttribute('data-ajustes-hide-metrics', metricsHidden() ? '1' : '0');
  }
  applyMetrics();
  function injectMetricsToggle() {
    if (document.querySelector('[data-testid="ajustes-hide-feed-metrics-toggle"]')) return;
    var sections = document.querySelectorAll('.sr-set-section');
    var group = null;
    sections.forEach(function (sec) {
      var h = sec.querySelector('h2');
      if (!group && h && /Acessibilidade/i.test(h.textContent)) group = sec.querySelector('.delta-set-group');
    });
    if (!group) return;
    var on = metricsHidden();
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'delta-set-row';
    btn.setAttribute('role', 'switch');
    btn.setAttribute('aria-checked', on ? 'true' : 'false');
    btn.setAttribute('data-testid', 'ajustes-hide-feed-metrics-toggle');
    btn.innerHTML = '<span class="delta-set-row-body">' +
      '<span class="delta-set-row-title">Ocultar métricas no feed</span>' +
      '<span class="delta-set-row-sub">Esconde curtir, repostar, comentar e os contadores nos posts do feed. Abrir o post continua mostrando tudo.</span>' +
      '</span><span class="x-switch' + (on ? ' on' : '') + '"></span>';
    btn.addEventListener('click', function () {
      var next = !metricsHidden();
      try { localStorage.setItem(KEY, next ? '1' : '0'); } catch (e) {}
      applyMetrics();
      btn.setAttribute('aria-checked', next ? 'true' : 'false');
      btn.querySelector('.x-switch').className = 'x-switch' + (next ? ' on' : '');
    });
    group.appendChild(btn);
  }

  function fixPremiumText() {
    var page = document.querySelector('.scorp-prem-page');
    if (!page) return;
    var walker = document.createTreeWalker(page, NodeFilter.SHOW_TEXT);
    var node;
    while ((node = walker.nextNode())) {
      if (/[øØ]/.test(node.nodeValue)) {
        node.nodeValue = node.nodeValue.replace(/ø/g, 'o').replace(/Ø/g, 'O');
      }
    }
    page.querySelectorAll('[aria-label]').forEach(function (el) {
      var v = el.getAttribute('aria-label');
      if (v && /[øØ]/.test(v)) el.setAttribute('aria-label', v.replace(/ø/g, 'o').replace(/Ø/g, 'O'));
    });
  }
  function clean() {
    document.querySelectorAll('[data-testid="scorp-explore-videos-btn"]').forEach(function (el) { el.remove(); });
    fixPremiumText();
    injectMetricsToggle();
  }
  clean();
  window.addEventListener('hashchange', clean);
  new MutationObserver(clean).observe(document.documentElement, { childList: true, subtree: true });
})();
