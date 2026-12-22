/* Topbar insana (pedido do Italo, 2026-12-22):
   sem painel/modal de fundo e sem linha fininha — só desfoque em
   NEBLINA (fog): o borrão dissolve em degradê, sem borda quadrada.
   "Seu feed"/"Seguindo" em pílula de vidro; ao descer a página eles
   não somem de repente: vão para o lugar da logo, diminuindo e se
   adaptando no caminho, até se fundirem nela. Ao subir, voltam.
   A mesma animação vale para as outras topbars, adaptada por página
   (título/abas encolhem em direção ao centro/topo com neblina).
   Identidade Scørp (cinza/preto/branco), sem azul. */
(function () {
  var EASE = 'cubic-bezier(.32,.72,0,1)';
  var fogBg =
    'radial-gradient(120% 180% at 50% -40%,' +
      'color-mix(in srgb,var(--bg,#0b0c0e) 72%,transparent) 0%,' +
      'color-mix(in srgb,var(--bg,#0b0c0e) 44%,transparent) 46%,' +
      'color-mix(in srgb,var(--bg,#0b0c0e) 0%,transparent) 78%),' +
    'linear-gradient(180deg,' +
      'color-mix(in srgb,var(--bg,#0b0c0e) 56%,transparent) 0%,' +
      'color-mix(in srgb,var(--bg,#0b0c0e) 30%,transparent) 62%,' +
      'color-mix(in srgb,var(--bg,#0b0c0e) 0%,transparent) 100%)';
  var css = [
    /* ===== Neblina em todas as topbars (menos perfil sobre a capa) ===== */
    'html:not(#_) .x-sticky-header:not(.scorp-profile-sticky){' +
      'background:' + fogBg + '!important;' +
      '-webkit-backdrop-filter:blur(22px) saturate(1.55)!important;' +
      'backdrop-filter:blur(22px) saturate(1.55)!important;' +
      'border-bottom:none!important;box-shadow:none!important}',
    /* Véu de neblina que dissolve o desfoque no conteúdo, sem régua */
    'html:not(#_) .x-sticky-header:not(.scorp-profile-sticky)::after{' +
      'content:"";position:absolute;left:-24px;right:-24px;top:calc(100% - 14px);height:44px;' +
      'pointer-events:none;filter:blur(14px);' +
      'background:radial-gradient(90% 100% at 50% 0%,' +
        'color-mix(in srgb,var(--bg,#0b0c0e) 34%,transparent),transparent 72%)}',
    /* DM e demais cabeçalhos fixos no mesmo clima */
    'html:not(#_) .x-dm-list-header,html:not(#_) .x-dm-chat-header{' +
      'background:' + fogBg + '!important;' +
      '-webkit-backdrop-filter:blur(22px) saturate(1.55)!important;' +
      'backdrop-filter:blur(22px) saturate(1.55)!important;border-bottom:none!important}',

    /* ===== Home: barra de cima e logo ===== */
    'html:not(#_) .x-home-mobile-bar{transition:min-height .45s ' + EASE + ',padding .45s ' + EASE + '}',
    'html:not(#_) .x-home-mobile-bar .x-avatar{' +
      'box-shadow:0 0 0 1.5px color-mix(in srgb,var(--text-primary,#e7e9ea) 22%,transparent);' +
      'transition:transform .45s ' + EASE + '}',
    'html:not(#_) .x-home-mobile-bar button{' +
      'transition:transform .45s ' + EASE + ',background .25s ease}',
    'html:not(#_) .x-home-brand-btn{transition:transform .5s ' + EASE + ',opacity .4s ease;transform-origin:center}',
    /* A logo recebe as abas: cresce um tico quando elas chegam nela */
    'html.scorp-topbar-compact .x-home-brand-btn{transform:scale(1.14)}',
    'html.scorp-topbar-compact .x-home-mobile-bar{min-height:48px!important;padding-top:2px!important;padding-bottom:2px!important}',
    'html.scorp-topbar-compact .x-home-mobile-bar .x-avatar,' +
    'html.scorp-topbar-compact .x-home-mobile-bar .x-icon-btn{transform:scale(.9)}',

    /* ===== Seu feed / Seguindo: pílula de vidro ===== */
    'html:not(#_) .x-home-tabs-row{border-bottom:none!important;overflow:visible;' +
      'max-height:72px;transition:max-height .5s ' + EASE + '}',
    'html:not(#_) .x-home-tabs-row .x-tabs{' +
      'border-bottom:none!important;border-radius:999px!important;' +
      'margin:2px 16px 12px!important;padding:4px!important;' +
      'background:color-mix(in srgb,var(--text-primary,#e7e9ea) 7%,transparent)!important;' +
      '-webkit-backdrop-filter:blur(16px) saturate(1.45);backdrop-filter:blur(16px) saturate(1.45);' +
      'box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--text-primary,#e7e9ea) 8%,transparent);' +
      'transform-origin:50% 0;' +
      'transition:transform .52s ' + EASE + ',opacity .34s ease .14s,filter .45s ease}',
    'html:not(#_) .x-home-tabs-row .scorp-tab-glider{display:none!important}',
    'html:not(#_) .x-home-tabs-row .x-tab{' +
      'border-radius:999px!important;min-height:44px!important;' +
      'transition:background .3s ease,color .3s ease,transform .18s ease,font-size .4s ease}',
    'html:not(#_) .x-home-tabs-row .x-tab:active{transform:scale(.97)}',
    'html:not(#_) .x-home-tabs-row .x-tab.active{' +
      'background:var(--text-primary,#e7e9ea)!important;color:var(--bg,#0b0c0e)!important;' +
      'font-weight:800!important;box-shadow:0 6px 18px rgba(0,0,0,.28)}',
    /* Desceu: as abas vão para o lugar da logo, diminuindo e se
       adaptando (encolhem, sobem e dissolvem na neblina até a logo) */
    'html.scorp-topbar-compact .x-home-tabs-row{max-height:0!important;pointer-events:none!important}',
    'html.scorp-topbar-compact .x-home-tabs-row .x-tabs{' +
      'transform:translateY(-64px) scale(.34,.52)!important;opacity:0!important;filter:blur(6px)!important}',

    /* ===== Outras topbars: mesma animação, adaptada por página ===== */
    'html:not(#_) .x-sticky-header .x-header-bar{transition:min-height .45s ' + EASE + ',padding .45s ' + EASE + '}',
    'html:not(#_) .x-sticky-header .x-header-title{transition:transform .45s ' + EASE + ',font-size .45s ease;transform-origin:left center}',
    'html:not(#_) .x-sticky-header .x-header-subtitle{transition:opacity .3s ease,transform .45s ' + EASE + '}',
    'html:not(#_) .x-sticky-header .x-icon-btn{transition:transform .45s ' + EASE + '}',
    'html.scorp-topbar-compact .x-sticky-header:not(:has(.x-home-mobile-bar)) .x-header-bar{' +
      'min-height:48px!important;padding-top:4px!important;padding-bottom:4px!important}',
    'html.scorp-topbar-compact .x-sticky-header:not(:has(.x-home-mobile-bar)) .x-header-title{' +
      'transform:scale(.9)}',
    'html.scorp-topbar-compact .x-sticky-header:not(:has(.x-home-mobile-bar)) .x-header-subtitle{' +
      'opacity:0!important;transform:translateY(-6px) scale(.92)}',
    'html.scorp-topbar-compact .x-sticky-header:not(:has(.x-home-mobile-bar)) .x-icon-btn{' +
      'transform:scale(.92)}',
    /* Abas de outras páginas (DM, Spaces, explorar): encolhem rumo ao topo */
    'html:not(#_) .x-dm-tabs,html:not(#_) .sp-tabs-underline,html:not(#_) .x-explore-tabs{' +
      'transform-origin:50% 0;transition:transform .5s ' + EASE + ',opacity .35s ease}',
    'html.scorp-topbar-compact .x-dm-tabs,html.scorp-topbar-compact .sp-tabs-underline,' +
    'html.scorp-topbar-compact .x-explore-tabs{transform:translateY(-8px) scale(.96,.9);opacity:.92}',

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
