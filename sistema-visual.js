/* Sistema visual da Scørp (pedido do Italo, 2026-12-21) — camada sobre o
   design original, sem mudar função nem identidade:
   - Linhas divisórias: respiro no lugar de linha dura; onde a linha fica,
     ela é muito sutil, da mesma família de cinza do fundo.
   - Paleta centralizada e harmônica: sem preto absoluto em tudo, sem
     saturação, sem azul (indicador de aba neutro).
   - Espaçamentos na escala 4/8/12/16/24/32 nos componentes centrais.
   - Tipografia: uma família, corpo 15/16, secundário 13 legível.
   - Cantos: botões 12, cards 16, modais 24. Sombras suaves.
   - Estados: pressionado, foco visível, desabilitado, vazio/carregando.
   Auditoria em docs/AUDITORIA-VISUAL-SITE.md. */
(function () {
  var css = [
    /* ===== Tokens por tema (paleta centralizada) ===== */
    /* Preto (lights-out): fundo quase-preto quente-frio, não #000 absoluto */
    ':root{--sv-space-1:4px;--sv-space-2:8px;--sv-space-3:12px;--sv-space-4:16px;--sv-space-5:24px;--sv-space-6:32px;' +
      '--sv-radius-btn:12px;--sv-radius-card:16px;--sv-radius-modal:24px;' +
      '--bg:#0b0c0e;--bg-elevated:#14161a;--delta-surface:#0b0c0e;--delta-glass-dock:#0b0c0e;--bg-glass:#0b0c0e;' +
      '--border:rgba(231,233,234,.07);--border-subtle:rgba(231,233,234,.05);--border-strong:rgba(231,233,234,.16);' +
      '--delta-hairline:rgba(231,233,234,.06);' +
      '--text-primary:#e7e9ea;--text-secondary:#9aa3ab;' +
      '--tab-indicator:#e7e9ea;--danger:#e5484d;--danger-solid:#c93a40;' +
      '--shadow-modal:0 16px 48px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.05);' +
      '--shadow-popover:0 8px 28px rgba(0,0,0,.5),0 0 0 1px rgba(231,233,234,.07)}',
    /* Cinza (dim): mesma família, um degrau acima */
    'html[data-theme="dim"]{--bg:#1a1d21;--bg-elevated:#22262c;--delta-surface:#22262c;--delta-glass-dock:#1a1d21;--bg-glass:#1a1d21;' +
      '--border:rgba(245,247,250,.07);--border-subtle:rgba(245,247,250,.05);--border-strong:rgba(245,247,250,.16);' +
      '--delta-hairline:rgba(245,247,250,.06);--text-secondary:#a7b0ba;--tab-indicator:#f5f7fa;--danger:#e5484d}',
    /* Branco (light): fundo suave, linha quase invisível */
    'html[data-theme="light"]{--bg:#fcfcfd;--bg-elevated:#f4f6f8;--delta-surface:#fcfcfd;--delta-glass-dock:#fcfcfd;--bg-glass:#fcfcfd;' +
      '--border:rgba(15,20,25,.07);--border-subtle:rgba(15,20,25,.05);--border-strong:rgba(15,20,25,.16);' +
      '--delta-hairline:rgba(15,20,25,.06);--text-secondary:#5b6672;--tab-indicator:#0f1419;--danger:#cf3a41;' +
      '--shadow-modal:0 16px 48px rgba(15,20,25,.16);--shadow-popover:0 8px 28px rgba(15,20,25,.12),0 0 0 1px rgba(15,20,25,.06)}',

    /* ===== Tipografia: uma família, hierarquia clara ===== */
    'body{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;' +
      '-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}',
    '.x-post{font-size:15px;line-height:1.5}',

    /* ===== Divisórias: respiro em vez de linha dura ===== */
    /* Feed: sem linha entre posts; o respiro (padding na escala) separa */
    'html:not(#_) .x-home-feed .x-post,html:not(#_) .x-post{border-bottom:none!important;padding:16px 16px 12px!important}',
    'html:not(#_) .x-post + .x-post{margin-top:4px}',
    /* Colunas laterais: sem régua vertical dura */
    'html:not(#_) .x-left-nav,html:not(#_) .x-right-sidebar{border-left:none!important;border-right:none!important}',
    /* Cabeçalhos de página: fundo do tema, sem linha embaixo */
    'html:not(#_) .x-header,html:not(#_) .x-explore-header-bar{border-bottom:none!important}',
    /* Listas genéricas (notificações, mensagens, seguidores): linha sutil
       recuada, nunca atravessando a tela inteira */
    'html:not(#_) .x-notification-item,html:not(#_) .x-conversation-item,html:not(#_) .x-user-row{' +
      'border-bottom:none!important;box-shadow:inset 0 -1px 0 var(--border-subtle)}',
    /* Cards: sem caixa dentro de caixa — fundo levemente elevado, sem borda */
    'html:not(#_) .x-right-sidebar [class*="card"],html:not(#_) .x-trend-card{' +
      'border:none!important;box-shadow:none!important;border-radius:var(--sv-radius-card)!important}',
    /* Inputs/busca: fundo suave, sem contorno duro */
    'html:not(#_) .x-search-box,html:not(#_) .x-search-input-wrap{border:none!important;border-radius:999px!important}',

    /* ===== Cantos na escala do sistema ===== */
    'html:not(#_) .x-modal,html:not(#_) .scorp-sheet,html:not(#_) .x-reply-sheet{' +
      'border-radius:var(--sv-radius-modal)!important}',
    'html:not(#_) .x-popover,html:not(#_) .x-search-dropdown,html:not(#_) .x-left-more-popover{' +
      'border-radius:var(--sv-radius-card)!important;box-shadow:var(--shadow-popover)!important;border:none!important}',

    /* ===== Estados visuais ===== */
    'button:disabled,[aria-disabled="true"]{opacity:.38!important;cursor:default!important}',
    ':focus-visible{outline:2px solid var(--text-secondary);outline-offset:2px;border-radius:4px}',
    '::selection{background:rgba(154,163,171,.35)}',

    /* ===== Animações discretas e padronizadas ===== */
    '@media (prefers-reduced-motion:reduce){*{animation-duration:.01ms!important;transition-duration:.01ms!important}}'
  ].join('\n');
  var style = document.createElement('style');
  style.id = 'sistema-visual';
  style.textContent = css;
  document.head.appendChild(style);
})();
