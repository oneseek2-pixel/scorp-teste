/* Dono 11:35: voltar design de ~4 pedidos atras. A leva de
   organizacao (03:51) e o menu/Premium (04:32) mudaram a cor do
   menu e arredondaram tudo. Aqui SO visual volta: menu quadrado
   na cor do tema, modal sem cinza forcado nem raio gigante,
   folha colada embaixo. Funcional fica: DM clicavel/+, IA
   Pensando/botoes, torcedor, Saiba mais direita, Premium e
   Configuracoes em modal, categoria do perfil. */
(function () {
  'use strict';
  if (window.__DONO1135__) return;
  window.__DONO1135__ = true;

  var css = document.createElement('style');
  css.textContent =
    /* menu: quadrado, cor do tema (como era antes) */
    'html:not(#_):not(#_):not(#_):not(#_):not(#_) .x-mobile-drawer{' +
    'background:var(--bg,#000)!important;color:var(--text-primary,inherit)!important;' +
    'border-radius:0!important;border-top-right-radius:0!important;'+'border-bottom-right-radius:0!important;box-shadow:none!important}' +
    'html:not(#_):not(#_):not(#_):not(#_):not(#_):not(#_) .x-mobile-drawer.x-mobile-drawer{border-radius:0!important}' +
    '.x-mobile-drawer :is(.x-drawer-item,.x-drawer-user-btn){color:inherit!important}' +
    '.x-mobile-drawer .x-drawer-item,.x-mobile-drawer .x-drawer-stat-btn{' +
    'border-radius:0!important}' +
    'html[data-theme="light"] .x-mobile-drawer{background:#fff!important;color:#0f1419!important}' +

    /* modal generico: sem cinza escuro forcado, raio de antes */
    'html:not(#_):not(#_):not(#_):not(#_):not(#_) :is(.x-modal,[role="dialog"])' +
    ':not(.d345-sheet){background:var(--bg,#000)!important;' +
    'color:var(--text-primary,inherit)!important;border-radius:16px!important;' +
    'box-shadow:0 12px 40px rgba(0,0,0,.35)!important}' +
    'html[data-theme="light"]:not(#_):not(#_):not(#_):not(#_):not(#_) ' +
    ':is(.x-modal,[role="dialog"]):not(.d345-sheet){background:#fff!important;color:#0f1419!important}' +
    /* menu de opcoes e sheets voltam ao raio/cor proprios de antes */
    'html:not(#_):not(#_):not(#_):not(#_):not(#_) .fn-ctx-menu{border-radius:22px!important}' +
    'html:not(#_):not(#_):not(#_):not(#_):not(#_) .ca-sheet{' +
    'border-radius:26px 26px 0 0!important}' +
    'html:not(#_):not(#_):not(#_):not(#_):not(#_) :is(.lt-sheet,.fn-sheet,' +
    '.scorp-options-sheet,.d31-msg-menu){border-radius:16px!important}' +

    /* Premium/Configuracoes = pagina (26/12 22:02) */
    /* torcedor: mesmo modal, raio de antes */
    '.d432-fan-modal{left:0;right:0;bottom:0;border-radius:26px 26px 0 0!important}';
  document.head.appendChild(css);
})();
