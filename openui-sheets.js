/* Remodelacao OpenUI fatia 2 (27/12 22:14 + reforco 22:26):
   MODAIS / FOLHAS / POPOVERS — padrao unico.
   Referencia consultada: github.com/21ar/open-ui (AI.md +
   guides/; sem licenca declarada — nada copiado de tela, asset,
   marca, texto ou codigo; padroes recriados com identidade
   Scorp e tokens --ou-* da fatia 1).
   O que inspirou o que:
   - AI.md (tabela Estado/Layout/Motion/Acessibilidade/
     Resiliencia): ancora persistente = folha nasce de baixo /
     popover nasce do botao; cancelamento sempre possivel
     (deslizar, fora, Esc); foco preservado e devolvido;
     reduced-motion sem deslocamento; entrada interrompivel
     (arrastar durante a entrada nao trava).
   - Guias de app social (sheet sincronizada, press com spring
     que assenta): entrada 320ms cubic-bezier(.32,.72,0,1)
     translateY curto + fade, saida 200ms, item com press
     imediato; alca visivel como affordance do gesto.
   Regras do dono mantidas: cor do tema (Cinza elevado
   #2f333a sobre #26292f, Preto elevado #141518 sobre #000,
   Branco #fff), raio 16 sem gigante, fundo atras so
   escurecido de leve sem blur apagando, um so por vez,
   rola ate o fim sem travar, sem deslocar a pagina de tras,
   destrutivo vermelho, ativo azul.
   Camada final apos openui-base: CSS majoritario + guardiao
   leve (um-so, Esc das nossas, foco). NUNCA remove() em no
   do React/bundle: folha do bundle fecha pelo caminho dele. */
(function () {
  'use strict';
  if (window.__OPENUI_SHEETS__) return;
  window.__OPENUI_SHEETS__ = true;
  var N = ':not(#_):not(#_):not(#_):not(#_):not(#_):not(#_)' +
    ':not(#_):not(#_):not(#_):not(#_):not(#_):not(#_)';
  var H = 'html' + N + ' ';

  /* Folhas de baixo (ancora inferior) */
  var SHEET = ':is(.fn-ctx-menu:not(.fn-ctx-anchored),' +
    '.scorp-options-sheet,.scorp-options-panel,' +
    '.scorp-repost-sheet,.scorp-short-comments-sheet,' +
    '.scorp-short-more-sheet,.x-reply-sheet,.d1837-sheet,' +
    '.lt-sheet,.ca-sheet,.d432-fan-modal,.scorp-sheet,' +
    '.scorp-sheet-card,.sp-create-sheet,.sp-prejoin-sheet,' +
    '.scorp-linked-sheet,.scorp-timelines-sheet,' +
    '.scorp-algo-sheet,.scorp-boost-sheet,' +
    '.scorp-profile-share-sheet,.scorp-creator-support-sheet,' +
    '.scorp-profile-filter-sheet,.fn-sheet,.sds-modal-surface)';
  /* Flutuantes com margem: raio 16 nos 4 cantos */
  var FLOAT = ':is(.fn-ctx-menu:not(.fn-ctx-anchored),' +
    '.scorp-options-sheet,.scorp-options-panel,' +
    '.scorp-repost-sheet,.lt-sheet,.d432-fan-modal,' +
    '.x-reply-sheet:not(.scorp-short-comments-sheet),' +
    '.scorp-sheet,.scorp-sheet-card,.fn-sheet)';
  /* Coladas embaixo, ponta a ponta: raio so em cima */
  var BLEED = ':is(.scorp-short-comments-sheet,' +
    '.scorp-short-more-sheet,.d1837-sheet,.ca-sheet)';
  var MODAL = ':is(.x-modal)';
  var POP = ':is(.x-popover,.x-left-more-popover,' +
    '.fn-ctx-menu.fn-ctx-anchored,.d28-tab-menu,' +
    '.ca-plus-menu,.fn-dm-create-menu,' +
    '.x-composer-audience-panel)';
  var BACK = ':is(.fn-ctx-backdrop:not(.fn-ctx-anchored-back),' +
    '.scorp-options-backdrop,.x-modal-backdrop,' +
    '.x-reply-sheet-backdrop:not(.is-over-short),' +
    '.scorp-sheet-backdrop,.sds-modal-backdrop,' +
    '.sp-create-backdrop,.scorp-timelines-backdrop,' +
    '.scorp-profile-filter-backdrop,' +
    '.scorp-creator-support-backdrop,.scorp-linked-sheet-backdrop,' +
    '.d1837-back,.lt-back,.ca-sheet-wrap,.d432-fan-back,' +
    '.fn-modal-backdrop,.d345-backdrop)';

  var css = document.createElement('style');
  css.id = 'openui-sheets';
  css.textContent =
    /* ===== TOKENS da fatia (sobre os --ou-* da fatia 1) ===== */
    ':root{--ou-scrim:rgba(0,0,0,.28);' +
    '--ou-scrim-soft:rgba(0,0,0,.18);' +
    '--ou-sheet-in:320ms cubic-bezier(.32,.72,0,1);' +
    '--ou-sheet-out:200ms cubic-bezier(.32,.72,0,1);' +
    '--ou-pop-in:220ms cubic-bezier(.2,.9,.25,1)}' +
    'html[data-theme="dim"],html[data-theme="lights-out"]{' +
    '--ou-handle:rgba(255,255,255,.38)}' +
    'html[data-theme="light"]{' +
    '--ou-handle:rgba(15,20,25,.28);' +
    '--ou-scrim:rgba(15,20,25,.28)}' +

    /* ===== FUNDO ATRAS: so escurecido de leve, sem blur ===== */
    H + BACK + '{background:var(--ou-scrim)!important;' +
    'backdrop-filter:none!important;' +
    '-webkit-backdrop-filter:none!important;' +
    'animation:ou-fade-in 200ms ease both!important}' +
    /* post nitido acima (long-press): veu ainda mais leve */
    H + '.fn-ctx-backdrop.fn-ctx-with-preview{' +
    'background:var(--ou-scrim-soft)!important}' +
    /* comentarios sobre o curto: fundo transparente p/ nao
       apagar o video (excecao ja aprovada), sem blur */
    H + '.x-reply-sheet-backdrop.is-over-short{' +
    'background:transparent!important;' +
    'backdrop-filter:none!important;' +
    '-webkit-backdrop-filter:none!important}' +
    /* menu ancorado (3 pontinhos): sem veu, nasce do botao */
    H + '.fn-ctx-backdrop.fn-ctx-anchored-back{' +
    'background:transparent!important;' +
    'backdrop-filter:none!important;' +
    '-webkit-backdrop-filter:none!important;' +
    'animation:none!important}' +

    /* ===== SUPERFICIE UNICA: cor do tema, raio 16, sombra ===== */
    H + ':is(' + SHEET + ',' + MODAL + ',' + POP + '){' +
    'background:var(--ou-surface)!important;' +
    'background-color:var(--ou-surface)!important;' +
    'color:var(--ou-text)!important;' +
    'border:1px solid var(--ou-border)!important;' +
    'box-shadow:var(--ou-shadow)!important;' +
    'box-sizing:border-box!important;' +
    'overscroll-behavior:contain!important;' +
    '-webkit-overflow-scrolling:touch!important}' +
    H + FLOAT + '{border-radius:var(--ou-radius-lg)!important}' +
    H + BLEED + '{border-radius:var(--ou-radius-lg) ' +
    'var(--ou-radius-lg) 0 0!important;border-bottom:none!important}' +
    H + MODAL + '{border-radius:var(--ou-radius-lg)!important}' +
    H + POP + '{border-radius:var(--ou-radius-lg)!important;' +
    'padding:var(--ou-space-2)!important;' +
    'max-width:min(320px,calc(100vw - 24px))!important;' +
    'max-height:min(70dvh,560px)!important;' +
    'overflow-y:auto!important;overflow-x:hidden!important}' +
    /* folha nunca maior que a tela; rola ate o fim */
    H + SHEET + '{max-height:min(84dvh,720px,calc(100dvh - 24px))' +
    '!important;max-width:min(560px,100vw)!important}' +
    H + ':is(.fn-ctx-menu,.scorp-options-sheet,' +
    '.scorp-options-panel,.scorp-repost-sheet,.lt-sheet,' +
    '.d1837-sheet,.scorp-short-more-sheet,.x-modal,' +
    '.scorp-linked-sheet,.scorp-timelines-sheet,' +
    '.scorp-algo-sheet,.scorp-boost-sheet,' +
    '.scorp-profile-share-sheet,.scorp-creator-support-sheet,' +
    '.scorp-profile-filter-sheet,.sp-create-sheet,' +
    '.sp-prejoin-sheet,.sds-modal-surface){' +
    'overflow-y:auto!important;overflow-x:hidden!important;' +
    'scrollbar-width:thin!important;' +
    'scroll-padding-bottom:var(--ou-space-5)!important}' +
    /* comentarios/anexos: lista interna rola, composer fixo */
    H + ':is(.scorp-short-comments-sheet,.ca-sheet){' +
    'overflow:hidden!important;display:flex!important;' +
    'flex-direction:column!important}' +
    H + ':is(.scorp-short-comments-sheet .x-reply-sheet-body,' +
    '.scorp-short-comments-sheet [class*="comments-list"],' +
    '.scorp-short-comments-sheet [class*="comment-list"],' +
    '.ca-sheet-body){overflow-y:auto!important;' +
    'overscroll-behavior:contain!important;min-height:0!important}' +

    /* ===== MOTION: entrada que assenta, saida curta =====
       Transform/opacity so; interrompivel pelo arrasto
       (d31-dragging/d345-dragging desligam a animacao). */
    '@keyframes ou-sheet-in{from{opacity:0;' +
    'transform:translateY(56px)}to{opacity:1;transform:none}}' +
    '@keyframes ou-sheet-out{from{opacity:1;transform:none}' +
    'to{opacity:0;transform:translateY(40px)}}' +
    '@keyframes ou-pop-in{from{opacity:0;' +
    'transform:translateY(6px) scale(.96)}' +
    'to{opacity:1;transform:none}}' +
    '@keyframes ou-pop-out{from{opacity:1;transform:none}' +
    'to{opacity:0;transform:translateY(4px) scale(.97)}}' +
    '@keyframes ou-modal-in{from{opacity:0;' +
    'transform:translateY(18px) scale(.98)}' +
    'to{opacity:1;transform:none}}' +
    '@keyframes ou-fade-in{from{opacity:0}to{opacity:1}}' +
    '@keyframes ou-fade-out{from{opacity:1}to{opacity:0}}' +
    H + SHEET + ':not(.is-closing):not(.fn-closing){' +
    'animation:ou-sheet-in var(--ou-sheet-in) both!important;' +
    'transform-origin:bottom center!important}' +
    H + MODAL + ':not(.is-closing):not(.fn-closing){' +
    'animation:ou-modal-in var(--ou-sheet-in) both!important;' +
    'transform-origin:center!important}' +
    H + POP + ':not(.is-closing){' +
    'animation:ou-pop-in var(--ou-pop-in) both!important}' +
    /* saida: quem marca closing (bundle/funcoes/ca) e as
       nossas folhas com .ou-closing (fontes ajustadas) */
    H + ':is(' + SHEET + ',' + MODAL + ')' +
    ':is(.is-closing,.fn-closing),' +
    H + '.fn-ctx-closing .fn-ctx-menu,' +
    H + '.ca-closing .ca-sheet,' +
    H + '.ou-closing :is(' + SHEET + ',' + MODAL + '),' +
    H + ':is(.d432-fan-modal.ou-closing){' +
    'animation:ou-sheet-out var(--ou-sheet-out) both!important;' +
    'pointer-events:none!important}' +
    H + POP + '.is-closing,' +
    H + '.ou-closing ' + POP + '{' +
    'animation:ou-pop-out 160ms ease both!important;' +
    'pointer-events:none!important}' +
    H + ':is(.fn-ctx-closing,.ca-closing,.ou-closing,' +
    '.x-modal-backdrop.fn-closing,.is-closing){' +
    'animation:ou-fade-out var(--ou-sheet-out) both!important;' +
    'pointer-events:none!important}' +
    /* arrastando: dedo manda, sem animacao brigando */
    H + ':is(.d31-dragging,.d345-dragging){' +
    'animation:none!important;transition:none!important}' +
    H + '.d31-snap{transition:transform 260ms ' +
    'cubic-bezier(.32,.72,0,1)!important}' +

    /* ===== ALCA visivel, uma so, mesmo desenho ===== */
    H + ':is(.fn-ctx-handle,.x-reply-sheet-handle,' +
    '.scorp-sheet-handle,.scorp-repost-sheet-handle,' +
    '.scorp-modal-drag-handle,.sp-sheet-handle,' +
    '.x-sp-sheet-handle-row){background:transparent!important;' +
    'border:none!important;display:flex!important;' +
    'align-items:center!important;justify-content:center!important;' +
    'min-height:22px!important;padding:6px 0 2px!important;' +
    'flex:0 0 auto!important;cursor:grab!important;' +
    'touch-action:none!important;position:sticky!important;' +
    'top:0!important;z-index:6!important;' +
    'background:var(--ou-surface)!important}' +
    H + ':is(.fn-ctx-handle>span,.x-reply-sheet-handle>span,' +
    '.scorp-sheet-handle>span,.scorp-repost-sheet-handle>span,' +
    '.scorp-drag-handle>span,.d1837-grab,.ca-sheet-grab,' +
    '.lt-grab,.d432-fan-handle){display:block!important;' +
    'width:44px!important;height:5px!important;min-height:5px!important;' +
    'border-radius:var(--ou-radius-pill)!important;' +
    'background:var(--ou-handle)!important;' +
    'background-color:var(--ou-handle)!important;' +
    'margin:4px auto 10px!important;padding:0!important;' +
    'flex:0 0 auto!important}' +
    H + '.fn-ctx-handle>span{margin:0 auto!important}' +
    /* folha sem alca no DOM ganha a mesma alca (sticky, nao
       duplica quando ja existe handle/grab/d31-drag) */
    H + SHEET + ':not(:has([class*="handle"],[class*="grab"]))' +
    ':not(.d31-drag)::before{content:""!important;' +
    'display:block!important;width:44px!important;height:5px!important;' +
    'border-radius:var(--ou-radius-pill)!important;' +
    'background:var(--ou-handle)!important;' +
    'margin:2px auto 12px!important;flex:0 0 auto!important;' +
    'position:sticky!important;top:2px!important;z-index:6!important}' +
    /* d31-drag::before antigo: mesmo desenho da alca unica */
    H + SHEET + '.d31-drag:not(:has([class*="handle"],' +
    '[class*="grab"]))::before{content:""!important;' +
    'display:block!important;width:44px!important;height:5px!important;' +
    'border-radius:var(--ou-radius-pill)!important;' +
    'background:var(--ou-handle)!important}' +

    /* ===== ITENS: alvo grande, texto do tema, press imediato == */
    H + ':is(.fn-ctx-item,.scorp-options-item,' +
    '.scorp-repost-sheet-item,.x-popover-item,.d1837-opt,' +
    '.lt-opt,.d28-tab-menu button,.ca-plus-menu button,' +
    '.fn-dm-create-menu button){' +
    'display:flex!important;align-items:center!important;' +
    'gap:var(--ou-space-3)!important;width:100%!important;' +
    'min-height:52px!important;' +
    'padding:var(--ou-space-3) var(--ou-space-3)!important;' +
    'border:none!important;border-bottom:none!important;' +
    'border-radius:var(--ou-radius-md)!important;' +
    'background:transparent!important;' +
    'color:var(--ou-text)!important;' +
    '-webkit-text-fill-color:var(--ou-text)!important;' +
    'font-size:16px!important;font-weight:550!important;' +
    'line-height:var(--ou-leading)!important;' +
    'text-align:left!important;cursor:pointer!important;' +
    'box-sizing:border-box!important;' +
    '-webkit-tap-highlight-color:transparent!important;' +
    'touch-action:manipulation!important;' +
    'transition:background var(--ou-motion)!important}' +
    H + ':is(.x-popover-item,.d28-tab-menu button,' +
    '.ca-plus-menu button){min-height:48px!important;' +
    'font-size:15px!important}' +
    /* item fora da lista do menu (Itens salvos/Spaces) nao
       ressuscita pelo display:flex acima (QA 28/12) */
    H + ':is(.x-popover-item,.x-drawer-item)[data-fn-hidden="1"]{' +
    'display:none!important}' +
    '@media (hover:hover){' +
    H + ':is(.fn-ctx-item,.scorp-options-item,' +
    '.scorp-repost-sheet-item,.x-popover-item,.d1837-opt,' +
    '.lt-opt,.d28-tab-menu button,.ca-plus-menu button):hover{' +
    'background:var(--ou-ghost-hover)!important}}' +
    H + ':is(.fn-ctx-item,.scorp-options-item,' +
    '.scorp-repost-sheet-item,.x-popover-item,.d1837-opt,' +
    '.lt-opt,.d28-tab-menu button,.ca-plus-menu button):active{' +
    'background:var(--ou-ghost-hover)!important}' +
    H + ':is(.fn-ctx-item,.scorp-options-item,' +
    '.scorp-repost-sheet-item,.x-popover-item,.d1837-opt,' +
    '.lt-opt,.d28-tab-menu button,.ca-plus-menu button)' +
    ':focus-visible{outline:none!important;' +
    'box-shadow:inset 0 0 0 2px var(--ou-primary)!important;' +
    'background:var(--ou-ghost-hover)!important}' +
    /* destrutivo vermelho (Excluir/Bloquear/Denunciar conforme
       o item ja marcado danger/is-danger pela fonte) */
    H + ':is(.fn-ctx-item.danger,.scorp-options-item.is-danger,' +
    '.x-popover-item.is-danger,.x-popover-item.danger){' +
    'color:var(--ou-danger)!important;' +
    '-webkit-text-fill-color:var(--ou-danger)!important}' +
    H + ':is(.fn-ctx-item.danger,.scorp-options-item.is-danger,' +
    '.x-popover-item.is-danger) :is(span,svg){' +
    'color:var(--ou-danger)!important;' +
    '-webkit-text-fill-color:var(--ou-danger)!important}' +
    /* icone do item alinhado, meta muted a direita */
    H + ':is(.fn-ctx-ico,.scorp-options-item>svg,' +
    '.x-popover-item>svg){flex:0 0 auto!important}' +
    H + ':is(.fn-ctx-item,.scorp-options-item) ' +
    '.scorp-options-item-meta{margin-left:auto!important;' +
    'padding-left:var(--ou-space-3)!important;flex:0 0 auto!important;' +
    'color:var(--ou-muted)!important;font-size:13px!important;' +
    '-webkit-text-fill-color:var(--ou-muted)!important}' +
    H + '.fn-ctx-divider{display:block!important;height:1px!important;' +
    'background:var(--ou-border)!important;' +
    'margin:var(--ou-space-2) var(--ou-space-3)!important}' +

    /* ===== TITULOS / TEXTO SECUNDARIO legiveis nos 3 temas === */
    H + ':is(' + SHEET + ',' + MODAL + ') :is(h1,h2,h3){' +
    'color:var(--ou-text)!important;' +
    'font-size:var(--ou-text-lg)!important;font-weight:800!important;' +
    'line-height:var(--ou-leading)!important}' +
    H + ':is(.d1837-sheet,.lt-sheet,.d432-fan-modal) p{' +
    'color:var(--ou-muted)!important;opacity:1!important;' +
    'font-size:14px!important;line-height:1.45!important}' +
    H + ':is(.x-modal-header,.x-modal-body,.x-modal-footer,' +
    '.scorp-options-head,.scorp-options-list,' +
    '.scorp-repost-sheet-preview){background:transparent!important;' +
    'color:var(--ou-text)!important;border:none!important}' +
    /* X de fechar: circulo ghost 40px, alvo tocavel */
    H + ':is(.ca-sheet-x,.d432-fan-x,.x-modal-close,' +
    '.scorp-profile-filter-close){width:40px!important;' +
    'height:40px!important;min-width:40px!important;' +
    'border-radius:50%!important;border:none!important;' +
    'background:var(--ou-ghost-hover)!important;' +
    'color:var(--ou-text)!important;cursor:pointer!important;' +
    'display:inline-flex!important;align-items:center!important;' +
    'justify-content:center!important}' +
    H + ':is(.ca-sheet-x,.d432-fan-x):focus-visible{' +
    'outline:none!important;box-shadow:var(--ou-focus)!important}' +

    /* ===== COMENTARIOS / VIDEO: interior na cor da folha ===== */
    H + '.scorp-short-comments-sheet :is(.x-reply-sheet-footer,' +
    '.scorp-pub-right-footer){background:var(--ou-surface)!important;' +
    'box-shadow:none!important;border-top:1px solid ' +
    'var(--ou-border)!important;' +
    'padding-bottom:calc(12px + env(safe-area-inset-bottom,0px))' +
    '!important}' +
    H + '.scorp-short-comments-sheet :is(input,textarea,' +
    '[contenteditable]){color:var(--ou-text)!important;' +
    '-webkit-text-fill-color:var(--ou-text)!important;' +
    'caret-color:var(--ou-primary)!important}' +
    H + '.scorp-short-comments-sheet :is(input,textarea)' +
    '::placeholder{color:var(--ou-muted)!important;opacity:1!important}' +
    H + '.scorp-short-more-sheet :is(.scorp-short-more-row,' +
    '.scorp-short-more-group-head){color:var(--ou-text)!important;' +
    '-webkit-text-fill-color:var(--ou-text)!important}' +
    H + '.scorp-short-more-sheet small{' +
    'color:var(--ou-muted)!important;opacity:1!important}' +
    /* chips qualidade/velocidade: token da fatia 1 */
    H + '.scorp-short-more-pill:not(.is-active){' +
    'background:var(--ou-chip)!important;' +
    'color:var(--ou-text)!important;' +
    '-webkit-text-fill-color:var(--ou-text)!important}' +
    H + '.scorp-short-more-pill.is-active{' +
    'background:var(--ou-primary)!important;color:var(--ou-on-primary)!important;' +
    '-webkit-text-fill-color:var(--ou-on-primary)!important}' +

    /* ===== COMPARTILHAR / AUDIENCIA / MEU TIME / LOGO ===== */
    H + '.x-modal{width:100%!important;' +
    'max-width:min(560px,calc(100vw - 24px))!important;' +
    'max-height:min(86dvh,760px,calc(100dvh - 24px))!important}' +
    /* fundos do bundle nascem z430 atras de dock/FAB: na frente */
    H + ':is(.x-modal-backdrop,.scorp-sheet-backdrop,' +
    '.scorp-options-backdrop,.scorp-timelines-backdrop,' +
    '.sp-create-backdrop,.sds-modal-backdrop){z-index:1400!important}' +
    /* popover 3 pontinhos: item linha inteira, nunca 38px */
    H + '.x-popover{width:min(300px,calc(100vw - 24px))!important;' +
    'min-width:min(240px,calc(100vw - 24px))!important}' +
    H + '.x-popover .x-popover-item{display:flex!important;' +
    'width:100%!important;height:auto!important;flex:none!important}' +
    H + '.x-popover-item>span{flex:1!important;min-width:0!important;' +
    'overflow-wrap:anywhere!important}' +
    /* menu Nova conversa dentro do modal: sem cartao duplo */
    H + '.x-modal .fn-dm-create-menu{max-width:none!important;' +
    'width:100%!important;padding:0!important;box-shadow:none!important;' +
    'border:none!important;background:transparent!important;' +
    'overflow:visible!important;max-height:none!important}' +
    H + '.x-modal .fn-dm-create-menu button{' +
    'flex-direction:column!important;align-items:flex-start!important;' +
    'gap:2px!important}' +
    /* Meu time: flutuante com margem, padrao fatia 2 */
    H + '.d432-fan-modal{left:12px!important;right:12px!important;' +
    'bottom:calc(12px + env(safe-area-inset-bottom,0px))!important;' +
    'width:auto!important;max-width:560px!important;' +
    'margin:0 auto!important}' +
    H + '.x-popover{z-index:1500!important}' +
    /* audiencia do composer: painel nascia atras do corpo da
       pagina (z12, elementFromPoint provou) — fixa acima da
       barra inferior, ancorado no botao que o chama */
    H + '.x-composer-audience-panel{position:fixed!important;' +
    'left:12px!important;right:auto!important;top:auto!important;' +
    'bottom:calc(132px + env(safe-area-inset-bottom,0px))!important;' +
    'width:min(320px,calc(100vw - 24px))!important;' +
    'z-index:1500!important}' +
    H + 'body:has(.x-composer-audience-panel) ' +
    '.x-composer-bottom-dock{overflow:visible!important}' +
    H + ':is(.d1837-opt.on,.lt-opt.on){color:var(--ou-text)!important}' +
    H + ':is(.d1837-check,.lt-check){border-color:var(--ou-handle)' +
    '!important}' +
    H + ':is(.d1837-opt.on .d1837-check,.lt-opt.on .lt-check){' +
    'background:var(--ou-primary)!important;' +
    'border-color:var(--ou-primary)!important;color:var(--ou-on-primary)!important}' +
    H + '.d432-fan-modal input{background:var(--ou-input)!important;' +
    'color:var(--ou-text)!important;' +
    '-webkit-text-fill-color:var(--ou-text)!important;' +
    'border-radius:var(--ou-radius-md)!important;' +
    'min-height:48px!important;font-size:16px!important}' +
    H + '.d432-fan-modal input::placeholder{' +
    'color:var(--ou-muted)!important;opacity:1!important}' +
    H + '.d432-fan-colors button.on{' +
    'box-shadow:0 0 0 2px var(--ou-surface),' +
    '0 0 0 4px var(--ou-primary)!important;border-color:transparent' +
    '!important}' +

    /* PC: folha centrada com respiro, popover ancorado igual */
    '@media (min-width:1025px){' +
    H + BLEED + '{border-radius:var(--ou-radius-lg)!important;' +
    'margin-bottom:var(--ou-space-4)!important;' +
    'border-bottom:1px solid var(--ou-border)!important}}' +

    /* Reduced motion: sem deslocamento, estado final direto */
    '@media (prefers-reduced-motion:reduce){' +
    H + ':is(' + SHEET + ',' + MODAL + ',' + POP + ',' +
    BACK + '){animation:none!important;transition:none!important}}';
  document.head.appendChild(css);

  /* ===== Guardiao leve: um so, Esc das nossas, foco =====
     So mexe em nos NOSSOS (fn-ctx/d1837/lt/d432/ca/d28/
     ca-plus). Folha/popover do bundle: nunca remove() —
     fecha pelo caminho dele (clique no fundo/Cancelar/Esc
     do proprio bundle) quando um conflito conhecido surge. */
  var OURS = '.fn-ctx-backdrop:not(.fn-ctx-closing),' +
    '.d1837-back:not(.ou-closing),.lt-back:not(.ou-closing),' +
    '.d432-fan-modal:not(.ou-closing),' +
    '.ca-sheet-wrap:not(.ca-closing),.d28-tab-menu,.ca-plus-menu';
  var lastFocus = null;
  var hadOurs = false;

  function visible(el) {
    if (!el || !el.isConnected) return false;
    var r = el.getBoundingClientRect();
    var st = getComputedStyle(el);
    return r.width > 0 && r.height > 0 &&
      st.display !== 'none' && st.visibility !== 'hidden';
  }
  function closeOurs(el) {
    if (!el) return;
    if (el.classList.contains('fn-ctx-backdrop')) {
      /* caminho do funcoes: clique no fundo fecha com saida */
      el.click();
    } else if (el.classList.contains('ca-sheet-wrap')) {
      var x = el.querySelector('.ca-sheet-x');
      if (x) x.click(); else el.click();
    } else if (el.classList.contains('d432-fan-modal')) {
      var c = el.querySelector('[data-fan="close"]');
      if (c) c.click();
    } else if (el.classList.contains('d1837-back') ||
        el.classList.contains('lt-back')) {
      el.click();
    } else {
      /* d28-tab-menu / ca-plus-menu: nos nossos, saida curta */
      el.classList.add('ou-closing');
      el.style.pointerEvents = 'none';
      setTimeout(function () { el.remove(); }, 170);
    }
  }
  function dedupe() {
    var ours = Array.prototype.slice.call(
      document.querySelectorAll(OURS)).filter(visible);
    /* duplicado da mesma familia: fica o mais novo */
    var seen = {};
    ours.forEach(function (el) {
      var key = el.className.split(' ')[0];
      if (seen[key]) closeOurs(seen[key]);
      seen[key] = el;
    });
    /* conflitos conhecidos: menu ancorado/popover nao convive
       com folha de contexto nem com menu da grade */
    var ctx = document.querySelector(
      '.fn-ctx-backdrop:not(.fn-ctx-closing)');
    var grade = document.querySelector('.d28-tab-menu');
    if (ctx && grade) closeOurs(grade);
    if (ctx && document.querySelector('.ca-plus-menu')) {
      closeOurs(document.querySelector('.ca-plus-menu'));
    }
    /* foco: guarda quem chamou e devolve ao fechar tudo */
    if (ours.length && !hadOurs) {
      lastFocus = document.activeElement;
    }
    if (!ours.length && hadOurs && lastFocus &&
        lastFocus.isConnected &&
        (document.activeElement === document.body ||
         !document.activeElement)) {
      try { lastFocus.focus({ preventScroll: true }); } catch (e) {}
      lastFocus = null;
    }
    hadOurs = ours.length > 0;
  }
  var scheduled = false;
  function schedule() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(function () {
      scheduled = false;
      dedupe();
    });
  }
  function start() {
    if (!document.body) return;
    new MutationObserver(schedule).observe(document.body,
      { childList: true, subtree: false });
    schedule();
  }
  if (document.body) start();
  else document.addEventListener('DOMContentLoaded', start);

  /* Esc fecha a nossa folha/menu do topo quando o dono dela
     nao tratou (ca-sheet sem X, grade, menu +). Nao intercepta
     Esc de folha do bundle nem de campo de texto. */
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape' || e.defaultPrevented) return;
    var t = e.target;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' ||
        t.isContentEditable)) return;
    var top = document.querySelector(
      '.ca-plus-menu,.d28-tab-menu,' +
      '.ca-sheet-wrap:not(.ca-closing)');
    if (top && visible(top)) {
      e.preventDefault();
      closeOurs(top);
    }
  });
})();
