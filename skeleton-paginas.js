/* Spinner minimalista + Skeleton Loading em todas as páginas
   (pedido do Italo, 2026-12-22; correção no mesmo dia: skeleton NÃO é
   página nem modal — é acoplado na própria página).
   - Spinner discreto: anel fino cinza, pequeno, sem cor de destaque,
     no fim do feed (carregar mais posts) e nos spinners que o app já tem.
   - Skeleton: ao trocar de página, esqueleto pulsante no formato da tela
     (feed, perfil, busca, notificações, DM, comunidades, listas,
     configurações, Premium, post, genérico) renderizado INLINE dentro do
     fluxo da página, logo abaixo do header/topbar real e acima da barra
     inferior real, no lugar onde o conteúdo vai entrar. Sem overlay,
     sem cobrir a tela, sem bloquear toque, sem fundo de modal.
   Identidade Scørp (cinza/preto/branco). Reduce Motion respeitado. */
(function () {
  var css = [
    /* ===== Spinner minimalista (utilitário + spinners existentes) ===== */
    '@keyframes skp-spin{to{transform:rotate(360deg)}}',
    '.scorp-spinner-min{width:22px;height:22px;border-radius:50%;flex:none;' +
      'border:2px solid color-mix(in srgb,var(--text-primary,#e7e9ea) 16%,transparent);' +
      'border-top-color:var(--text-secondary,#8b98a5);animation:skp-spin .75s linear infinite}',
    '.scorp-spinner-min.lg{width:28px;height:28px}',
    '.scorp-spinner-min.sm{width:16px;height:16px;border-width:1.5px}',
    'html:not(#_) .delta-ptr-spinner,html:not(#_) .sds-btn-spinner,' +
      'html:not(#_) .x-composer-spinner,html:not(#_) .scorp-card-export-spinner,' +
      'html:not(#_) .scorp-short-buffering-spinner,html:not(#_) .rx-spinner{' +
      'border-radius:50%!important;border-style:solid!important;' +
      'border-color:color-mix(in srgb,var(--text-primary,#e7e9ea) 16%,transparent)!important;' +
      'border-top-color:var(--text-secondary,#8b98a5)!important;' +
      'animation:skp-spin .75s linear infinite!important;box-shadow:none!important}',
    'html:not(#_) .delta-ptr-spinner{width:24px!important;height:24px!important;border-width:2px!important}',
    'html:not(#_) .sds-btn-spinner,html:not(#_) .x-composer-spinner{width:16px!important;height:16px!important;border-width:1.5px!important}',
    'html:not(#_) .scorp-short-buffering-spinner{width:26px!important;height:26px!important;border-width:2px!important}',
    /* Fim do feed: esqueleto subindo + spinner minimalista embaixo */
    '.skp-load-more{display:flex;justify-content:center;padding:6px 0 26px}',
    /* ===== Skeleton acoplado na página (inline, sem overlay/modal) ===== */
    '@keyframes skp-rise{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}',
    '@keyframes skp-sweep{from{transform:translateX(-100%)}to{transform:translateX(100%)}}',
    '@keyframes skp-pulse{0%,100%{opacity:.6}50%{opacity:1}}',
    /* No fluxo da página, abaixo do header real: sem position fixed,
       sem fundo próprio, sem bloquear toque. */
    '.skp-inline{width:100%;max-width:600px;margin:0 auto;padding-bottom:24px;' +
      'pointer-events:none;align-self:stretch;flex:none}',
    /* Enquanto o esqueleto está acoplado, o conteúdo da página espera
       escondido no mesmo lugar; header/topbar reais continuam visíveis
       e a barra inferior (fora do main) nunca é tocada. */
    '.skp-loading>*:not(.skp-inline):not(.x-sticky-header):not(.x-dm-list-header):not(.x-dm-chat-header){display:none!important}',
    '.skp-sh{background:color-mix(in srgb,var(--text-primary,#e7e9ea) 15%,transparent);' +
      'position:relative;overflow:hidden;animation:skp-pulse 1.6s ease-in-out infinite}',
    '.skp-sh:after{content:"";position:absolute;inset:0;' +
      'background:linear-gradient(90deg,transparent,color-mix(in srgb,var(--text-primary,#e7e9ea) 20%,transparent),transparent);' +
      'transform:translateX(-100%);animation:skp-sweep 1.35s cubic-bezier(.4,0,.2,1) infinite}',
    '.skp-bar{height:12px;border-radius:999px;display:block}',
    '.skp-circle{border-radius:50%;flex:none}',
    '.skp-row{display:flex;gap:12px;padding:14px 16px;align-items:flex-start;animation:skp-rise .55s cubic-bezier(.22,1,.36,1) both}',
    '.skp-col{flex:1;min-width:0;display:flex;flex-direction:column;gap:9px;padding-top:2px}',
    '.skp-media{border-radius:16px;border:1px solid var(--border-subtle,rgba(127,127,127,.18));margin-top:3px}',
    '.skp-actions{display:flex;gap:34px;padding-top:3px}',
    '.skp-act{width:34px;height:16px;border-radius:999px}',
    '.skp-pill{height:44px;border-radius:999px;margin:8px 16px;animation:skp-rise .5s cubic-bezier(.22,1,.36,1) both}',
    '.skp-tabs{display:flex;gap:28px;padding:10px 16px 4px}',
    '.skp-cover{height:132px;margin:0}',
    '.skp-avatar-big{width:84px;height:84px;border-radius:50%;margin:-42px 0 0 16px;' +
      'border:4px solid var(--bg,#0b0c0e);position:relative}',
    '.skp-lines{padding:14px 16px;display:flex;flex-direction:column;gap:10px}',
    '.skp-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:14px 16px}',
    '.skp-card{border-radius:16px;height:148px;animation:skp-rise .55s cubic-bezier(.22,1,.36,1) both}',
    '.skp-seg{display:flex;gap:6px;margin:16px;padding:5px;border-radius:999px;' +
      'background:color-mix(in srgb,var(--text-primary,#e7e9ea) 8%,transparent)}',
    '.skp-seg span{flex:1;height:34px;border-radius:999px}',
    '.skp-set-row{display:flex;align-items:center;gap:16px;padding:15px 16px;animation:skp-rise .5s cubic-bezier(.22,1,.36,1) both}',
    '.skp-chev{margin-left:auto;width:10px;height:10px;border-radius:3px;flex:none}',
    '@media (prefers-reduced-motion:reduce){.scorp-spinner-min{animation-duration:1.6s}' +
      '.skp-sh,.skp-sh:after,.skp-row,.skp-pill,.skp-card,.skp-set-row{animation:none!important}}'
  ].join('\n');
  var style = document.createElement('style');
  style.id = 'skeleton-paginas';
  style.textContent = css;
  document.head.appendChild(style);

  /* ===== Formas de esqueleto por tela ===== */
  function bar(w, h) {
    return '<span class="skp-bar skp-sh" style="width:' + w + (h ? ';height:' + h + 'px' : '') + '"></span>';
  }
  function post(mediaH, lines, delay) {
    var widths = ['100%', '88%', '56%'], bars = '';
    for (var i = 0; i < lines; i++) bars += bar(widths[i % 3]);
    return '<div class="skp-row" style="animation-delay:' + delay + 's" aria-hidden="true">' +
      '<div class="skp-circle skp-sh" style="width:40px;height:40px"></div><div class="skp-col">' +
      '<div style="display:flex;gap:8px;align-items:center">' + bar('118px', 13) + bar('76px', 11) + '</div>' +
      bars + (mediaH ? '<div class="skp-media skp-sh" style="height:' + mediaH + 'px"></div>' : '') +
      '<div class="skp-actions"><span class="skp-act skp-sh"></span><span class="skp-act skp-sh"></span>' +
      '<span class="skp-act skp-sh"></span><span class="skp-act skp-sh"></span></div></div></div>';
  }
  function row(avatar, lines, delay, chev) {
    var widths = ['46%', '82%', '64%'], bars = '';
    for (var i = 0; i < lines; i++) bars += bar(widths[i % 3], i === 0 ? 13 : 11);
    return '<div class="skp-' + (chev ? 'set-row' : 'row') + '" style="animation-delay:' + delay + 's" aria-hidden="true">' +
      '<div class="skp-circle skp-sh" style="width:' + avatar + 'px;height:' + avatar + 'px"></div>' +
      '<div class="skp-col">' + bars + '</div>' +
      (chev ? '<span class="skp-chev skp-sh"></span>' : '') + '</div>';
  }
  var SHAPES = {
    feed: function () {
      return post(196, 2, 0) + post(0, 3, .08) + post(230, 2, .16) + post(0, 2, .24);
    },
    perfil: function () {
      return '<div class="skp-cover skp-sh" aria-hidden="true"></div>' +
        '<div class="skp-avatar-big skp-sh" aria-hidden="true"></div>' +
        '<div class="skp-lines">' + bar('150px', 16) + bar('96px', 12) + bar('88%', 12) + bar('62%', 12) +
        '<div style="display:flex;gap:22px;padding-top:2px">' + bar('84px', 12) + bar('84px', 12) + '</div></div>' +
        '<div class="skp-tabs">' + bar('52px', 14) + bar('76px', 14) + bar('64px', 14) + bar('52px', 14) + '</div>' +
        post(0, 2, .1) + post(180, 2, .18);
    },
    busca: function () {
      return row(40, 2, 0) + row(40, 2, .07) + row(40, 2, .14) + row(40, 2, .21) + row(40, 2, .28);
    },
    notificacoes: function () {
      return row(28, 2, 0) + row(28, 3, .07) + row(28, 2, .14) + row(28, 2, .21) + row(28, 3, .28);
    },
    dm: function () {
      return '<div class="skp-pill skp-sh" aria-hidden="true"></div>' +
        row(48, 2, 0) + row(48, 2, .07) + row(48, 2, .14) + row(48, 2, .21) + row(48, 2, .28);
    },
    comunidades: function () {
      return         '<div class="skp-grid"><div class="skp-card skp-sh"></div><div class="skp-card skp-sh" style="animation-delay:.07s"></div>' +
        '<div class="skp-card skp-sh" style="animation-delay:.14s"></div><div class="skp-card skp-sh" style="animation-delay:.21s"></div></div>' +
        row(40, 2, .28) + row(40, 2, .35);
    },
    listas: function () {
      return row(48, 2, 0) + row(48, 2, .07) + row(48, 2, .14) + row(48, 2, .21);
    },
    configuracoes: function () {
      return '<div class="skp-pill skp-sh" aria-hidden="true"></div>' +
        row(24, 2, 0, true) + row(24, 2, .06, true) + row(24, 2, .12, true) +
        row(24, 2, .18, true) + row(24, 2, .24, true) + row(24, 2, .3, true);
    },
    premium: function () {
      return         '<div class="skp-seg" aria-hidden="true"><span class="skp-sh"></span><span class="skp-sh"></span>' +
        '<span class="skp-sh"></span><span class="skp-sh"></span></div>' +
        '<div class="skp-lines">' + bar('78%', 13) + bar('66%', 13) + bar('84%', 13) + bar('58%', 13) + bar('72%', 13) + '</div>' +
        '<div class="skp-grid"><div class="skp-card skp-sh" style="height:118px"></div>' +
        '<div class="skp-card skp-sh" style="height:118px;animation-delay:.07s"></div></div>' +
        '<div class="skp-pill skp-sh" style="height:50px" aria-hidden="true"></div>';
    },
    post: function () {
      return post(220, 3, 0) + row(40, 2, .12) + row(40, 3, .2) + row(40, 2, .28);
    },
    generico: function () {
      return row(40, 2, 0) + row(40, 2, .07) + row(40, 3, .14) + row(40, 2, .21);
    }
  };

  function shapeFor(hash) {
    var h = (hash || '').replace(/^#\/?/, '').toLowerCase();
    if (h === '' || h.indexOf('home') === 0) return 'feed';
    if (/^(profile|user|@|followers|following|connections)/.test(h) || h.indexOf('/followers') > -1 ||
        h.indexOf('/following') > -1) return 'perfil';
    if (/^(search|explore|hashtag|noticias|esportes|entretenimento)/.test(h)) return 'busca';
    if (/^notifications/.test(h)) return 'notificacoes';
    if (/^(messages|chat|dm)/.test(h)) return 'dm';
    if (/^communities/.test(h)) return 'comunidades';
    if (/^lists/.test(h)) return 'listas';
    if (/^(settings|configurac)/.test(h)) return 'configuracoes';
    if (/^premium/.test(h)) return 'premium';
    if (/^post\//.test(h)) return 'post';
    return 'generico';
  }

  /* ===== Skeleton acoplado: entra na troca de rota, sai com o conteúdo.
     Renderizado dentro da própria página (seção da rota, logo abaixo do
     header real), nunca como overlay/modal por cima da tela. ===== */
  var currentHash = location.hash || '';
  var shownAt = 0, hideTimer = null, checkTimer = null, seq = 0;
  var skelEl = null, skelContainer = null, skelActive = false;

  function contentReady() {
    if (document.querySelector('input[type="password"]')) return true; /* login */
    var root = document.getElementById('root');
    if (!root) return false;
    if (root.querySelector('.scorp-skeleton-list')) return false; /* app ainda carregando */
    return (root.textContent || '').trim().length > 24;
  }

  /* Acopla o esqueleto no fluxo da página: dentro da seção da rota,
     imediatamente abaixo do header/topbar real. Sem header, no topo da
     seção da rota (ou do main). A barra inferior fica fora do main e
     continua visível; o esqueleto ocupa o lugar do conteúdo. */
  function mount() {
    if (!skelEl) return false;
    if (document.contains(skelEl)) return true;
    var main = document.querySelector('.x-main');
    if (!main) return false; /* página ainda montando; tenta de novo no tick */
    var header = main.querySelector('.x-sticky-header, .x-dm-list-header, .x-dm-chat-header');
    var container, after = null;
    if (header && header.parentNode) {
      container = header.parentNode;
      after = header;
    } else {
      var route = main.querySelector('.delta-route-view');
      container = (route && route.firstElementChild) || main;
    }
    if (skelContainer && skelContainer !== container) {
      skelContainer.classList.remove('skp-loading');
    }
    skelContainer = container;
    if (after && after.nextSibling) container.insertBefore(skelEl, after.nextSibling);
    else if (after) container.appendChild(skelEl);
    else container.insertBefore(skelEl, container.firstChild);
    container.classList.add('skp-loading');
    return true;
  }

  function unmount() {
    if (skelContainer) skelContainer.classList.remove('skp-loading');
    if (skelEl && skelEl.parentNode) skelEl.parentNode.removeChild(skelEl);
    skelEl = null;
    skelContainer = null;
    skelActive = false;
  }

  /* A troca de rota do app substitui a seção da página e levaria o
     esqueleto junto: remonta na seção nova na hora, sem piscar. */
  new MutationObserver(function () {
    if (skelActive && skelEl && !document.contains(skelEl)) mount();
  }).observe(document.documentElement, { childList: true, subtree: true });

  function hide(mySeq) {
    if (mySeq !== seq) return;
    clearInterval(checkTimer);
    var wait = Math.max(0, 820 - (Date.now() - shownAt)); /* mínimo visível: o Italo precisa VER o esqueleto */
    clearTimeout(hideTimer);
    hideTimer = setTimeout(function () {
      if (mySeq !== seq) return;
      unmount(); /* conteúdo real entra no mesmo lugar, sem salto */
    }, wait);
  }
  function show(hash) {
    seq++;
    var mySeq = seq;
    unmount();
    shownAt = Date.now();
    skelEl = document.createElement('div');
    skelEl.className = 'skp-inline';
    skelEl.setAttribute('role', 'status');
    skelEl.setAttribute('aria-busy', 'true');
    skelEl.setAttribute('aria-label', 'Carregando');
    skelEl.innerHTML = SHAPES[shapeFor(hash)]();
    skelActive = true;
    mount();
    clearInterval(checkTimer);
    checkTimer = setInterval(function () {
      if (mySeq !== seq) { clearInterval(checkTimer); return; }
      if (skelEl && !document.contains(skelEl)) mount();
      if (contentReady() || Date.now() - shownAt > 2600) hide(mySeq);
    }, 60);
  }

  function segment(hash) {
    return (hash || '').replace(/^#\/?/, '').toLowerCase().split('/')[0];
  }
  window.addEventListener('hashchange', function () {
    var h = location.hash || '';
    if (h === currentHash) return;
    var prev = currentHash;
    currentHash = h;
    /* Só troca de página de verdade: aba/modal/subpágina dentro da mesma
       rota não pisca esqueleto no lugar do conteúdo que já está lá. */
    if (segment(prev) === segment(h)) return;
    show(h);
  });

  /* Primeira abertura fora da home (home tem o boot de posts próprio):
     esqueleto da página até o conteúdo chegar. */
  if (shapeFor(currentHash) !== 'feed' && !contentReady()) show(currentHash);

  /* ===== Spinner minimalista no fim do feed (carregar mais posts) ===== */
  function addLoadSpinner(scope) {
    var sentinels = (scope || document).querySelectorAll('.scorp-feed-load-more-sentinel');
    for (var i = 0; i < sentinels.length; i++) {
      var s = sentinels[i];
      if (s.querySelector('.skp-load-more')) continue;
      var wrap = document.createElement('div');
      wrap.className = 'skp-load-more';
      wrap.setAttribute('role', 'status');
      wrap.setAttribute('aria-label', 'Carregando mais publicações');
      wrap.innerHTML = '<div class="scorp-spinner-min"></div>';
      s.appendChild(wrap);
    }
  }
  addLoadSpinner(document);
  var spinTimer = null;
  new MutationObserver(function () {
    clearTimeout(spinTimer);
    spinTimer = setTimeout(function () { addLoadSpinner(document); }, 60);
  }).observe(document.documentElement, { childList: true, subtree: true });

  /* API p/ outras camadas: spinner e esqueleto sob demanda */
  window.__SCORP_SKELETON__ = {
    spinner: function (size) {
      return '<div class="scorp-spinner-min' + (size ? ' ' + size : '') +
        '" role="status" aria-label="Carregando"></div>';
    },
    shapeFor: shapeFor,
    show: show,
    hide: function () { hide(seq); }
  };
})();
