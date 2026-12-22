/* Topbar insana da home (pedido do Italo, 2026-12-22):
   sem painel/modal de fundo — só desfoque em cima, com degradê que
   dissolve no feed; sem linha fininha; "Seu feed"/"Seguindo" viram
   pílula de vidro e somem ao descer a página, voltando ao subir.
   Identidade Scørp (cinza/preto/branco), sem azul. */
(function () {
  var css = [
    /* ===== Só desfoque em cima: sem fundo sólido, sem linha ===== */
    'html:not(#_) .x-sticky-header:has(.x-home-mobile-bar){' +
      'background:linear-gradient(180deg,' +
        'color-mix(in srgb,var(--bg,#0b0c0e) 58%,transparent) 0%,' +
        'color-mix(in srgb,var(--bg,#0b0c0e) 34%,transparent) 72%,' +
        'color-mix(in srgb,var(--bg,#0b0c0e) 0%,transparent) 100%)!important;' +
      '-webkit-backdrop-filter:blur(20px) saturate(1.6)!important;' +
      'backdrop-filter:blur(20px) saturate(1.6)!important;' +
      'border-bottom:none!important;box-shadow:none!important}',
    /* Véu que dissolve a borda do desfoque no conteúdo (sem régua) */
    'html:not(#_) .x-sticky-header:has(.x-home-mobile-bar)::after{' +
      'content:"";position:absolute;left:0;right:0;top:100%;height:22px;' +
      'pointer-events:none;' +
      'background:linear-gradient(180deg,' +
        'color-mix(in srgb,var(--bg,#0b0c0e) 26%,transparent),transparent)}',
    /* ===== Barra de cima: respiro e ícones de vidro ===== */
    'html:not(#_) .x-home-mobile-bar{transition:min-height .38s cubic-bezier(.32,.72,0,1),padding .38s cubic-bezier(.32,.72,0,1)}',
    'html:not(#_) .x-home-mobile-bar .x-avatar{' +
      'box-shadow:0 0 0 1.5px color-mix(in srgb,var(--text-primary,#e7e9ea) 22%,transparent);' +
      'transition:transform .38s cubic-bezier(.32,.72,0,1)}',
    'html:not(#_) .x-home-mobile-bar button{' +
      'transition:transform .38s cubic-bezier(.32,.72,0,1),background .25s ease}',
    /* ===== Seu feed / Seguindo: pílula de vidro, sem linha fininha ===== */
    'html:not(#_) .x-home-tabs-row{border-bottom:none!important;overflow:hidden;' +
      'max-height:72px;opacity:1;transform:translateY(0);' +
      'transition:max-height .42s cubic-bezier(.32,.72,0,1),opacity .3s ease,transform .42s cubic-bezier(.32,.72,0,1)}',
    'html:not(#_) .x-home-tabs-row .x-tabs{' +
      'border-bottom:none!important;border-radius:999px!important;' +
      'margin:2px 16px 12px!important;padding:4px!important;' +
      'background:color-mix(in srgb,var(--text-primary,#e7e9ea) 7%,transparent)!important;' +
      '-webkit-backdrop-filter:blur(14px) saturate(1.4);backdrop-filter:blur(14px) saturate(1.4);' +
      'box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--text-primary,#e7e9ea) 8%,transparent)}',
    'html:not(#_) .x-home-tabs-row .scorp-tab-glider{display:none!important}',
    'html:not(#_) .x-home-tabs-row .x-tab{' +
      'border-radius:999px!important;min-height:44px!important;' +
      'transition:background .3s ease,color .3s ease,transform .18s ease}',
    'html:not(#_) .x-home-tabs-row .x-tab:active{transform:scale(.97)}',
    'html:not(#_) .x-home-tabs-row .x-tab.active{' +
      'background:var(--text-primary,#e7e9ea)!important;color:var(--bg,#0b0c0e)!important;' +
      'font-weight:800!important;box-shadow:0 6px 18px rgba(0,0,0,.28)}',
    /* ===== Desceu a página: as abas somem, a barra encolhe ===== */
    'html.scorp-topbar-compact .x-home-tabs-row{' +
      'max-height:0!important;opacity:0!important;transform:translateY(-14px)!important;' +
      'pointer-events:none!important}',
    'html.scorp-topbar-compact .x-home-mobile-bar{min-height:48px!important;padding-top:2px!important;padding-bottom:2px!important}',
    'html.scorp-topbar-compact .x-home-mobile-bar .x-avatar,' +
    'html.scorp-topbar-compact .x-home-mobile-bar button{transform:scale(.9)}',
    '@media (prefers-reduced-motion:reduce){' +
      'html:not(#_) .x-home-tabs-row,html:not(#_) .x-home-mobile-bar,' +
      'html:not(#_) .x-home-tabs-row .x-tab{transition:none!important}}'
  ].join('\n');
  var style = document.createElement('style');
  style.id = 'topbar-insana';
  style.textContent = css;
  document.head.appendChild(style);

  /* Some ao descer, volta ao subir ou perto do topo. Escuta a janela e
     qualquer contêiner rolável interno (captura), sem travar a rolagem. */
  var lastY = 0, ticking = false, compact = false, ignoreUntil = 0;
  function setCompact(next) {
    if (next === compact) return;
    compact = next;
    document.documentElement.classList.toggle('scorp-topbar-compact', compact);
    /* Colapsar muda a altura da página e o navegador compensa o scroll:
       ignora esse refluxo para não ficar abrindo/fechando em loop. */
    ignoreUntil = Date.now() + 550;
  }
  function onScroll(e) {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var y = window.scrollY || document.documentElement.scrollTop || 0;
      var t = e && e.target;
      if (t && t !== document && t.scrollTop > y) y = t.scrollTop;
      if (!document.querySelector('.x-home-mobile-bar')) { setCompact(false); lastY = y; return; }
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
