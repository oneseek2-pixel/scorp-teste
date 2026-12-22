/* Topbar insana (pedido do Italo, 2026-12-22):
   Transparent Header + Backdrop Blur (Glass Blur) + Sticky Header em
   todas as topbars, adaptado por página: cabeçalho transparente sobre
   o conteúdo, desfoque do que passa por trás dissolvendo em NEBLINA
   (fog, degradê com máscara — sem borda quadrada, sem linha fininha)
   e fixo durante a rolagem.
   "Seu feed"/"Seguindo" em pílula de vidro; ao descer a página eles
   sobem diminuindo e FICAM no lugar da logo, visíveis e clicáveis
   (correção: antes dissolviam/sumiam). A logo cede o lugar enquanto
   as abas estão lá; ao subir, as abas voltam e a logo reaparece.
   Identidade Scørp (cinza/preto/branco), sem azul. */
(function () {
  var EASE = 'cubic-bezier(.32,.72,0,1)';
  /* Véu de vidro: cor do fundo bem diluída, sumindo para baixo */
  var fogBg =
    'radial-gradient(120% 190% at 50% -45%,' +
      'color-mix(in srgb,var(--bg,#0b0c0e) 66%,transparent) 0%,' +
      'color-mix(in srgb,var(--bg,#0b0c0e) 38%,transparent) 48%,' +
      'color-mix(in srgb,var(--bg,#0b0c0e) 0%,transparent) 80%),' +
    'linear-gradient(180deg,' +
      'color-mix(in srgb,var(--bg,#0b0c0e) 50%,transparent) 0%,' +
      'color-mix(in srgb,var(--bg,#0b0c0e) 24%,transparent) 60%,' +
      'color-mix(in srgb,var(--bg,#0b0c0e) 0%,transparent) 100%)';
  /* Todas as topbars do app (home, páginas, subpáginas, DM, S9 e as
     páginas próprias). O perfil sobre a capa entra adaptado abaixo. */
  var HEADERS =
    '.x-sticky-header:not(.scorp-profile-sticky),' +
    '.scorp-subpage-header,.x-dm-list-header,.x-dm-chat-header,' +
    '.x-dm-pane-header,.s9-head,.rx4-head';
  function scoped(sel) {
    return sel.split(',').map(function (s) {
      return 'html:not(#_) ' + s;
    }).join(',');
  }
  var css = [
    /* ===== Transparent + Glass Blur + Sticky em todas as topbars ===== */
    scoped(HEADERS) + '{' +
      'position:sticky!important;top:0!important;z-index:40!important;' +
      'background:transparent!important;' +
      'border-bottom:none!important;box-shadow:none!important;' +
      'overflow:visible!important}',
    /* O vidro mora num pseudo estendido para baixo do cabeçalho, com
       máscara em degradê: o desfoque dissolve na neblina em vez de
       terminar numa borda quadrada. Fica atrás do conteúdo da barra. */
    scoped(HEADERS.split(',').map(function (s) { return s + '::before'; }).join(',')) + '{' +
      'content:"";position:absolute;left:0;right:0;top:0;bottom:-30px;' +
      'z-index:-1;pointer-events:none;' +
      'background:' + fogBg + ';' +
      '-webkit-backdrop-filter:blur(20px) saturate(1.5);' +
      'backdrop-filter:blur(20px) saturate(1.5);' +
      '-webkit-mask-image:linear-gradient(180deg,#000 0%,#000 58%,transparent 100%);' +
      'mask-image:linear-gradient(180deg,#000 0%,#000 58%,transparent 100%)}',
    /* Perfil sobre a capa: transparente; vidro/neblina só quando a
       barra fixa aparece rolando (adaptado à página) */
    'html:not(#_) .scorp-profile-sticky{' +
      'position:sticky!important;top:0!important;background:transparent!important;' +
      'border-bottom:none!important;box-shadow:none!important}',
    'html:not(#_) .scorp-profile-sticky.is-scrolled,' +
    'html:not(#_) .scorp-profile-sticky.show-name{' +
      '-webkit-backdrop-filter:blur(20px) saturate(1.5)!important;' +
      'backdrop-filter:blur(20px) saturate(1.5)!important;' +
      'background:' + fogBg + '!important}',

    /* ===== Home: barra de cima e logo ===== */
    'html:not(#_) .x-home-mobile-bar{position:relative;z-index:2;' +
      'transition:min-height .45s ' + EASE + ',padding .45s ' + EASE + '}',
    'html:not(#_) .x-home-mobile-bar .x-avatar{' +
      'box-shadow:0 0 0 1.5px color-mix(in srgb,var(--text-primary,#e7e9ea) 22%,transparent);' +
      'transition:transform .45s ' + EASE + '}',
    'html:not(#_) .x-home-mobile-bar button{' +
      'transition:transform .45s ' + EASE + ',background .25s ease,opacity .3s ease}',
    'html:not(#_) .x-home-brand-btn{transition:transform .45s ' + EASE + ',opacity .3s ease;transform-origin:center}',
    /* Desceu: a logo cede o lugar para as abas (quem some é a logo,
       nunca as abas) e volta quando as abas descem de novo */
    'html:not(#_).scorp-topbar-compact .x-home-brand-btn{' +
      'transform:scale(.62)!important;opacity:0!important;pointer-events:none!important}',
    'html:not(#_).scorp-topbar-compact .x-home-mobile-bar{min-height:48px!important;padding-top:2px!important;padding-bottom:2px!important}',
    'html:not(#_).scorp-topbar-compact .x-home-mobile-bar .x-avatar,' +
    'html:not(#_).scorp-topbar-compact .x-home-mobile-bar .x-icon-btn{transform:scale(.92)}',

    /* ===== Seu feed / Seguindo: pílula de vidro ===== */
    'html:not(#_) .x-home-tabs-row{border-bottom:none!important;overflow:visible;' +
      'position:relative;z-index:3;max-height:72px;transition:max-height .5s ' + EASE + '}',
    'html:not(#_) .x-home-tabs-row .x-tabs{' +
      'border-bottom:none!important;border-radius:999px!important;' +
      'margin:2px 16px 12px!important;padding:4px!important;' +
      'background:color-mix(in srgb,var(--text-primary,#e7e9ea) 7%,transparent)!important;' +
      '-webkit-backdrop-filter:blur(16px) saturate(1.45);backdrop-filter:blur(16px) saturate(1.45);' +
      'box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--text-primary,#e7e9ea) 8%,transparent);' +
      'opacity:1!important;filter:none!important;' +
      'transform-origin:50% 50%;' +
      'transition:transform .52s ' + EASE + ',background .3s ease}',
    'html:not(#_) .x-home-tabs-row .scorp-tab-glider{display:none!important}',
    'html:not(#_) .x-home-tabs-row .x-tab{' +
      'border-radius:999px!important;min-height:44px!important;' +
      'transition:background .3s ease,color .3s ease,transform .18s ease}',
    'html:not(#_) .x-home-tabs-row .x-tab:active{transform:scale(.97)}',
    'html:not(#_) .x-home-tabs-row .x-tab.active{' +
      'background:var(--text-primary,#e7e9ea)!important;color:var(--bg,#0b0c0e)!important;' +
      'font-weight:800!important;box-shadow:0 6px 18px rgba(0,0,0,.28)}',
    /* Desceu: as abas sobem diminuindo e FICAM no lugar da logo —
       visíveis (opacity 1, sem blur), clicáveis e sem dissolver.
       A linha colapsa para o conteúdo subir, mas a pílula continua
       desenhada por cima, centrada onde ficava a logo. */
    'html:not(#_).scorp-topbar-compact .x-home-tabs-row{max-height:0!important;pointer-events:none!important}',
    'html:not(#_).scorp-topbar-compact .x-home-tabs-row .x-tabs{' +
      'transform:translate3d(0,-18px,0) scale(.66,.76)!important;' +
      'opacity:1!important;filter:none!important;pointer-events:auto!important;' +
      'background:color-mix(in srgb,var(--text-primary,#e7e9ea) 12%,transparent)!important;' +
      'box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--text-primary,#e7e9ea) 14%,transparent),' +
        '0 10px 28px rgba(0,0,0,.32)!important}',

    /* ===== Outras topbars: mesma animação, adaptada por página ===== */
    'html:not(#_) .x-sticky-header .x-header-bar{transition:min-height .45s ' + EASE + ',padding .45s ' + EASE + '}',
    'html:not(#_) .x-sticky-header .x-header-title{transition:transform .45s ' + EASE + ';transform-origin:left center}',
    'html:not(#_) .x-sticky-header .x-header-subtitle{transition:opacity .3s ease,transform .45s ' + EASE + '}',
    'html:not(#_) .x-sticky-header .x-icon-btn{transition:transform .45s ' + EASE + '}',
    'html:not(#_).scorp-topbar-compact .x-sticky-header:not(:has(.x-home-mobile-bar)) .x-header-bar{' +
      'min-height:48px!important;padding-top:4px!important;padding-bottom:4px!important}',
    'html:not(#_).scorp-topbar-compact .x-sticky-header:not(:has(.x-home-mobile-bar)) .x-header-title{' +
      'transform:scale(.92)}',
    'html:not(#_).scorp-topbar-compact .x-sticky-header:not(:has(.x-home-mobile-bar)) .x-header-subtitle{' +
      'opacity:0!important;transform:translateY(-6px) scale(.94)}',
    'html:not(#_).scorp-topbar-compact .x-sticky-header:not(:has(.x-home-mobile-bar)) .x-icon-btn{' +
      'transform:scale(.94)}',
    /* Abas de outras páginas (DM, Spaces, explorar): encolhem rumo ao
       topo e continuam visíveis, sem sumir */
    'html:not(#_) .x-dm-tabs,html:not(#_) .sp-tabs-underline,html:not(#_) .x-explore-tabs{' +
      'transform-origin:50% 0;transition:transform .5s ' + EASE + '}',
    'html:not(#_).scorp-topbar-compact .x-dm-tabs,html:not(#_).scorp-topbar-compact .sp-tabs-underline,' +
    'html:not(#_).scorp-topbar-compact .x-explore-tabs{transform:translateY(-6px) scale(.97,.92);opacity:1!important}',

    '@media (prefers-reduced-motion:reduce){' +
      'html:not(#_) .x-home-tabs-row,html:not(#_) .x-home-tabs-row .x-tabs,' +
      'html:not(#_) .x-home-mobile-bar,html:not(#_) .x-home-brand-btn,' +
      'html:not(#_) .x-sticky-header .x-header-title,' +
      'html:not(#_) .x-dm-tabs,html:not(#_) .sp-tabs-underline{transition:none!important}}',
    'html[data-reduce-motion="true"]:not(#_) .x-home-tabs-row .x-tabs{transition:none!important}'
  ].join('\n');
  var style = document.createElement('style');
  style.id = 'topbar-insana';
  style.textContent = css;
  document.head.appendChild(style);

  /* Compacta ao descer, volta ao subir ou perto do topo. Vale para
     qualquer página com topbar; escuta janela e contêineres internos. */
  var lastY = 0, ticking = false, compact = false, ignoreUntil = 0;
  function setCompact(next) {
    if (next === compact) return;
    compact = next;
    document.documentElement.classList.toggle('scorp-topbar-compact', compact);
    /* Colapsar muda a altura da página e o navegador compensa o scroll:
       ignora esse refluxo para não ficar abrindo/fechando em loop. */
    ignoreUntil = Date.now() + 600;
  }
  function onScroll(e) {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var y = window.scrollY || document.documentElement.scrollTop || 0;
      var t = e && e.target;
      if (t && t !== document && t.scrollTop > y) y = t.scrollTop;
      if (Date.now() < ignoreUntil) { lastY = y; return; }
      if (y > lastY + 6 && y > 150) setCompact(true);
      else if (y < lastY - 40 || y < 70) setCompact(false);
      lastY = y;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  document.addEventListener('scroll', onScroll, { passive: true, capture: true });
  window.addEventListener('hashchange', function () {
    lastY = 0;
    setCompact(false);
  });
})();
