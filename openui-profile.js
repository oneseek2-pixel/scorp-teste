/* Remodelacao OpenUI fatia 4 (27/12 22:57): PERFIL.
   Referencia consultada de verdade: github.com/21ar/open-ui
   (AI.md inteiro + guides/index.json + APPS.md/browse e
   library; repo publico, SEM licenca declarada — nada
   copiado de tela, asset, marca, texto ou codigo; padroes
   recriados com identidade Scorp, tokens --ou-* da fatia 1
   e padrao de folhas da fatia 2). Ledger fatias 1-3 lido.
   O que inspirou o que:
   - AI.md Estado/Layout: ancora persistente = foto, nome/@
     e fileira de acoes nunca mudam de lugar entre dono,
     visitante, carregar e trocar de categoria; limites e
     alinhamento iguais nos extremos (390/414/PC); rotulo
     longo corta com reticencias sem empurrar o selo.
   - AI.md Visual/Acessibilidade: hierarquia nos tokens do
     projeto (nome forte, @/meta muted, estatistica numero
     forte + rotulo muted), contraste real nos 3 temas,
     foco visivel, alvo minimo 40/44, reduced-motion sem
     deslocamento, press curto que assenta (fatia 1).
   - Guias de app social (ancora unica, acao primaria
     independente do decorativo): banner e decorativo e
     dissolve em nevoa ate a cor do tema; voltar/busca sao
     circulos de vidro flutuando, sem barra solida; acoes
     do perfil um botao de cada, sempre visiveis.
   Regras do dono mantidas: sem status/balao, sem botoes
   moeda/lapis/adicionar/menu no topo, selo unico (time
   dourado/Premium azul/comum nenhum, fonte unica funcoes),
   chip Time Scorp so do time e clicavel, torcedor so no
   perfil, categorias em icones (grade+setinha Posts com
   Colab/Respostas/Midia, balao Artigos, cadeado Amigos
   proximos, repost Respostas, marcador Destaques,
   coracao Curtidas), posts no card da fatia 3, editar
   perfil com exemplo que sobe ao tocar num comando e
   Salvar volta ao perfil. Camada final apos openui-feed:
   CSS majoritario, zero handler tocado, nunca remove()
   em no do React. */
(function () {
  'use strict';
  if (window.__OPENUI_PROFILE__) return;
  window.__OPENUI_PROFILE__ = true;
  var N = ':not(#_):not(#_):not(#_):not(#_):not(#_):not(#_)' +
    ':not(#_):not(#_):not(#_):not(#_):not(#_):not(#_)';
  var H = 'html' + N + ' ';
  var D = 'html[data-theme="dim"]' + N + ' ';
  var P = 'html[data-theme="lights-out"]' + N + ' ';
  var L = 'html[data-theme="light"]' + N + ' ';
  var PG = '.x-m4a-profile-page';

  var css = document.createElement('style');
  css.id = 'openui-profile';
  css.textContent =
    /* ===== PAGINA + BANNER COM NEVOA =====
       Faixa no topo, imagem dissolve (mascara) e o veu
       termina EXATO na cor do tema: sem corte seco, sem
       degrau em foto clara nem em banner de cor solida. */
    H + PG + '{background:var(--ou-bg)!important;' +
    'color:var(--ou-text)!important}' +
    H + PG + ' .x-profile-banner{height:196px!important;' +
    'max-height:196px!important;margin-top:-44px!important;' +
    'background-size:cover!important;' +
    'background-position:center 32%!important;' +
    '-webkit-mask-image:linear-gradient(180deg,#000 40%,' +
    'rgba(0,0,0,.80) 60%,rgba(0,0,0,.42) 80%,' +
    'rgba(0,0,0,.14) 92%,transparent 100%)!important;' +
    'mask-image:linear-gradient(180deg,#000 40%,' +
    'rgba(0,0,0,.80) 60%,rgba(0,0,0,.42) 80%,' +
    'rgba(0,0,0,.14) 92%,transparent 100%)!important}' +
    '@media (min-width:1025px){' + H + PG +
    ' .x-profile-banner{height:240px!important;' +
    'max-height:240px!important}}' +
    D + PG + ' .x-profile-banner::after{background:' +
    'linear-gradient(180deg,rgba(38,41,47,.18),transparent 32%,' +
    'transparent 48%,rgba(38,41,47,.58) 76%,' +
    'rgba(38,41,47,.88) 90%,#26292f 100%)!important}' +
    P + PG + ' .x-profile-banner::after{background:' +
    'linear-gradient(180deg,rgba(0,0,0,.18),transparent 32%,' +
    'transparent 48%,rgba(0,0,0,.58) 76%,' +
    'rgba(0,0,0,.88) 90%,#000 100%)!important}' +
    L + PG + ' .x-profile-banner::after{background:' +
    'linear-gradient(180deg,rgba(255,255,255,.08),transparent 32%,' +
    'transparent 48%,rgba(255,255,255,.62) 76%,' +
    'rgba(255,255,255,.90) 90%,#fff 100%)!important}' +

    /* ===== TOPO: SEM BARRA, CIRCULOS DE VIDRO ===== */
    H + PG + ' .scorp-profile-sticky{' +
    'background:transparent!important;' +
    'background-color:transparent!important;' +
    'backdrop-filter:none!important;' +
    '-webkit-backdrop-filter:none!important;' +
    'border:none!important;box-shadow:none!important}' +
    H + PG + ' .scorp-profile-sticky-scrim,' +
    H + PG + ' .scorp-profile-sticky-bg,' +
    H + PG + ' .scorp-profile-sticky-banner-bg{' +
    'display:none!important;opacity:0!important}' +
    H + PG + ' .scorp-profile-sticky button{' +
    'width:40px!important;height:40px!important;' +
    'min-width:40px!important;min-height:40px!important;' +
    'border-radius:50%!important;padding:0!important;' +
    'display:inline-flex!important;align-items:center!important;' +
    'justify-content:center!important;' +
    /* dono 04:33: vidro mais transparente, so leve desfoque,
       sem linha ao redor */
    'background:rgba(15,20,25,.20)!important;color:#fff!important;' +
    'border:none!important;' +
    'backdrop-filter:blur(9px) saturate(1.3)!important;' +
    '-webkit-backdrop-filter:blur(9px) saturate(1.3)!important;' +
    'box-shadow:none!important;' +
    'transition:transform var(--ou-motion),' +
    'background var(--ou-motion)!important}' +
    L + PG + ' .scorp-profile-sticky button{' +
    'background:rgba(255,255,255,.34)!important;' +
    'color:#0f1419!important;border:none!important}' +
    H + PG + ' .scorp-profile-sticky button:active{' +
    'transform:scale(.94)!important}' +
    H + PG + ' .scorp-profile-sticky button svg{' +
    'width:21px!important;height:21px!important}' +
    /* titulo do topo (aparece ao rolar): legivel, sem barra */
    H + PG + ' .scorp-profile-sticky .x-header-title{' +
    'color:var(--ou-text)!important}' +
    H + PG + ' .scorp-profile-sticky :is(h1,h2,strong){' +
    'font-size:17px!important;font-weight:800!important;' +
    'line-height:1.25!important;color:var(--ou-text)!important}' +
    H + PG + ' .scorp-profile-sticky small{' +
    'font-size:13px!important;color:var(--ou-muted)!important}' +
    /* rolado: vidro do tema atras do titulo (no topo, nada) */
    D + PG + ' .scorp-profile-sticky.is-scrolled{' +
    'background:rgba(38,41,47,.72)!important;' +
    'backdrop-filter:blur(16px) saturate(1.5)!important;' +
    '-webkit-backdrop-filter:blur(16px) saturate(1.5)!important}' +
    P + PG + ' .scorp-profile-sticky.is-scrolled{' +
    'background:rgba(0,0,0,.72)!important;' +
    'backdrop-filter:blur(16px) saturate(1.5)!important;' +
    '-webkit-backdrop-filter:blur(16px) saturate(1.5)!important}' +
    L + PG + ' .scorp-profile-sticky.is-scrolled{' +
    'background:rgba(255,255,255,.78)!important;' +
    'backdrop-filter:blur(16px) saturate(1.5)!important;' +
    '-webkit-backdrop-filter:blur(16px) saturate(1.5)!important}' +

    /* ===== FOTO + ACOES: UMA FILEIRA, UM DE CADA ===== */
    H + PG + ' .x-profile-top-bar{display:flex!important;' +
    'align-items:flex-end!important;' +
    'justify-content:space-between!important;' +
    'gap:var(--ou-space-3)!important;' +
    'padding:0 var(--ou-space-4)!important;' +
    'margin-top:-44px!important;box-sizing:border-box!important}' +
    H + PG + ' .x-m4a-profile-avatar-btn{flex:0 0 88px!important;' +
    'width:88px!important;height:88px!important;padding:0!important;' +
    'border-radius:50%!important}' +
    H + PG + ' .x-profile-avatar-lg{width:88px!important;' +
    'height:88px!important;border-radius:50%!important;' +
    'object-fit:cover!important;display:block!important;' +
    'border:4px solid var(--ou-bg)!important;' +
    'background:var(--ou-surface)!important;' +
    'box-sizing:border-box!important}' +
    H + PG + ' .x-m4a-profile-actions{display:flex!important;' +
    'align-items:center!important;gap:var(--ou-space-2)!important;' +
    'padding-bottom:4px!important;flex:0 1 auto!important;' +
    'min-width:0!important}' +
    /* circulos .../estrela/mensagem/sino: superficie do tema,
       texto do tema, borda do tema (visiveis nos 3 temas) */
    H + PG + ' .x-m4a-profile-actions .x-icon-btn{' +
    'width:40px!important;height:40px!important;' +
    'min-width:40px!important;min-height:40px!important;' +
    'border-radius:50%!important;padding:0!important;' +
    'display:inline-flex!important;align-items:center!important;' +
    'justify-content:center!important;' +
    'background:color-mix(in srgb,var(--ou-chip) 45%,transparent)!important;' +
    'color:var(--ou-text)!important;border:none!important;' +
    'backdrop-filter:blur(9px) saturate(1.3)!important;' +
    '-webkit-backdrop-filter:blur(9px) saturate(1.3)!important;' +
    'transition:transform var(--ou-motion),' +
    'background var(--ou-motion)!important}' +
    H + PG + ' .x-m4a-profile-actions .x-icon-btn:active{' +
    'transform:scale(.94)!important}' +
    H + PG + ' .x-m4a-profile-actions .x-icon-btn svg{' +
    'width:20px!important;height:20px!important}' +
    /* sino ligado: azul, um estado so */
    H + PG + ' .fn-profile-bell[aria-pressed="true"]{' +
    'color:var(--ou-primary)!important;' +
    'border-color:var(--ou-primary)!important}' +
    /* Editar perfil: secundario cinza leve (fatia 1) */
    H + PG + ' .x-m4a-profile-actions .x-btn{' +
    'min-height:40px!important;border-radius:var(--ou-radius-pill)!important;' +
    'padding:0 var(--ou-space-4)!important;' +
    'font-size:var(--ou-text-md)!important;font-weight:700!important;' +
    'white-space:nowrap!important}' +
    H + PG + ' .x-m4a-profile-actions .x-btn:not(.x-btn-primary){' +
    'background:var(--ou-secondary)!important;' +
    'color:var(--ou-secondary-text)!important;border:none!important}' +

    /* ===== DETALHES: NOME/@/CHIP/BIO/TORCEDOR/META/STATS =====
       Coluna flex com ordem fixa: chip do time sempre depois
       do @, torcedor depois da bio, nada troca de lugar. */
    H + PG + ' .x-profile-details{display:flex!important;' +
    'flex-direction:column!important;align-items:flex-start!important;' +
    'padding:var(--ou-space-3) var(--ou-space-4) 0!important;' +
    'box-sizing:border-box!important;color:var(--ou-text)!important;' +
    'min-width:0!important}' +
    H + PG + ' .x-m4a-profile-name-row{order:1!important;' +
    'display:flex!important;align-items:center!important;' +
    'gap:6px!important;max-width:100%!important;min-width:0!important}' +
    H + PG + ' .scorp-profile-name-trigger{' +
    'min-width:0!important;padding:0!important;background:none!important;' +
    'border:none!important;color:inherit!important;text-align:left!important}' +
    H + PG + ' .x-m4a-profile-name{font-size:24px!important;' +
    'font-weight:800!important;line-height:1.2!important;' +
    'color:var(--ou-text)!important;white-space:nowrap!important;' +
    'overflow:hidden!important;text-overflow:ellipsis!important;' +
    'margin:0!important}' +
    /* selo unico: tamanho fixo, nao empurra o nome */
    H + PG + ' .x-m4a-profile-name-row svg{' +
    'width:19px!important;height:19px!important;flex:0 0 19px!important}' +
    H + PG + ' .x-m4a-profile-handle{order:2!important;' +
    'font-size:var(--ou-text-md)!important;line-height:1.35!important;' +
    'color:var(--ou-muted)!important;margin-top:1px!important;' +
    'max-width:100%!important;white-space:nowrap!important;' +
    'overflow:hidden!important;text-overflow:ellipsis!important;' +
    'opacity:1!important}' +
    /* chip Time Scorp: so time (dono0028), dourado legivel */
    H + PG + ' .d132-team-chip{order:3!important;' +
    'display:inline-flex!important;align-items:center!important;' +
    'gap:6px!important;min-height:32px!important;' +
    'margin-top:var(--ou-space-2)!important;' +
    'padding:4px 12px 4px 8px!important;' +
    'border-radius:var(--ou-radius-pill)!important;' +
    'background:rgba(226,183,25,.16)!important;' +
    'border:none!important;' +
    'color:#e2b719!important;font-size:13.5px!important;' +
    'font-weight:700!important;cursor:pointer!important;' +
    'transition:transform var(--ou-motion)!important}' +
    L + PG + ' .d132-team-chip{color:#8a6508!important;' +
    'background:rgba(226,183,25,.20)!important}' +
    H + PG + ' .d132-team-chip:active{transform:scale(.97)!important}' +
    H + PG + ' .d132-team-chip svg{width:15px!important;' +
    'height:15px!important;flex:0 0 15px!important}' +
    H + PG + ' .x-m4a-profile-bio{order:4!important;' +
    'font-size:var(--ou-text-md)!important;line-height:1.45!important;' +
    'color:var(--ou-text)!important;margin-top:var(--ou-space-3)!important;' +
    'white-space:pre-wrap!important;overflow-wrap:anywhere!important;' +
    'max-width:100%!important}' +
    /* torcedor: so no perfil, chip do tema */
    H + PG + ' .d432-fan{order:5!important;' +
    'display:inline-flex!important;align-items:center!important;' +
    'gap:6px!important;min-height:32px!important;' +
    'margin-top:var(--ou-space-3)!important;' +
    'padding:4px 12px!important;' +
    'border-radius:var(--ou-radius-pill)!important;' +
    'background:color-mix(in srgb,var(--ou-chip) 55%,transparent)!important;' +
    'color:var(--ou-text)!important;border:none!important;' +
    'font-size:13.5px!important;font-weight:700!important;' +
    'max-width:100%!important;white-space:nowrap!important;' +
    'overflow:hidden!important;text-overflow:ellipsis!important;' +
    'transition:transform var(--ou-motion)!important}' +
    H + PG + ' .d432-fan:active{transform:scale(.97)!important}' +
    H + PG + ' .x-profile-meta-row{order:6!important;' +
    'display:flex!important;flex-wrap:wrap!important;' +
    'gap:4px var(--ou-space-4)!important;' +
    'margin-top:var(--ou-space-3)!important;' +
    'font-size:13.5px!important;line-height:1.4!important;' +
    'color:var(--ou-muted)!important;max-width:100%!important}' +
    H + PG + ' .x-profile-meta-row svg{width:16px!important;' +
    'height:16px!important;flex:0 0 16px!important}' +
    H + PG + ' .x-profile-meta-row a{color:var(--ou-primary)!important;' +
    'text-decoration:none!important;overflow-wrap:anywhere!important}' +
    /* estatisticas: numero forte tabular + rotulo muted */
    H + PG + ' .x-profile-stats{order:7!important;' +
    'display:flex!important;gap:var(--ou-space-5)!important;' +
    'flex-wrap:wrap!important;margin:var(--ou-space-3) 0 0!important}' +
    H + PG + ' .x-profile-stat-btn{display:flex!important;' +
    'flex-direction:column!important;align-items:flex-start!important;' +
    'gap:0!important;background:none!important;border:none!important;' +
    'padding:0!important;cursor:pointer!important;' +
    'font-size:13px!important;line-height:1.35!important;' +
    'color:var(--ou-muted)!important;opacity:1!important;' +
    'min-height:44px!important;justify-content:center!important}' +
    H + PG + ' .x-profile-stat-btn strong{' +
    'font-size:17px!important;font-weight:800!important;' +
    'line-height:1.25!important;color:var(--ou-text)!important;' +
    'font-variant-numeric:tabular-nums!important}' +

    /* ===== VISITANTE: MENSAGEM / SEGUIR GRANDES ===== */
    H + PG + ' .fn-profile-cta{display:flex!important;' +
    'gap:var(--ou-space-3)!important;width:auto!important;' +
    'max-width:calc(100% - 32px)!important;padding:0!important;' +
    'margin:var(--ou-space-4) var(--ou-space-4) 0!important;' +
    'box-sizing:border-box!important}' +
    H + PG + ' .fn-profile-cta button{flex:1 1 0!important;' +
    'min-width:0!important;min-height:44px!important;' +
    'border-radius:var(--ou-radius-pill)!important;' +
    'font-size:var(--ou-text-md)!important;font-weight:700!important;' +
    'white-space:nowrap!important;overflow:hidden!important;' +
    'text-overflow:ellipsis!important;' +
    'transition:transform var(--ou-motion),' +
    'background var(--ou-motion)!important}' +
    H + PG + ' .fn-profile-cta button:active{' +
    'transform:scale(.98)!important}' +
    H + PG + ' .fn-profile-cta .fn-cta-msg{' +
    'background:color-mix(in srgb,var(--ou-chip) 55%,transparent)!important;' +
    'color:var(--ou-text)!important;border:none!important}' +
    H + PG + ' .fn-profile-cta .fn-cta-follow{' +
    'background:var(--ou-secondary)!important;' +
    'color:var(--ou-secondary-text)!important;border:none!important}' +
    /* ja seguindo: chip do tema, sem competir com Mensagem */
    H + PG + ' .fn-profile-cta .fn-cta-follow-btn:not(.fn-cta-follow){' +
    'background:color-mix(in srgb,var(--ou-chip) 55%,transparent)!important;' +
    'color:var(--ou-text)!important;border:none!important}' +

    /* ===== CATEGORIAS EM ICONES =====
       Grade+setinha Posts, balao Artigos, cadeado Amigos
       proximos, repost Respostas, marcador Destaques,
       coracao Curtidas (dono0028). Ativa clara: icone no
       texto do tema + indicador azul; inativa muted. */
    H + PG + ' .x-m4a-profile-tabs{display:flex!important;' +
    'flex-wrap:nowrap!important;justify-content:space-around!important;' +
    'overflow-x:auto!important;overflow-y:hidden!important;' +
    'max-width:100%!important;box-sizing:border-box!important;' +
    'gap:0!important;padding:0 var(--ou-space-2)!important;' +
    'margin-top:var(--ou-space-3)!important;' +
    'scrollbar-width:none!important;' +
    'border-bottom:none!important;' +
    'background:transparent!important}' +
    H + PG + ' .x-m4a-profile-tabs::-webkit-scrollbar{' +
    'display:none!important}' +
    H + PG + ' .x-m4a-profile-tabs .x-tab{' +
    'flex:1 1 0!important;min-width:48px!important;' +
    'min-height:52px!important;padding:10px 4px 8px!important;' +
    'display:inline-flex!important;align-items:center!important;' +
    'justify-content:center!important;gap:2px!important;' +
    'background:none!important;border:none!important;' +
    'border-radius:0!important;position:relative!important;' +
    'color:var(--ou-muted)!important;opacity:1!important;' +
    'font-size:0!important;cursor:pointer!important;' +
    'transition:color var(--ou-motion)!important}' +
    H + PG + ' .x-m4a-profile-tabs .x-tab svg{' +
    'width:24px!important;height:24px!important;display:block!important;' +
    'transition:transform var(--ou-motion)!important}' +
    H + PG + ' .x-m4a-profile-tabs .x-tab:active svg{' +
    'transform:scale(.90)!important}' +
    H + PG + ' .x-m4a-profile-tabs .x-tab.active{' +
    'color:var(--ou-text)!important}' +
    H + PG + ' .x-m4a-profile-tabs .x-tab.active::after{' +
    'content:""!important;position:absolute!important;' +
    'left:50%!important;transform:translateX(-50%)!important;' +
    'bottom:0!important;width:30px!important;height:3px!important;' +
    'border-radius:var(--ou-radius-pill)!important;' +
    'background:var(--ou-primary)!important}' +
    H + PG + ' .x-m4a-profile-tabs .x-tab.d28-hidden-tab{' +
    'display:none!important}' +
    /* menu da grade (Posts/Colab/Respostas/Midia + ordenar):
       folha flutuante da fatia 2 */
    H + '.d28-tab-menu{background:var(--ou-surface)!important;' +
    'color:var(--ou-text)!important;' +
    'border:1px solid var(--ou-border)!important;' +
    'border-radius:var(--ou-radius-lg)!important;' +
    'box-shadow:var(--ou-shadow)!important;padding:6px!important;' +
    'min-width:200px!important;max-width:calc(100vw - 16px)!important;' +
    'box-sizing:border-box!important}' +
    H + '.d28-tab-menu button{display:flex!important;' +
    'align-items:center!important;width:100%!important;' +
    'min-height:48px!important;padding:0 14px!important;' +
    'background:transparent!important;border:none!important;' +
    'color:inherit!important;text-align:left!important;' +
    'font-size:var(--ou-text-md)!important;font-weight:600!important;' +
    'border-radius:var(--ou-radius-md)!important;cursor:pointer!important}' +
    H + '.d28-tab-menu button:hover{' +
    'background:var(--ou-ghost-hover)!important}' +

    /* posts do perfil: card da fatia 3, sem linha dupla no topo */
    H + PG + ' .scorp-swipe-panel article.x-post-card:first-child{' +
    'border-top:none!important}' +

    /* ===== EDITAR PERFIL: EXEMPLO + COMANDOS =====
       Exemplo no topo (sobe e encolhe ao tocar num comando,
       dono0310), comandos embaixo, Salvar volta ao perfil. */
    H + '.scorp-edit-profile-page{background:var(--ou-bg)!important;' +
    'color:var(--ou-text)!important}' +
    H + '.d31-edit{padding:0 var(--ou-space-4) ' +
    'calc(var(--ou-space-4) + env(safe-area-inset-bottom))!important;' +
    'box-sizing:border-box!important;max-width:680px!important;' +
    'margin:0 auto!important;width:100%!important}' +
    H + '.d31-example{background:var(--ou-surface)!important;' +
    'border:1px solid var(--ou-border)!important;' +
    'border-radius:var(--ou-radius-lg)!important;' +
    'overflow:hidden!important;box-shadow:var(--ou-shadow-sm)!important}' +
    H + '.d31-ex-cover{height:92px!important;' +
    'background-color:var(--ou-chip)!important;' +
    'background-size:cover!important;background-position:center!important;' +
    '-webkit-mask-image:linear-gradient(180deg,#000 55%,' +
    'rgba(0,0,0,.55) 82%,transparent 100%)!important;' +
    'mask-image:linear-gradient(180deg,#000 55%,' +
    'rgba(0,0,0,.55) 82%,transparent 100%)!important}' +
    H + '.d31-edit.editing .d31-ex-cover{height:46px!important}' +
    H + '.d31-ex-body{padding:0 var(--ou-space-4) ' +
    'var(--ou-space-4)!important}' +
    H + '.d31-ex-ava{width:72px!important;height:72px!important;' +
    'border-radius:50%!important;object-fit:cover!important;' +
    'margin-top:-36px!important;position:relative!important;' +
    'border:4px solid var(--ou-surface)!important;' +
    'background:var(--ou-chip)!important;box-sizing:border-box!important}' +
    H + '.d31-edit.editing .d31-ex-ava{width:50px!important;' +
    'height:50px!important;margin-top:-25px!important}' +
    H + '.d31-ex-name{font-size:20px!important;font-weight:800!important;' +
    'line-height:1.25!important;color:var(--ou-text)!important;' +
    'margin-top:var(--ou-space-2)!important;' +
    'white-space:nowrap!important;overflow:hidden!important;' +
    'text-overflow:ellipsis!important}' +
    H + '.d31-ex-handle{font-size:var(--ou-text-md)!important;' +
    'color:var(--ou-muted)!important;opacity:1!important;' +
    'white-space:nowrap!important;overflow:hidden!important;' +
    'text-overflow:ellipsis!important}' +
    H + '.d31-ex-bio{font-size:var(--ou-text-md)!important;' +
    'line-height:1.45!important;color:var(--ou-text)!important;' +
    'margin-top:6px!important;overflow-wrap:anywhere!important}' +
    H + '.d31-ex-meta{font-size:13.5px!important;' +
    'color:var(--ou-muted)!important;opacity:1!important;' +
    'margin-top:var(--ou-space-2)!important}' +
    H + '.d31-ex-meta a{color:var(--ou-primary)!important}' +
    H + '.d31-cmd{display:flex!important;align-items:center!important;' +
    'gap:var(--ou-space-3)!important;width:100%!important;' +
    'min-height:56px!important;padding:10px 2px!important;' +
    'background:none!important;border:none!important;' +
    'border-bottom:1px solid var(--ou-border)!important;' +
    'color:var(--ou-text)!important;text-align:left!important;' +
    'cursor:pointer!important;box-sizing:border-box!important}' +
    H + '.d31-cmd b{flex:0 0 132px!important;' +
    'font-size:var(--ou-text-md)!important;font-weight:600!important;' +
    'line-height:1.3!important}' +
    H + '.d31-cmd span{flex:1 1 auto!important;min-width:0!important;' +
    'font-size:var(--ou-text-md)!important;' +
    'color:var(--ou-muted)!important;opacity:1!important;' +
    'white-space:nowrap!important;overflow:hidden!important;' +
    'text-overflow:ellipsis!important}' +
    H + '.d31-cmd i{font-style:normal!important;' +
    'color:var(--ou-muted)!important;opacity:1!important;' +
    'font-size:18px!important}' +
    /* barra de escrever: superficie do tema, pilula */
    H + '.d31-write{background:var(--ou-surface)!important;' +
    'color:var(--ou-text)!important;' +
    'border:1px solid var(--ou-border)!important;' +
    'border-radius:var(--ou-radius-pill)!important;' +
    'box-shadow:var(--ou-shadow)!important;' +
    'max-width:648px!important;margin:0 auto!important}' +
    H + '.d31-write label{color:var(--ou-muted)!important;' +
    'opacity:1!important;font-size:13px!important;font-weight:600!important}' +
    H + '.d31-write :is(input,textarea){' +
    'background:var(--ou-input)!important;' +
    'color:var(--ou-text)!important;border:none!important;' +
    'border-radius:var(--ou-radius-pill)!important;' +
    'font-size:16px!important;outline:none!important}' +
    H + '.d31-write :is(input,textarea):focus{' +
    'box-shadow:var(--ou-focus)!important}' +
    H + '.d31-write button{background:var(--ou-primary)!important;' +
    'color:#fff!important;border:none!important;' +
    'border-radius:var(--ou-radius-pill)!important;' +
    'min-height:44px!important;padding:0 18px!important;' +
    'font-weight:700!important;cursor:pointer!important}' +

    /* foco visivel + reduced motion (AI.md acessibilidade) */
    H + PG + ' :is(button,a):focus-visible,' +
    H + '.d28-tab-menu button:focus-visible,' +
    H + '.d31-cmd:focus-visible{outline:none!important;' +
    'box-shadow:var(--ou-focus)!important}' +
    '@media (prefers-reduced-motion:reduce){' +
    H + PG + ' :is(button,.x-tab svg,.d132-team-chip,.d432-fan),' +
    H + '.d31-example,' + H + '.d31-ex-cover,' +
    H + '.d31-ex-ava{transition:none!important}' +
    H + PG + ' button:active{transform:none!important}}';
  document.head.appendChild(css);
})();
