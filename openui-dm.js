/* Remodelacao OpenUI fatia 5 (27/12 noite): DM/CONVERSA
   FLUTUANTE. Referencia consultada de verdade:
   github.com/21ar/open-ui (AI.md inteiro; guides/library/browse
   sao o mapa; publico, sem licenca declarada — nada copiado de
   tela/asset/marca/texto/codigo; padroes recriados com a
   identidade Scorp, tokens --ou-* da fatia 1, folhas fatia 2).
   O que inspirou o que: AI.md Estado/Layout -> ancora persistente
   (voltar/pilula nome/chamada/3 pontinhos e +/campo/mic sempre
   no mesmo lugar entre lista/conversa/detalhes, limites iguais
   390/414/PC, nome longo com reticencias sem empurrar chamada);
   Motion -> press que assenta scale .96/160ms, swipe da lista
   acompanha o dedo e assenta sem abrir menu, folha GIF sobe e
   fecha deslizando/fora (fatia 2); Visual/Acessibilidade ->
   vidro nevoa legivel nos 3 temas, alvo 44/46, foco visivel,
   reduced-motion sem deslocamento; Resiliencia -> solicitacao
   visivel com aceitar/recusar persistindo (servidor, onda 2c),
   um menu so no long-press, parede continua sem faixa.
   Desenho da conversa e referencia do Italo (00:33): fundo
   parede continuo sem barra preta, voltar circular vidro,
   foto+nome pilula vidro abre detalhes, video+telefone pilula
   Reuniao NA conversa (nunca Space), 3 pontinhos; embaixo +
   circular (Reuniao/GIF/Figurinhas/Carregar, sem Emoji/
   Localizacao), campo Mensagem pilula vidro nevoa, mic/enviar
   circular, botao descer. Nunca remove() em no do React. */
(function () {
  'use strict';
  if (window.__OPENUI_DM__) return;
  window.__OPENUI_DM__ = true;
  var N = ':not(#_):not(#_):not(#_):not(#_):not(#_):not(#_)' +
    ':not(#_):not(#_):not(#_):not(#_):not(#_):not(#_)';
  var H = 'html' + N + ' ';
  /* Vidro nevoa por tema: superficie translucida + blur, texto
     do tema, borda token, sombra leve. */
  /* dono 05:04: vidro mais transparente, leve desfoque,
     SEM linha/contorno na DM inteira */
  var GLASS = 'background:color-mix(in srgb,var(--ou-surface) 46%,' +
    'transparent)!important;backdrop-filter:blur(9px) ' +
    'saturate(1.3)!important;-webkit-backdrop-filter:blur(9px) ' +
    'saturate(1.3)!important;color:var(--ou-text)!important;' +
    'border:none!important;box-shadow:none!important';

  var css = document.createElement('style');
  css.id = 'openui-dm';
  css.textContent =
    /* ===== LISTA BATE-PAPO UNICA (DM/grupo/canal, nada no feed)
       Topo: nova conversa circulo | titulo | filtro pilula.
       Busca pilula com respiro (antes colada nas bordas). ===== */
    H + '.x-dm-list-pane{background:var(--ou-bg)!important;' +
    'color:var(--ou-text)!important}' +
    H + '.x-dm-list-header{background:var(--ou-bg)!important;' +
    'backdrop-filter:none!important;-webkit-backdrop-filter:none!important;' +
    'border:none!important;box-shadow:none!important;' +
    'padding:calc(10px + env(safe-area-inset-top,0px)) ' +
    'var(--ou-space-4) var(--ou-space-2)!important;gap:var(--ou-space-3)!important;' +
    'align-items:center!important}' +
    H + '.ca-dm-title{font-size:var(--ou-text-xl)!important;' +
    'font-weight:800!important;line-height:var(--ou-leading)!important;' +
    'color:var(--ou-text)!important;flex:1!important;text-align:center!important;' +
    'white-space:nowrap!important;overflow:hidden!important;' +
    'text-overflow:ellipsis!important}' +
    H + '.ca-dm-new{width:44px!important;height:44px!important;' +
    'flex:0 0 44px!important;border-radius:50%!important;' +
    'background:var(--ou-chip)!important;color:var(--ou-text)!important;' +
    'border:none!important;display:inline-flex!important;' +
    'align-items:center!important;justify-content:center!important;' +
    'transition:transform var(--ou-motion)!important}' +
    H + '.ca-dm-new:active{transform:scale(.94)!important}' +
    H + '.ca-dm-filter{min-height:40px!important;' +
    'padding:0 var(--ou-space-3)!important;border-radius:var(--ou-radius-pill)!important;' +
    'background:var(--ou-chip)!important;color:var(--ou-text)!important;' +
    'border:none!important;font-size:14px!important;font-weight:700!important;' +
    'display:inline-flex!important;align-items:center!important;' +
    'gap:4px!important;transition:transform var(--ou-motion)!important}' +
    H + '.ca-dm-filter:active{transform:scale(.96)!important}' +
    H + '.x-dm-list-pane .ca-dm-search{display:flex!important;' +
    'align-items:center!important;gap:var(--ou-space-2)!important;' +
    'margin:var(--ou-space-2) var(--ou-space-4) var(--ou-space-3)!important;' +
    'height:48px!important;width:auto!important;max-width:none!important;' +
    'box-sizing:border-box!important;border-radius:var(--ou-radius-pill)!important;' +
    'border:none!important;background:var(--ou-input)!important;' +
    'padding:0 var(--ou-space-4)!important;flex:0 0 auto!important}' +
    H + '.x-dm-list-pane .ca-dm-search .x-search-icon{' +
    'color:var(--ou-muted)!important;flex:0 0 auto!important;' +
    'display:inline-flex!important}' +
    H + '.x-dm-list-pane .ca-dm-search input{background:transparent!important;' +
    'border:none!important;outline:none!important;box-shadow:none!important;' +
    'font-size:16px!important;color:var(--ou-text)!important;' +
    'width:100%!important;min-width:0!important;padding:0!important;' +
    'height:auto!important}' +
    H + '.x-dm-list-pane .ca-dm-search input::placeholder{' +
    'color:var(--ou-muted)!important;opacity:1!important}' +
    H + '.x-dm-list-pane .ca-dm-search:focus-within{' +
    'box-shadow:var(--ou-focus)!important}' +
    /* linhas: avatar 52, nome forte, previa muted, tempo tabular */
    H + ':is(.x-dm-conv-item,.fn-room-row,.ca-dm-request-row){' +
    'display:flex!important;align-items:center!important;' +
    'gap:var(--ou-space-3)!important;width:100%!important;' +
    'box-sizing:border-box!important;text-align:left!important;' +
    'padding:10px var(--ou-space-4)!important;background:transparent!important;' +
    'border:none!important;color:var(--ou-text)!important;cursor:pointer!important;' +
    'font-family:inherit!important;position:relative!important}' +
    H + ':is(.x-dm-conv-item,.fn-room-row,.ca-dm-request-row):active{' +
    'background:var(--ou-ghost-hover)!important}' +
    H + ':is(.x-dm-conv-item,.fn-room-row) :is(.x-avatar,img[class*="avatar"]){' +
    'width:52px!important;height:52px!important;flex:0 0 52px!important;' +
    'border-radius:50%!important;object-fit:cover!important}' +
    H + '.x-dm-conv-name{font-size:var(--ou-text-md)!important;' +
    'font-weight:700!important;color:var(--ou-text)!important;' +
    'white-space:nowrap!important;overflow:hidden!important;' +
    'text-overflow:ellipsis!important}' +
    H + '.x-dm-conv-handle{font-size:var(--ou-text-sm)!important;' +
    'font-weight:400!important;color:var(--ou-muted)!important}' +
    H + ':is(.fn-room-row,.ca-dm-request-row) :is(strong,b){' +
    'font-size:var(--ou-text-md)!important;font-weight:700!important;' +
    'color:var(--ou-text)!important}' +
    H + '.ca-dm-request-tag{flex:0 0 auto!important;font-size:12px!important;' +
    'font-weight:700!important;color:var(--ou-on-primary)!important;background:var(--ou-primary)!important;' +
    'border:none!important;border-radius:var(--ou-radius-pill)!important;' +
    'padding:4px 10px!important}' +
    H + '.ca-dm-empty{color:var(--ou-muted)!important;' +
    'text-align:center!important;padding:var(--ou-space-5) var(--ou-space-4)!important}' +
    H + '.ca-dm-empty b{color:var(--ou-text)!important;' +
    'font-size:var(--ou-text-lg)!important}' +
    /* swipe da lista: acoes assentam, sem abrir menu */
    H + '.fn-swipe-actions{display:flex!important;align-items:stretch!important}' +
    H + '.fn-swipe-actions button{min-width:64px!important;border:none!important;' +
    'color:#fff!important;font-size:12px!important;font-weight:700!important;' +
    'display:flex!important;flex-direction:column!important;' +
    'align-items:center!important;justify-content:center!important;gap:3px!important}' +

    /* ===== CONVERSA FLUTUANTE: parede continua sem faixa =====
       A parede (rabiscos/foto/gradiente) pinta a pagina inteira;
       cabecalho e composer transparentes por cima, pilulas de
       vidro. Caixa de mensagens sem fundo proprio (era a faixa). */
    H + ':is(.x-dm-chat-pane,.fn-room-page){' +
    'background-color:var(--ou-bg)!important;color:var(--ou-text)!important}' +
    H + '.fn-room-col{background:transparent!important;' +
    'background-color:transparent!important;color:var(--ou-text)!important}' +
    H + '.x-dm-chat-pane{background:var(--fn-dm-wall,transparent)!important;' +
    'background-color:var(--ou-bg)!important}' +
    H + '.fn-room-page{background-size:auto!important;' +
    'background-position:0 0!important}' +
    H + '.fn-room-page.fn-room-wall-photo{background-size:cover!important;' +
    'background-position:center!important}' +
    H + '.fn-room-page[role="dialog"]{' +
    'background-image:var(--ou5-room-wall,none)!important;' +
    'background-repeat:repeat!important}' +
    H + '.fn-room-page.fn-room-wall-photo[role="dialog"]{' +
    'background-repeat:no-repeat!important}' +
    H + ':is(.x-dm-messages,.fn-room-msgs){background:transparent!important;' +
    'background-image:none!important;background-color:transparent!important;' +
    'overscroll-behavior:contain!important}' +
    H + ':is(.x-dm-chat-header,.fn-room-head,.x-dm-composer-wrap,' +
    '.fn-room-composer){background:transparent!important;' +
    'background-color:transparent!important;backdrop-filter:none!important;' +
    '-webkit-backdrop-filter:none!important;box-shadow:none!important;' +
    'border:none!important}' +
    /* topo: voltar circular vidro | foto+nome pilula | chamada | ... */
    H + ':is(.x-dm-chat-header,.fn-room-head){display:flex!important;' +
    'align-items:center!important;gap:var(--ou-space-2)!important;' +
    'padding:calc(10px + env(safe-area-inset-top,0px)) 12px 6px!important;' +
    'flex:0 0 auto!important;box-sizing:border-box!important;width:100%!important}' +
    H + '.x-dm-chat-header-row{display:flex!important;align-items:center!important;' +
    'gap:var(--ou-space-2)!important;width:100%!important;min-width:0!important}' +
    H + '.x-dm-chat-header-left{display:flex!important;align-items:center!important;' +
    'gap:var(--ou-space-2)!important;flex:1 1 auto!important;min-width:0!important}' +
    H + ':is(.x-dm-back-btn,.fn-room-head .fn-room-icon-btn){' + GLASS +
    ';width:44px!important;height:44px!important;flex:0 0 44px!important;' +
    'border-radius:50%!important;display:inline-flex!important;' +
    'align-items:center!important;justify-content:center!important;' +
    'cursor:pointer!important;transition:transform var(--ou-motion)!important}' +
    H + ':is(.x-dm-back-btn,.fn-room-head .fn-room-icon-btn):active{' +
    'transform:scale(.94)!important}' +
    H + ':is(.x-dm-chat-user-btn,.fn-room-head-main){' + GLASS +
    ';border-radius:var(--ou-radius-pill)!important;flex:1 1 auto!important;' +
    'min-width:0!important;display:flex!important;align-items:center!important;' +
    'gap:9px!important;padding:4px 14px 4px 5px!important;cursor:pointer!important;' +
    'text-align:left!important;font-family:inherit!important;' +
    'transition:transform var(--ou-motion)!important}' +
    H + ':is(.x-dm-chat-user-btn,.fn-room-head-main):active{' +
    'transform:scale(.985)!important}' +
    H + ':is(.x-dm-chat-user-btn .x-avatar,.fn-room-head-ava){' +
    'width:36px!important;height:36px!important;flex:0 0 36px!important;' +
    'border-radius:50%!important;object-fit:cover!important}' +
    H + ':is(.x-dm-chat-user-meta,.fn-room-head-text){min-width:0!important;' +
    'display:flex!important;flex-direction:column!important}' +
    H + ':is(.x-dm-chat-user-name,.fn-room-head-name){' +
    'font-size:var(--ou-text-md)!important;font-weight:700!important;' +
    'line-height:1.25!important;color:var(--ou-text)!important;' +
    'white-space:nowrap!important;overflow:hidden!important;' +
    'text-overflow:ellipsis!important;display:flex!important;' +
    'align-items:center!important;gap:4px!important}' +
    H + ':is(.x-dm-chat-user-handle,.fn-room-head-sub){' +
    'font-size:12.5px!important;line-height:1.25!important;' +
    'color:var(--ou-muted)!important;white-space:nowrap!important;' +
    'overflow:hidden!important;text-overflow:ellipsis!important}' +
    H + ':is(.x-dm-chat-user-name,.fn-room-head-name) svg{' +
    'width:16px!important;height:16px!important;flex:0 0 16px!important}' +
    /* pilula video+telefone = Reuniao na conversa (nunca Space) */
    H + '.d28-call-pill{' + GLASS +
    ';border-radius:var(--ou-radius-pill)!important;display:flex!important;' +
    'align-items:center!important;gap:2px!important;padding:3px!important;' +
    'flex:0 0 auto!important}' +
    H + '.d28-call-pill>button{background:transparent!important;' +
    'border:none!important;color:inherit!important;width:38px!important;' +
    'height:38px!important;border-radius:50%!important;display:inline-flex!important;' +
    'align-items:center!important;justify-content:center!important;' +
    'cursor:pointer!important;transition:transform var(--ou-motion),' +
    'background var(--ou-motion)!important}' +
    H + '.d28-call-pill button:active{transform:scale(.92)!important;' +
    'background:var(--ou-ghost-hover)!important}' +
    /* 3 pontinhos circular vidro (acoes extras so no PC) */
    H + '.x-dm-chat-header-actions{' + GLASS +
    ';border-radius:var(--ou-radius-pill)!important;padding:3px!important;' +
    'display:flex!important;align-items:center!important;flex:0 0 auto!important}' +
    H + ':is(.x-dm-chat-header-actions>button,' +
    '.x-dm-chat-header-actions .x-popover-wrap>button)' +
    '{background:transparent!important;' +
    'border:none!important;color:inherit!important;width:38px!important;' +
    'height:38px!important;border-radius:50%!important;display:inline-flex!important;' +
    'align-items:center!important;justify-content:center!important;cursor:pointer!important}' +
    '@media (max-width:1024px){' + H +
    '.x-dm-chat-header-actions button.x-dm-header-desktop-action,' + H +
    '.x-dm-chat-header-actions button.ou5-dm-info' +
    '{display:none!important}}' +

    /* ===== COMPOSER FLUTUANTE =====
       + circular | Mensagem pilula vidro nevoa | mic/enviar */
    H + ':is(.x-dm-composer-wrap,.fn-room-composer){display:flex!important;' +
    'align-items:flex-end!important;gap:var(--ou-space-2)!important;' +
    'padding:6px 12px calc(10px + env(safe-area-inset-bottom,0px))!important;' +
    'flex:0 0 auto!important;box-sizing:border-box!important;width:100%!important}' +
    H + '.x-dm-input-bar{display:flex!important;align-items:flex-end!important;' +
    'gap:var(--ou-space-2)!important;width:100%!important;min-width:0!important;' +
    'background:transparent!important;border:none!important;padding:0!important}' +
    H + ':is(.x-dm-composer-wrap .ca-clip,.fn-room-composer .ca-clip){' + GLASS +
    ';width:46px!important;height:46px!important;flex:0 0 46px!important;' +
    'border-radius:50%!important;display:inline-flex!important;' +
    'align-items:center!important;justify-content:center!important;cursor:pointer!important;' +
    'transition:transform var(--ou-motion)!important}' +
    H + ':is(.x-dm-composer-wrap .ca-clip,.fn-room-composer .ca-clip):active{' +
    'transform:scale(.92)!important}' +
    H + ':is(.x-dm-input-pill,.fn-room-pill){' + GLASS +
    ';border-radius:23px!important;flex:1 1 auto!important;min-width:0!important;' +
    'display:flex!important;align-items:flex-end!important;' +
    'padding:4px 6px 4px 16px!important;min-height:46px!important;' +
    'box-sizing:border-box!important}' +
    H + ':is(.x-dm-textarea,.fn-room-input){flex:1!important;min-width:0!important;' +
    'background:transparent!important;border:none!important;outline:none!important;' +
    'box-shadow:none!important;color:var(--ou-text)!important;' +
    'font-size:16px!important;line-height:1.4!important;resize:none!important;' +
    'padding:8px 0!important;max-height:112px!important;font-family:inherit!important}' +
    H + ':is(.x-dm-textarea,.fn-room-input)::placeholder{' +
    'color:var(--ou-muted)!important;opacity:1!important}' +
    H + ':is(.x-dm-input-pill,.fn-room-pill):focus-within{' +
    'box-shadow:var(--ou-focus),var(--ou-shadow-sm)!important}' +
    /* mic/enviar circular; enviar azul, mic vidro */
    H + ':is(.fn-room-send,.x-dm-send-btn,.ca-send-round){' +
    'background:var(--ou-primary)!important;color:var(--ou-on-primary)!important;' +
    'border:none!important;width:46px!important;height:46px!important;' +
    'flex:0 0 46px!important;border-radius:50%!important;display:inline-flex!important;' +
    'align-items:center!important;justify-content:center!important;cursor:pointer!important;' +
    'box-shadow:var(--ou-shadow-sm)!important;' +
    'transition:transform var(--ou-motion),opacity var(--ou-motion)!important}' +
    H + ':is(.fn-room-send,.x-dm-send-btn):disabled{opacity:.45!important}' +
    H + ':is(.fn-room-send,.x-dm-send-btn,.ca-send-round):active{' +
    'transform:scale(.92)!important}' +
    H + ':is(.fn-room-composer .ca-round:not(.ca-clip):not(.ca-send-round),' +
    '.x-dm-composer-wrap .ca-round:not(.ca-clip):not(.ca-send-round)){' + GLASS +
    ';width:46px!important;height:46px!important;flex:0 0 46px!important;' +
    'border-radius:50%!important;display:inline-flex!important;' +
    'align-items:center!important;justify-content:center!important;cursor:pointer!important}' +
    /* botao descer circular vidro */
    H + '.d28-scroll-down{' + GLASS +
    ';position:absolute!important;right:16px!important;bottom:96px!important;' +
    'width:42px!important;height:42px!important;border-radius:50%!important;' +
    'display:none;align-items:center!important;justify-content:center!important;' +
    'cursor:pointer!important;z-index:30!important}' +
    H + '.d28-scroll-down.on{display:inline-flex!important}' +

    /* ===== BOLHAS =====
       Propria azul texto branco; alheia superficie do tema;
       nome colorido estavel (cor inline da fonte); figurinha/
       foto sem moldura azul, imagem bordinha fina. */
    H + ':is(.x-dm-messages,.fn-room-msgs){padding:10px 14px 14px!important;' +
    'gap:2px!important}' +
    H + '.fn-room-msg{max-width:88%!important}' +
    H + '.fn-room-bubble{padding:8px 12px 7px!important;' +
    'border-radius:18px!important;border-bottom-left-radius:6px!important;' +
    'font-size:var(--ou-text-md)!important;line-height:1.42!important;' +
    'background:var(--ou-chip)!important;color:var(--ou-text)!important;' +
    'word-break:break-word!important;min-width:64px!important;' +
    'box-shadow:var(--ou-shadow-sm)!important}' +
    H + '.fn-room-msg.grouped .fn-room-bubble{border-top-left-radius:8px!important}' +
    H + '.fn-room-msg.mine .fn-room-bubble{background:var(--ou-primary)!important;' +
    'color:var(--ou-on-primary)!important;border-bottom-left-radius:18px!important;' +
    'border-bottom-right-radius:6px!important}' +
    H + '.fn-room-msg.mine.grouped .fn-room-bubble{' +
    'border-top-right-radius:8px!important}' +
    H + '.fn-room-msg.mine .fn-room-text{color:#fff!important}' +
    H + '.fn-room-time{font-size:11.5px!important;opacity:.75!important;' +
    'font-variant-numeric:tabular-nums!important}' +
    H + '.fn-room-author{font-size:13.5px!important;font-weight:700!important;' +
    'display:flex!important;align-items:center!important;gap:4px!important;' +
    'background:transparent!important;border:none!important;cursor:pointer!important;' +
    'padding:0!important;margin:0 0 3px!important;max-width:100%!important;' +
    'font-family:inherit!important;text-align:left!important}' +
    H + '.fn-room-author svg{width:15px!important;height:15px!important;' +
    'flex:0 0 15px!important}' +
    H + '.fn-room-quote{background:rgba(127,127,127,.16)!important;' +
    'border-radius:var(--ou-radius-sm)!important;padding:6px 9px!important}' +
    H + '.fn-room-msg.mine .fn-room-quote{background:rgba(255,255,255,.18)!important;' +
    'color:#fff!important}' +
    /* figurinha/foto sem moldura azul */
    H + '.fn-room-bubble:has(> .ca-sticker-msg){background:transparent!important;' +
    'box-shadow:none!important;padding:2px!important}' +
    H + '.fn-room-bubble:has(> .fn-room-imgwrap){background:transparent!important;' +
    'box-shadow:none!important;padding:0!important}' +
    H + ':is(.fn-room-img,.ca-sticker-msg){border-radius:14px!important;' +
    'max-width:min(280px,72vw)!important;display:block!important}' +
    H + '.fn-room-img{border:none!important;' +
    'box-sizing:border-box!important}' +
    H + '.ca-sticker-msg{border:none!important}' +
    /* DM 1x1 bolhas do bundle */
    H + '.x-dm-bubble{font-size:var(--ou-text-md)!important;line-height:1.42!important;' +
    'border-radius:20px!important;padding:9px 14px!important;' +
    'box-shadow:var(--ou-shadow-sm)!important;word-break:break-word!important;' +
    'max-width:100%!important}' +
    H + '.x-dm-bubble :is(img,video){border-radius:14px!important;' +
    'border:none!important;max-width:100%!important}' +
    H + '.x-dm-bubble:has(> img.ca-dm-sticker), ' +
    H + '.x-dm-bubble:has(> .ca-dm-sticker){background:transparent!important;' +
    'box-shadow:none!important;padding:2px!important}' +
    H + '.ca-dm-sticker{border:none!important;border-radius:14px!important;' +
    'max-width:min(200px,60vw)!important}' +
    /* intro da conversa + solicitacao aceitar/recusar */
    H + '.x-dm-thread-intro{color:var(--ou-text)!important;' +
    'text-align:center!important;padding:var(--ou-space-5) var(--ou-space-4)!important}' +
    H + '.x-dm-thread-intro-handle{color:var(--ou-muted)!important}' +
    H + '.x-dm-confirm-strip{background:var(--ou-surface)!important;' +
    'color:var(--ou-text)!important;border:none!important;' +
    'border-radius:var(--ou-radius-lg)!important;margin:12px!important;' +
    'padding:var(--ou-space-4)!important;box-shadow:var(--ou-shadow-sm)!important}' +
    H + '.x-dm-request-banner-actions{display:flex!important;' +
    'gap:var(--ou-space-2)!important}' +
    H + '.x-dm-request-banner-actions button{flex:1!important;' +
    'min-height:46px!important;border-radius:var(--ou-radius-pill)!important;' +
    'border:none!important;font-size:var(--ou-text-md)!important;' +
    'font-weight:700!important;cursor:pointer!important;font-family:inherit!important;' +
    'transition:transform var(--ou-motion)!important}' +
    H + '.x-dm-request-banner-actions button:active{transform:scale(.97)!important}' +
    /* reacoes */
    H + '.fn-room-react-chip{min-height:26px!important;padding:0 8px!important;' +
    'border-radius:var(--ou-radius-pill)!important;border:none!important;' +
    'background:var(--ou-chip)!important;color:var(--ou-text)!important;' +
    'font-size:13px!important;cursor:pointer!important}' +
    H + '.fn-room-react-chip.mine{background:var(--ou-primary)!important;color:var(--ou-on-primary)!important}' +

    /* ===== MENU + / GIF / AUDIO (folhas fatia 2) ===== */
    H + '.ca-plus-menu{background:var(--ou-surface)!important;' +
    'color:var(--ou-text)!important;border:none!important;' +
    'border-radius:var(--ou-radius-lg)!important;padding:6px!important;' +
    'box-shadow:var(--ou-shadow)!important;width:220px!important}' +
    H + '.ca-plus-menu button{display:flex!important;align-items:center!important;' +
    'gap:14px!important;width:100%!important;min-height:52px!important;' +
    'border:none!important;background:transparent!important;' +
    'color:var(--ou-text)!important;font-family:inherit!important;' +
    'font-size:16px!important;font-weight:600!important;padding:10px 12px!important;' +
    'border-radius:var(--ou-radius-md)!important;cursor:pointer!important;' +
    'text-align:left!important}' +
    H + '.ca-plus-menu button:active{background:var(--ou-ghost-hover)!important}' +
    H + '.ca-plus-menu button svg{width:24px!important;height:24px!important;' +
    'flex:0 0 24px!important;color:var(--ou-primary)!important}' +
    H + '.ca-gif-grid{display:grid!important;grid-template-columns:1fr 1fr!important;' +
    'gap:var(--ou-space-2)!important;padding:var(--ou-space-3)!important}' +
    H + '.ca-gif-item{border-radius:var(--ou-radius-md)!important;' +
    'overflow:hidden!important;aspect-ratio:4/3!important;padding:0!important;' +
    'border:none!important;background:var(--ou-chip)!important;' +
    'cursor:pointer!important}' +
    H + '.ca-gif-item img{width:100%!important;height:100%!important;' +
    'object-fit:cover!important;display:block!important}' +
    H + '.ca-gif-search{margin:var(--ou-space-3)!important;height:48px!important;' +
    'border-radius:var(--ou-radius-pill)!important;background:var(--ou-input)!important;' +
    'border:none!important;padding:0 var(--ou-space-4)!important;' +
    'color:var(--ou-text)!important;font-size:16px!important;width:auto!important;' +
    'box-sizing:border-box!important}' +
    /* gravador de audio expande na barra, sem modal */
    H + '.ca-inline-rec{' + GLASS +
    ';flex:1!important;display:flex!important;align-items:center!important;' +
    'gap:10px!important;min-height:52px!important;padding:4px 6px!important;' +
    'border-radius:var(--ou-radius-pill)!important}' +
    H + '.ca-inline-rec button{flex:0 0 42px!important;width:42px!important;' +
    'height:42px!important;border-radius:50%!important;border:none!important;' +
    'cursor:pointer!important;display:flex!important;align-items:center!important;' +
    'justify-content:center!important;background:var(--ou-chip)!important;' +
    'color:var(--ou-text)!important}' +
    H + '.ca-inline-rec .ca-rec-send{background:var(--ou-primary)!important;color:var(--ou-on-primary)!important}' +
    H + '.ca-inline-rec .ca-rec-cancel{color:var(--ou-danger)!important}' +
    H + '.ca-rec-dot{background:var(--ou-danger)!important}' +
    H + '.ca-rec-time{font-variant-numeric:tabular-nums!important;' +
    'color:var(--ou-text)!important;font-weight:700!important}' +

    /* ===== DETALHES / MEMBROS / ASSINANTES ===== */
    /* Detalhes DM 1x1: na frente da conversa/dock, coluna
       centrada no PC (antes z130 tela cheia esticada) */
    H + '.fn-dm-details{z-index:960!important;' +
    'background:var(--ou-bg)!important;color:var(--ou-text)!important}' +
    H + '.fn-dm-details>*{width:100%!important;' +
    'max-width:640px!important;margin-left:auto!important;' +
    'margin-right:auto!important;box-sizing:border-box!important}' +
    H + '.fn-dm-details-head{background:var(--ou-bg)!important;' +
    'color:var(--ou-text)!important;z-index:3!important}' +
    /* menu 3 pontinhos da sala: item de folha fatia 2 */
    H + '.fn-room-opt{display:flex!important;width:100%!important;' +
    'min-height:56px!important;align-items:center!important;' +
    'gap:10px!important;text-align:left!important;' +
    'background:transparent!important;border:none!important;' +
    'border-radius:var(--ou-radius-md)!important;' +
    'color:var(--ou-text)!important;font-family:inherit!important;' +
    'padding:10px 12px!important;cursor:pointer!important;' +
    'box-sizing:border-box!important}' +
    H + '.fn-room-opt:active{background:var(--ou-ghost-hover)!important}' +
    H + '.fn-room-opt span{flex:1!important;min-width:0!important;' +
    'display:flex!important;flex-direction:column!important;gap:2px!important}' +
    H + '.fn-room-opt strong{font-size:16px!important;font-weight:600!important}' +
    H + '.fn-room-opt small{color:var(--ou-muted)!important;font-size:13.5px!important}' +
    H + '.fn-room-opt.danger{color:var(--ou-danger)!important}' +
    /* header dos Detalhes da sala: opaco, nao sobrepoe conteudo */
    H + '.fn-room-details-scroll{padding-bottom:' +
    'calc(30dvh + env(safe-area-inset-bottom,0px))!important}' +
    H + '.fn-room-details .fn-room-head{position:relative!important;' +
    'z-index:3!important;background:var(--ou-bg)!important;' +
    'flex:0 0 auto!important}' +
    H + '.fn-room-details{background:var(--ou-bg)!important;' +
    'color:var(--ou-text)!important}' +
    H + '.fn-room-member{flex-wrap:wrap!important}' +
    H + '.fn-room-role-btns{flex:1 1 100%!important;' +
    'display:flex!important;flex-wrap:wrap!important;gap:6px!important;' +
    'padding:6px 0 2px 52px!important;box-sizing:border-box!important}' +
    H + '.fn-room-role-btns button{min-height:36px!important;' +
    'padding:6px 14px!important}' +
    H + '.fn-room-member{display:flex!important;align-items:center!important;' +
    'gap:var(--ou-space-3)!important;min-height:56px!important;' +
    'padding:8px var(--ou-space-4)!important;box-sizing:border-box!important}' +
    H + '.fn-room-role-badge{font-size:12px!important;font-weight:700!important;' +
    'border-radius:var(--ou-radius-pill)!important;padding:4px 10px!important;' +
    'flex:0 0 auto!important}' +
    /* Admin/Dono verde, Moderador azul */
    H + '.fn-room-role-badge.is-admin,' + H + '.fn-room-role-badge.is-owner{' +
    'color:#00ba7c!important;background:rgba(0,186,124,.14)!important}' +
    H + '.fn-room-role-badge.is-mod{color:var(--ou-primary)!important;' +
    'background:rgba(29,155,240,.14)!important}' +
    H + '.fn-room-details :is(input,textarea,select){' +
    'background:var(--ou-input)!important;color:var(--ou-text)!important;' +
    'border:none!important;border-radius:var(--ou-radius-md)!important;' +
    'min-height:48px!important;font-size:16px!important}' +
    '@media (prefers-reduced-motion:reduce){' + H +
    ':is(.ca-dm-new,.ca-dm-filter,.x-dm-back-btn,.x-dm-chat-user-btn,' +
    '.fn-room-head-main,.d28-call-pill button,.ca-clip,.fn-room-send,' +
    '.x-dm-send-btn){transition:none!important}}';
  document.head.appendChild(css);

  /* DM 1x1: pilula video+telefone (Reuniao na conversa) igual
     grupo/canal — dono0028 so injetava na sala. Clicar abre o
     menu + e escolhe Reuniao (mesmo caminho, sem Space).
     Botao info do bundle ganha classe p/ sumir no celular:
     detalhes abrem pela pilula foto+nome. No do React nunca
     e removido, so escondido por CSS no mobile. */
  var ICON_VIDEO = '<svg width="21" height="21" viewBox="0 0 24 24" ' +
    'fill="none" stroke="currentColor" stroke-width="2" ' +
    'stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="m22 8-6 4 6 4V8Z"/><rect width="14" height="12" ' +
    'x="2" y="6" rx="2"/></svg>';
  var ICON_PHONE = '<svg width="20" height="20" viewBox="0 0 24 24" ' +
    'fill="none" stroke="currentColor" stroke-width="2" ' +
    'stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 ' +
    '19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 ' +
    '4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 ' +
    '2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 ' +
    'c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>';
  function openReuniaoViaPlus() {
    var plus = document.querySelector(
      '.x-dm-composer-wrap .ca-clip,.fn-room-composer .ca-clip');
    if (!plus) return;
    plus.click();
    setTimeout(function () {
      var item = document.querySelector('[data-ca-plus="reuniao"]');
      if (item) item.click();
    }, 140);
  }
  function enhance() {
    document.querySelectorAll('.x-dm-chat-header').forEach(function (head) {
      head.querySelectorAll('.x-dm-chat-header-actions button')
        .forEach(function (b) {
          var label = (b.getAttribute('aria-label') || '') + ' ' +
            (b.getAttribute('title') || '');
          if (/detalhe|informa|info/i.test(label))
            b.classList.add('ou5-dm-info');
        });
      if (head.querySelector('.d28-call-pill')) return;
      var row = head.querySelector('.x-dm-chat-header-row') || head;
      var actions = head.querySelector('.x-dm-chat-header-actions');
      var pill = document.createElement('span');
      pill.className = 'd28-call-pill ou5-dm-call';
      pill.innerHTML =
        '<button type="button" data-ou5-call="video" ' +
        'aria-label="Reunião por vídeo">' + ICON_VIDEO + '</button>' +
        '<button type="button" data-ou5-call="audio" ' +
        'aria-label="Reunião por áudio">' + ICON_PHONE + '</button>';
      pill.addEventListener('click', function (e) {
        if (e.target.closest('[data-ou5-call]')) openReuniaoViaPlus();
      });
      if (actions) row.insertBefore(pill, actions);
      else row.appendChild(pill);
    });
  }
  var mo = new MutationObserver(enhance);
  function start() {
    if (!document.body) return;
    mo.observe(document.body, { childList: true, subtree: true });
    enhance();
  }
  if (document.body) start();
  else document.addEventListener('DOMContentLoaded', start);
})();
