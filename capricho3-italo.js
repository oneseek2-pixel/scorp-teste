/* Capricho 3 pedido pelo Italo em 2026-12-22 (site de teste):
   1. Botões/linhas das configurações maiores: alvo confortável de tocar,
      com respiro, sem linha fininha (as camadas anteriores encolheram as
      linhas para 56px; o original tinha 66px).
   2. Bugs nas aberturas dos modais:
      - backdrop do bundle animava a cor até um tom e depois "snapava"
        para o cinza das camadas (piscava) e o blur de 8px pesava;
      - a origem da expansão era trocada no meio da animação (pulo);
      - ao fechar, dois clones animavam juntos (minimizar + fantasma);
      - a animação de abertura com fill "both" reiniciava ao soltar o
        arrasto do sheet e travava o transform;
      - fundo se mexendo: sem deslocar/espremer a página atrás.
   Modal novo continua: abre em cima expandindo arredondado, X minimiza
   de volta para os três pontinhos. Identidade Scørp mantida. */
(function () {
  var EASE = 'cubic-bezier(.32,.72,0,1)';
  var BACKDROPS = [
    '.scorp-options-backdrop', '.scorp-short-more-backdrop',
    '.x-modal-backdrop', '.scorp-sheet-backdrop', '.x-reply-sheet-backdrop',
    '.x-compose-backdrop', '.sds-modal-backdrop', '.sp-create-backdrop',
    '.scorp-profile-filter-backdrop', '.scorp-timelines-backdrop',
    '.scorp-linked-sheet-backdrop', '.x-m4a-sheet-backdrop',
    '.delta-auth-backdrop', '.scorp-pub-backdrop',
    '.scorp-creator-support-backdrop', '.delta-from-dock-backdrop'
  ].join(',');
  var SHEETS = [
    '.x-modal', '.scorp-sheet', '.x-reply-sheet', '.sds-modal-surface',
    '.scorp-repost-sheet', '.scorp-profile-filter-sheet',
    '.scorp-timelines-sheet', '.scorp-boost-sheet', '.scorp-native-sheet',
    '.scorp-ios-sheet', '.scorp-pf-sheet', '.scorp-linked-sheet',
    '.scorp-linked-account-sheet', '.scorp-algo-sheet',
    '.scorp-profile-share-sheet', '.scorp-switch-sheet',
    '.scorp-short-comments-sheet', '.scorp-creator-support-sheet',
    '.scorp-report-sheet', '.scorp-profile-preview-sheet',
    '.sp-create-sheet', '.sp-prejoin-sheet', '.sp-sheet', '.sp-modal'
  ].join(',');
  var pre = function (sel) {
    return sel.split(',').map(function (s) { return 'html:not(#_) ' + s; }).join(',');
  };
  var css = [
    /* ===== 1. Configurações: botões/linhas grandes, sem linha fininha ===== */
    'html:not(#_) .delta-set-menu-list,html:not(#_) .delta-set-subpage{' +
      'gap:18px!important;padding:16px 16px 40px!important}',
    'html:not(#_) .delta-set-group,html:not(#_) .sr-set-section .delta-set-group{' +
      'display:flex!important;flex-direction:column!important;gap:8px!important;' +
      'border:none!important;background:transparent!important;box-shadow:none!important}',
    'html:not(#_) .delta-set-row,html:not(#_) .rx-settings-row,' +
    'html:not(#_) .x-settings-item,html:not(#_) .x-settings-row-btn,' +
    'html:not(#_) .x-settings-nav-item{' +
      'min-height:76px!important;padding:18px!important;gap:16px!important;' +
      'border:none!important;border-radius:18px!important;align-items:center!important;' +
      'background:color-mix(in srgb,var(--text-primary,#e7e9ea) 4%,transparent)!important;' +
      'box-shadow:none!important;width:100%!important;text-align:left!important}',
    'html:not(#_) .delta-set-profile-card{' +
      'min-height:84px!important;padding:18px!important;gap:16px!important;' +
      'border:none!important;border-radius:20px!important;align-items:center!important;' +
      'background:color-mix(in srgb,var(--text-primary,#e7e9ea) 4%,transparent)!important;' +
      'box-shadow:none!important;width:100%!important;text-align:left!important}',
    'html:not(#_) .delta-set-row:active,html:not(#_) .rx-settings-row:active,' +
    'html:not(#_) .x-settings-item:active,html:not(#_) .x-settings-row-btn:active,' +
    'html:not(#_) .delta-set-profile-card:active{transform:scale(.99)!important;' +
      'background:color-mix(in srgb,var(--text-primary,#e7e9ea) 8%,transparent)!important}',
    'html:not(#_) .delta-set-row-title,html:not(#_) .rx-settings-row-title{' +
      'font-size:16.5px!important;font-weight:650!important;line-height:1.35!important}',
    'html:not(#_) .delta-set-row-sub,html:not(#_) .delta-set-row-desc,' +
    'html:not(#_) .rx-settings-row-sub{' +
      'font-size:14px!important;line-height:1.5!important;margin-top:3px!important;' +
      'color:var(--text-secondary,#8b98a5)!important}',
    'html:not(#_) .delta-set-row-value{font-size:14px!important;' +
      'color:var(--text-secondary,#8b98a5)!important}',
    'html:not(#_) .delta-set-row-icon,html:not(#_) .x-settings-row-icon{' +
      'width:46px!important;min-width:46px!important;height:46px!important;min-height:46px!important;' +
      'border-radius:14px!important;border:none!important;flex:none!important;' +
      'display:inline-flex!important;align-items:center!important;justify-content:center!important;' +
      'background:color-mix(in srgb,var(--text-primary,#e7e9ea) 7%,transparent)!important;' +
      'color:var(--text-primary,#e7e9ea)!important;box-shadow:none!important}',
    'html:not(#_) .delta-set-row-icon svg,html:not(#_) .x-settings-row-icon svg{' +
      'width:24px!important;height:24px!important}',
    'html:not(#_) .delta-set-chevron svg{width:22px!important;height:22px!important}',
    'html:not(#_) .delta-set-section-label{font-size:13.5px!important;font-weight:800!important;' +
      'letter-spacing:.05em!important;padding:22px 4px 10px!important;border:none!important}',
    'html:not(#_) .sr-set-section{margin-top:32px!important;border:none!important}',
    'html:not(#_) .sr-set-section:first-child{margin-top:8px!important}',
    /* Busca das configurações grande e tocável */
    'html:not(#_) .delta-set-search-wrap{height:54px!important;min-height:54px!important;' +
      'margin:4px 16px 18px!important;padding:0 18px!important;gap:12px!important;' +
      'border:none!important;border-radius:999px!important;' +
      'background:color-mix(in srgb,var(--text-primary,#e7e9ea) 8%,transparent)!important;box-shadow:none!important}',
    'html:not(#_) .delta-set-search-wrap input{font-size:16px!important;min-height:44px!important}',
    /* Campos e botões das subpáginas no mesmo tamanho confortável */
    'html:not(#_) .delta-set-field{gap:8px!important}',
    'html:not(#_) .delta-set-field>span{font-size:14px!important;font-weight:650!important}',
    'html:not(#_) .delta-set-field input,html:not(#_) .delta-set-field select,' +
    'html:not(#_) .delta-select{min-height:56px!important;padding:14px 16px!important;' +
      'font-size:16px!important;border-radius:16px!important}',
    'html:not(#_) .delta-set-field textarea{min-height:104px!important;padding:14px 16px!important;' +
      'font-size:16px!important;border-radius:16px!important}',
    'html:not(#_) .delta-settings-root .delta-btn-solid,' +
    'html:not(#_) .delta-settings-root .delta-btn-outline,' +
    'html:not(#_) .delta-settings-root .delta-btn-danger,' +
    'html:not(#_) .delta-settings-root .x-btn{' +
      'min-height:54px!important;padding:0 26px!important;font-size:15.5px!important;' +
      'border-radius:999px!important}',
    'html:not(#_) .delta-set-card{padding:20px!important;gap:14px!important;' +
      'border:none!important;border-radius:20px!important;box-shadow:none!important}',
    /* Interruptor maior, fácil de tocar */
    'html:not(#_) body .delta-settings-root .x-switch,' +
    'html:not(#_) body .x-settings-page .x-switch,' +
    'html:not(#_) body .sr-set-section .x-switch{' +
      'width:54px!important;height:32px!important;flex:none!important}',
    'html:not(#_) body .delta-settings-root .x-switch:after,' +
    'html:not(#_) body .x-settings-page .x-switch:after,' +
    'html:not(#_) body .sr-set-section .x-switch:after{' +
      'width:26px!important;height:26px!important;top:3px!important;left:3px!important}',
    'html:not(#_) body .delta-settings-root .x-switch.on:after,' +
    'html:not(#_) body .x-settings-page .x-switch.on:after,' +
    'html:not(#_) body .sr-set-section .x-switch.on:after{' +
      'transform:translateX(22px)!important}',
    'html:not(#_) body .delta-settings-root .x-switch:active:after,' +
    'html:not(#_) body .x-settings-page .x-switch:active:after,' +
    'html:not(#_) body .sr-set-section .x-switch:active:after{' +
      'transform:translateX(0)!important}',
    'html:not(#_) body .delta-settings-root .x-switch.on:active:after,' +
    'html:not(#_) body .x-settings-page .x-switch.on:active:after,' +
    'html:not(#_) body .sr-set-section .x-switch.on:active:after{' +
      'transform:translateX(22px)!important}',

    /* ===== 2. Abertura dos modais sem bug ===== */
    /* Fundo fixo: a página atrás não desloca, não espreme, não encolhe */
    'html{scrollbar-gutter:stable}',
    'html:not(#_) .x-main .delta-route-view{transform:none!important;' +
      'width:auto!important;margin-left:0!important;margin-right:0!important}',
    /* Backdrop: fade suave sem snap de cor, blur leve que não trava */
    pre(BACKDROPS) + '{background:rgba(0,0,0,.5)!important;' +
      '-webkit-backdrop-filter:blur(3px)!important;backdrop-filter:blur(3px)!important;' +
      'animation:cap3-backdrop-in .24s ease backwards!important}',
    'html[data-theme="light"]:not(#_) ' +
      BACKDROPS.split(',').join(',html[data-theme="light"]:not(#_) ') +
      '{background:rgba(15,20,25,.38)!important}',
    '@keyframes cap3-backdrop-in{from{opacity:0}to{opacity:1}}',
    /* Sheets/modais de baixo: sobem suaves, uma animação só, sem fill
       travando o transform depois (arrasto continua funcionando) */
    pre(SHEETS) + '{animation:cap3-sheet-in .34s ' + EASE + ' backwards!important;' +
      'will-change:transform,opacity;-webkit-backface-visibility:hidden;backface-visibility:hidden}',
    '@keyframes cap3-sheet-in{0%{opacity:0;transform:translate3d(0,26px,0) scale(.985)}' +
      '100%{opacity:1;transform:translate3d(0,0,0) scale(1)}}',
    /* Modal novo do topo: origem fixa (sem pulo no meio), fill backwards */
    'html:not(#_) .x-popover,html:not(#_) .scorp-options-sheet,' +
    'html:not(#_) .scorp-short-more-sheet{' +
      'transform-origin:calc(100% - 30px) 0!important;' +
      'animation:cap3-topo-in .36s ' + EASE + ' backwards!important;' +
      'will-change:transform,opacity;-webkit-backface-visibility:hidden;backface-visibility:hidden}',
    '@keyframes cap3-topo-in{0%{opacity:0;transform:translate3d(0,-16px,0) scale(.93,.88)}' +
      '62%{opacity:1;transform:translate3d(0,2px,0) scale(1.008,1.004)}' +
      '100%{opacity:1;transform:translate3d(0,0,0) scale(1,1)}}',
    /* "+" da DM abre embaixo, mesma suavidade */
    'html:not(#_) .scorp-dm-attach-tray{' +
      'animation:cap3-baixo-in .36s ' + EASE + ' backwards!important;' +
      'will-change:transform,opacity}',
    '@keyframes cap3-baixo-in{0%{opacity:0;transform:translate3d(0,28px,0) scale(.96)}' +
      '62%{opacity:1;transform:translate3d(0,-2px,0) scale(1.006)}' +
      '100%{opacity:1;transform:translate3d(0,0,0) scale(1)}}',
    /* Depois de abrir, animação desligada: soltar o arrasto ou o app
       trocar classe não faz o modal expandir de novo */
    'html:not(#_) .cap3-opened{animation:none!important}',
    'html:not(#_) .is-dragging{animation:none!important}',
    /* X do modal novo entra com fade, sem "pop" atrasado */
    '.cap-pop-close{animation:cap3-fade-in .3s ease .08s backwards}',
    '@keyframes cap3-fade-in{from{opacity:0}to{opacity:1}}',
    /* Scrim do modal novo: fade curto, sem cobrir o modal */
    'html:not(#_) .cap-scrim{background:rgba(0,0,0,.38)!important;' +
      '-webkit-backdrop-filter:blur(2px)!important;backdrop-filter:blur(2px)!important;' +
      'animation:cap3-backdrop-in .22s ease backwards!important}',
    /* Fechamento: o fantasma recolhe de verdade (antes a animação de
       abertura vencia a de fechamento e ele re-expandia piscando) */
    'html:not(#_) .cap2-closing{animation:cap3-modal-out .3s ' + EASE + ' both!important;' +
      'pointer-events:none!important}',
    'html:not(#_) .cap2-closing-topo{animation:cap3-modal-out-topo .3s ' + EASE + ' both!important;' +
      'pointer-events:none!important}',
    '@keyframes cap3-modal-out{0%{opacity:1;transform:translate3d(0,0,0) scale(1)}' +
      '100%{opacity:0;transform:translate3d(0,22px,0) scale(.94)}}',
    '@keyframes cap3-modal-out-topo{0%{opacity:1;transform:translate3d(0,0,0) scale(1)}' +
      '100%{opacity:0;transform:translate3d(0,-18px,0) scale(.92,.88)}}',
    /* Toque dentro do modal sem encolher demais nem mexer o fundo */
    'html:not(#_) .x-popover-item:active,html:not(#_) .scorp-options-item:active,' +
    'html:not(#_) .scorp-short-more-row:active,html:not(#_) .scorp-repost-sheet-item:active{' +
      'transform:scale(.99)!important}',

    '@media (prefers-reduced-motion:reduce){' +
      pre(BACKDROPS) + '{animation:none!important}' +
      pre(SHEETS) + '{animation:none!important}' +
      'html:not(#_) .x-popover,html:not(#_) .scorp-options-sheet,' +
      'html:not(#_) .scorp-short-more-sheet,html:not(#_) .scorp-dm-attach-tray,' +
      'html:not(#_) .cap2-closing,html:not(#_) .cap2-closing-topo,.cap-pop-close' +
      '{animation:none!important}}',
    'html[data-reduce-motion="true"]:not(#_) .x-popover,' +
    'html[data-reduce-motion="true"]:not(#_) .scorp-options-sheet,' +
    'html[data-reduce-motion="true"]:not(#_) .scorp-short-more-sheet,' +
    'html[data-reduce-motion="true"]:not(#_) .scorp-dm-attach-tray{animation:none!important}'
  ].join('\n');
  var style = document.createElement('style');
  style.id = 'capricho3-italo';
  style.textContent = css;
  document.head.appendChild(style);

  /* Modais que já minimizam de volta para o botão que abriu (capricho e
     modal-opcoes-topo): o fantasma genérico do fechamento duplicava a
     animação — dois modais encolhendo juntos. Remove o duplicado antes
     de pintar. */
  var MINIMIZES = '.x-popover,.scorp-options-sheet,.scorp-short-more-sheet,' +
    '.scorp-dm-attach-tray';
  function dropDuplicateGhosts(root) {
    if (!root || root.nodeType !== 1) return;
    var ghosts = [];
    if (root.matches && root.matches('.cap2-closing,.cap2-closing-topo')) ghosts.push(root);
    if (root.querySelectorAll) {
      root.querySelectorAll('.cap2-closing,.cap2-closing-topo')
        .forEach(function (g) { ghosts.push(g); });
    }
    ghosts.forEach(function (g) {
      if (g.matches(MINIMIZES) && g.parentNode) g.parentNode.removeChild(g);
    });
  }

  /* Marca o modal como aberto quando a animação termina, para ela nunca
     reiniciar (arrasto, troca de classe, re-render parcial). */
  var MODAL_SEL = SHEETS + ',' + MINIMIZES;
  document.addEventListener('animationend', function (e) {
    var el = e.target;
    if (!el || !el.matches || !el.matches(MODAL_SEL)) return;
    if (/^cap3-/.test(e.animationName || '')) el.classList.add('cap3-opened');
  }, true);

  new MutationObserver(function (mutations) {
    mutations.forEach(function (mu) {
      mu.addedNodes.forEach(dropDuplicateGhosts);
    });
  }).observe(document.documentElement, { childList: true, subtree: true });
})();
