/* Skeleton Loading dos posts (pedido do Italo, 2026-12-22; correção no
   mesmo dia: skeleton NÃO é página nem modal — é acoplado na página):
   nada de spinner — os posts já nascem pré-carregados como esqueletos
   (avatar, nome, linhas de texto, mídia, ações) subindo com shimmer,
   renderizados INLINE dentro do fluxo da home, abaixo do header/topbar
   real e acima da barra inferior real, e o conteúdo real entra no
   lugar sem salto. Sem overlay, sem cobrir a tela, sem bloquear toque.
   Camada sobre o design original; identidade Scørp (cinza/preto/branco). */
(function () {
  var css = [
    /* ===== Esqueleto existente do app: subindo + shimmer ===== */
    '@keyframes sk-rise{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}',
    '@keyframes sk-sweep{from{transform:translateX(-100%)}to{transform:translateX(100%)}}',
    '@keyframes sk-pulse{0%,100%{opacity:.62}50%{opacity:1}}',
    'html:not(#_) .scorp-skeleton-post{animation:sk-rise .55s cubic-bezier(.22,1,.36,1) both}',
    'html:not(#_) .scorp-skeleton-list .scorp-skeleton-post:nth-child(2){animation-delay:.07s}',
    'html:not(#_) .scorp-skeleton-list .scorp-skeleton-post:nth-child(3){animation-delay:.14s}',
    'html:not(#_) .scorp-skeleton-list .scorp-skeleton-post:nth-child(4){animation-delay:.21s}',
    'html:not(#_) .scorp-skeleton-list .scorp-skeleton-post:nth-child(5){animation-delay:.28s}',
    'html:not(#_) .scorp-skeleton-shimmer{background:color-mix(in srgb,var(--text-primary) 15%,transparent)!important;animation:sk-pulse 1.6s ease-in-out infinite}',
    'html:not(#_) .scorp-skeleton-shimmer:after{background:linear-gradient(90deg,transparent,color-mix(in srgb,var(--text-primary) 20%,transparent),transparent)!important;animation:sk-sweep 1.35s cubic-bezier(.4,0,.2,1) infinite!important}',
    'html:not(#_) .scorp-skeleton-avatar{width:40px!important;height:40px!important}',
    'html:not(#_) .scorp-skeleton-media{border-radius:16px!important;border:1px solid var(--border-subtle)}',
    /* Sentinela "carregar mais" no fim do feed: esqueleto subindo, sem spinner */
    'html:not(#_) .scorp-feed-load-more-sentinel{height:auto!important;min-height:76px;display:flex;gap:12px;padding:14px 16px;align-items:flex-start}',
    'html:not(#_) .scorp-feed-load-shimmer{animation:sk-rise .5s cubic-bezier(.22,1,.36,1) both}',
    'html:not(#_) .scorp-feed-shimmer-avatar,html:not(#_) .scorp-feed-shimmer-line{background:color-mix(in srgb,var(--text-primary) 15%,transparent)!important;position:relative;overflow:hidden;animation:sk-pulse 1.6s ease-in-out infinite}',
    /* Post real entrando no lugar do esqueleto: sobe suave, sem salto */
    'html:not(#_) .x-post-card.sk-rise-in{animation:sk-rise .5s cubic-bezier(.22,1,.36,1) both}',

    /* ===== Boot pré-carregado acoplado na home (inline, sem overlay) ===== */
    '.sk-boot-inline{width:100%;max-width:600px;margin:0 auto;padding-bottom:24px;pointer-events:none;align-self:stretch;flex:none}',
    /* Conteúdo da página espera escondido no mesmo lugar; header/topbar
       reais continuam visíveis e a barra inferior nunca é tocada. */
    '.sk-boot-loading>*:not(.sk-boot-inline):not(.x-sticky-header):not(.x-dm-list-header):not(.x-dm-chat-header){display:none!important}',
    '.sk-post{display:flex;gap:12px;padding:14px 16px;animation:sk-rise .6s cubic-bezier(.22,1,.36,1) both}',
    '.sk-avatar{width:40px;height:40px;border-radius:50%;flex:none}',
    '.sk-col{flex:1;min-width:0;display:flex;flex-direction:column;gap:9px;padding-top:2px}',
    '.sk-head{display:flex;gap:8px;align-items:center}',
    '.sk-bar{height:12px;border-radius:999px;display:block}',
    '.sk-media{border-radius:16px;border:1px solid var(--border-subtle,rgba(255,255,255,.08));margin-top:3px}',
    '.sk-actions{display:flex;gap:34px;padding-top:3px}',
    '.sk-act{width:34px;height:16px;border-radius:999px}',
    '.sk-shimmer{background:color-mix(in srgb,var(--text-primary,#e7e9ea) 15%,transparent);position:relative;overflow:hidden;animation:sk-pulse 1.6s ease-in-out infinite}',
    '.sk-shimmer:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,transparent,color-mix(in srgb,var(--text-primary,#e7e9ea) 20%,transparent),transparent);transform:translateX(-100%);animation:sk-sweep 1.35s cubic-bezier(.4,0,.2,1) infinite}',
    '@media (prefers-reduced-motion:reduce){.sk-post,.sk-shimmer,.sk-shimmer:after,html:not(#_) .scorp-skeleton-post,html:not(#_) .scorp-skeleton-shimmer,html:not(#_) .scorp-skeleton-shimmer:after,html:not(#_) .x-post-card.sk-rise-in{animation:none!important}}'
  ].join('\n');
  var style = document.createElement('style');
  style.id = 'skeleton-posts';
  style.textContent = css;
  document.head.appendChild(style);

  function skPost(mediaH, lines, delay) {
    var bars = '';
    var widths = ['100%', '88%', '56%'];
    for (var i = 0; i < lines; i++) {
      bars += '<span class="sk-bar sk-shimmer" style="width:' + widths[i % 3] + '"></span>';
    }
    return '<div class="sk-post" style="animation-delay:' + delay + 's" aria-hidden="true">' +
      '<div class="sk-avatar sk-shimmer"></div><div class="sk-col">' +
      '<div class="sk-head"><span class="sk-bar sk-shimmer" style="width:118px;height:13px"></span>' +
      '<span class="sk-bar sk-shimmer" style="width:76px;height:11px"></span></div>' + bars +
      (mediaH ? '<div class="sk-media sk-shimmer" style="height:' + mediaH + 'px"></div>' : '') +
      '<div class="sk-actions"><span class="sk-act sk-shimmer"></span><span class="sk-act sk-shimmer"></span>' +
      '<span class="sk-act sk-shimmer"></span><span class="sk-act sk-shimmer"></span></div>' +
      '</div></div>';
  }

  /* Posts reais sobem ao entrar no lugar do esqueleto (primeiros da lista). */
  function riseInPosts(scope) {
    var posts = (scope || document).querySelectorAll('.x-post-card:not(.sk-rise-in)');
    for (var i = 0; i < posts.length && i < 6; i++) {
      posts[i].style.animationDelay = (i * 0.06) + 's';
      posts[i].classList.add('sk-rise-in');
    }
  }

  /* Quando um esqueleto do app sai de uma lista, os posts que entram sobem. */
  var riseTimer = null;
  new MutationObserver(function (muts) {
    for (var m = 0; m < muts.length; m++) {
      var removed = muts[m].removedNodes;
      for (var n = 0; n < removed.length; n++) {
        var node = removed[n];
        if (node.nodeType === 1 && node.classList &&
            (node.classList.contains('scorp-skeleton-list') ||
             (node.querySelector && node.querySelector('.scorp-skeleton-list')))) {
          clearTimeout(riseTimer);
          riseTimer = setTimeout(function () { riseInPosts(document); }, 30);
          return;
        }
      }
    }
  }).observe(document.documentElement, { childList: true, subtree: true });

  /* ===== Boot: só na home, só se os posts ainda não chegaram.
     Esqueleto acoplado dentro da própria home, abaixo do header real —
     nunca uma tela/overlay por cima do app. ===== */
  var hash = (location.hash || '').replace(/^#\/?/, '');
  var isHome = hash === '' || hash === 'home' || hash.indexOf('home/') === 0;
  if (!isHome) return;
  if (document.querySelector('.x-post-card')) return;

  var boot = document.createElement('div');
  boot.className = 'sk-boot-inline';
  boot.setAttribute('role', 'status');
  boot.setAttribute('aria-busy', 'true');
  boot.setAttribute('aria-label', 'Carregando publicações');
  boot.innerHTML =
    skPost(196, 2, 0) + skPost(0, 3, 0.08) + skPost(230, 2, 0.16) +
    skPost(0, 2, 0.24) + skPost(170, 3, 0.32);

  var bootContainer = null;
  var bootActive = true;
  function stillHome() {
    var h = (location.hash || '').replace(/^#\/?/, '');
    return h === '' || h === 'home' || h.indexOf('home/') === 0;
  }
  var splashHidden = false;
  function hideSplash() {
    if (splashHidden) return;
    splashHidden = true;
    /* O splash de logo sai: quem carrega agora é o esqueleto acoplado. */
    if (window.__SCORP_HIDE_BOOT__) window.__SCORP_HIDE_BOOT__();
  }

  /* Acopla no fluxo da home: dentro da seção da rota, imediatamente
     abaixo do header/topbar real. Sem header, no topo da seção/main. */
  function mountBoot() {
    if (!stillHome()) return false; /* saiu da home: boot não segue junto */
    if (document.contains(boot)) return true;
    var main = document.querySelector('.x-main');
    if (!main) return false; /* home ainda montando; tenta de novo no tick */
    var header = main.querySelector('.x-sticky-header, .x-dm-list-header, .x-dm-chat-header');
    var container, after = null;
    if (header && header.parentNode) {
      container = header.parentNode;
      after = header;
    } else {
      var route = main.querySelector('.delta-route-view');
      container = (route && route.firstElementChild) || main;
    }
    if (bootContainer && bootContainer !== container) {
      bootContainer.classList.remove('sk-boot-loading');
    }
    bootContainer = container;
    if (after && after.nextSibling) container.insertBefore(boot, after.nextSibling);
    else if (after) container.appendChild(boot);
    else container.insertBefore(boot, container.firstChild);
    container.classList.add('sk-boot-loading');
    hideSplash();
    return true;
  }

  /* Se a seção da página for substituída, remonta na nova sem piscar. */
  new MutationObserver(function () {
    if (!bootActive) return;
    if (!stillHome()) { finish(); return; }
    if (!document.contains(boot)) mountBoot();
  }).observe(document.documentElement, { childList: true, subtree: true });

  var started = Date.now();
  var done = false;
  function finish() {
    if (done) return;
    done = true;
    bootActive = false;
    clearInterval(check);
    hideSplash();
    if (bootContainer) bootContainer.classList.remove('sk-boot-loading');
    if (boot.parentNode) boot.parentNode.removeChild(boot);
    riseInPosts(document);
  }
  function ready() {
    if (document.querySelector('input[type="password"]')) return true;
    /* Mínimo visível: sem isso, com posts em cache o esqueleto nem aparece */
    if (Date.now() - started < 900) return false;
    if (document.querySelector('.x-post-card')) return true;
    /* Tela de entrar/criar conta: não é feed, libera na hora. */
    if (document.querySelector('input[type="password"]')) return true;
    var feed = document.querySelector('.x-home-feed');
    var appSkeleton = document.querySelector('.scorp-skeleton-list');
    /* Feed montado, sem esqueleto do app e com texto (estado vazio): libera. */
    if (feed && !appSkeleton && Date.now() - started > 1200 &&
        (feed.textContent || '').trim().length > 0) return true;
    /* Sem feed e sem esqueleto depois de um tempo: é outra tela (login etc.). */
    if (!feed && !appSkeleton && Date.now() - started > 2500) {
      var root = document.getElementById('root');
      if (root && (root.textContent || '').trim().length > 0) return true;
    }
    return false;
  }
  mountBoot();
  var check = setInterval(function () {
    if (!stillHome() || ready() || Date.now() - started > 30000) { finish(); return; }
    if (!document.contains(boot)) mountBoot();
  }, 60);
})();
