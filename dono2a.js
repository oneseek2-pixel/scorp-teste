/* Onda 2a (27/12): feed/video/perfil/Configuracoes.
   Camada final: superficies na escala do tema (Cinza elevado
   #2f333a, Preto modal #141518, Branco #fff), folhas radius 16,
   fundo atras escurecido leve, um modal so. Correcoes de fonte
   tambem em dono0310 (paintButtons), dono2315 (color:inherit),
   dono0203 (SURF sticky), dono0028 (chip conta inexistente),
   dono0432 (Meu time fecha) e funcoes (Personalizar). */
(function () {
  'use strict';
  if (window.__DONO2A__) return;
  window.__DONO2A__ = true;
  var N = ':not(#_):not(#_):not(#_):not(#_):not(#_):not(#_)' +
    ':not(#_):not(#_):not(#_):not(#_):not(#_):not(#_)';
  var H = 'html' + N + ' ';
  var D = 'html[data-theme="dim"]' + N + ' ';
  var P = 'html[data-theme="lights-out"]' + N + ' ';
  var L = 'html[data-theme="light"]' + N + ' ';
  var css = document.createElement('style');
  css.textContent =
    /* ===== 1. Folha de opcoes do video =====
       Chip selecionado azul (ativo azul) com texto branco;
       nao selecionado na superficie do tema. Toggle visivel.
       Titulos com respiro que nunca sobrepoe (fonte maior ok). */
    H + '.scorp-short-more-sheet{border-radius:16px 16px 0 0!important;' +
    'padding-top:10px!important}' +
    D + '.scorp-short-more-sheet{background:#2f333a!important;color:#fff!important}' +
    P + '.scorp-short-more-sheet{background:#141518!important;color:#fff!important}' +
    L + '.scorp-short-more-sheet{background:#fff!important;color:#0f1419!important}' +
    H + '.scorp-short-more-group{margin-top:14px!important;padding-top:2px!important}' +
    H + '.scorp-short-more-group-head{display:flex!important;align-items:center!important;' +
    'gap:10px!important;min-height:28px!important;line-height:1.35!important;' +
    'margin:0 0 10px!important;padding:0 2px!important;position:static!important;' +
    'transform:none!important}' +
    H + '.scorp-short-more-pills{display:flex!important;flex-wrap:wrap!important;' +
    'gap:8px!important;padding-bottom:2px!important}' +
    H + '.scorp-short-more-pill{min-height:40px!important;padding:0 16px!important;' +
    'font-size:14px!important;line-height:1.2!important}' +
    D + '.scorp-short-more-pill{background:#3a3f47!important;color:#fff!important}' +
    P + '.scorp-short-more-pill{background:#26282c!important;color:#fff!important}' +
    L + '.scorp-short-more-pill{background:#eff3f4!important;color:#0f1419!important}' +
    H + '.scorp-short-more-pill.is-active{background:#1d9bf0!important;' +
    'background-color:#1d9bf0!important;color:#fff!important}' +
    H + '.scorp-short-more-pill.is-active :is(span,svg){color:#fff!important}' +
    /* onda 2c: o CSS inline pinta botao/span da folha de branco
       (#f5f7fa) — no Branco Baixar/Avancar/Qualidade/Velocidade/
       chips nao selecionados/Mais opcoes ficavam brancos no
       branco. Texto/icone internos explicitos por tema. */
    L + '.scorp-short-more-sheet :is(.scorp-short-more-row,' +
    '.scorp-short-more-row-copy,.scorp-short-more-group-head,' +
    '.scorp-short-more-pill:not(.is-active)){color:#0f1419!important;' +
    '-webkit-text-fill-color:#0f1419!important}' +
    L + '.scorp-short-more-sheet :is(.scorp-short-more-row,' +
    '.scorp-short-more-group-head,.scorp-short-more-pill:not(.is-active)) ' +
    ':is(span,strong,small,svg){color:#0f1419!important;' +
    '-webkit-text-fill-color:#0f1419!important}' +
    D + '.scorp-short-more-sheet :is(.scorp-short-more-row,' +
    '.scorp-short-more-group-head,.scorp-short-more-pill:not(.is-active)) ' +
    ':is(span,strong,small,svg){color:#fff!important}' +
    P + '.scorp-short-more-sheet :is(.scorp-short-more-row,' +
    '.scorp-short-more-group-head,.scorp-short-more-pill:not(.is-active)) ' +
    ':is(span,strong,small,svg){color:#fff!important}' +
    H + '.scorp-short-more-pill.is-active :is(span,svg){color:#fff!important;' +
    '-webkit-text-fill-color:#fff!important}' +
    H + '.scorp-short-more-row{min-height:56px!important;align-items:center!important}' +
    D + '.scorp-mini-switch{background:rgba(255,255,255,.38)!important}' +
    P + '.scorp-mini-switch{background:rgba(255,255,255,.38)!important}' +
    L + '.scorp-mini-switch{background:rgba(15,20,25,.28)!important}' +
    H + '.scorp-mini-switch::after{background:#fff!important}' +
    L + '.scorp-mini-switch::after{background:#fff!important;' +
    'box-shadow:0 1px 4px rgba(15,20,25,.35)!important}' +
    H + '.scorp-mini-switch.on{background:#1d9bf0!important}' +
    /* ===== 2. Folha do post + confirmacao ===== */
    H + '.fn-ctx-menu{border-radius:16px!important}' +
    D + '.fn-ctx-menu{background:#2f333a!important;color:#fff!important}' +
    P + '.fn-ctx-menu{background:#141518!important;color:#fff!important}' +
    L + '.fn-ctx-menu{background:#fff!important;color:#0f1419!important}' +
    H + '.fn-ctx-item{gap:12px!important}' +
    H + '.fn-ctx-item.danger{color:#f4212e!important}' +
    H + '.fn-ctx-item.danger :is(span,svg){color:#f4212e!important}' +
    /* rotulo + meta nunca colados (Copiar @usuario / Editar post) */
    H + ':is(.fn-ctx-item,.scorp-options-item) .scorp-options-item-meta{' +
    'margin-left:auto!important;padding-left:14px!important;flex:0 0 auto!important;' +
    'color:#8b98a5!important;font-size:13px!important}' +
    L + ':is(.fn-ctx-item,.scorp-options-item) .scorp-options-item-meta{color:#536471!important}' +
    H + '.scorp-options-item{display:flex!important;align-items:center!important;gap:12px!important}' +
    /* confirmacao: destrutivo com destaque, cancelar neutro, alca unica */
    H + ':is(.scorp-options-sheet,.scorp-repost-sheet){border-radius:16px!important}' +
    H + '.scorp-btn-danger-mono{background:#f4212e!important;background-color:#f4212e!important;' +
    'color:#fff!important;font-weight:800!important;min-height:48px!important}' +
    D + ':is(.scorp-options-sheet,.scorp-repost-sheet) .x-btn-outline{' +
    'background:rgba(255,255,255,.12)!important;color:#fff!important}' +
    P + ':is(.scorp-options-sheet,.scorp-repost-sheet) .x-btn-outline{' +
    'background:rgba(255,255,255,.12)!important;color:#fff!important}' +
    L + ':is(.scorp-options-sheet,.scorp-repost-sheet) .x-btn-outline{' +
    'background:#eff3f4!important;color:#0f1419!important}' +
    /* alca duplicada (d31-drag::before + handle do bundle): fica uma */
    H + ':is(.fn-ctx-menu,.scorp-options-sheet,.scorp-repost-sheet,.x-modal).d31-drag::before{' +
    'content:none!important;display:none!important}' +
    /* ===== 3. Fullscreen: controles visiveis ao abrir =====
       O bundle nasce com data-controls-hidden e o 1o toque so
       acordava os controles. Nos primeiros segundos (classe
       d2a-fs-fresh posta pelo JS) nada fica opacity 0 nem
       pointer-events none. */
    H + '.scorp-shorts-overlay.d2a-fs-fresh :is(.scorp-short-topbar,' +
    '.scorp-short-bottom-panel,.scorp-short-bottom-bar,.scorp-short-top-scrim,' +
    '.scorp-short-bottom-scrim,.scorp-short-mini-controls,.scorp-short-inline-controls){' +
    'opacity:1!important;pointer-events:auto!important;visibility:visible!important;' +
    'transform:none!important;transition:none!important;animation:none!important}' +
    H + '.scorp-shorts-overlay.d2a-fs-fresh :is(.scorp-short-topbar,' +
    '.scorp-short-bottom-bar) button{pointer-events:auto!important;opacity:1!important}' +
    /* ===== 4. Compartilhar =====
       Uma pilula so no campo, placeholder inteiro, icones sem
       corte, conteudo rolavel ate o fim, margem p/ fechar fora. */
    H + '.x-modal-backdrop{padding:12px!important;box-sizing:border-box!important}' +
    H + '.x-modal{max-width:min(560px,calc(100vw - 24px))!important;' +
    'max-height:calc(100dvh - 24px)!important;border-radius:16px!important;' +
    'overflow-y:auto!important;overflow-x:hidden!important;box-sizing:border-box!important}' +
    D + '.x-modal{background:#2f333a!important;color:#fff!important}' +
    P + '.x-modal{background:#141518!important;color:#fff!important}' +
    L + '.x-modal{background:#fff!important;color:#0f1419!important}' +
    H + '.fn-share-apps{overflow-x:auto!important;scrollbar-width:none!important;' +
    'padding:14px 2px 12px!important;gap:14px!important;max-width:100%!important;' +
    'box-sizing:border-box!important}' +
    H + '.fn-share-app{flex:0 0 auto!important}' +
    H + ':is(.x-share-search-wrap,.x-search-input-wrap){display:flex!important;' +
    'align-items:center!important;gap:8px!important;border-radius:999px!important;' +
    'padding:0 14px!important;min-height:46px!important;box-sizing:border-box!important;' +
    'max-width:100%!important}' +
    D + ':is(.x-share-search-wrap,.x-search-input-wrap){background:#33373f!important}' +
    P + ':is(.x-share-search-wrap,.x-search-input-wrap){background:#1c1e21!important}' +
    L + ':is(.x-share-search-wrap,.x-search-input-wrap){background:#eff3f4!important}' +
    H + ':is(.x-share-search-wrap,.x-search-input-wrap) :is(input,.x-search-input){' +
    'background:transparent!important;background-color:transparent!important;' +
    'border:none!important;box-shadow:none!important;border-radius:0!important;' +
    'flex:1 1 auto!important;min-width:0!important;width:auto!important;' +
    'padding:10px 0!important}' +
    H + ':is(.x-share-search-wrap,.x-search-input-wrap) input::placeholder{' +
    'opacity:1!important}' +
    D + ':is(.x-share-search-wrap,.x-search-input-wrap) input{color:#fff!important}' +
    P + ':is(.x-share-search-wrap,.x-search-input-wrap) input{color:#fff!important}' +
    L + ':is(.x-share-search-wrap,.x-search-input-wrap) input{color:#0f1419!important}' +
    /* Nova pasta: cinza leve nos tres temas, nunca branco puro */
    H + '.x-modal .x-btn-outline{background:#d7dbdc!important;' +
    'background-color:#d7dbdc!important;color:#0f1419!important;font-weight:700!important}' +
    /* ===== 5. Composer ===== */
    D + '.x-composer-bottom-dock{background:#26292f!important}' +
    P + '.x-composer-bottom-dock{background:#000!important}' +
    L + '.x-composer-bottom-dock{background:#fff!important}' +
    H + '.x-composer-bottom-dock{box-shadow:none!important}' +
    H + ':is(.x-composer-tools,.x-composer-toolbar) button:not(.x-btn-primary):not(.x-composer-add-thread){' +
    'min-width:44px!important;min-height:44px!important;width:44px!important;' +
    'height:44px!important;flex:0 0 44px!important;display:inline-flex!important;' +
    'align-items:center!important;justify-content:center!important}' +
    H + ':is(.x-composer-tools,.x-composer-toolbar){overflow-x:auto!important;' +
    'scrollbar-width:none!important;flex-wrap:nowrap!important}' +
    H + '.x-composer-submit-area .x-btn-primary{min-width:92px!important;' +
    'min-height:44px!important;padding:0 22px!important;border-radius:999px!important}' +
    H + '.x-composer-submit-area .x-btn-primary:disabled{' +
    'opacity:1!important;background:#8ecdf8!important;color:#0f3a5c!important}' +
    L + '.x-composer-submit-area .x-btn-primary:disabled{' +
    'background:#bfe3fd!important;color:#0f3a5c!important}' +
    /* folha/popover de audiencia na frente da barra inferior */
    H + '.x-popover{z-index:1500!important;border-radius:16px!important}' +
    D + '.x-popover{background:#2f333a!important;color:#fff!important}' +
    P + '.x-popover{background:#141518!important;color:#fff!important}' +
    L + '.x-popover{background:#fff!important;color:#0f1419!important}' +
    H + '.x-compose-page .x-popover{position:fixed!important}' +
    /* ===== 6. Explorar / Amigos / Quem seguir ===== */
    H + '.lt-who{max-width:100%!important;overflow:hidden!important}' +
    H + '.lt-who-row{scroll-padding-left:16px!important;padding-right:16px!important;' +
    'box-sizing:border-box!important}' +
    H + '.lt-who-card{flex:0 0 min(168px,calc(100vw - 64px))!important;' +
    'border-radius:16px!important;box-sizing:border-box!important}' +
    D + '.lt-who-card{background:#2f333a!important}' +
    P + '.lt-who-card{background:#0d0e10!important}' +
    L + '.lt-who-card{background:#f7f9fa!important}' +
    H + '.lt-who-card button{max-width:100%!important;white-space:normal!important}' +
    /* Amigos: dock igual as outras paginas (pagina funcoes z230
       cobria o dock z80); so na rota Amigos o dock sobe. */
    H + 'body.d2a-amigos .scorp-mobile-dock-stack{z-index:260!important}' +
    H + 'body.d2a-amigos .delta-dock{display:flex!important;' +
    'visibility:visible!important;opacity:1!important}' +
    H + 'body.d2a-amigos #scorp-funcoes-page{padding-bottom:76px!important;' +
    'box-sizing:border-box!important}' +
    /* ===== 7. Modal da logo + folha de comentarios ===== */
    H + '.d1837-sheet{border-radius:16px 16px 0 0!important;' +
    'width:min(560px,100vw)!important}' +
    D + '.d1837-sheet{background:#2f333a!important;color:#fff!important}' +
    P + '.d1837-sheet{background:#141518!important;color:#fff!important}' +
    L + '.d1837-sheet{background:#fff!important;color:#0f1419!important}' +
    H + '.d1837-grab{width:44px!important;height:5px!important;' +
    'background:rgba(140,150,160,.75)!important;margin:4px auto 12px!important;' +
    'padding:0!important;background-clip:border-box!important}' +
    H + '.scorp-short-comments-sheet{border-radius:16px 16px 0 0!important;' +
    'overflow:hidden!important}' +
    D + '.scorp-short-comments-sheet{background:#2f333a!important;color:#fff!important}' +
    P + '.scorp-short-comments-sheet{background:#141518!important;color:#fff!important}' +
    L + '.scorp-short-comments-sheet{background:#fff!important;color:#0f1419!important}' +
    H + '.scorp-short-comments-sheet :is(.x-reply-sheet-footer,' +
    '.scorp-pub-right-footer){box-shadow:none!important}' +
    D + '.scorp-short-comments-sheet :is(.x-reply-sheet-footer,' +
    '.scorp-pub-right-footer){background:#2f333a!important}' +
    P + '.scorp-short-comments-sheet :is(.x-reply-sheet-footer,' +
    '.scorp-pub-right-footer){background:#141518!important}' +
    L + '.scorp-short-comments-sheet :is(.x-reply-sheet-footer,' +
    '.scorp-pub-right-footer){background:#fff!important}' +
    /* pause/mudo nao flutuam sobre a folha de comentarios */
    H + 'body:has(.scorp-short-comments-sheet) .scorp-short-mini-controls{' +
    'display:none!important}' +
    /* ===== 8. Perfil: sem barra solida sobre o banner ===== */
    H + '.x-m4a-profile-page .scorp-profile-sticky{' +
    'background:transparent!important;background-color:transparent!important;' +
    'backdrop-filter:none!important;-webkit-backdrop-filter:none!important;' +
    'border:none!important;box-shadow:none!important}' +
    H + '.scorp-profile-sticky .scorp-profile-sticky-bg,' +
    H + '.scorp-profile-sticky .scorp-profile-sticky-banner-bg{' +
    'opacity:0!important;display:none!important}' +
    /* circulos de vidro flutuando sobre o banner */
    H + '.x-m4a-profile-page .scorp-profile-sticky button{' +
    'background:rgba(15,20,25,.42)!important;color:#fff!important;' +
    'backdrop-filter:blur(14px) saturate(1.5)!important;' +
    '-webkit-backdrop-filter:blur(14px) saturate(1.5)!important;' +
    'border:1px solid rgba(255,255,255,.22)!important;border-radius:50%!important;' +
    'width:40px!important;height:40px!important;min-height:40px!important}' +
    L + '.x-m4a-profile-page .scorp-profile-sticky button{' +
    'background:rgba(255,255,255,.55)!important;color:#0f1419!important;' +
    'border-color:rgba(15,20,25,.10)!important}' +
    /* nevoa mais forte: foto clara nao mostra degrau */
    H + '.x-m4a-profile-page .x-profile-banner{' +
    '-webkit-mask-image:linear-gradient(180deg,#000 34%,rgba(0,0,0,.78) 58%,' +
    'rgba(0,0,0,.38) 80%,transparent 99%)!important;' +
    'mask-image:linear-gradient(180deg,#000 34%,rgba(0,0,0,.78) 58%,' +
    'rgba(0,0,0,.38) 80%,transparent 99%)!important}' +
    D + '.x-m4a-profile-page .x-profile-banner::after{' +
    'background:linear-gradient(180deg,rgba(38,41,47,.16),transparent 30%,' +
    'transparent 44%,rgba(38,41,47,.62) 78%,#26292f 100%)!important}' +
    P + '.x-m4a-profile-page .x-profile-banner::after{' +
    'background:linear-gradient(180deg,rgba(0,0,0,.16),transparent 30%,' +
    'transparent 44%,rgba(0,0,0,.62) 78%,#000 100%)!important}' +
    L + '.x-m4a-profile-page .x-profile-banner::after{' +
    'background:linear-gradient(180deg,rgba(255,255,255,.10),transparent 30%,' +
    'transparent 44%,rgba(255,255,255,.68) 78%,#fff 100%)!important}' +
    /* ===== 10. Meu time: folha do tema, radius padrao ===== */
    H + '.d432-fan-modal{border-radius:16px!important}' +
    D + '.d432-fan-modal{background:#2f333a!important;color:#fff!important}' +
    P + '.d432-fan-modal{background:#141518!important;color:#fff!important}' +
    L + '.d432-fan-modal{background:#fff!important;color:#0f1419!important}' +
    H + '.d432-fan-back{background:rgba(0,0,0,.28)!important}' +
    H + '.d432-fan-handle{width:44px;height:5px;border-radius:99px;' +
    'background:rgba(140,150,160,.75);margin:0 auto 14px}' +
    H + '.d432-fan-x{position:absolute;top:10px;right:10px;width:40px;height:40px;' +
    'border:none;border-radius:50%;background:rgba(127,127,127,.20);color:inherit;' +
    'font-size:18px;cursor:pointer;display:flex;align-items:center;justify-content:center}' +
    D + '.d432-fan-modal input{background:#33373f!important;color:#fff!important}' +
    P + '.d432-fan-modal input{background:#1c1e21!important;color:#fff!important}' +
    L + '.d432-fan-modal input{background:#eff3f4!important;color:#0f1419!important}' +
    /* ===== 12. Editar perfil sem vao vazio ===== */
    H + '.d31-edit-top{flex:0 0 auto!important;align-items:flex-start!important;' +
    'padding-top:14px!important}' +
    H + '.d31-edit{gap:14px!important}' +
    H + '.d31-cmds{max-height:none!important;flex:1 1 auto!important}' +
    /* ===== 14. Avatar redondo como os demais ===== */
    H + '.x-m4a-profile-avatar-btn{border-radius:50%!important;overflow:hidden!important}' +
    H + '.x-profile-avatar-lg{border-radius:50%!important;overflow:hidden!important;' +
    'clip-path:circle(50%)!important}' +
    /* ===== 15. Menores: grade/ordenar + Programa de Criadores ===== */
    H + '.d28-tab-menu{border-radius:16px!important;backdrop-filter:none!important;' +
    '-webkit-backdrop-filter:none!important}' +
    D + '.d28-tab-menu{background:#2f333a!important;color:#fff!important}' +
    P + '.d28-tab-menu{background:#141518!important;color:#fff!important}' +
    L + '.d28-tab-menu{background:#fff!important;color:#0f1419!important}' +
    H + '.fn-monet-btn{background:#d7dbdc!important;background-color:#d7dbdc!important;' +
    'color:#0f1419!important;font-weight:700!important}' +
    H + '.fn-monet-btn.fn-blue-btn,.fn-monet-btn.fn-monet-primary{' +
    'background:#1d9bf0!important;background-color:#1d9bf0!important;color:#fff!important}' +
    /* ===== onda 2c: cinza claro nunca com texto branco =====
       "Ver Premium e codigo de acesso" (Personalizar) e Cancelar
       do Meu time: fundo #d7dbdc com texto escuro, nos 3 temas
       (regra botao cinza leve). Selecionado segue azul/branco. */
    H + '.fn-pers .fn-pers-opt:not([aria-pressed="true"]){' +
    'background:#d7dbdc!important;background-color:#d7dbdc!important;' +
    'color:#0f1419!important;-webkit-text-fill-color:#0f1419!important}' +
    H + '.fn-pers .fn-pers-opt:not([aria-pressed="true"]) :is(span,svg){' +
    'color:#0f1419!important;-webkit-text-fill-color:#0f1419!important}' +
    H + '.fn-pers .fn-pers-opt[aria-pressed="true"]{' +
    'background:#1d9bf0!important;background-color:#1d9bf0!important;' +
    'color:#fff!important;-webkit-text-fill-color:#fff!important}' +
    H + '.d432-fan-row button:not(.primary){background:#d7dbdc!important;' +
    'background-color:#d7dbdc!important;color:#0f1419!important;' +
    '-webkit-text-fill-color:#0f1419!important}' +
    H + '.d432-fan-row button.primary{background:#1d9bf0!important;' +
    'background-color:#1d9bf0!important;color:#fff!important;' +
    '-webkit-text-fill-color:#fff!important}';
  document.head.appendChild(css);

  /* ===== JS ===== */
  function onHash() {
    document.body.classList.toggle('d2a-amigos',
      /^#amigos\b/.test(location.hash || ''));
  }
  window.addEventListener('hashchange', onHash);
  onHash();

  /* Fullscreen recem-aberto: controles visiveis e tocaveis ja.
     Observa o overlay nascer; marca fresh por 3s. Reload nao
     restaura overlay/folha: limpa qualquer resto salvo e, se o
     overlay nascer sem toque do usuario nesta carga, fecha. */
  var userOpenedFs = false;
  document.addEventListener('pointerdown', function (e) {
    if (e.target.closest &&
        e.target.closest('.x-video-icon-pill,.x-video-center-play,' +
          'article video,.scorp-short-bar-btn')) userOpenedFs = true;
  }, true);
  document.addEventListener('click', function (e) {
    if (e.target.closest &&
        e.target.closest('.x-video-icon-pill,.x-video-center-play'))
      userOpenedFs = true;
  }, true);
  try {
    ['scorp_shorts_open','scorp_short_open','scorp_overlay_restore',
     'scorp_comments_open'].forEach(function (k) {
      sessionStorage.removeItem(k);
    });
  } catch (e) {}
  var fsSeen = new WeakSet();
  function watchFs() {
    document.querySelectorAll('.scorp-shorts-overlay').forEach(
      function (ov) {
        if (fsSeen.has(ov)) return;
        fsSeen.add(ov);
        if (!userOpenedFs && performance.now() < 6000) {
          /* nasceu sozinho no reload: nao restaura sobre a home */
          var back = ov.querySelector(
            'button[aria-label*="Voltar"],.scorp-short-back-btn');
          if (back) back.click();
          else ov.remove();
          document.querySelectorAll('.scorp-short-comments-sheet')
            .forEach(function (s) { s.remove(); });
          return;
        }
        ov.classList.add('d2a-fs-fresh');
        ov.removeAttribute('data-controls-hidden');
        setTimeout(function () {
          ov.classList.remove('d2a-fs-fresh');
        }, 3200);
      });
  }

  /* Rotulos colados na folha do bundle: garante separador visual
     mesmo quando o meta vem sem margem (CSS acima) e texto certo
     do Sinalizar (sem meta colado). */
  function fixLabels() {
    document.querySelectorAll(
      '.scorp-options-item,.fn-ctx-item').forEach(function (b) {
        var meta = b.querySelector('.scorp-options-item-meta');
        if (meta && !meta.dataset.d2a) {
          meta.dataset.d2a = '1';
          meta.style.marginLeft = 'auto';
          meta.style.paddingLeft = '14px';
        }
      });
  }

  /* Sacar (Carteira): o bind do funcoes morre no re-render.
     Delegacao propria: abre o painel e responde honesto com
     saldo zero (sem Pix real no teste). */
  document.addEventListener('click', function (e) {
    var open = e.target.closest && e.target.closest('#fn-wallet-sacar-open');
    if (open) {
      e.preventDefault(); e.stopPropagation();
      var panel = document.getElementById('fn-wallet-withdraw-panel');
      if (!panel) return;
      var abrir = panel.hidden;
      panel.hidden = !abrir;
      open.setAttribute('aria-expanded', abrir ? 'true' : 'false');
      open.textContent = abrir ? 'Fechar saque' : 'Sacar';
      if (abrir) {
        var note = document.getElementById('fn-wallet-note');
        var balEl = document.querySelector('.fn-monet-wallet strong');
        var bal = balEl ? balEl.textContent.trim() : '';
        if (note && /R\$\s*0,00/.test(bal)) {
          note.textContent = 'Saldo R$ 0,00: ainda não há valor ' +
            'para sacar. Quando uma publicação aprovada creditar, ' +
            'o saque abre aqui. No teste nenhum Pix real sai.';
        }
        panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
      return;
    }
    var confirm = e.target.closest &&
      e.target.closest('#fn-wallet-withdraw');
    if (confirm) {
      var balEl2 = document.querySelector('.fn-monet-wallet strong');
      var bal2 = balEl2 ? balEl2.textContent.trim() : '';
      if (/R\$\s*0,00/.test(bal2)) {
        e.preventDefault(); e.stopPropagation();
        var note2 = document.getElementById('fn-wallet-note');
        if (note2) note2.textContent = 'Saldo R$ 0,00: saque ' +
          'indisponível por enquanto (mínimo R$ 0,54). Nenhum ' +
          'Pix real sai no teste.';
      }
    }
  }, true);

  var scheduled = false;
  function sync() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(function () {
      scheduled = false;
      watchFs();
      fixLabels();
      onHash();
    });
  }
  new MutationObserver(sync).observe(document.documentElement,
    { childList: true, subtree: true });
  sync();
})();
