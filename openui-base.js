/* Remodelacao OpenUI fatia 1 (27/12 22:14): SISTEMA BASE.
   OpenUI entra SO como referencia de padrao (motion curto,
   hierarquia, espacamento consistente); nenhum asset, marca,
   texto ou tela de terceiros. Camada final, CSS majoritario:
   tokens + botoes/chips/inputs/toggles mapeados nas classes
   existentes, sem tocar handlers. Regras do dono mantidas:
   ativo azul, botao branco vira cinza leve texto escuro,
   destrutivo vermelho, 3 temas legiveis, raio maximo 16/pilula. */
(function () {
  'use strict';
  if (window.__OPENUI_BASE__) return;
  window.__OPENUI_BASE__ = true;
  var N = ':not(#_):not(#_):not(#_):not(#_):not(#_):not(#_)' +
    ':not(#_):not(#_):not(#_):not(#_):not(#_):not(#_)';
  var H = 'html' + N + ' ';
  var D = 'html[data-theme="dim"]' + N + ' ';
  var P = 'html[data-theme="lights-out"]' + N + ' ';
  var L = 'html[data-theme="light"]' + N + ' ';

  var css = document.createElement('style');
  css.id = 'openui-base';
  css.textContent =
    /* ===== TOKENS (fonte unica p/ fatias seguintes) =====
       Espacamento 4/8/12/16/24; raios 8/12/16/pilula;
       tipografia 13/15/17/20; sombra leve; motion 160ms. */
    ':root{' +
    '--ou-space-1:4px;--ou-space-2:8px;--ou-space-3:12px;' +
    '--ou-space-4:16px;--ou-space-5:24px;' +
    '--ou-radius-sm:8px;--ou-radius-md:12px;--ou-radius-lg:16px;' +
    '--ou-radius-pill:999px;' +
    '--ou-text-sm:13px;--ou-text-md:15px;--ou-text-lg:17px;' +
    '--ou-text-xl:20px;--ou-leading:1.35;' +
    '--ou-primary:#fff;--ou-primary-press:#d7dbdc;--ou-on-primary:#000;' +
    '--ou-danger:#f4212e;--ou-danger-press:#d91a26;' +
    '--ou-secondary:#d7dbdc;--ou-secondary-text:#0f1419;' +
    '--ou-shadow:0 8px 28px rgba(0,0,0,.28);' +
    '--ou-shadow-sm:0 1px 4px rgba(0,0,0,.22);' +
    '--ou-motion:160ms cubic-bezier(.2,.8,.25,1);' +
    '--ou-focus:0 0 0 2px var(--ou-primary)}' +
    'html[data-theme="dim"]{' +
    '--ou-bg:#26292f;--ou-surface:#2f333a;--ou-input:#33373f;' +
    '--ou-text:#fff;--ou-muted:#9aa7b4;' +
    '--ou-border:rgba(255,255,255,.14);' +
    '--ou-chip:#3a3f47;--ou-ghost-hover:rgba(255,255,255,.09);' +
    '--ou-track:rgba(255,255,255,.38)}' +
    'html[data-theme="lights-out"]{' +
    '--ou-bg:#000;--ou-surface:#141518;--ou-input:#1c1e21;' +
    '--ou-text:#fff;--ou-muted:#8b98a5;' +
    '--ou-border:rgba(255,255,255,.16);' +
    '--ou-chip:#26282c;--ou-ghost-hover:rgba(255,255,255,.10);' +
    '--ou-track:rgba(255,255,255,.38)}' +
    'html[data-theme="light"]{' +
    '--ou-bg:#fff;--ou-surface:#fff;--ou-input:#eff3f4;' +
    '--ou-text:#0f1419;--ou-muted:#536471;' +
    '--ou-border:rgba(15,20,25,.12);' +
    '--ou-chip:#eff3f4;--ou-ghost-hover:rgba(15,20,25,.06);' +
    '--ou-primary:#000;--ou-primary-press:#272c30;--ou-on-primary:#fff;--ou-track:rgba(15,20,25,.28);' +
    '--ou-shadow:0 8px 28px rgba(15,20,25,.16)}' +

    /* ===== UTILITARIOS p/ fatias seguintes ===== */
    '.ou-btn{display:inline-flex;align-items:center;' +
    'justify-content:center;gap:var(--ou-space-2);' +
    'min-height:44px;padding:0 var(--ou-space-4);border:none;' +
    'border-radius:var(--ou-radius-pill);cursor:pointer;' +
    'font-size:var(--ou-text-md);font-weight:700;' +
    'line-height:var(--ou-leading);text-decoration:none;' +
    'transition:background var(--ou-motion),' +
    'color var(--ou-motion),transform var(--ou-motion)}' +
    '.ou-btn:active{transform:scale(.98)}' +
    '.ou-btn-primary{background:var(--ou-primary);color:var(--ou-on-primary)}' +
    '.ou-btn-secondary{background:var(--ou-secondary);' +
    'color:var(--ou-secondary-text)}' +
    '.ou-btn-ghost{background:transparent;color:var(--ou-text)}' +
    '.ou-btn-ghost:hover{background:var(--ou-ghost-hover)}' +
    '.ou-btn-danger{background:var(--ou-danger);color:#fff}' +
    '.ou-chip{display:inline-flex;align-items:center;' +
    'gap:var(--ou-space-1);min-height:36px;' +
    'padding:var(--ou-space-2) var(--ou-space-3);border:none;' +
    'border-radius:var(--ou-radius-pill);cursor:pointer;' +
    'background:var(--ou-chip);color:var(--ou-text);' +
    'font-size:14px;font-weight:600;' +
    'transition:background var(--ou-motion),' +
    'color var(--ou-motion)}' +
    '.ou-chip.is-on,.ou-chip[aria-pressed="true"]{' +
    'background:var(--ou-primary);color:var(--ou-on-primary)}' +
    '.ou-input{width:100%;box-sizing:border-box;min-height:48px;' +
    'padding:var(--ou-space-3) var(--ou-space-4);border:none;' +
    'border-radius:var(--ou-radius-md);' +
    'background:var(--ou-input);color:var(--ou-text);' +
    'font-size:16px;line-height:var(--ou-leading);outline:none}' +
    '.ou-input:focus{box-shadow:var(--ou-focus)}' +
    '.ou-input::placeholder{color:var(--ou-muted);opacity:1}' +

    /* ===== BOTOES existentes =====
       Primario azul/texto branco (desabilitado fica com a
       regra legivel do dono2a). Secundario = cinza leve com
       texto escuro nos 3 temas (nunca branco estourado).
       Ghost transparente com hover da superficie. */
    H + ':is(.x-btn-primary,.fn-blue-btn,.sds-btn-primary,' +
    '.scorp-welcome-btn-primary,.scorp-welcome-signup-btn,' +
    '.scorp-guest-signup-btn,.cad-btn:not(.cad-btn2),' +
    '.fn-monet-btn.fn-blue-btn,.fn-monet-btn.fn-monet-primary,' +
    '.d432-fan-row button.primary):not(:disabled){' +
    'background:var(--ou-primary)!important;' +
    'background-color:var(--ou-primary)!important;' +
    'color:#fff!important;-webkit-text-fill-color:var(--ou-on-primary)!important;' +
    'border:none!important;font-weight:700!important;' +
    'border-radius:var(--ou-radius-pill)!important;' +
    'transition:background var(--ou-motion),' +
    'transform var(--ou-motion)!important}' +
    H + ':is(.x-btn-primary,.fn-blue-btn,.sds-btn-primary,' +
    '.cad-btn:not(.cad-btn2)):not(:disabled):active{' +
    'background:var(--ou-primary-press)!important;' +
    'transform:scale(.98)!important}' +
    H + ':is(.x-btn-primary,.fn-blue-btn) :is(span,svg){' +
    'color:#fff!important;-webkit-text-fill-color:var(--ou-on-primary)!important}' +
    H + ':is(.x-btn-outline,.x-btn-inverse,.sds-btn-outline,' +
    '.sds-btn-secondary,.delta-btn-outline,.fn-gray-btn,' +
    '.scorp-welcome-btn-secondary,.scorp-welcome-login-btn,' +
    '.scorp-guest-login-btn,.cad-btn2,' +
    '.fn-monet-btn:not(.fn-blue-btn):not(.fn-monet-primary),' +
    '.d432-fan-row button:not(.primary)){' +
    'background:var(--ou-secondary)!important;' +
    'background-color:var(--ou-secondary)!important;' +
    'color:var(--ou-secondary-text)!important;' +
    '-webkit-text-fill-color:var(--ou-secondary-text)!important;' +
    'border:none!important;font-weight:700!important;' +
    'border-radius:var(--ou-radius-pill)!important;' +
    'transition:background var(--ou-motion),' +
    'transform var(--ou-motion)!important}' +
    H + ':is(.x-btn-outline,.x-btn-inverse,.fn-gray-btn,' +
    '.fn-monet-btn:not(.fn-blue-btn):not(.fn-monet-primary))' +
    ' :is(span,svg){color:var(--ou-secondary-text)!important;' +
    '-webkit-text-fill-color:var(--ou-secondary-text)!important}' +
    H + ':is(.x-btn-outline,.x-btn-inverse,.fn-gray-btn):active{' +
    'transform:scale(.98)!important}' +
    /* tamanhos consistentes sem mexer em icone redondo */
    H + '.x-btn-md{min-height:44px!important;' +
    'padding-left:var(--ou-space-4)!important;' +
    'padding-right:var(--ou-space-4)!important;' +
    'font-size:var(--ou-text-md)!important}' +
    H + '.x-btn-sm{min-height:36px!important;' +
    'padding-left:var(--ou-space-3)!important;' +
    'padding-right:var(--ou-space-3)!important;' +
    'font-size:14px!important}' +
    H + ':is(.x-btn,.fn-monet-btn,.fn-gray-btn,.cad-btn)' +
    ':focus-visible{outline:none!important;' +
    'box-shadow:var(--ou-focus)!important}' +
    /* Editar perfil/Mensagem: secundario igual nos 3 temas
       (dono0028 pintava rgba claro so no Branco) */
    'html[data-theme]' + N + N +
    ' .x-m4a-profile-actions .x-btn:not(.x-btn-primary){' +
    'background:var(--ou-secondary)!important;' +
    'background-color:var(--ou-secondary)!important;' +
    'color:var(--ou-secondary-text)!important;' +
    '-webkit-text-fill-color:var(--ou-secondary-text)!important;' +
    'border:none!important}' +
    /* destrutivo preenchido vermelho; item de menu segue
       texto vermelho (dono2a) */
    H + ':is(.scorp-btn-danger-mono,.ou-btn-danger){' +
    'background:var(--ou-danger)!important;' +
    'background-color:var(--ou-danger)!important;' +
    'color:#fff!important;-webkit-text-fill-color:var(--ou-on-primary)!important;' +
    'border:none!important;border-radius:var(--ou-radius-pill)!important;' +
    'font-weight:800!important;min-height:48px!important}' +
    H + '.scorp-btn-danger-mono:active{' +
    'background:var(--ou-danger-press)!important}' +
    /* item destrutivo de folha/menu: texto e icone vermelhos
       (a folha do bundle usa .is-danger, a nossa .danger) */
    H + ':is(.scorp-options-item.is-danger,.fn-ctx-item.danger){' +
    'color:var(--ou-danger)!important;' +
    '-webkit-text-fill-color:var(--ou-danger)!important}' +
    H + ':is(.scorp-options-item.is-danger,.fn-ctx-item.danger)' +
    ' :is(span,svg){color:var(--ou-danger)!important;' +
    '-webkit-text-fill-color:var(--ou-danger)!important}' +

    /* ===== CHIPS / SELECIONAVEIS =====
       Selecionado azul texto branco; repouso na superficie
       do tema com texto do tema. */
    H + ':is(.scorp-short-more-pill,.scorp-theme-seg-btn,' +
    '.fn-pers-opt,.fn-emp-toggle button,.fn-room-seg button,' +
    '.ca-tab){border-radius:var(--ou-radius-pill)!important;' +
    'font-size:14px!important;font-weight:600!important;' +
    'transition:background var(--ou-motion),' +
    'color var(--ou-motion)!important}' +
    H + ':is(.scorp-short-more-pill:not(.is-active),' +
    '.scorp-theme-seg-btn:not(.active),' +
    '.fn-emp-toggle button:not(.is-active),' +
    '.fn-room-seg button:not(.is-active):not(.active),' +
    '.ca-tab:not(.is-active):not(.active)){' +
    'background:var(--ou-chip)!important;' +
    'color:var(--ou-text)!important;' +
    '-webkit-text-fill-color:var(--ou-text)!important}' +
    H + ':is(.scorp-short-more-pill.is-active,' +
    '.scorp-theme-seg-btn.active,' +
    '.fn-pers-opt[aria-pressed="true"],' +
    '.fn-emp-toggle button.is-active,' +
    '.fn-room-seg button:is(.is-active,.active),' +
    '.ca-tab:is(.is-active,.active)){' +
    'background:var(--ou-primary)!important;' +
    'background-color:var(--ou-primary)!important;' +
    'color:#fff!important;-webkit-text-fill-color:var(--ou-on-primary)!important}' +
    H + ':is(.scorp-short-more-pill.is-active,' +
    '.scorp-theme-seg-btn.active,.fn-emp-toggle button.is-active)' +
    ' :is(span,svg){color:#fff!important;' +
    '-webkit-text-fill-color:var(--ou-on-primary)!important}' +
    /* Personalizar nao selecionado continua cinza leve/escuro
       (regra 2c); o chip generico acima nao o alcanca porque
       .fn-pers-opt ficou fora da lista de repouso. */

    /* ===== INPUTS =====
       Fundo da superficie do tema, sem contorno feio; foco
       com anel azul. Campos internos de pilula (composer, DM,
       busca, Oscix) ficam transparentes dentro da pilula. */
    'html' + N + N + ' :is(.x-input,.x-select,' +
    '.fn-monet-field input,.d432-fan-modal input,' +
    'select.x-input,textarea.x-input){height:auto!important;' +
    'background:var(--ou-input)!important;' +
    'background-color:var(--ou-input)!important;' +
    'color:var(--ou-text)!important;' +
    '-webkit-text-fill-color:var(--ou-text)!important;' +
    'border:none!important;box-shadow:none!important;' +
    'border-radius:var(--ou-radius-md)!important;' +
    'min-height:48px!important;' +
    'padding:var(--ou-space-3) var(--ou-space-4)!important;' +
    'font-size:16px!important;line-height:var(--ou-leading)!important;' +
    'box-sizing:border-box!important;outline:none!important;' +
    'transition:box-shadow var(--ou-motion)!important}' +
    H + ':is(.x-input,.x-select,' +
    '.fn-monet-field input,.d432-fan-modal input):focus{' +
    'box-shadow:var(--ou-focus)!important}' +
    H + ':is(.x-input,.cad-input,.fn-monet-field input,' +
    '.d432-fan-modal input)::placeholder{' +
    'color:var(--ou-muted)!important;opacity:1!important;' +
    '-webkit-text-fill-color:var(--ou-muted)!important}' +
    H + ':is(.x-search-input-wrap,.x-share-search-wrap){' +
    'background:var(--ou-input)!important;' +
    'border-radius:var(--ou-radius-pill)!important;' +
    'border:none!important;box-shadow:none!important}' +
    H + ':is(.x-search-input-wrap,.x-share-search-wrap)' +
    ':focus-within{box-shadow:var(--ou-focus)!important}' +
    H + ':is(.x-composer-input,.x-composer-textarea,' +
    '.x-dm-textarea,.fn-oscix-input,.fn-dm-search-input,' +
    '.fn-room-input) :is(input,textarea),' +
    H + ':is(textarea.x-composer-input,textarea.x-dm-textarea,' +
    'textarea.fn-oscix-input){color:var(--ou-text)!important;' +
    '-webkit-text-fill-color:var(--ou-text)!important;' +
    'caret-color:var(--ou-primary)!important}' +
    H + ':is(.x-composer-input,.x-composer-textarea,' +
    '.x-dm-textarea,.fn-oscix-input)::placeholder{' +
    'color:var(--ou-muted)!important;opacity:1!important}' +

    /* ===== TOGGLES =====
       Trilho visivel nos 3 temas, ligado azul (o verde do
       .ca-switch.on no CSS inline do index sai de cena por
       esta camada final; regra antiga nao apagada porque o
       index e gerado e a camada e a fonte da verdade). */
    H + ':is(.scorp-mini-switch,.ca-switch){' +
    'background:var(--ou-track)!important;' +
    'border-radius:var(--ou-radius-pill)!important;' +
    'transition:background var(--ou-motion)!important;' +
    'flex:0 0 auto!important}' +
    H + ':is(.scorp-mini-switch,.ca-switch)::after,' +
    H + ':is(.scorp-mini-switch,.ca-switch):after{' +
    'background:#fff!important;box-shadow:var(--ou-shadow-sm)!important}' +
    H + ':is(.scorp-mini-switch.on,.ca-switch.on){' +
    'background:var(--ou-primary)!important;' +
    'background-color:var(--ou-primary)!important}' +
    H + '[role="switch"][aria-checked="false"]{' +
    'background:var(--ou-track)!important}' +
    H + '[role="switch"][aria-checked="true"]{' +
    'background:var(--ou-primary)!important;' +
    'background-color:var(--ou-primary)!important}' +

    /* ===== SUPERFICIES flutuantes: raio/sombra do token ===== */
    H + ':is(.x-modal,.x-popover,.fn-ctx-menu,' +
    '.scorp-options-sheet,.scorp-repost-sheet,.d1837-sheet,' +
    '.d28-tab-menu,.d432-fan-modal){' +
    'box-shadow:var(--ou-shadow)!important}' +
    H + ':is(.x-modal,.x-popover,.fn-ctx-menu,.d28-tab-menu,' +
    '.d432-fan-modal){border-radius:var(--ou-radius-lg)!important}' +

    /* ===== POLIMENTO DE TOQUE (padrao OpenUI: resposta imediata
       ao toque, ancora visual unica, estado final alcancavel
       mesmo com animacao interrompida/reduced-motion) ===== */
    H + ':is(button,.x-btn,.ou-btn,.ou-chip,.ca-tab,' +
    '.scorp-theme-seg-btn,.scorp-short-more-pill){' +
    '-webkit-tap-highlight-color:transparent!important;' +
    'touch-action:manipulation!important}' +
    H + ':is(.ou-chip,.ca-tab,.scorp-theme-seg-btn,' +
    '.scorp-short-more-pill,.fn-pers-opt):active{' +
    'transform:scale(.97)!important}' +
    H + ':is(.scorp-mini-switch,.ca-switch)::after,' +
    H + ':is(.scorp-mini-switch,.ca-switch):after{' +
    'transition:transform var(--ou-motion),' +
    'left var(--ou-motion)!important}' +
    /* busca de Configuracoes: mesma pilula dos outros campos */
    H + '.delta-set-search-wrap{background:var(--ou-input)!important;' +
    'border-radius:var(--ou-radius-pill)!important;' +
    'border:none!important;box-shadow:none!important;' +
    'min-height:44px!important;display:flex!important;' +
    'align-items:center!important;gap:var(--ou-space-2)!important;' +
    'padding:0 var(--ou-space-4)!important;box-sizing:border-box!important}' +
    H + '.delta-set-search-wrap:focus-within{' +
    'box-shadow:var(--ou-focus)!important}' +
    H + '.delta-set-search-wrap input{background:transparent!important;' +
    'color:var(--ou-text)!important;border:none!important;' +
    'box-shadow:none!important;outline:none!important;' +
    'font-size:16px!important;flex:1 1 auto!important;min-width:0!important}' +
    H + '.delta-set-search-wrap input::placeholder{' +
    'color:var(--ou-muted)!important;opacity:1!important}' +
    /* ghost: icone sem fundo ganha superficie so no hover
       (PC); circulos de vidro do perfil ficam intocados */
    '@media (hover:hover){' +
    H + '.x-icon-btn:not(.scorp-profile-sticky .x-icon-btn):hover{' +
    'background:var(--ou-ghost-hover)!important}}' +

    '@media (prefers-reduced-motion:reduce){' +
    H + ':is(.x-btn,.x-btn-primary,.x-btn-outline,.fn-monet-btn,' +
    '.scorp-short-more-pill,.scorp-theme-seg-btn,.ca-switch,' +
    '.scorp-mini-switch){transition:none!important}' +
    H + ':is(.x-btn-primary,.x-btn-outline):active{' +
    'transform:none!important}}';
  document.head.appendChild(css);
})();
