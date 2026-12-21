/* Ajustes pedidos pelo Italo em 2026-12-21 (site de teste):
   1. Premium limpo: O sem risco, sem logo no topo, sem bloco "30 dias grátis
      código único", sem título repetido embaixo, sem caixas/cards — só
      ícones com textos. Campo/botão de token intactos.
   2. Pesquisa: sem ícone de vídeos, barra esticada até o lugar dele.
   3. Modal dos três pontinhos do post: cinza opaco arredondado, backdrop
      escurecido/borrado, @ e categoria legíveis. */
(function () {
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
    /* --- Modal opções do post --- */
    'html:not(#_) .scorp-options-backdrop{background:rgba(0,0,0,.62)!important;-webkit-backdrop-filter:blur(8px)!important;backdrop-filter:blur(8px)!important}',
    'html[data-theme="light"]:not(#_) .scorp-options-backdrop{background:rgba(15,20,25,.45)!important}',
    'html:not(#_) .scorp-options-sheet{background:#202327!important;border:none!important;border-radius:28px 28px 0 0!important;opacity:1!important}',
    'html[data-theme="dim"]:not(#_) .scorp-options-sheet{background:#24282f!important}',
    'html[data-theme="light"]:not(#_) .scorp-options-sheet{background:#eef1f3!important}',
    'html:not(#_) .scorp-options-head{background:transparent!important;border-bottom:1px solid rgba(255,255,255,.09)!important}',
    'html[data-theme="light"]:not(#_) .scorp-options-head{border-bottom-color:rgba(0,0,0,.09)!important}',
    '.scorp-options-head .scorp-repost-sheet-handle{color:var(--text-primary)!important;font-weight:700!important}',
    '.scorp-options-head .scorp-options-meta-plain,.scorp-options-head .scorp-options-meta-dot{color:#c9ced4!important;font-weight:600!important}',
    '[data-theme="light"] .scorp-options-head .scorp-options-meta-plain,[data-theme="light"] .scorp-options-head .scorp-options-meta-dot{color:#3f4750!important}'
  ].join('\n');
  var style = document.createElement('style');
  style.id = 'ajustes-italo';
  style.textContent = css;
  document.head.appendChild(style);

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
  }
  clean();
  window.addEventListener('hashchange', clean);
  new MutationObserver(clean).observe(document.documentElement, { childList: true, subtree: true });
})();
