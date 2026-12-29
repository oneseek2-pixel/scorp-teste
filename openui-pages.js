/* Remodelacao OpenUI fatia 6 (27/12 noite): CONFIGURACOES /
   PREMIUM / CARTEIRA (+ Empresas/Ads/Creator) como PAGINAS.
   Referencia consultada de verdade: github.com/21ar/open-ui
   (AI.md inteiro relido nesta fatia + browse/tags e o mapa
   guides/library/browse; repo publico, SEM licenca declarada
   — nada copiado de tela, asset, marca, texto ou codigo;
   padroes recriados com identidade Scorp, tokens --ou-* da
   fatia 1 e padrao de folhas da fatia 2). Ledger fatias 1-5
   lido. O que inspirou o que:
   - AI.md Estado/Layout: ancora persistente = voltar + titulo
     no mesmo lugar em lista/subpagina/Premium/Carteira;
     limites iguais nos extremos (390/414/PC), rotulo longo
     inteiro sem empurrar seta/valor, voltar sempre p/ lista.
   - AI.md Visual/Acessibilidade: hierarquia nos tokens do
     projeto (titulo forte, subtitulo muted, valor tabular),
     contraste real nos 3 temas, foco visivel, alvo 44,
     reduced-motion sem deslocamento, press curto que assenta.
   - AI.md Resiliencia: tema troca na hora e persiste, busca
     filtra sem quebrar a lista, Sacar responde honesto sem
     Pix real, codigo Premium so no servidor, fila gratis.
   Regras do dono mantidas: paginas (nunca modal), busca
   pilula, cartao do perfil com nome inteiro, Personalizar
   linha propria, secoes cartao raio 16 com icone 32 e
   titulo/subtitulo inteiros + seta, SEM divisoria em
   Configuracoes, Exibicao Cinza escuro/Preto/Branco com
   ativa azul, Premium minimalista sem ilustracao/exemplos
   no topo e selo azul, Carteira/Creator so em R$ (0,54 por
   publicacao, sem dolar), Sacar sempre visivel, Empresas/
   Ads so no site sem ilustracao no topo.
   Camada final apos openui-dm: CSS majoritario + guardiao
   leve do seletor de tema (ordem/ativa), nunca remove() em
   no do React. */
(function () {
  'use strict';
  if (window.__OPENUI_PAGES__) return;
  window.__OPENUI_PAGES__ = true;
  var N = ':not(#_):not(#_):not(#_):not(#_):not(#_):not(#_)' +
    ':not(#_):not(#_):not(#_):not(#_):not(#_):not(#_)';
  var H = 'html' + N + ' ';
  var D = 'html[data-theme="dim"]' + N + ' ';
  var P = 'html[data-theme="lights-out"]' + N + ' ';
  var L = 'html[data-theme="light"]' + N + ' ';
  /* cartao da pagina: elevado do tema (Branco precisa de um
     tom p/ o cartao existir sobre o fundo branco) */
  var CARD = 'var(--ou-card)';
  var SET = '.delta-settings-root';
  var PG = '#scorp-funcoes-page';

  var css = document.createElement('style');
  css.id = 'openui-pages';
  css.textContent =
    'html[data-theme="dim"]{--ou-card:#2f333a}' +
    'html[data-theme="lights-out"]{--ou-card:#141518}' +
    'html[data-theme="light"]{--ou-card:#f7f9fa}' +

    /* ===== CONFIGURACOES: pagina, nao modal ===== */
    H + SET + '{background:var(--ou-bg)!important;' +
    'color:var(--ou-text)!important;max-width:680px!important;' +
    'margin:0 auto!important;width:100%!important;' +
    'box-sizing:border-box!important;padding:0 0 96px!important}' +
    H + SET + ' .delta-set-header{position:sticky!important;' +
    'top:0!important;z-index:20!important;' +
    'background:var(--ou-bg)!important;border:none!important;' +
    'box-shadow:none!important;padding:6px 0 4px!important}' +
    H + SET + ' .delta-set-header-row{display:flex!important;' +
    'align-items:center!important;gap:10px!important;' +
    'min-height:52px!important;padding:0 16px!important;' +
    'box-sizing:border-box!important}' +
    H + SET + ' .delta-set-header .x-icon-btn{width:44px!important;' +
    'height:44px!important;flex:0 0 44px!important;' +
    'border-radius:var(--ou-radius-pill)!important;' +
    'color:var(--ou-text)!important;background:transparent!important;' +
    'display:inline-flex!important;align-items:center!important;' +
    'justify-content:center!important}' +
    H + SET + ' .delta-set-header .x-icon-btn:hover{' +
    'background:var(--ou-ghost-hover)!important}' +
    H + SET + ' .delta-set-header-text h1,' +
    H + SET + ' .delta-set-header h1{font-size:20px!important;' +
    'font-weight:800!important;line-height:1.2!important;' +
    'color:var(--ou-text)!important;margin:0!important;' +
    'white-space:normal!important;overflow:visible!important}' +
    H + SET + ' .delta-set-header-text :is(span,small,p){' +
    'color:var(--ou-muted)!important;font-size:13px!important;' +
    'line-height:1.35!important}' +
    /* busca pilula */
    H + SET + ' .delta-set-search-wrap{margin:8px 16px 4px!important;' +
    'min-height:48px!important;border-radius:var(--ou-radius-pill)!important;' +
    'background:var(--ou-input)!important;border:none!important;' +
    'display:flex!important;align-items:center!important;' +
    'gap:10px!important;padding:0 16px!important;' +
    'box-sizing:border-box!important}' +
    H + SET + ' .delta-set-search-wrap:focus-within{' +
    'box-shadow:var(--ou-focus)!important}' +
    H + SET + ' .delta-set-search-wrap input{flex:1 1 auto!important;' +
    'min-width:0!important;background:transparent!important;' +
    'background-color:transparent!important;border:none!important;' +
    'box-shadow:none!important;color:var(--ou-text)!important;' +
    'font-size:16px!important;min-height:48px!important;' +
    'padding:0!important}' +
    H + SET + ' .delta-set-search-wrap input::placeholder{' +
    'color:var(--ou-muted)!important;opacity:1!important}' +
    H + SET + ' .delta-set-search-ico{color:var(--ou-muted)!important;' +
    'flex:0 0 auto!important;display:inline-flex!important}' +
    /* cartao do perfil: nome inteiro, sem corte */
    H + SET + ' .delta-set-profile-card{margin:12px 16px 8px!important;' +
    'width:auto!important;background:' + CARD + '!important;' +
    'background-color:' + CARD + '!important;' +
    'border:none!important;border-radius:var(--ou-radius-lg)!important;' +
    'padding:16px!important;min-height:76px!important;' +
    'box-shadow:none!important;color:var(--ou-text)!important;' +
    'text-align:left!important;cursor:pointer!important;' +
    'transition:background var(--ou-motion),transform var(--ou-motion)!important}' +
    H + SET + ' .delta-set-profile-card:active{transform:scale(.99)!important}' +
    H + SET + ' .delta-set-avatar{width:52px!important;height:52px!important;' +
    'flex:0 0 52px!important;border-radius:50%!important;' +
    'object-fit:cover!important}' +
    H + SET + ' .delta-set-profile-info strong{font-size:17px!important;' +
    'font-weight:700!important;color:var(--ou-text)!important;' +
    'white-space:normal!important;overflow:visible!important;' +
    'text-overflow:clip!important;overflow-wrap:anywhere!important}' +
    H + SET + ' .delta-set-profile-info span{font-size:13px!important;' +
    'color:var(--ou-muted)!important;white-space:normal!important;' +
    'overflow:visible!important;overflow-wrap:anywhere!important}' +
    H + SET + ' .delta-set-profile-card .delta-set-chevron,' +
    H + SET + ' .delta-set-profile-card>svg{color:var(--ou-muted)!important;' +
    'flex:0 0 auto!important;align-self:center!important}' +
    /* Personalizar: linha propria, mesmo alinhamento das secoes */
    H + SET + '>#fn-pers-btn{margin:0 16px 16px!important;' +
    'width:auto!important;background:' + CARD + '!important;' +
    'background-color:' + CARD + '!important;border:none!important;' +
    'border-radius:var(--ou-radius-lg)!important;' +
    'padding:14px 16px!important;min-height:68px!important;' +
    'box-shadow:none!important}' +
    /* secoes: cartao raio 16, sem divisoria nenhuma */
    H + SET + ' .sr-set-section{margin:0 16px 16px!important;' +
    'background:' + CARD + '!important;' +
    'background-color:' + CARD + '!important;border:none!important;' +
    'border-radius:var(--ou-radius-lg)!important;' +
    'overflow:hidden!important;padding:0 0 8px!important;' +
    'box-shadow:none!important}' +
    H + SET + ' .sr-set-section .delta-set-group{' +
    'background:transparent!important;background-color:transparent!important;' +
    'border:none!important;box-shadow:none!important}' +
    H + SET + ' .delta-set-section-label{padding:16px 16px 6px!important;' +
    'margin:0!important;font-size:12px!important;font-weight:800!important;' +
    'letter-spacing:.06em!important;color:var(--ou-muted)!important}' +
    H + SET + ' :is(.delta-set-divider,.scorp-divider,hr){' +
    'display:none!important}' +
    /* linhas: icone 32, titulo/subtitulo inteiros, seta no lugar */
    H + SET + ' .delta-set-row{background:transparent!important;' +
    'background-color:transparent!important;border:none!important;' +
    'border-bottom:none!important;box-shadow:none!important;' +
    'color:var(--ou-text)!important;cursor:pointer!important;' +
    'transition:background var(--ou-motion)!important}' +
    H + SET + ' .delta-set-row:hover{' +
    'background:var(--ou-ghost-hover)!important}' +
    H + SET + ' .delta-set-row:active{' +
    'background:var(--ou-ghost-hover)!important}' +
    H + SET + ' .delta-set-row-icon{background:var(--ou-chip)!important;' +
    'border-radius:10px!important;color:var(--ou-text)!important}' +
    H + SET + ' .delta-set-row-icon svg{width:20px!important;' +
    'height:20px!important}' +
    H + SET + ' .delta-set-row-title{font-size:15px!important;' +
    'font-weight:650!important;color:var(--ou-text)!important;' +
    'overflow-wrap:anywhere!important}' +
    H + SET + ' .delta-set-row-sub{font-size:13px!important;' +
    'color:var(--ou-muted)!important;overflow-wrap:anywhere!important}' +
    H + SET + ' .delta-set-row.danger .delta-set-row-title,' +
    H + SET + ' .delta-set-row.danger{color:var(--ou-danger)!important}' +
    H + SET + ' .delta-set-chevron{color:var(--ou-muted)!important;' +
    'flex:0 0 auto!important;align-self:center!important}' +
    H + SET + ' .delta-set-row-pill{background:var(--ou-chip)!important;' +
    'color:var(--ou-muted)!important;border:none!important;' +
    'border-radius:var(--ou-radius-pill)!important;' +
    'min-height:28px!important;padding:4px 10px!important;' +
    'font-size:13px!important;font-weight:600!important;' +
    'display:inline-flex!important;align-items:center!important}' +
    /* linha com interruptor: a linha NUNCA vira a cor do trilho
       (bug da prova: fileira inteira azul/cinza) */
    H + SET + ' .delta-set-row:has(.x-switch){' +
    'background:transparent!important;background-color:transparent!important}' +
    H + SET + ' .delta-set-row:has(.x-switch):hover{' +
    'background:var(--ou-ghost-hover)!important}' +
    H + SET + ' .x-switch{flex:0 0 auto!important;align-self:center!important;' +
    'background:var(--ou-track)!important;border:none!important;' +
    'box-shadow:none!important}' +
    H + SET + ' .x-switch.on{background:var(--ou-primary)!important}' +
    H + SET + ' .x-switch::after{background:#fff!important}' +
    H + SET + ' .x-switch.on::after{background:#fff!important}' +
    /* subpaginas: cartoes e campos no mesmo desenho */
    H + SET + ' .delta-set-stack{display:flex!important;' +
    'flex-direction:column!important;gap:16px!important;' +
    'padding:12px 16px 8px!important;box-sizing:border-box!important}' +
    H + SET + ' .delta-set-card{margin:0!important;' +
    'background:' + CARD + '!important;' +
    'background-color:' + CARD + '!important;border:none!important;' +
    'border-radius:var(--ou-radius-lg)!important;' +
    'padding:16px!important;box-shadow:none!important;' +
    'color:var(--ou-text)!important}' +
    H + SET + ' .delta-set-stack .sr-set-section{margin:0 0 16px!important}' +
    H + SET + ' .delta-set-card .delta-set-row{margin:0 -16px!important;' +
    'width:calc(100% + 32px)!important}' +
    H + SET + ' .delta-set-card-title{font-size:16px!important;' +
    'font-weight:700!important;color:var(--ou-text)!important;' +
    'margin:0 0 6px!important;line-height:1.3!important}' +
    H + SET + ' .delta-set-eyebrow{font-size:12px!important;' +
    'font-weight:800!important;letter-spacing:.06em!important;' +
    'color:var(--ou-muted)!important}' +
    H + SET + ' .delta-set-field{display:flex!important;' +
    'flex-direction:column!important;gap:6px!important;' +
    'margin:0 0 12px!important;font-size:14px!important;' +
    'font-weight:600!important;color:var(--ou-text)!important}' +
    H + SET + ' :is(.delta-set-field input,.delta-select,' +
    '.delta-inline-form input,.sr-handle-wrap){min-height:48px!important;' +
    'background:var(--ou-input)!important;' +
    'background-color:var(--ou-input)!important;border:none!important;' +
    'border-radius:var(--ou-radius-md)!important;' +
    'color:var(--ou-text)!important;font-size:16px!important;' +
    'padding:0 14px!important;box-sizing:border-box!important;' +
    'width:100%!important;box-shadow:none!important}' +
    H + SET + ' .sr-handle-wrap{display:flex!important;' +
    'align-items:center!important;gap:2px!important}' +
    H + SET + ' .sr-handle-input{background:transparent!important;' +
    'background-color:transparent!important;border:none!important;' +
    'box-shadow:none!important;color:var(--ou-text)!important;' +
    'font-size:16px!important;min-height:48px!important;flex:1!important;' +
    'min-width:0!important;padding:0!important}' +
    H + SET + ' :is(.delta-set-field input,.delta-select):focus,' +
    H + SET + ' .sr-handle-wrap:focus-within{' +
    'box-shadow:var(--ou-focus)!important;outline:none!important}' +
    H + SET + ' :is(.delta-btn-solid,.delta-btn-outline){' +
    'min-height:48px!important;border-radius:var(--ou-radius-pill)!important;' +
    'font-size:15px!important;font-weight:700!important;' +
    'padding:0 20px!important;cursor:pointer!important;' +
    'transition:background var(--ou-motion),transform var(--ou-motion)!important}' +
    H + SET + ' .delta-btn-solid{background:var(--ou-primary)!important;' +
    'background-color:var(--ou-primary)!important;color:var(--ou-on-primary)!important;' +
    '-webkit-text-fill-color:var(--ou-on-primary)!important;border:none!important}' +
    H + SET + ' .delta-btn-outline{background:var(--ou-secondary)!important;' +
    'background-color:var(--ou-secondary)!important;' +
    'color:var(--ou-secondary-text)!important;' +
    '-webkit-text-fill-color:var(--ou-secondary-text)!important;' +
    'border:none!important}' +
    H + SET + ' :is(.delta-btn-solid,.delta-btn-outline):active{' +
    'transform:scale(.98)!important}' +
    H + SET + ' .delta-btn-row{display:flex!important;gap:10px!important;' +
    'flex-wrap:wrap!important}' +
    H + SET + ' .scorp-share-url-bar{display:flex!important;' +
    'align-items:center!important;gap:10px!important;width:100%!important;' +
    'min-height:48px!important;background:var(--ou-input)!important;' +
    'border:none!important;border-radius:var(--ou-radius-md)!important;' +
    'padding:6px 6px 6px 14px!important;box-sizing:border-box!important;' +
    'color:var(--ou-text)!important;cursor:pointer!important}' +
    H + SET + ' .scorp-share-url-text{flex:1 1 auto!important;' +
    'min-width:0!important;overflow:hidden!important;' +
    'text-overflow:ellipsis!important;white-space:nowrap!important;' +
    'font-size:14px!important;text-align:left!important}' +
    H + SET + ' .scorp-share-url-cta{background:var(--ou-primary)!important;' +
    'color:var(--ou-on-primary)!important;border-radius:var(--ou-radius-pill)!important;' +
    'min-height:36px!important;padding:0 14px!important;' +
    'display:inline-flex!important;align-items:center!important;' +
    'font-weight:700!important;font-size:14px!important}' +
    /* escolhas (privacidade etc.): chip repouso, ativa azul */
    H + SET + ' .sr-choice-group{display:flex!important;gap:8px!important;' +
    'flex-wrap:wrap!important}' +
    H + SET + ' .sr-choice-btn{min-height:40px!important;' +
    'padding:0 16px!important;border:none!important;' +
    'border-radius:var(--ou-radius-pill)!important;' +
    'background:var(--ou-chip)!important;color:var(--ou-text)!important;' +
    '-webkit-text-fill-color:var(--ou-text)!important;' +
    'font-size:14px!important;font-weight:600!important;cursor:pointer!important}' +
    H + SET + ' .sr-choice-btn.active{background:var(--ou-primary)!important;' +
    'background-color:var(--ou-primary)!important;color:var(--ou-on-primary)!important;' +
    '-webkit-text-fill-color:var(--ou-on-primary)!important}' +
    /* Exibicao: seletor de tema 3 opcoes iguais, ativa azul */
    H + SET + ' .scorp-theme-row{display:flex!important;' +
    'flex-direction:column!important;gap:12px!important}' +
    H + SET + ' .scorp-theme-copy{display:flex!important;' +
    'flex-direction:column!important;gap:2px!important;' +
    'margin:0!important;padding:0!important;align-items:flex-start!important;' +
    'text-align:left!important;width:100%!important}' +
    H + SET + ' .scorp-theme-seg-btn svg{width:14px!important;' +
    'height:14px!important;flex:0 0 14px!important}' +
    /* Cinza escuro e o rotulo longo: ganha mais largura */
    H + SET + ' .scorp-theme-seg-btn:nth-child(2){flex:1.4 1 0!important}' +
    H + SET + ' .scorp-theme-copy .delta-set-card-title{' +
    'margin:0!important;padding:0!important}' +
    H + SET + ' .scorp-theme-seg{display:flex!important;gap:4px!important;' +
    'background:var(--ou-chip)!important;border:none!important;' +
    'border-radius:var(--ou-radius-pill)!important;padding:4px!important;' +
    'box-sizing:border-box!important;width:100%!important}' +
    H + SET + ' .scorp-theme-seg-btn{flex:1 1 0!important;' +
    'min-width:0!important;min-height:44px!important;' +
    'border:none!important;border-radius:var(--ou-radius-pill)!important;' +
    'background:transparent!important;color:var(--ou-text)!important;' +
    '-webkit-text-fill-color:var(--ou-text)!important;' +
    'font-size:12.5px!important;font-weight:600!important;' +
    'display:inline-flex!important;align-items:center!important;' +
    'justify-content:center!important;gap:3px!important;' +
    'padding:0 4px!important;cursor:pointer!important;overflow:hidden!important;' +
    'white-space:nowrap!important;' +
    'transition:background var(--ou-motion),color var(--ou-motion)!important}' +
    H + SET + ' .scorp-theme-seg-btn.active{' +
    'background:var(--ou-primary)!important;' +
    'background-color:var(--ou-primary)!important;color:var(--ou-on-primary)!important;' +
    '-webkit-text-fill-color:var(--ou-on-primary)!important}' +
    H + SET + ' .scorp-theme-seg-btn.active :is(span,svg){' +
    'color:#fff!important;-webkit-text-fill-color:var(--ou-on-primary)!important}' +
    H + SET + ' .sr-font-preview{background:var(--ou-input)!important;' +
    'border:none!important;border-radius:var(--ou-radius-md)!important;' +
    'padding:14px!important;color:var(--ou-text)!important;' +
    'line-height:1.45!important}' +
    H + SET + ' .delta-range{accent-color:var(--ou-primary)!important;' +
    'flex:1 1 auto!important;min-width:0!important}' +
    /* selos (Verificacao): cartao alinhado, selo na cor certa */
    H + SET + ' .delta-badge-card-top{display:flex!important;' +
    'align-items:center!important;gap:10px!important}' +
    H + SET + ' .delta-badge-card-desc{color:var(--ou-muted)!important;' +
    'font-size:14px!important;line-height:1.5!important}' +
    H + SET + ' .delta-badge-preview{display:flex!important;' +
    'align-items:center!important;gap:12px!important}' +
    /* Personalizar aberto: painel cartao, voltar claro */
    H + SET + ' #fn-pers-panel{margin:0 16px 16px!important}' +
    H + SET + ' .fn-pers{background:' + CARD + '!important;' +
    'background-color:' + CARD + '!important;' +
    'border-radius:var(--ou-radius-lg)!important;' +
    'padding:16px!important;margin:0!important}' +
    H + SET + ' #fn-pers-back{min-height:44px!important;' +
    'padding:0 4px!important;font-size:16px!important;' +
    'font-weight:700!important;color:var(--ou-text)!important;' +
    'background:transparent!important;border:none!important;' +
    'cursor:pointer!important}' +
    H + SET + ' .fn-pers h3{font-size:16px!important;' +
    'font-weight:700!important;color:var(--ou-text)!important}' +
    H + SET + ' .fn-pers p{font-size:14px!important;' +
    'color:var(--ou-muted)!important;opacity:1!important}' +
    H + SET + ' .fn-pers-swatch{width:44px!important;height:44px!important;' +
    'flex:0 0 44px!important}' +
    H + SET + ' .fn-pers-opt{min-height:44px!important}' +
    H + SET + ' :is(button,a,input,select):focus-visible{' +
    'outline:none!important;box-shadow:var(--ou-focus)!important}' +

    /* ===== PAGINAS funcoes: Premium/Carteira/Empresas/Ads ===== */
    H + PG + '{background:var(--ou-bg)!important;' +
    'background-color:var(--ou-bg)!important;color:var(--ou-text)!important}' +
    H + PG + ' .scorp-subpage{max-width:680px!important;' +
    'margin:0 auto!important;width:100%!important}' +
    H + PG + ' .scorp-subpage-header{position:sticky!important;' +
    'top:0!important;z-index:20!important;border:none!important;' +
    'box-shadow:none!important}' +
    D + PG + ' .scorp-subpage-header{background:rgba(38,41,47,.82)!important;' +
    'backdrop-filter:blur(16px) saturate(1.4)!important;' +
    '-webkit-backdrop-filter:blur(16px) saturate(1.4)!important}' +
    P + PG + ' .scorp-subpage-header{background:rgba(0,0,0,.82)!important;' +
    'backdrop-filter:blur(16px) saturate(1.4)!important;' +
    '-webkit-backdrop-filter:blur(16px) saturate(1.4)!important}' +
    L + PG + ' .scorp-subpage-header{background:rgba(255,255,255,.86)!important;' +
    'backdrop-filter:blur(16px) saturate(1.4)!important;' +
    '-webkit-backdrop-filter:blur(16px) saturate(1.4)!important}' +
    H + PG + ' .x-header-bar{display:flex!important;' +
    'align-items:center!important;gap:8px!important;' +
    'min-height:56px!important;padding:6px 16px!important;' +
    'box-sizing:border-box!important}' +
    H + PG + ' #fn-back{width:44px!important;height:44px!important;' +
    'flex:0 0 44px!important;border-radius:var(--ou-radius-pill)!important;' +
    'color:var(--ou-text)!important;background:transparent!important;' +
    'border:none!important;cursor:pointer!important}' +
    H + PG + ' #fn-back:hover{background:var(--ou-ghost-hover)!important}' +
    H + PG + ' .x-header-title{font-size:17px!important;' +
    'font-weight:800!important;color:var(--ou-text)!important;' +
    'line-height:1.25!important;min-width:0!important}' +
    H + PG + ' .scorp-subpage-body{padding:0 16px 96px!important;' +
    'box-sizing:border-box!important}' +
    /* Empresas/Premium */
    H + PG + ' .fn-emp{display:flex!important;flex-direction:column!important;' +
    'gap:24px!important;padding:20px 0 0!important}' +
    H + PG + ' .fn-emp h2{font-size:24px!important;font-weight:800!important;' +
    'line-height:1.22!important;color:var(--ou-text)!important;' +
    'margin:0!important;letter-spacing:-.01em!important}' +
    H + PG + ' .fn-emp h2 .fn-emp-dim{color:var(--ou-muted)!important;' +
    'opacity:1!important}' +
    H + PG + ' .fn-emp-lead{font-size:15px!important;line-height:1.55!important;' +
    'color:var(--ou-muted)!important;margin:0!important}' +
    H + PG + ' .fn-emp-status{background:' + CARD + '!important;' +
    'background-color:' + CARD + '!important;border:none!important;' +
    'border-radius:var(--ou-radius-lg)!important;padding:16px!important;' +
    'font-size:15px!important;line-height:1.5!important;' +
    'color:var(--ou-text)!important}' +
    H + PG + ' .fn-emp-toggle{display:inline-flex!important;' +
    'align-self:flex-start!important;gap:4px!important;padding:4px!important;' +
    'background:var(--ou-chip)!important;border:none!important;' +
    'border-radius:var(--ou-radius-pill)!important;max-width:100%!important;' +
    'box-sizing:border-box!important}' +
    H + PG + ' .fn-emp-toggle button{min-height:44px!important;' +
    'padding:0 16px!important;border:none!important;' +
    'border-radius:var(--ou-radius-pill)!important;' +
    'background:transparent!important;color:var(--ou-text)!important;' +
    '-webkit-text-fill-color:var(--ou-text)!important;' +
    'font-size:14px!important;font-weight:600!important;cursor:pointer!important;' +
    'display:inline-flex!important;align-items:center!important;gap:6px!important}' +
    H + PG + ' .fn-emp-toggle button.is-active{' +
    'background:var(--ou-primary)!important;' +
    'background-color:var(--ou-primary)!important;color:var(--ou-on-primary)!important;' +
    '-webkit-text-fill-color:var(--ou-on-primary)!important}' +
    H + PG + ' .fn-emp-save{font-size:11px!important;font-weight:800!important;' +
    'letter-spacing:.04em!important;opacity:.85!important}' +
    H + PG + ' .fn-emp-plans{display:grid!important;' +
    'grid-template-columns:1fr!important;gap:16px!important}' +
    '@media (min-width:768px){' + H + PG +
    ' .fn-emp-plans{grid-template-columns:repeat(auto-fit,minmax(260px,1fr))!important}}' +
    H + PG + ' .fn-emp-card{background:' + CARD + '!important;' +
    'background-color:' + CARD + '!important;border:none!important;' +
    'border-radius:var(--ou-radius-lg)!important;padding:20px!important;' +
    'box-shadow:none!important;display:flex!important;' +
    'flex-direction:column!important;gap:10px!important;' +
    'box-sizing:border-box!important}' +
    H + PG + ' .fn-emp-card-top{display:flex!important;' +
    'align-items:center!important;justify-content:space-between!important;' +
    'gap:10px!important}' +
    H + PG + ' .fn-emp-card h3{font-size:17px!important;' +
    'font-weight:700!important;color:var(--ou-text)!important;margin:0!important}' +
    H + PG + ' .fn-emp-popular{background:rgba(29,155,240,.16)!important;' +
    'color:var(--ou-primary)!important;border:none!important;' +
    'border-radius:var(--ou-radius-pill)!important;' +
    'min-height:28px!important;padding:4px 10px!important;' +
    'font-size:13px!important;font-weight:700!important;' +
    'display:inline-flex!important;align-items:center!important}' +
    H + PG + ' .fn-emp-price{font-size:32px!important;font-weight:800!important;' +
    'line-height:1.1!important;color:var(--ou-text)!important;' +
    'font-variant-numeric:tabular-nums!important}' +
    H + PG + ' .fn-emp-price small{font-size:15px!important;' +
    'font-weight:600!important;color:var(--ou-muted)!important}' +
    H + PG + ' .fn-emp-billing{font-size:14px!important;' +
    'color:var(--ou-muted)!important;margin:0!important}' +
    H + PG + ' .fn-emp-card .x-btn{min-height:48px!important;' +
    'width:100%!important;border-radius:var(--ou-radius-pill)!important;' +
    'font-size:15px!important}' +
    H + PG + ' .fn-emp-includes{font-size:14px!important;' +
    'font-weight:600!important;color:var(--ou-muted)!important}' +
    H + PG + ' .fn-emp-feats{list-style:none!important;margin:0!important;' +
    'padding:0!important;display:flex!important;flex-direction:column!important;' +
    'gap:12px!important}' +
    H + PG + ' .fn-emp-feats li{display:flex!important;gap:12px!important;' +
    'align-items:flex-start!important;font-size:15px!important;' +
    'line-height:1.45!important;color:var(--ou-text)!important}' +
    H + PG + ' .fn-emp-feats svg{flex:0 0 20px!important;' +
    'width:20px!important;height:20px!important;margin-top:1px!important;' +
    'color:var(--ou-primary)!important;opacity:1!important}' +
    H + PG + ' .fn-emp-card-note{font-size:13px!important;' +
    'color:var(--ou-muted)!important;line-height:1.5!important}' +
    H + PG + ' .fn-emp-note{font-size:13px!important;line-height:1.55!important;' +
    'color:var(--ou-muted)!important;margin:0!important}' +
    H + PG + ' .fn-monet-field{display:flex!important;' +
    'flex-direction:column!important;gap:6px!important;' +
    'font-size:14px!important;font-weight:600!important;' +
    'color:var(--ou-text)!important;margin:4px 0!important}' +
    H + PG + ' .fn-monet-field input{min-height:48px!important;' +
    'background:var(--ou-input)!important;' +
    'background-color:var(--ou-input)!important;border:none!important;' +
    'border-radius:var(--ou-radius-md)!important;' +
    'color:var(--ou-text)!important;font-size:16px!important;' +
    'padding:0 14px!important;box-sizing:border-box!important;width:100%!important}' +
    H + PG + ' .fn-monet-field input:focus{' +
    'box-shadow:var(--ou-focus)!important;outline:none!important}' +
    H + PG + ' :is(#fn-prem-note,#fn-prem-queue-note,#fn-wallet-note){' +
    'font-size:14px!important;line-height:1.5!important;' +
    'color:var(--ou-muted)!important;margin:0!important;min-height:0!important}' +
    /* ferramentas/beneficios: arte compacta, texto alinhado */
    H + PG + ' .fn-emp-tools{display:grid!important;' +
    'grid-template-columns:1fr!important;gap:20px!important}' +
    '@media (min-width:768px){' + H + PG +
    ' .fn-emp-tools{grid-template-columns:1fr 1fr!important}}' +
    H + PG + ' .fn-emp-tool-art{height:104px!important;' +
    'background:var(--ou-chip)!important;border:none!important;' +
    'border-radius:var(--ou-radius-lg)!important;' +
    'display:flex!important;align-items:center!important;' +
    'justify-content:center!important;overflow:hidden!important}' +
    H + PG + ' .fn-emp-tool-art svg{height:72px!important;width:auto!important;' +
    'max-width:80%!important;color:var(--ou-muted)!important}' +
    H + PG + ' .fn-emp-tool h3{font-size:17px!important;' +
    'font-weight:700!important;color:var(--ou-text)!important;' +
    'margin:12px 0 4px!important}' +
    H + PG + ' .fn-emp-tool p{font-size:15px!important;line-height:1.5!important;' +
    'color:var(--ou-muted)!important;margin:0!important}' +
    /* comparar: tabela cartao, sem linha dura */
    H + PG + ' .fn-emp-table{width:100%!important;' +
    'border-collapse:separate!important;border-spacing:0!important;' +
    'background:' + CARD + '!important;border-radius:var(--ou-radius-lg)!important;' +
    'overflow:hidden!important;font-size:14px!important}' +
    H + PG + ' .fn-emp-table th,' + H + PG + ' .fn-emp-table td{' +
    'padding:12px 10px!important;border:none!important;' +
    'text-align:center!important;vertical-align:top!important;' +
    'color:var(--ou-muted)!important;line-height:1.4!important}' +
    H + PG + ' .fn-emp-table th:first-child,' +
    H + PG + ' .fn-emp-table td:first-child{text-align:left!important;' +
    'padding-left:16px!important}' +
    H + PG + ' .fn-emp-table th:last-child,' +
    H + PG + ' .fn-emp-table td:last-child{padding-right:16px!important}' +
    H + PG + ' .fn-emp-table thead th{font-size:13px!important;' +
    'font-weight:700!important;color:var(--ou-muted)!important}' +
    H + PG + ' .fn-emp-table tbody th{font-weight:600!important;' +
    'color:var(--ou-text)!important}' +
    H + PG + ' .fn-prem .fn-emp-table td:last-child{' +
    'color:var(--ou-primary)!important;font-weight:700!important}' +
    H + PG + ' .fn-emp-footer{display:flex!important;' +
    'flex-direction:column!important;align-items:flex-start!important;' +
    'gap:14px!important}' +
    H + PG + ' .fn-emp-footer .x-btn,' +
    H + PG + ' .fn-emp-footer .fn-monet-btn{min-height:48px!important;' +
    'padding:0 24px!important;border-radius:var(--ou-radius-pill)!important}' +
    H + PG + ' .fn-emp-footer svg{max-width:180px!important;height:auto!important}' +
    H + PG + ' .fn-emp-field{display:flex!important;flex-direction:column!important;' +
    'gap:6px!important;font-size:14px!important;font-weight:600!important}' +
    H + PG + ' .fn-emp-field :is(.x-input,.x-select){min-height:48px!important;' +
    'background:var(--ou-input)!important;border:none!important;' +
    'border-radius:var(--ou-radius-md)!important;' +
    'color:var(--ou-text)!important;font-size:16px!important;' +
    'padding:0 14px!important}' +
    H + PG + ' .fn-emp-terms{display:flex!important;gap:10px!important;' +
    'align-items:flex-start!important;font-size:14px!important;' +
    'line-height:1.5!important;color:var(--ou-muted)!important}' +
    /* Carteira / Creator */
    H + PG + ' .fn-monet{padding:20px 0 0!important;max-width:none!important}' +
    H + PG + ' .fn-monet h2{font-size:24px!important;font-weight:800!important;' +
    'line-height:1.22!important;color:var(--ou-text)!important;margin:0 0 12px!important}' +
    H + PG + ' .fn-monet h3{font-size:17px!important;font-weight:700!important;' +
    'color:var(--ou-text)!important;margin:24px 0 10px!important}' +
    H + PG + ' .fn-monet p{font-size:15px!important;line-height:1.55!important;' +
    'color:var(--ou-text)!important}' +
    H + PG + ' .fn-monet-wallet{display:block!important;margin:0 0 12px!important}' +
    H + PG + ' .fn-monet-wallet>div{background:' + CARD + '!important;' +
    'background-color:' + CARD + '!important;border:none!important;' +
    'border-radius:var(--ou-radius-lg)!important;padding:20px!important;' +
    'box-shadow:none!important}' +
    H + PG + ' .fn-monet-wallet small{display:block!important;' +
    'font-size:12px!important;font-weight:800!important;' +
    'letter-spacing:.06em!important;text-transform:uppercase!important;' +
    'color:var(--ou-muted)!important;opacity:1!important}' +
    H + PG + ' .fn-monet-wallet strong{display:block!important;' +
    'font-size:34px!important;font-weight:800!important;line-height:1.15!important;' +
    'color:var(--ou-text)!important;margin:6px 0!important;' +
    'font-variant-numeric:tabular-nums!important}' +
    H + PG + ' .fn-wallet-sub{display:block!important;font-size:13px!important;' +
    'line-height:1.5!important;color:var(--ou-muted)!important;opacity:1!important}' +
    H + PG + ' .fn-wallet-sacar{display:flex!important;width:100%!important;' +
    'min-height:52px!important;align-items:center!important;' +
    'justify-content:center!important;background:var(--ou-primary)!important;' +
    'background-color:var(--ou-primary)!important;color:var(--ou-on-primary)!important;' +
    '-webkit-text-fill-color:var(--ou-on-primary)!important;border:none!important;' +
    'border-radius:var(--ou-radius-pill)!important;' +
    'font-size:16px!important;font-weight:700!important;cursor:pointer!important;' +
    'transition:background var(--ou-motion),transform var(--ou-motion)!important}' +
    H + PG + ' .fn-wallet-sacar:active{transform:scale(.99)!important;' +
    'background:var(--ou-primary-press)!important}' +
    H + PG + ' .fn-wallet-withdraw-panel{background:' + CARD + '!important;' +
    'background-color:' + CARD + '!important;border:none!important;' +
    'border-radius:var(--ou-radius-lg)!important;padding:16px!important;' +
    'margin-top:12px!important}' +
    H + PG + ' .fn-wallet-withdraw-panel h3{margin:0 0 12px!important}' +
    H + PG + ' .fn-wallet-withdraw-hint{font-size:13px!important;' +
    'color:var(--ou-muted)!important;line-height:1.5!important}' +
    H + PG + ' #fn-wallet-withdraw{width:100%!important;' +
    'min-height:48px!important;margin-top:8px!important}' +
    H + PG + ' .fn-wallet-stats{display:grid!important;' +
    'grid-template-columns:repeat(3,minmax(0,1fr))!important;' +
    'gap:10px!important;margin:16px 0!important}' +
    H + PG + ' .fn-wallet-stats>div{background:' + CARD + '!important;' +
    'background-color:' + CARD + '!important;border:none!important;' +
    'border-radius:var(--ou-radius-lg)!important;padding:14px 12px!important;' +
    'min-width:0!important;box-sizing:border-box!important}' +
    H + PG + ' .fn-wallet-stats small{display:block!important;' +
    'font-size:11px!important;font-weight:800!important;' +
    'letter-spacing:.04em!important;text-transform:uppercase!important;' +
    'color:var(--ou-muted)!important;opacity:1!important;line-height:1.35!important;' +
    'white-space:normal!important}' +
    H + PG + ' .fn-wallet-stats strong{display:block!important;' +
    'font-size:17px!important;font-weight:800!important;' +
    'color:var(--ou-text)!important;margin-top:6px!important;' +
    'white-space:nowrap!important;font-variant-numeric:tabular-nums!important}' +
    H + PG + ' .fn-wallet-quick{display:grid!important;' +
    'grid-template-columns:repeat(3,minmax(0,1fr))!important;' +
    'gap:10px!important;margin:0 0 16px!important}' +
    H + PG + ' .fn-wallet-quick .fn-monet-btn{min-height:52px!important;' +
    'border-radius:var(--ou-radius-lg)!important;padding:8px!important;' +
    'font-size:14px!important;font-weight:700!important;' +
    'line-height:1.25!important;white-space:normal!important;' +
    'display:flex!important;align-items:center!important;' +
    'justify-content:center!important;text-align:center!important}' +
    H + PG + ' .fn-wallet-premium{margin:0 0 8px!important}' +
    H + PG + ' .fn-news-ctas{display:flex!important;flex-direction:column!important;' +
    'gap:10px!important;margin-top:14px!important}' +
    H + PG + ' .fn-news-ctas :is(.x-btn,.fn-monet-btn){width:100%!important;' +
    'min-height:48px!important;height:48px!important;flex:0 0 auto!important;' +
    'border-radius:var(--ou-radius-pill)!important}' +
    H + PG + ' .fn-wallet-empty{font-size:15px!important;line-height:1.55!important;' +
    'color:var(--ou-muted)!important}' +
    H + PG + ' .fn-monet-row{display:flex!important;gap:12px!important;' +
    'align-items:center!important;background:' + CARD + '!important;' +
    'background-color:' + CARD + '!important;border:none!important;' +
    'border-radius:var(--ou-radius-lg)!important;padding:14px 16px!important;' +
    'margin:0 0 8px!important;box-shadow:none!important}' +
    H + PG + ' .fn-monet-row-main{flex:1 1 auto!important;min-width:0!important}' +
    H + PG + ' .fn-monet-row p{margin:0!important;font-size:15px!important;' +
    'line-height:1.45!important;color:var(--ou-text)!important}' +
    H + PG + ' .fn-monet-row small{font-size:13px!important;' +
    'color:var(--ou-muted)!important;opacity:1!important}' +
    H + PG + ' .fn-monet-row strong{flex:0 0 auto!important;' +
    'font-size:15px!important;font-weight:700!important;' +
    'color:var(--ou-text)!important;white-space:nowrap!important;' +
    'font-variant-numeric:tabular-nums!important}' +
    H + PG + ' .fn-wallet-plus{color:#00ba7c!important}' +
    H + PG + ' .fn-monet-rule{font-size:16px!important;line-height:1.55!important}' +
    H + PG + ' .fn-monet-warn{background:var(--ou-chip)!important;' +
    'background-color:var(--ou-chip)!important;border:none!important;' +
    'border-radius:var(--ou-radius-lg)!important;padding:14px 16px!important;' +
    'font-size:14px!important;line-height:1.55!important;' +
    'color:var(--ou-text)!important}' +
    H + PG + ' .fn-program .fn-monet-btn{min-height:48px!important;' +
    'padding:0 24px!important;border-radius:var(--ou-radius-pill)!important;' +
    'margin-top:16px!important}' +
    /* Ads e secoes simples: cartao + acoes em fileira */
    H + PG + ' .scorp-subpage-section{background:' + CARD + '!important;' +
    'background-color:' + CARD + '!important;border:none!important;' +
    'border-radius:var(--ou-radius-lg)!important;padding:20px!important;' +
    'margin:20px 0 16px!important;display:flex!important;' +
    'flex-direction:column!important;gap:8px!important;' +
    'box-shadow:none!important}' +
    H + PG + ' .scorp-subpage-section strong{font-size:20px!important;' +
    'font-weight:800!important;color:var(--ou-text)!important;' +
    'line-height:1.25!important}' +
    H + PG + ' .scorp-subpage-section span{font-size:15px!important;' +
    'line-height:1.55!important;color:var(--ou-muted)!important}' +
    H + PG + ' .scorp-subpage-body>.x-btn{min-height:48px!important;' +
    'padding:0 24px!important;border-radius:var(--ou-radius-pill)!important;' +
    'margin:0 8px 10px 0!important;width:auto!important}' +
    H + PG + ' :is(button,a,input,select,textarea):focus-visible{' +
    'outline:none!important;box-shadow:var(--ou-focus)!important}' +
    '@media (prefers-reduced-motion:reduce){' +
    H + SET + ' *, ' + H + PG + ' *{transition:none!important;' +
    'animation:none!important}}';
  document.head.appendChild(css);

  /* Guardiao leve do seletor de tema (Exibicao): ordem do dono
     Cinza escuro / Preto / Branco e ativa azul sempre no tema
     que esta na tela (o bundle nascia com Preto ativo mesmo
     com o Cinza aplicado). So classe/ordem visual nos botoes
     nossos da pagina; nenhum no do React e removido. */
  var THEME_ORDER = { 'Cinza escuro': 0, 'Preto': 1, 'Branco': 2 };
  var THEME_OF = { 'Cinza escuro': 'dim', 'Preto': 'lights-out',
    'Branco': 'light' };
  function syncThemeSeg() {
    if (!/^#settings(\/|$)/.test(location.hash || '')) return;
    var segs = document.querySelectorAll(
      '.delta-settings-root .scorp-theme-seg');
    var theme = document.documentElement.getAttribute('data-theme');
    segs.forEach(function (seg) {
      var btns = Array.prototype.slice.call(seg.querySelectorAll('button'));
      var labels = btns.map(function (b) {
        return (b.textContent || '').trim();
      });
      var isTheme = labels.some(function (l) { return l in THEME_ORDER; }) &&
        labels.length === 3;
      if (!isTheme) return;
      btns.forEach(function (b) {
        var label = (b.textContent || '').trim();
        if (label in THEME_ORDER) b.style.order = THEME_ORDER[label];
        var on = THEME_OF[label] === theme;
        if (on !== b.classList.contains('active'))
          b.classList.toggle('active', on);
        if (b.getAttribute('aria-pressed') !== String(on))
          b.setAttribute('aria-pressed', String(on));
      });
    });
  }
  var syncQueued = false;
  function queueSync() {
    if (syncQueued) return;
    syncQueued = true;
    requestAnimationFrame(function () {
      syncQueued = false;
      syncThemeSeg();
    });
  }
  new MutationObserver(queueSync).observe(document.documentElement, {
    attributes: true, attributeFilter: ['data-theme']
  });
  new MutationObserver(queueSync).observe(document.body, {
    childList: true, subtree: true
  });
  document.addEventListener('click', function () {
    setTimeout(syncThemeSeg, 60);
    setTimeout(syncThemeSeg, 350);
  }, true);
  syncThemeSeg();
})();
