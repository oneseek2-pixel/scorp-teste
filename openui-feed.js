/* Remodelacao OpenUI fatia 3 (27/12 22:45): FEED E CARDS DE POST.
   Referencia consultada de verdade: github.com/21ar/open-ui
   (AI.md inteiro + guides/index.json -> guias de app social
   Bluesky guides/apps/bluesky-daf16c03 e Threads
   guides/apps/threads-bb12e8aa; repo publico, SEM licenca
   declarada — nada copiado de tela, asset, marca, texto ou
   codigo; padroes recriados com identidade Scorp e tokens
   --ou-* da fatia 1, padrao de folhas da fatia 2).
   O que inspirou o que:
   - AI.md (Estado/Layout/Motion/Visual/Acessibilidade/
     Resiliencia): ancora persistente = avatar/coluna e barra
     de acoes nunca mudam de lugar entre repouso, curtir,
     carregar e abrir; limites/alinhamento iguais nos dois
     extremos do estado; contraste real por tema; foco
     visivel; reduced-motion sem deslocamento; repeticao
     rapida e rotulo longo sem quebrar.
   - Guia social (ancora visual unica entre estados, acao
     primaria revelada independente do decorativo): nome/@/
     tempo numa linha so, texto e midia abaixo, metricas
     sempre na mesma grade; Saiba mais e secundario, menor,
     no canto, nunca compete com as acoes.
   - Guia social (heart com spring que assenta, press com
     vocabulario Button/Tap): curtir anima so o icone dentro
     do slot fixo (scale que volta), contador com largura
     reservada — zero deslocamento do card e dos vizinhos.
   Regras do dono mantidas: selo unico cor certa (time
   dourado/Premium azul/comum nenhum, fonte unica funcoes),
   coracao colorido personalizado so Premium (--fn-heart,
   padrao rosa p/ todos), Saiba mais menor cinza pilula no
   canto direito abaixo da midia antes das acoes e card de
   anuncio sem linha, topbar sem abas com logo maior abrindo
   Escolher feed (dono1837), dock com Amigos no meio sem IA,
   Quem seguir sem cobrir, midia raio consistente e
   fullscreen quadrado (dono0028), modais cor do tema.
   Camada final apos openui-sheets: CSS majoritario +
   guardiao leve so do nosso Saiba mais (move o botao nosso
   p/ antes das acoes; NUNCA remove()/move no do React). */
(function () {
  'use strict';
  if (window.__OPENUI_FEED__) return;
  window.__OPENUI_FEED__ = true;
  var N = ':not(#_):not(#_):not(#_):not(#_):not(#_):not(#_)' +
    ':not(#_):not(#_):not(#_):not(#_):not(#_):not(#_)';
  var H = 'html' + N + ' ';
  var CARD = 'article.x-post-card';
  var ACT = CARD + ' .x-post-actions';

  var css = document.createElement('style');
  css.id = 'openui-feed';
  css.textContent =
    /* ===== CARD: ancora e hierarquia ===== */
    H + CARD + '{padding:var(--ou-space-3) var(--ou-space-4) ' +
    'var(--ou-space-2)!important;box-sizing:border-box!important;' +
    'overflow-anchor:none!important;transition:none!important;' +
    'border-bottom:1px solid var(--ou-border)!important}' +
    H + CARD + ' .x-post-row{display:flex!important;' +
    'gap:var(--ou-space-3)!important;align-items:flex-start!important}' +
    H + CARD + ' .x-post-left{flex:0 0 40px!important;width:40px!important}' +
    H + CARD + ' .x-post-avatar-btn{width:40px!important;' +
    'height:40px!important;flex:0 0 40px!important;padding:0!important;' +
    'border-radius:50%!important;overflow:hidden!important}' +
    H + CARD + ' :is(.x-post-avatar,.x-avatar,' +
    '.x-post-avatar-btn img){width:40px!important;height:40px!important;' +
    'flex:0 0 40px!important;object-fit:cover!important;' +
    'border-radius:50%!important;display:block!important}' +
    H + CARD + ' .x-post-content-col{flex:1 1 auto!important;' +
    'min-width:0!important}' +
    /* cabecalho: nome forte, @/tempo muted, uma linha so */
    H + CARD + ' .x-post-header{display:flex!important;' +
    'align-items:center!important;gap:var(--ou-space-1)!important;' +
    'min-height:20px!important;min-width:0!important}' +
    H + CARD + ' .x-post-author{display:flex!important;' +
    'align-items:center!important;gap:4px!important;min-width:0!important;' +
    'flex:1 1 auto!important;overflow:hidden!important}' +
    H + CARD + ' :is(.x-post-name,.x-post-author-name,' +
    '.x-post-author-btn){font-size:var(--ou-text-md)!important;' +
    'font-weight:700!important;line-height:1.3!important;' +
    'color:var(--ou-text)!important;white-space:nowrap!important;' +
    'overflow:hidden!important;text-overflow:ellipsis!important;' +
    'min-width:0!important}' +
    H + CARD + ' :is(.x-post-handle,.x-post-time,.x-post-dot){' +
    'font-size:var(--ou-text-sm)!important;font-weight:400!important;' +
    'line-height:1.3!important;color:var(--ou-muted)!important;' +
    'white-space:nowrap!important;flex:0 0 auto!important}' +
    H + CARD + ' .x-post-handle{overflow:hidden!important;' +
    'text-overflow:ellipsis!important;flex:0 1 auto!important;' +
    'min-width:0!important}' +
    /* selo unico: tamanho fixo, nao empurra o nome */
    H + CARD + ' .x-post-author svg{width:16px!important;' +
    'height:16px!important;flex:0 0 16px!important}' +
    H + CARD + ' .x-post-more-btn{flex:0 0 36px!important;' +
    'width:36px!important;height:36px!important;' +
    'margin:-6px -8px -6px 0!important;border-radius:50%!important;' +
    'color:var(--ou-muted)!important}' +
    /* texto */
    H + CARD + ' .x-post-text{font-size:var(--ou-text-md)!important;' +
    'line-height:1.4!important;color:var(--ou-text)!important;' +
    'margin:2px 0 0!important;overflow-wrap:anywhere!important}' +
    H + CARD + ' .x-post-replying-to{font-size:var(--ou-text-sm)!important;' +
    'color:var(--ou-muted)!important}' +

    /* ===== MIDIA: raio unico, espaco reservado ===== */
    H + CARD + ' :is(.x-post-media,.sp-shared-post-media,' +
    '.scorp-media-shimmer-wrap){margin-top:var(--ou-space-3)!important;' +
    'border-radius:var(--ou-radius-lg)!important;' +
    'border:1px solid var(--ou-border)!important;' +
    'background:var(--ou-input)!important;overflow:hidden!important;' +
    'aspect-ratio:16/10;max-height:520px;width:100%!important;' +
    'box-sizing:border-box!important}' +
    H + CARD + ' .x-post-media :is(img,video),' +
    H + CARD + ' .sp-shared-post-media :is(img,video){' +
    'width:100%!important;height:100%!important;' +
    'object-fit:cover!important;display:block!important;' +
    'border-radius:0!important}' +
    H + CARD + ' .x-media-item{border-radius:var(--ou-radius-md)!important;' +
    'overflow:hidden!important}' +
    /* fullscreen quadrado e completo (reforco dono0028) */
    H + ':is(.scorp-shorts-overlay,.x-lightbox){border-radius:0!important}' +
    H + ':is(.scorp-shorts-overlay,.x-lightbox) ' +
    ':is(.x-lightbox-stage,.scorp-short-video-viewport,' +
    '.scorp-shorts-feed){border-radius:0!important}' +

    /* ===== SAIBA MAIS: menor, cinza, pilula, canto direito,
       abaixo da midia e antes das acoes; card sem linha ===== */
    H + CARD + ' .lt-ads-cta{display:flex!important;' +
    'align-items:center!important;justify-content:center!important;' +
    'width:fit-content!important;min-width:92px!important;' +
    'max-width:140px!important;height:32px!important;' +
    'padding:0 14px!important;margin:var(--ou-space-2) 0 0 auto!important;' +
    'font-size:var(--ou-text-sm)!important;font-weight:700!important;' +
    'background:var(--ou-secondary)!important;' +
    'background-color:var(--ou-secondary)!important;' +
    'color:var(--ou-secondary-text)!important;' +
    '-webkit-text-fill-color:var(--ou-secondary-text)!important;' +
    'border:none!important;border-radius:var(--ou-radius-pill)!important;' +
    'position:relative!important;z-index:3!important;cursor:pointer!important;' +
    'transition:transform var(--ou-motion)!important}' +
    H + CARD + ' .lt-ads-cta:active{transform:scale(.97)!important}' +
    H + CARD + ':has(.lt-ads-cta){border-bottom:none!important;' +
    'box-shadow:none!important}' +
    H + CARD + ' .lt-ads-badge{flex:0 0 auto!important;' +
    'font-size:11px!important;font-weight:700!important;' +
    'color:var(--ou-muted)!important}' +

    /* ===== METRICAS: grade fixa, icone unico, zero deslocar =====
       Dono 28/12 04:26: feed SEM visualizacoes (so na pagina de
       detalhes do post, .x-post-detail-stats proprio); espaco
       livre distancia os botoes: 3 colunas largas + respiro. */
    H + ACT + ' .x-action-btn.views{display:none!important}' +
    H + ACT + '{display:grid!important;' +
    'grid-template-columns:repeat(3,minmax(0,1fr)) 88px!important;' +
    'column-gap:14px!important;' +
    'align-items:center!important;height:44px!important;' +
    'min-height:44px!important;max-height:44px!important;' +
    'margin-top:var(--ou-space-1)!important;' +
    'box-sizing:border-box!important;overflow:visible!important;' +
    'contain:layout style!important}' +
    H + ACT + '>.x-action-btn{display:inline-flex!important;' +
    'align-items:center!important;justify-content:flex-start!important;' +
    'gap:2px!important;width:100%!important;min-width:0!important;' +
    'height:44px!important;min-height:44px!important;' +
    'max-height:44px!important;padding:0!important;margin:0!important;' +
    'white-space:nowrap!important;font-weight:400!important;' +
    'color:var(--ou-muted)!important;' +
    'font-variant-numeric:tabular-nums!important}' +
    H + ACT + ' .x-action-icon{display:inline-flex!important;' +
    'align-items:center!important;justify-content:center!important;' +
    'flex:0 0 34px!important;width:34px!important;height:34px!important;' +
    'border-radius:50%!important;position:relative!important;' +
    'overflow:visible!important;' +
    'transition:background var(--ou-motion),color var(--ou-motion)!important}' +
    H + ACT + ' .x-action-btn svg:not(.scorp-hold-ring){' +
    'width:20px!important;height:20px!important;flex:0 0 20px!important;' +
    'transform-origin:center!important;' +
    'transition:transform var(--ou-motion)!important}' +
    H + ACT + ' :is(.x-action-count,.scorp-ld-count){' +
    'display:inline-block!important;min-width:2.5ch!important;' +
    'height:1.25em!important;max-height:1.25em!important;' +
    'overflow:hidden!important;text-align:left!important;' +
    'font-size:var(--ou-text-sm)!important;line-height:1.25!important;' +
    'font-variant-numeric:tabular-nums!important;' +
    'white-space:nowrap!important;vertical-align:middle!important}' +
    H + ACT + ' .x-post-actions-right{display:inline-flex!important;' +
    'align-items:center!important;justify-content:flex-end!important;' +
    'gap:8px!important;width:88px!important;min-width:88px!important;' +
    'max-width:88px!important;height:44px!important;' +
    'justify-self:end!important}' +
    H + ACT + ' .x-post-actions-right .x-action-btn{' +
    'flex:0 0 40px!important;width:40px!important;min-width:40px!important;' +
    'justify-content:center!important}' +
    /* press assenta so no icone, dentro do slot */
    H + ACT + ' .x-action-btn:active .x-action-icon svg{' +
    'transform:scale(.9)!important}' +
    H + ACT + ' .x-action-btn:focus-visible{outline:none!important;' +
    'box-shadow:var(--ou-focus)!important;' +
    'border-radius:var(--ou-radius-pill)!important}' +
    /* cores de estado: uma por acao, sem mudar tamanho/peso */
    H + ACT + ' :is(.reply,.views,.bookmark,.share):hover,' +
    H + ACT + ' :is(.bookmark,.share).active{' +
    'color:var(--ou-primary)!important}' +
    H + ACT + ' :is(.reply,.views,.bookmark,.share):hover ' +
    '.x-action-icon{background:var(--ou-ghost-hover)!important}' +
    H + ACT + ' .repost:hover,' + H + ACT + ' .repost.active{' +
    'color:#00ba7c!important}' +
    /* coracao: padrao rosa; cor personalizada so Premium
       (funcoes so troca --fn-heart com Premium do servidor) */
    H + ACT + ' .like:hover,' + H + ACT + ' .like.active{' +
    'color:var(--fn-heart,#f91880)!important}' +
    H + ACT + ' .like.active svg{fill:currentColor!important}' +
    /* respostas/comentarios: mesma grade */
    H + '.x-reply-item-actions{display:grid!important;' +
    'grid-template-columns:repeat(4,minmax(0,1fr)) 88px!important;' +
    'align-items:center!important;min-height:44px!important;' +
    'box-sizing:border-box!important}' +
    H + '.x-reply-item-actions .x-action-btn{min-width:0!important;' +
    'height:44px!important;white-space:nowrap!important;' +
    'font-variant-numeric:tabular-nums!important;' +
    'justify-content:flex-start!important;color:var(--ou-muted)!important}' +
    H + '.x-reply-item-actions svg{width:20px!important;' +
    'height:20px!important}' +

    /* ===== SKELETON: mesmo desenho do card, sem empurrar ===== */
    H + '.scorp-skeleton-post{display:flex!important;' +
    'gap:var(--ou-space-3)!important;' +
    'padding:var(--ou-space-3) var(--ou-space-4)!important;' +
    'min-height:134px!important;box-sizing:border-box!important;' +
    'border-bottom:1px solid var(--ou-border)!important}' +
    H + '.scorp-skeleton-avatar{width:40px!important;height:40px!important;' +
    'flex:0 0 40px!important;border-radius:50%!important;' +
    'background:var(--ou-chip)!important}' +
    H + '.scorp-skeleton-bar{display:block!important;height:12px!important;' +
    'border-radius:var(--ou-radius-pill)!important;' +
    'background:var(--ou-chip)!important}' +
    H + '.scorp-skeleton-media{margin-top:var(--ou-space-3)!important;' +
    'border-radius:var(--ou-radius-lg)!important;' +
    'background:var(--ou-chip)!important;aspect-ratio:16/10;' +
    'max-height:320px!important}' +

    /* ===== ESTADO VAZIO limpo ===== */
    H + ':is([data-testid="scorp-empty-feed"],.fn-amigos-empty){' +
    'padding:32px var(--ou-space-4)!important;text-align:center!important;' +
    'color:var(--ou-muted)!important;' +
    'font-size:var(--ou-text-md)!important;line-height:1.45!important}' +

    /* ===== QUEM SEGUIR: sem cobrir, rolavel, mesmo raio ===== */
    H + '.lt-who{padding:var(--ou-space-4) 0 var(--ou-space-3)!important;' +
    'border-bottom:1px solid var(--ou-border)!important;' +
    'box-sizing:border-box!important;max-width:100%!important}' +
    H + '.lt-who h2{font-size:var(--ou-text-lg)!important;' +
    'font-weight:800!important;color:var(--ou-text)!important;' +
    'margin:0 var(--ou-space-4) var(--ou-space-3)!important}' +
    H + '.lt-who-row{display:flex!important;gap:var(--ou-space-3)!important;' +
    'overflow-x:auto!important;padding:0 var(--ou-space-4) ' +
    'var(--ou-space-1)!important;scrollbar-width:none!important;' +
    'scroll-snap-type:x proximity!important;' +
    '-webkit-overflow-scrolling:touch!important}' +
    H + '.lt-who-card{flex:0 0 160px!important;width:160px!important;' +
    'scroll-snap-align:start!important;display:flex!important;' +
    'flex-direction:column!important;align-items:center!important;' +
    'box-sizing:border-box!important;text-align:center!important;' +
    'padding:var(--ou-space-4) var(--ou-space-3)!important;' +
    'border:1px solid var(--ou-border)!important;' +
    'border-radius:var(--ou-radius-lg)!important;' +
    'background:var(--ou-surface)!important;color:var(--ou-text)!important}' +
    H + '.lt-who-card img{width:56px!important;height:56px!important;' +
    'border-radius:50%!important;object-fit:cover!important}' +
    H + '.lt-who-card b{display:block!important;margin-top:8px!important;' +
    'max-width:100%!important;font-size:var(--ou-text-md)!important;' +
    'white-space:nowrap!important;overflow:hidden!important;' +
    'text-overflow:ellipsis!important}' +
    H + '.lt-who-card small{display:block!important;' +
    'font-size:var(--ou-text-sm)!important;color:var(--ou-muted)!important;' +
    'max-width:100%!important;white-space:nowrap!important;' +
    'overflow:hidden!important;text-overflow:ellipsis!important}' +
    H + '.lt-who-card p{font-size:var(--ou-text-sm)!important;' +
    'line-height:1.4!important;color:var(--ou-muted)!important;' +
    'min-height:54px!important;margin:8px 0!important;width:100%!important;' +
    'display:-webkit-box!important;-webkit-line-clamp:3;' +
    '-webkit-box-orient:vertical;overflow:hidden!important}' +
    H + '.lt-who-card button{margin-top:auto!important;' +
    'min-width:112px!important;min-height:40px!important;' +
    'padding:0 var(--ou-space-4)!important;border:none!important;' +
    'border-radius:var(--ou-radius-pill)!important;cursor:pointer!important;' +
    'font-size:var(--ou-text-md)!important;font-weight:700!important;' +
    'background:var(--ou-primary)!important;color:var(--ou-on-primary)!important;' +
    'transition:transform var(--ou-motion)!important}' +
    H + '.lt-who-card button:active{transform:scale(.98)!important}' +
    H + '.lt-who-card button.on{background:var(--ou-secondary)!important;' +
    'color:var(--ou-secondary-text)!important}' +

    /* ===== TOPBAR/DOCK: reforco leve, sem redesenhar ===== */
    H + '.x-home-tabs-row{display:none!important}' +
    H + '.x-home-brand-btn{min-width:44px!important;' +
    'min-height:44px!important}' +
    H + ':is(.delta-dock,.x-mobile-bottom-nav) button svg{' +
    'width:24px!important;height:24px!important}' +

    '@media (prefers-reduced-motion: reduce){' +
    H + ACT + ' .x-action-btn svg,' +
    H + CARD + ' .lt-ads-cta,' +
    H + '.lt-who-card button{transition:none!important}' +
    H + ACT + ' .x-action-btn:active .x-action-icon svg,' +
    H + CARD + ' .lt-ads-cta:active{transform:none!important}}';
  document.head.appendChild(css);

  /* Guardiao leve: Saiba mais (botao nosso, da leva-topbar)
     nasce no fim do card; garante posicao abaixo da midia e
     antes das acoes mesmo se outra camada recolocar. So move
     o nosso botao; nunca toca em no do React/bundle. */
  function placeCtas() {
    var ctas = document.querySelectorAll(
      'article.x-post-card .lt-ads-cta');
    for (var i = 0; i < ctas.length; i++) {
      var cta = ctas[i];
      var card = cta.closest('article.x-post-card');
      if (!card) continue;
      var actions = card.querySelector('.x-post-actions');
      if (!actions) continue;
      var pos = cta.compareDocumentPosition(actions);
      /* DOCUMENT_POSITION_FOLLOWING = acoes depois do cta (ok);
         se nao, cta esta depois das acoes: volta p/ antes */
      if (!(pos & 4)) actions.before(cta);
    }
  }
  var queued = false;
  function queue() {
    if (queued) return;
    queued = true;
    setTimeout(function () { queued = false; placeCtas(); }, 120);
  }
  try {
    new MutationObserver(queue).observe(document.body || document.documentElement,
      { childList: true, subtree: true });
  } catch (e) {}
  setInterval(placeCtas, 1500);
  placeCtas();
})();
