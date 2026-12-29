/* Dono 29/12 13:22 prints: avatar azul, artigo gigante, coracao
   rosa, linhas, post vazio, barra cortada/destaque, QA vazando,
   perfil banner/avatar/estrela/contadores/afiliados/abas/barra.
   CSS + guardiao leve: so adiciona span/classe proprios, nunca
   remove no do React. Preto/branco, sem azul/rosa (selo Premium
   mantem cor propria inline). */
(function () {
  'use strict';
  if (window.__DONO1323__) return;
  window.__DONO1323__ = true;
  var H = 'html' + ':not(#_)'.repeat(40) + ' ';
  var L = 'html[data-theme="light"]' + ':not(#_)'.repeat(40) + ' ';
  var css = [
    'html{--d240-bg:#000;--d240-text:#e7e9ea;--d240-muted:#71767b;--d240-border:#2f3336;--d240-surface:#16181c;--d240-chip:rgba(231,233,234,.10);--d240-like:#e7e9ea;--fn-heart:#e7e9ea;--fn-accent:#e7e9ea;' +
    '--scorp-blue:#e7e9ea;--sds-blue:#e7e9ea;--ou-primary:#eff3f4}',
    'html[data-theme="light"]{--d240-bg:#fff;--d240-text:#0f1419;--d240-muted:#536471;--d240-border:#eff3f4;--d240-surface:#f7f9f9;--d240-chip:rgba(15,20,25,.08);--d240-like:#0f1419;--fn-heart:#0f1419;' +
    '--fn-accent:#0f1419;--scorp-blue:#0f1419;--sds-blue:#0f1419;--ou-primary:#0f1419}',

    /* avatar: nunca azul solido; foto cobre, sem foto inicial neutra */
    H + ':is(.x-post-avatar-btn,.x-post-avatar,.x-avatar,.x-avatar-36,' +
    '.lt-who-row img,.x-drawer-user-btn img,.x-mobile-avatar-trigger img){' +
    'background:var(--d240-chip)!important;color:var(--d240-text)!important;' +
    'overflow:hidden!important;position:relative!important}',
    H + ':is(.x-post-avatar-btn,.x-post-avatar,.x-avatar) img{' +
    'width:100%!important;height:100%!important;object-fit:cover!important;' +
    'display:block!important;opacity:1!important;visibility:visible!important}',
    H + '.d1323-initial{position:absolute!important;inset:0!important;' +
    'display:flex!important;align-items:center!important;justify-content:center!important;' +
    'font-size:16px!important;font-weight:700!important;color:var(--d240-text)!important;' +
    'background:var(--d240-chip)!important;border-radius:50%!important;pointer-events:none!important}',
    H + '.d1323-img-broken{opacity:0!important}',

    /* artigo compacto, sem card cinza gigante */
    H + ':is(.fn-article-card,.scorp-article-card){border:none!important;' +
    'border-radius:16px!important;background:var(--d240-surface)!important;' +
    'margin:8px 0 4px!important;box-shadow:none!important;overflow:hidden!important}',
    H + ':is(.fn-article-card-body,.fn-art-body,.scorp-article-card-body){' +
    'padding:12px 16px!important;gap:4px!important}',
    H + ':is(.fn-article-title,.fn-art-title,.scorp-article-card-title,.x-post-article-title){' +
    'font-size:17px!important;line-height:22px!important;font-weight:800!important;' +
    'color:var(--d240-text)!important;margin:0!important}',
    H + ':is(.fn-article-excerpt,.fn-art-desc,.scorp-article-card-excerpt){' +
    'font-size:14px!important;line-height:19px!important;color:var(--d240-muted)!important;' +
    'display:-webkit-box!important;-webkit-line-clamp:2!important;-webkit-box-orient:vertical!important;overflow:hidden!important}',
    H + ':is(.fn-article-eyebrow,.fn-art-seal,.scorp-article-eyebrow){' +
    'font-size:13px!important;color:var(--d240-muted)!important}',
    H + '.fn-art-shade{display:none!important}',
    H + '.fn-art-cover{position:static!important;width:100%!important;height:auto!important;' +
    'aspect-ratio:16/9!important;object-fit:cover!important;display:block!important}',

    /* coracao/salvar cor do tema, sem rosa/azul */
    H + ':is(.x-action-btn.liked,.x-action-btn.is-liked,.x-action-btn[aria-pressed="true"],' +
    '.x-post-actions .liked,.x-post-actions .is-liked){color:var(--d240-text)!important}',
    H + ':is(.x-action-btn.liked,.x-action-btn.is-liked) svg,' +
    H + ':is(.x-action-btn.liked,.x-action-btn.is-liked) svg path{' +
    'fill:currentColor!important;stroke:currentColor!important;color:var(--d240-text)!important}',

    /* sem linhas divisorias */
    H + ':is(article.x-post-card,.x-post,.x-post-detail-stats,.x-tabs,.x-profile-tabs,' +
    '.x-m4a-profile-tabs,.x-explore-tabs,.x-composer-toolbar,.x-detail-reply-dock){' +
    'border-top:none!important;border-bottom:none!important;box-shadow:none!important}',
    H + ':is(.x-post-media,.x-media-grid,.x-quote-card){border:none!important}',
    H + '.x-post.is-detail-main .x-post-actions{border-bottom:none!important}',

    /* post vazio / QA vazando */
    H + '.d1323-hide{display:none!important}',

    /* barra pill: dentro da tela, sem destaque ativo */
    '@media (max-width:767px){' +
    H + '.scorp-mobile-dock-stack{left:12px!important;right:12px!important;' +
    'width:auto!important;max-width:calc(100vw - 24px)!important;transform:none!important;' +
    'margin:0!important;box-sizing:border-box!important;overflow:hidden!important}',
    H + '.scorp-mobile-dock-stack :is(.x-mobile-nav-btn.active,.x-mobile-nav-btn.is-active,' +
    '.x-mobile-nav-btn[aria-current]){background:transparent!important;box-shadow:none!important;' +
    'color:var(--d240-text)!important}',
    H + '.scorp-mobile-dock-stack .x-mobile-nav-btn{color:var(--d240-muted)!important;' +
    'background:transparent!important;box-shadow:none!important;min-width:0!important}',
    H + ':is(.x-main,.x-m4a-profile-page,.x-profile-page,.d58-wrap){' +
    'padding-bottom:calc(112px + env(safe-area-inset-bottom,0px))!important}' +
    '}',

    /* perfil: banner contido com nevoa ate o tema */
    H + '.x-profile-banner{width:100%!important;aspect-ratio:3/1!important;' +
    'max-height:200px!important;overflow:hidden!important;position:relative!important;' +
    'background:var(--d240-surface)!important;border:none!important}',
    H + '.x-profile-banner img{width:100%!important;height:100%!important;' +
    'object-fit:cover!important;display:block!important;' +
    '-webkit-mask-image:linear-gradient(180deg,#000 55%,transparent 100%)!important;' +
    'mask-image:linear-gradient(180deg,#000 55%,transparent 100%)!important}',
    H + ':is(.x-profile-avatar,.x-m4a-profile-avatar-btn){margin-top:-44px!important;' +
    'position:relative!important;z-index:2!important;background:var(--d240-chip)!important}',
    /* estrela discreta, sem circulo solto gigante */
    H + '.x-m4a-profile-circle-btn{width:36px!important;height:36px!important;' +
    'min-width:36px!important;background:transparent!important;border:none!important;' +
    'color:var(--d240-muted)!important;box-shadow:none!important}',
    H + '.x-m4a-profile-circle-btn svg{width:20px!important;height:20px!important}',
    /* contadores lado a lado: numero + rotulo na mesma linha */
    H + '.x-profile-stats{display:flex!important;flex-direction:row!important;' +
    'gap:20px!important;align-items:baseline!important;flex-wrap:wrap!important}',
    H + '.x-profile-stat-btn{display:inline-flex!important;flex-direction:row!important;' +
    'gap:4px!important;align-items:baseline!important;font-size:14px!important}',
    /* afiliados discreto */
    H + '.fp-aff-btn{height:32px!important;min-height:32px!important;padding:0 12px!important;' +
    'font-size:13px!important;font-weight:600!important;background:transparent!important;' +
    'color:var(--d240-muted)!important;border:1px solid var(--d240-border)!important;' +
    'margin-top:10px!important}',
    /* abas do perfil com rotulo (sem so icone) */
    H + ':is(.x-m4a-profile-tabs,.x-profile-tabs) :is(button,.scorp-profile-tab,.x-tab){' +
    'display:inline-flex!important;align-items:center!important;justify-content:center!important;' +
    'gap:6px!important;font-size:15px!important;white-space:nowrap!important}',
    H + ':is(.x-m4a-profile-tabs,.x-profile-tabs) button svg{display:none!important}',
    H + '.d1323-tab-label{font-size:15px!important;line-height:20px!important}',
    L + '.x-profile-banner{background:#f7f9f9!important}'
  ].join('\n');
  var st = document.createElement('style');
  st.id = 'dono1323';
  st.textContent = css;
  document.head.appendChild(st);

  var TAB = { posts: 'Posts', replies: 'Respostas', reposts: 'Reposts',
    media: 'Mídia', likes: 'Curtidas', articles: 'Artigos', bookmarks: 'Salvos',
    locked: 'Privado', comments: 'Comentários' };
  function labelTabs() {
    document.querySelectorAll('.x-m4a-profile-tabs button,.x-profile-tabs button,' +
      '.x-m4a-profile-tabs .scorp-profile-tab').forEach(function (b) {
      if (b.querySelector('.d1323-tab-label')) return;
      var txt = (b.textContent || '').trim();
      if (/[A-Za-zÀ-ÿ]{2,}/.test(txt)) return;
      var lab = b.getAttribute('aria-label') || b.getAttribute('title') ||
        b.getAttribute('data-tab') || '';
      var key = lab.toLowerCase().replace(/[^a-z]/g, '');
      var name = TAB[key] || lab;
      if (!name) return;
      var s = document.createElement('span');
      s.className = 'd1323-tab-label';
      s.textContent = name;
      b.appendChild(s);
    });
  }
  function cleanFeed() {
    document.querySelectorAll('article.x-post-card,article.x-post').forEach(function (a) {
      var text = a.querySelector('.x-post-text');
      var hasText = text && (text.textContent || '').trim().length > 0;
      var hasMedia = a.querySelector('.x-post-media,.x-media-grid,img,video,' +
        '.fn-article-card,.scorp-article-card,.x-poll-box,.x-quote-card');
      var isSkeleton = a.querySelector('.scorp-skeleton-post,[class*="skeleton"]');
      if (!hasText && !hasMedia && !isSkeleton && a.querySelector('.x-post-actions'))
        a.classList.add('d1323-hide');
      else a.classList.remove('d1323-hide');
    });
    document.querySelectorAll('.lt-who-row,.x-user-row,li').forEach(function (r) {
      if (/QA\d{4}/.test(r.textContent || '')) r.classList.add('d1323-hide');
    });
  }
  function avatars() {
    document.querySelectorAll('.x-post-avatar-btn,.x-post-avatar,.x-avatar').forEach(function (av) {
      var img = av.querySelector('img');
      var src = img ? (img.getAttribute('src') || '') : '';
      var broken = !img || !src || /a46422e8b30d92c6b236|82024f1e2525f57d7095|72d647d6a32c68978716|default_avatar/.test(src) ||
        (img.complete && img.naturalWidth === 0);
      if (img) img.classList.toggle('d1323-img-broken', !!broken);
      var old = av.querySelector('.d1323-initial');
      if (!broken) { if (old) old.remove(); return; }
      if (old) return;
      var card = av.closest('article,.lt-who-row,.x-user-row') || av.parentElement;
      var nameEl = card && card.querySelector('.x-post-name,.x-post-author-name,[class*="name"]');
      var name = nameEl ? (nameEl.textContent || '').trim() : '';
      var s = document.createElement('span');
      s.className = 'd1323-initial';
      s.textContent = (name[0] || 'S').toUpperCase();
      av.appendChild(s);
    });
  }
  var queued = false;
  function run() {
    queued = false;
    try { labelTabs(); cleanFeed(); avatars(); } catch (e) {}
  }
  function queue() { if (!queued) { queued = true; setTimeout(run, 120); } }
  new MutationObserver(queue).observe(document.documentElement,
    { childList: true, subtree: true });
  queue();
  [400,1200,3000].forEach(function (t) { setTimeout(queue, t); });
  document.addEventListener('error', queue, true);
})();
