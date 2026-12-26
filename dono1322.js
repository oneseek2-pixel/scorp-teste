/* Dono 13:22: tema Branco com varios erros, modal Configuracoes
   ainda abrindo pagina antiga (apagar, nao esconder), site torto.
   Auditoria alinhamento/responsividade SEM redesenhar: mesma
   identidade, cores, tipografia, icones e funcoes. + QA 13:18:
   Videos intermitente no Explorar, Criar conta ilegivel, Esc no
   dialogo Entre, titulo da aba apos curtos. */
(function () {
  'use strict';
  if (window.__DONO1322__) return;
  window.__DONO1322__ = true;
  var H = 'html:not(#_):not(#_):not(#_):not(#_):not(#_):not(#_):not(#_) ';
  var L = 'html[data-theme="light"]:not(#_):not(#_):not(#_):not(#_):not(#_):not(#_) ';
  var css = document.createElement('style');
  css.textContent =
    /* Explorar: botao Videos (longos) nunca pinta — so curtos.
       CSS nesta camada (a primeira das tres) esconde antes do
       primeiro paint, sem remover o no do React (remover em
       intervalo fazia piscar). */
    '[data-testid="scorp-explore-videos-btn"]{display:none!important}' +
    /* ===== 1. estrutura: caixa, margens, sem rolagem lateral ===== */
    '*,*::before,*::after{box-sizing:border-box}' +
    'html,body{max-width:100%;overflow-x:clip}' +
    'img,video,canvas,svg{max-width:100%}' +
    H + ':is(main,.x-main,.x-feed-column,.x-shell){min-width:0!important;max-width:100%!important}' +
    H + 'article{min-width:0!important;max-width:100%!important}' +
    H + 'article :is(p,div,span){overflow-wrap:break-word}' +

    /* ===== 2/3. topbar e categorias: linha rolavel, sem corte torto ===== */
    H + ':is(.x-home-tabs-row,.x-explore-tabs,.x-m4a-profile-tabs){' +
    'display:flex!important;flex-wrap:nowrap!important;overflow-x:auto!important;' +
    'overflow-y:hidden!important;scrollbar-width:none!important;' +
    '-webkit-overflow-scrolling:touch!important;scroll-behavior:smooth!important;' +
    'max-width:100%!important}' +
    H + ':is(.x-home-tabs-row,.x-explore-tabs,.x-m4a-profile-tabs)::-webkit-scrollbar{display:none!important}' +
    H + ':is(.x-home-tabs-row,.x-explore-tabs,.x-m4a-profile-tabs) .x-tab{' +
    'flex:0 0 auto!important;white-space:nowrap!important;min-width:0!important}' +
    H + '.x-sticky-header{max-width:100%!important}' +

    /* ===== 4/5. feed: barra de acoes SEM regra aqui. O grid
       travado do index.html (repeat(4,minmax(0,1fr)) 84px, altura
       fixa, contador com largura reservada) e a trava
       anti-deslocamento; a regra antiga desta camada
       (display:flex + filhos flex:1 + grupo direito
       display:contents) desfazia o grid e os slots mexiam com o
       contador. Nao reintroduzir flex/display:contents aqui. */

    /* ===== 6. cards de Spaces dentro do container ===== */
    H + ':is(.x-space-embed,[class*="space-card"],[class*="spaces-card"]){' +
    'width:100%!important;max-width:100%!important;margin-left:0!important;margin-right:0!important}' +

    /* ===== 7/8. FAB e navegacao inferior: safe-area, 5 areas iguais ===== */
    '@media (max-width:767px){' +
    H + ':is([data-testid="scorp-home-fab"],.scorp-android-fab,#fn-fab){' +
    'right:16px!important;bottom:calc(72px + env(safe-area-inset-bottom,0px))!important}' +
    H + ':is(.x-mobile-bottom-nav,.delta-dock){display:flex!important;width:100%!important;' +
    'max-width:100%!important;padding-bottom:env(safe-area-inset-bottom,0px)!important;' +
    'border-top:1px solid rgba(127,127,127,.28)!important}' +
    H + ':is(.x-mobile-bottom-nav,.delta-dock)>*{flex:1 1 0!important;min-width:0!important;' +
    'display:flex!important;align-items:center!important;justify-content:center!important}' +
    '}' +
    /* dock na cor do tema (seletor antigo nunca casava: html dentro de html) */
    L + ':is(.x-mobile-bottom-nav,.delta-dock,.scorp-mobile-dock-stack){' +
    'background:#fff!important;color:#0f1419!important}' +
    'html[data-theme="dim"]:not(#_):not(#_):not(#_):not(#_):not(#_) ' +
    ':is(.x-mobile-bottom-nav,.delta-dock,.scorp-mobile-dock-stack){' +
    'background:#000!important;color:#fff!important}' +
    L + ':is(.x-mobile-bottom-nav,.delta-dock) button{color:#0f1419!important;background:transparent!important}' +

    /* ===== Branco: superficies que ficavam pretas/cinza escuro ===== */
    L + ':is(.x-left-nav,.x-mobile-drawer,.x-sticky-header,.x-dm-list-header,' +
    '.x-dm-chat-header){background:#fff!important;color:#0f1419!important}' +
    L + ':is(.x-modal,[role="dialog"]):not(.d345-sheet){background:#fff!important;color:#0f1419!important}' +
    L + ':is(input,select,textarea){color:#0f1419!important}' +
    L + '.lt-who-card{background:#f7f9f9!important;color:#0f1419!important}' +
    'html[data-theme="dim"]:not(#_):not(#_):not(#_) .lt-who-card{' +
    'background:rgba(127,127,127,.12)!important}' +
    H + '.lt-who-card img{width:72px!important;height:72px!important;object-fit:cover!important;' +
    'border-radius:50%!important;visibility:visible!important}' +

    /* Criar conta (cadastro): texto na cor do botao, legivel nos 2 temas */
    H + '#scorp-cadastro .cad-btn{color:var(--cad-btn-fg)!important;background:var(--cad-btn-bg)!important}' +
    L + '#scorp-cadastro .cad-btn{color:#fff!important;background:#0f1419!important}' +
    H + '#scorp-cadastro .cad-btn2{color:var(--cad-fg)!important;background:transparent!important}' +

    /* ===== Configuracoes: UM modal. Lista e opcao profunda com a
       MESMA folha colada embaixo; pagina antiga do bundle nunca
       aparece (lista antiga fica fora da tela e e desmontada ao
       voltar pro modal; so o conteudo da opcao entra na folha) ===== */
    H + ':is(#fn-settings-modal,[data-testid="settings-root"],.delta-settings-root){' +
    'position:fixed!important;left:0!important;right:0!important;bottom:0!important;top:auto!important;' +
    'width:100%!important;max-width:560px!important;margin:0 auto!important;' +
    'max-height:88dvh!important;overflow-y:auto!important;overflow-x:hidden!important;' +
    'border-radius:26px 26px 0 0!important;z-index:1205!important;' +
    'padding-bottom:env(safe-area-inset-bottom,0px)!important}' +
    L + ':is(#fn-settings-modal,[data-testid="settings-root"],.delta-settings-root,' +
    '.d345-settings){background:#f4f5f6!important;color:#0f1419!important}' +
    /* cabecalho da opcao profunda: sem moldura preta no Branco */
    L + ':is(.delta-set-header,.delta-set-header-row){background:#f4f5f6!important;color:#0f1419!important}' +
    H + '.delta-set-header{max-width:100%!important;margin:0!important}' +
    H + '.delta-set-header-row{display:flex!important;align-items:center!important;gap:8px!important;' +
    'width:100%!important;max-width:100%!important}' +
    /* busca do modal: uma pilula so, sem fundo duplo deslocado */
    H + '.fn-set-search{display:flex!important;align-items:center!important;gap:8px!important;' +
    'min-width:0!important;flex:1 1 auto!important}' +
    H + '.fn-set-search input{background:transparent!important;border:none!important;' +
    'outline:none!important;box-shadow:none!important;flex:1 1 auto!important;min-width:0!important}' +
    L + '.fn-set-search{background:#e6e8eb!important;color:#0f1419!important}' +
    L + '.fn-set-head{background:#f4f5f6!important;color:#0f1419!important}' +
    /* tema Branco/Escuro: opcao ativa legivel (era preto no preto) */
    H + '.scorp-theme-seg-btn.active{color:#fff!important}' +
    H + '.scorp-theme-seg-btn.active *{color:#fff!important}' +
    /* lista antiga do bundle: nunca visivel, nem no flash da volta */
    H + ':is([data-testid="settings-root"],.delta-settings-root):has(.delta-set-search-wrap){' +
    'visibility:hidden!important;pointer-events:none!important}';
  document.head.appendChild(css);

  /* ===== QA: titulo da aba certo apos curtos/qualquer rota ===== */
  var TITLES = {
    '#home': 'Página Inicial · Scorp', '': 'Página Inicial · Scorp',
    '#explore': 'Explorar · Scorp', '#search': 'Explorar · Scorp',
    '#notifications': 'Notificações · Scorp',
    '#messages': 'Mensagens · Scorp',
    '#shorts': 'Vídeos curtos · Scorp', '#videos': 'Vídeos curtos · Scorp',
    '#settings': 'Configurações · Scorp',
    '#profile': 'Perfil · Scorp', '#compose': 'Postar · Scorp',
    '#bookmarks': 'Itens salvos · Scorp', '#communities': 'Comunidades · Scorp',
    '#premium': 'Premium · Scorp', '#wallet': 'Carteira · Scorp'
  };
  function fixTitle() {
    var h = (location.hash || '').split('/')[0];
    var want = TITLES[h];
    if (want && document.title !== want) document.title = want;
  }

  /* ===== QA: Videos intermitente no Explorar/busca: remover ===== */
  function killExploreVideos() {
    if (!/^#(explore|search)/.test(location.hash || '')) return;
    document.querySelectorAll('button, a').forEach(function (b) {
      /* o botao do Explorar fica no DOM (escondido por CSS acima);
         remover no do React fazia piscar */
      if (b.getAttribute('data-testid') ===
          'scorp-explore-videos-btn') return;
      var t = (b.textContent || '').trim();
      var aria = b.getAttribute('aria-label') || '';
      if (t === 'Vídeos' || aria === 'Abrir página de Vídeos') b.remove();
    });
  }

  /* ===== Quem seguir: avatar quebrado volta ao padrao, card alinhado ===== */
  function fixWhoAvatars() {
    document.querySelectorAll('.lt-who-card img').forEach(function (img) {
      if (img.dataset.d1322) return;
      if (img.classList.contains('fn-img-broken') ||
          getComputedStyle(img).visibility === 'hidden' ||
          (img.complete && img.naturalWidth === 0)) {
        img.dataset.d1322 = '1';
        img.classList.remove('fn-img-broken');
        img.style.removeProperty('visibility');
        img.src = './assets/default_avatar.svg';
      }
    });
  }

  /* ===== QA: Esc fecha o dialogo Entre ===== */
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var dlg = Array.prototype.slice.call(
      document.querySelectorAll('[role="dialog"], .x-modal, .fn-visitor-gate'))
      .find(function (d) {
        var r = d.getBoundingClientRect();
        return r.width > 0 && /Entrar no Scorp/.test(d.textContent || '');
      });
    if (!dlg) return;
    var close = dlg.querySelector(
      '[aria-label="Fechar"], [aria-label="Close"], [aria-label*="fechar" i]');
    if (close) { close.click(); return; }
    var back = dlg.closest('.x-modal-backdrop, [class*="-backdrop"]');
    (back || dlg).remove();
  }, true);

  /* Pagina antiga de Configuracoes: ao voltar pro modal ela sai
     do DOM de vez (rota em cache do bundle a mantinha atras). */
  function purgeOldSettingsPage() {
    if (/^#settings(\/|$)/.test(location.hash || '')) return;
    if (!document.getElementById('fn-settings-modal')) return;
    document.querySelectorAll(
      '[data-testid="settings-root"], .delta-settings-root')
      .forEach(function (r) { r.remove(); });
  }
  function tick() {
    fixTitle(); killExploreVideos(); fixWhoAvatars();
    purgeOldSettingsPage();
  }
  window.addEventListener('hashchange', function () {
    setTimeout(tick, 80); setTimeout(tick, 600);
  });
  setInterval(tick, 1500);
  tick();
})();
