/* Leva dono 28/12 23:53 + reforco 23:55 + QA 00:03.
   Causa raiz do video: camadas antigas mantem snapshot/veil da
   pagina anterior, folhas com fundo translucido e z-index abaixo
   de post/dock/guest-bar, FAB que muda de icone por pagina,
   azul/rosa de camadas velhas vencendo o botao branco/preto e
   nos duplicados (Quem seguir, folha, login, estado vazio)
   inseridos por observers sem remover o anterior.
   Esta camada e a ultima: remove fantasma/duplicado, folha
   sempre acima de tudo (uma so, opaca, max 80%), FAB unico +,
   azul so selo Premium, coracao/salvar na cor do tema (cor so
   Premium), Configuracoes subpagina em pagina cheia sem fundo
   de modal, busca -> perfil, anonimo sem prova/teste de cache
   velho. Padrao OpenUI (respiro, tamanho certo, sem linhas),
   identidade Scorp, tres temas. */
(function () {
  'use strict';
  if (window.__DONO2353__) return;
  window.__DONO2353__ = true;
  var H = 'html' + ':not(#_)'.repeat(24) + ' ';
  var API = 'https://scorp-teste-api.oneseek2.workers.dev';

  function token() {
    try { return localStorage.getItem('scorp_auth_token_v1') || ''; }
    catch (e) { return ''; }
  }
  function snapshot() {
    try {
      var s = JSON.parse(localStorage.getItem(
        'scorp_session_snapshot_v1') || 'null');
      return (s && s.user) ? s : null;
    } catch (e) { return null; }
  }
  function meHandle() {
    var s = snapshot();
    return s && s.user ? String(s.user.username || '') : '';
  }
  function isPremium() {
    var s = snapshot();
    var t = s && s.user ? s.user.premiumTier : '';
    return !!t && t !== 'none';
  }
  var TEST_HANDLE = /^(prova|teste|qa|auditoria|cloudflare)/i;
  var PUBLIC_OK = { scorp: 1, italoyy: 1, italoy: 1 };

  var css = document.createElement('style');
  css.id = 'dono2353-style';
  css.textContent =
    /* ===== tokens por tema ===== */
    'html[data-theme="dim"]{--d53-bg:#000000;--d53-surface:#16181c;' +
    '--d53-text:#f5f7fa;--d53-muted:#a7b0ba;--d53-primary:#ffffff;' +
    '--d53-on-primary:#0f1419;--d53-chip:rgba(127,140,152,.22)}' +
    'html[data-theme="lights-out"]{--d53-bg:#000000;' +
    '--d53-surface:#16181c;--d53-text:#f5f7fa;--d53-muted:#8b98a5;' +
    '--d53-primary:#ffffff;--d53-on-primary:#0f1419;' +
    '--d53-chip:rgba(127,140,152,.24)}' +
    'html[data-theme="light"]{--d53-bg:#ffffff;' +
    '--d53-surface:#f2f4f6;--d53-text:#0f1419;--d53-muted:#536471;' +
    '--d53-primary:#0f1419;--d53-on-primary:#ffffff;' +
    '--d53-chip:rgba(15,20,25,.07)}' +

    /* ===== 1 fantasma/duplicacao: sem snapshot, sem transicao
       de pagina, pagina antiga nunca visivel atras da nova ===== */
    H + '.scorp-stack-snapshot,' + H + '.scorp-stack-snapshot-host,' +
    H + '.scorp-stack-snapshot-inner,' +
    H + '.scorp-stack-snapshot-view,' + H + '.scorp-stack-scrim,' +
    H + '.scorp-nav-veil{display:none!important}' +
    H + '.delta-route-view,' + H + '.delta-subpage-push,' +
    H + '.delta-subpage-pop,' + H + '.x-main>*,' +
    H + '.scorp-route-stage>*{animation:none!important;' +
    'transition:none!important;transform:none!important;' +
    'opacity:1!important}' +
    H + 'article.x-post-card{transform:none!important;' +
    'transition:none!important;z-index:auto!important}' +
    H + '.d53-hide{display:none!important}' +

    /* ===== conforto OpenUI: respiro, sem linhas, texto legivel */
    H + 'article.x-post-card{border:none!important;' +
    'border-bottom:none!important;box-shadow:none!important;' +
    'padding:14px 16px!important;background:transparent!important}' +
    H + 'hr{border:none!important;background:transparent!important}' +
    H + 'button{min-height:40px}' +
    H + 'input,' + H + 'textarea{border:none!important;' +
    'outline:none!important}' +
    H + 'input:focus,' + H + 'textarea:focus{outline:none!important;' +
    'box-shadow:0 0 0 2px var(--d53-text)!important}' +

    /* ===== azul fora (so selo Premium): primario branco/preto */
    H + '.d53-primary{background:var(--d53-primary)!important;' +
    'background-color:var(--d53-primary)!important;' +
    'color:var(--d53-on-primary)!important;' +
    'border-color:transparent!important}' +
    H + '.d53-primary *{color:var(--d53-on-primary)!important;' +
    '-webkit-text-fill-color:var(--d53-on-primary)!important}' +
    H + '.d53-noblue{color:var(--d53-text)!important;' +
    '-webkit-text-fill-color:var(--d53-text)!important;' +
    'border-color:transparent!important;outline-color:' +
    'var(--d53-text)!important}' +
    H + '.d53-noblue svg{color:var(--d53-text)!important}' +
    H + ':focus-visible{outline:2px solid var(--d53-text)!important;' +
    'outline-offset:2px}' +
    /* coracao curtido e salvar: cor do tema, nunca rosa/azul */
    H + 'button[aria-label*="Descurtir"],' +
    H + 'button[aria-label*="descurtir"],' +
    H + '.x-post-action.is-liked,' + H + '.is-liked,' +
    H + 'button[aria-label*="Remover dos salvos"],' +
    H + 'button[aria-label*="remover dos salvos"],' +
    H + '.is-bookmarked{color:var(--d53-text)!important}' +
    H + 'button[aria-label*="Descurtir"] svg,' +
    H + '.is-liked svg,' + H + '.is-bookmarked svg{' +
    'color:var(--d53-text)!important;fill:var(--d53-text)!important;' +
    'stroke:var(--d53-text)!important}' +
    /* toast/pill azul (Feed demorando) vira primario */
    H + '.d1418-retry{background:var(--d53-primary)!important;' +
    'color:var(--d53-on-primary)!important}' +

    /* ===== 2 FAB unico + , fora de onde cobre acao ===== */
    H + '#fn-fab,' + H + '.scorp-android-fab,' +
    H + '[data-testid="scorp-home-fab"]{' +
    'background:var(--d53-primary)!important;' +
    'color:var(--d53-on-primary)!important;border:none!important;' +
    'width:56px!important;height:56px!important;' +
    'border-radius:50%!important;z-index:900!important;' +
    'right:16px!important;transform:none!important;' +
    'transition:none!important;animation:none!important;' +
    'bottom:calc(84px + env(safe-area-inset-bottom,0px))!important;' +
    'box-shadow:0 8px 24px rgba(0,0,0,.28)!important}' +
    H + '#fn-fab *,' + H + '.scorp-android-fab *{' +
    'color:var(--d53-on-primary)!important}' +
    /* perfil (@ cobria compartilhar), post, config, conversa,
       compor e modal aberto: sem FAB */
    'html[data-d53-route="profile"] #fn-fab,' +
    'html[data-d53-route="profile"] .scorp-android-fab,' +
    'html[data-d53-route="profile"] [data-testid="scorp-home-fab"],' +
    'html[data-d53-route="post"] #fn-fab,' +
    'html[data-d53-route="post"] .scorp-android-fab,' +
    'html[data-d53-route="post"] [data-testid="scorp-home-fab"],' +
    'html[data-d53-route="settings"] #fn-fab,' +
    'html[data-d53-route="settings"] .scorp-android-fab,' +
    'html[data-d53-route="settings"] [data-testid="scorp-home-fab"],' +
    'html[data-d53-route="chat"] #fn-fab,' +
    'html[data-d53-route="chat"] .scorp-android-fab,' +
    'html[data-d53-route="chat"] [data-testid="scorp-home-fab"],' +
    'html.d53-modal-open #fn-fab,' +
    'html.d53-modal-open .scorp-android-fab,' +
    'html.d53-modal-open [data-testid="scorp-home-fab"],' +
    'html.d53-composing #fn-fab,' +
    'html.d53-composing .scorp-android-fab,' +
    'html.d53-composing [data-testid="scorp-home-fab"],' +
    'html.d53-who-visible' + ':not(#_)'.repeat(24) +
    ' .scorp-android-fab,' +
    'html.d53-who-visible' + ':not(#_)'.repeat(24) +
    ' [data-testid="scorp-home-fab"],' +
    'html.d53-who-visible' + ':not(#_)'.repeat(24) + ' #fn-fab' +
    '{display:none!important}' +

    /* ===== 3 Quem seguir: no fluxo, cartao inteiro, snap ===== */
    H + '.lt-who{position:static!important;z-index:auto!important;' +
    'max-width:100%!important;overflow:hidden!important;' +
    'border:none!important;padding:18px 0 10px!important;' +
    'background:transparent!important}' +
    H + '.lt-who h2{font-size:19px!important;margin:0 16px 12px!important}' +
    H + '.lt-who-row{display:flex!important;gap:12px!important;' +
    'overflow-x:auto!important;padding:2px 16px 12px!important;' +
    'scroll-snap-type:x mandatory!important;' +
    'scroll-padding-left:16px!important;scrollbar-width:none}' +
    H + '.lt-who-row::-webkit-scrollbar{display:none}' +
    H + '.lt-who-card{flex:0 0 min(168px,74vw)!important;' +
    'scroll-snap-align:start!important;border:none!important;' +
    'background:var(--d53-surface)!important;' +
    'color:var(--d53-text)!important;border-radius:20px!important;' +
    'padding:18px 14px!important;text-align:center!important;' +
    'display:flex!important;flex-direction:column!important;' +
    'align-items:center!important;box-sizing:border-box!important}' +
    H + '.lt-who-card img{width:64px!important;height:64px!important;' +
    'border-radius:50%!important;object-fit:cover!important}' +
    H + '.lt-who-card button{margin-top:auto!important;' +
    'background:var(--d53-primary)!important;' +
    'color:var(--d53-on-primary)!important;border:none!important;' +
    'border-radius:999px!important;padding:9px 24px!important;' +
    'font-weight:700!important;min-height:40px!important}' +
    H + '.lt-who-card button.on{background:var(--d53-chip)!important;' +
    'color:var(--d53-text)!important}' +

    /* ===== 4/5 perfil ===== */
    H + '.x-profile-banner{background:linear-gradient(180deg,' +
    'var(--d53-surface),var(--d53-bg))!important;' +
    'border:none!important}' +
    H + '.x-profile-banner::after{background:linear-gradient(' +
    '180deg,transparent,var(--d53-bg))!important}' +
    H + '.x-avatar,' + H + '[class*="avatar"] img,' +
    H + 'img[class*="avatar"]{border-radius:50%!important;' +
    'object-fit:cover!important;background:var(--d53-chip)!important}' +
    /* selo dourado mantem quadrado arredondado */
    H + '[class*="gold"] img,' + H + 'img[class*="gold"]{' +
    'border-radius:22%!important}' +
    H + '.x-m4a-profile-tabs{overflow-x:auto!important;' +
    'scrollbar-width:none;border:none!important}' +
    H + '.x-m4a-profile-tabs .x-tab{border:none!important;' +
    'min-height:52px!important}' +
    H + '.d53-tab-label{display:block!important;font-size:11px!important;' +
    'line-height:1.2!important;font-weight:600!important;' +
    'color:var(--d53-muted)!important;margin-top:2px!important}' +
    H + '.x-tab[aria-selected="true"] .d53-tab-label,' +
    H + '.x-tab.active .d53-tab-label{color:var(--d53-text)!important}' +

    /* ===== 6 artigo compacto no tema, sem cinza gigante ===== */
    H + '.scorp-article-card,' + H + '.fn-article-card,' +
    H + '[class*="article-card"]{background:var(--d53-surface)!important;' +
    'color:var(--d53-text)!important;border:none!important;' +
    'border-radius:16px!important;padding:12px 14px!important;' +
    'max-height:180px!important;overflow:hidden!important}' +

    /* ===== 7 detalhe do post ===== */
    'html[data-d53-route="post"] main{padding-bottom:' +
    'calc(150px + env(safe-area-inset-bottom,0px))!important}' +
    H + '[class*="post-detail"] [class*="tab"],' +
    H + '[class*="replies-tab"],' + H + '[class*="sort-tab"]{' +
    'border:none!important}' +
    H + '[class*="post-detail"] [class*="tab"][aria-selected="true"],' +
    H + '[class*="post-detail"] [class*="tab"].active{' +
    'background:var(--d53-chip)!important;' +
    'color:var(--d53-text)!important;border-radius:999px!important;' +
    'box-shadow:none!important}' +
    H + '[class*="post-metrics"],' + H + '[class*="metrics-row"]{' +
    'border:none!important}' +

    /* ===== 8 folha/modal: acima de tudo, um so, opaca, 80% === */
    H + '.scorp-options-backdrop,' + H + '.scorp-sheet-backdrop,' +
    H + '.x-modal-backdrop,' + H + '.x-reply-sheet-backdrop,' +
    H + '.fn-ctx-backdrop,' + H + '.d1837-back,' + H + '.lt-back{' +
    'position:fixed!important;inset:0!important;' +
    'z-index:2147482000!important;' +
    'background:rgba(0,0,0,.38)!important;' +
    'animation:none!important;transition:none!important}' +
    H + '.scorp-options-sheet,' + H + '.scorp-repost-sheet,' +
    H + '.x-modal,' + H + '.x-reply-sheet,' + H + '.d1837-sheet,' +
    H + '.lt-sheet,' + H + '.ca-sheet{' +
    'background:var(--d53-surface)!important;' +
    'color:var(--d53-text)!important;border:none!important;' +
    'max-height:72dvh!important;overflow-y:auto!important;' +
    'overscroll-behavior:contain!important;' +
    'box-shadow:0 18px 50px rgba(0,0,0,.35)!important}' +
    H + '.scorp-options-item,' + H + '[class*="sheet"] button,' +
    H + '.scorp-options-list>*{border:none!important;' +
    'border-bottom:none!important;min-height:48px!important}' +
    /* post em cima do modal dos 3 pontinhos: fora */
    H + '.scorp-options-head,' +
    H + '.scorp-repost-sheet-preview,' + H + '.fn-ctx-preview' +
    '{display:none!important}' +
    H + 'video,' + H + '[class*="video"],' + H + '[class*="short"]' +
    '{border:none!important;outline:none!important;' +
    'box-shadow:none!important}' +
    H + '.fn-art,' + H + '.fn-art *{background:transparent!important;' +
    'color:var(--d53-text)!important}' +
    H + '.fn-art{background:var(--d53-surface)!important}' +
    /* nada acima da folha: guest bar, dock, topbar somem atras */
    'html.d53-modal-open .scorp-guest-web-bar,' +
    'html.d53-modal-open .scorp-mobile-dock-stack,' +
    'html.d53-modal-open .x-mobile-bottom-nav' +
    '{display:none!important}' +
    /* PC: folha contida, nao cobre nav lateral (Amigos) */
    '@media (min-width:768px){' +
    H + '.scorp-options-sheet,' + H + '.scorp-repost-sheet,' +
    H + '.x-modal,' + H + '.ca-sheet{' +
    'max-width:min(560px,92vw)!important;margin-left:auto!important;' +
    'margin-right:auto!important;left:0!important;right:0!important}' +
    '}' +
    /* Configuracoes e PAGINA: subpagina cheia, sem fundo modal */
    'html[data-d53-route="settings"] .x-modal-backdrop,' +
    'html[data-d53-route="settings"] .scorp-options-backdrop,' +
    'html[data-d53-route="settings"] .scorp-sheet-backdrop,' +
    'html[data-d53-route="settings"] #scorp-funcoes-modal{' +
    'background:var(--d53-bg)!important}' +
    'html[data-d53-route="settings"] .x-modal,' +
    'html[data-d53-route="settings"] .scorp-options-sheet,' +
    'html[data-d53-route="settings"] #scorp-funcoes-modal .x-modal{' +
    'position:fixed!important;inset:0!important;width:100%!important;' +
    'max-width:100%!important;height:100dvh!important;' +
    'max-height:100dvh!important;border-radius:0!important;' +
    'background:var(--d53-bg)!important;box-shadow:none!important;' +
    'margin:0!important}' +

    /* ===== 9 barras estaveis + safe-area ===== */
    H + '.x-mobile-bottom-nav,' + H + '.delta-dock,' +
    H + '.scorp-mobile-dock-stack{transform:none!important;' +
    'transition:none!important;animation:none!important;' +
    'opacity:1!important;border:none!important;' +
    'padding-bottom:env(safe-area-inset-bottom,0px)!important;' +
    'z-index:800!important}' +
    H + '.x-home-mobile-bar,' + H + '[class*="topbar"],' +
    H + '.x-topbar{transform:none!important;transition:none!important;' +
    'animation:none!important;opacity:1!important;border:none!important;' +
    'padding-top:env(safe-area-inset-top,0px)!important;' +
    'z-index:800!important}' +
    /* padrao catalogo: glass legivel so em barras/pills,
       modal continua opaco; composer pill flutuante */
    H + '.x-mobile-bottom-nav,' + H + '.x-home-mobile-bar{' +
    'background:var(--d53-bg)!important;opacity:.96!important;' +
    'backdrop-filter:blur(14px)!important;' +
    '-webkit-backdrop-filter:blur(14px)!important}' +
    H + '[class*="composer"] textarea,' +
    H + '[class*="reply"] textarea{border-radius:999px!important;' +
    'background:var(--d53-surface)!important;padding:12px 16px!important}' +
    '@media (max-width:767px){' + H + 'main{padding-bottom:' +
    'calc(92px + env(safe-area-inset-bottom,0px))!important}}';
  document.head.appendChild(css);

  /* ---------- rota ---------- */
  function route() {
    var h = (location.hash || '').replace(/^#\/?/, '');
    var r = 'other';
    if (/^profile(\/|$)/.test(h)) r = 'profile';
    else if (/^(post|status)\//.test(h)) r = 'post';
    else if (/^settings(\/|$)/.test(h)) r = 'settings';
    else if (/^messages\/.+/.test(h)) r = 'chat';
    else if (h === 'home' || h === '') r = 'home';
    document.documentElement.setAttribute('data-d53-route', r);
    return r;
  }

  /* ---------- anonimo: purga cache velho prova/teste (v35) -- */
  function purgeAnonCache() {
    if (token()) return;
    try {
      if (localStorage.getItem('scorp_d53_anon_v35')) return;
      var raw = localStorage.getItem('x_complete_app_state_v1');
      if (raw) {
        var st = JSON.parse(raw);
        if (st && Array.isArray(st.users)) {
          var keep = {};
          st.users = st.users.filter(function (u) {
            var ok = u && PUBLIC_OK[String(u.username || '')
              .toLowerCase()];
            if (ok) keep[u.id] = 1;
            return ok;
          });
          if (Array.isArray(st.posts))
            st.posts = st.posts.filter(function (p) {
              return p && keep[p.authorId];
            });
          localStorage.setItem('x_complete_app_state_v1',
            JSON.stringify(st));
        }
      }
      localStorage.setItem('scorp_d53_anon_v35', '1');
    } catch (e) {}
  }

  /* ---------- sessao valida: wizard/guest nao cobrem o app -- */
  var sessionChecked = false;
  function checkSession() {
    if (sessionChecked || !token()) return;
    sessionChecked = true;
    fetch(API + '/api/auth/me', {
      headers: { Authorization: 'Bearer ' + token() }
    }).then(function (r) { return r.json(); }).then(function (d) {
      if (d && d.authenticated) {
        document.documentElement.classList.add('d53-logged');
        var wiz = document.getElementById('scorp-cadastro');
        if (wiz) wiz.style.display = 'none';
        document.querySelectorAll('.scorp-guest-web-bar,.scorp-guest-bar')
          .forEach(function (el) { el.remove(); });
      }
    }).catch(function () {});
  }

  /* ---------- azul -> primario (sweep, selo Premium fora) --- */
  function isBlue(rgb) {
    var m = /rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/
      .exec(rgb || '');
    if (!m) return false;
    var r = +m[1], g = +m[2], b = +m[3];
    var a = m[4] === undefined ? 1 : +m[4];
    return a > 0.5 && b > 180 && b - r > 90 && g > 90 && g < 200;
  }
  function isPink(rgb) {
    var m = /rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(rgb || '');
    if (!m) return false;
    return +m[1] > 200 && +m[2] < 90 && +m[3] > 90 && +m[3] < 180;
  }
  function sweepBlue(root) {
    var els = (root || document).querySelectorAll(
      'button,a,[role="button"],[role="switch"],[role="tab"]');
    els.forEach(function (el) {
      if (el.dataset.d53swept) return;
      el.dataset.d53swept = '1';
      if (el.closest('.x-verified-icon,[class*="verified"],' +
          '[class*="premium-badge"]')) return;
      var c = getComputedStyle(el);
      if (isBlue(c.backgroundColor)) el.classList.add('d53-primary');
      else if (isBlue(c.color) || isBlue(c.borderTopColor) ||
               isBlue(c.outlineColor))
        el.classList.add('d53-noblue');
      if (!isPremium() && isPink(c.color))
        el.classList.add('d53-noblue');
    });
  }

  /* ---------- avatar azul quadrado -> neutro redondo -------- */
  function fixAvatars() {
    document.querySelectorAll('img').forEach(function (img) {
      var src = img.getAttribute('src') || '';
      if (src.indexOf('data:image/svg') === 0 &&
          /1d9bf0|29,155,240/i.test(decodeURIComponent(src))) {
        img.src = './assets/default_avatar.svg';
      }
      if (/avatar/i.test(img.className || '') && !img.alt)
        img.alt = '';
    });
  }

  /* ---------- duplicados e fantasmas ------------------------ */
  function dedupe() {
    document.querySelectorAll(
      '.scorp-stack-snapshot,.scorp-stack-snapshot-host,' +
      '.scorp-nav-veil,.scorp-stack-scrim')
      .forEach(function (el) { el.remove(); });
    /* uma pagina visivel por vez */
    var views = [].slice.call(document.querySelectorAll(
      '.delta-route-view')).filter(function (el) {
        return el.getClientRects().length;
      });
    if (views.length > 1) {
      var keepView = views.reduce(function (a, b) {
        return (b.textContent || '').length >
          (a.textContent || '').length ? b : a;
      });
      views.forEach(function (el) {
        if (el !== keepView) el.classList.add('d53-hide');
        else el.classList.remove('d53-hide');
      });
    }
    /* Quem seguir uma vez */
    var whos = document.querySelectorAll('.lt-who');
    for (var i = 1; i < whos.length; i++) whos[i].remove();
    /* estado vazio uma vez */
    var seenEmpty = false;
    document.querySelectorAll('h1,h2,h3,div,p').forEach(function (el) {
      if (el.children.length) return;
      if ((el.textContent || '').trim() === 'Ainda não há posts') {
        if (seenEmpty) {
          el.classList.add('d53-hide');
          var sib = el.nextElementSibling;
          if (sib && /publicar|aparecer/i.test(sib.textContent || ''))
            sib.classList.add('d53-hide');
        } else seenEmpty = true;
      }
    });
    /* um modal/folha por vez: fica o ultimo */
    var backs = [].slice.call(document.querySelectorAll(
      '.scorp-options-backdrop,.x-modal-backdrop,' +
      '.scorp-sheet-backdrop,.x-reply-sheet-backdrop'))
      .filter(function (el) { return el.getClientRects().length; });
    var modalOpen = backs.length > 0 ||
      !!document.querySelector('#scorp-funcoes-modal .x-modal');
    document.documentElement.classList.toggle(
      'd53-modal-open', modalOpen);
    if (backs.length > 1)
      backs.slice(0, -1).forEach(function (el) { el.remove(); });
    /* itens duplicados dentro da folha ao rolar */
    document.querySelectorAll('.scorp-options-list').forEach(
      function (list) {
        var seen = {};
        list.querySelectorAll('.scorp-options-item,button')
          .forEach(function (item) {
            var key = (item.textContent || '').trim()
              .replace(/\s+/g, ' ');
            if (!key) return;
            if (seen[key]) item.remove();
            else seen[key] = 1;
          });
      });
  }

  /* ---------- Quem seguir / feed publico sem prova ---------- */
  function followingIds() {
    var set = {};
    try {
      var st = JSON.parse(localStorage.getItem(
        'x_complete_app_state_v1') || 'null');
      (st && st.followingIds || []).forEach(function (id) {
        set[id] = 1;
      });
      var me = snapshot();
      var myId = me && me.user ? me.user.id : '';
      var edges = (st && st.followEdges) || {};
      Object.keys(edges).forEach(function (k) {
        var v = edges[k];
        var from = (v && (v.fromId || v.followerId)) ||
          k.split('>')[0];
        var to = (v && (v.toId || v.followingId)) || k.split('>')[1];
        if (from === myId && to) set[to] = 1;
      });
      (st && st.users || []).forEach(function (u) {
        if (u && set[u.id]) set['@' + u.username] = 1;
      });
    } catch (e) {}
    return set;
  }
  function filterTestAccounts() {
    var anon = !token();
    /* cartoes Quem seguir (inline e trilho): prova/teste fora */
    document.querySelectorAll('.lt-who-card').forEach(function (card) {
      var m = /@([\w.]+)/.exec(card.textContent || '');
      if (m && TEST_HANDLE.test(m[1]) && !PUBLIC_OK[m[1].toLowerCase()])
        card.remove();
    });
    var following = followingIds();
    document.querySelectorAll(
      '[data-lt-follow]').forEach(function (b) {
        var handle = b.getAttribute('data-lt-follow') || '';
        if (following['@' + handle] &&
            b.textContent.trim() !== 'Seguindo') {
          b.textContent = 'Seguindo';
          b.classList.add('on');
        }
      });
    /* feed anonimo: post de prova/teste de cache velho fora;
       post sem corpo (sem texto/midia/artigo) fora */
    document.querySelectorAll('article.x-post-card').forEach(
      function (card) {
        var handleEl = card.querySelector(
          '.x-post-handle,[class*="handle"]');
        var handle = handleEl
          ? (handleEl.textContent || '').replace('@', '').trim()
          : '';
        if (!handle) {
          var m = /@([\w.]+)/.exec(card.textContent || '');
          handle = m ? m[1] : '';
        }
        if (anon && handle && TEST_HANDLE.test(handle) &&
            !PUBLIC_OK[handle.toLowerCase()]) {
          card.classList.add('d53-hide');
          return;
        }
        var body = card.querySelector(
          '.x-post-text,[class*="post-body"]');
        var hasMedia = card.querySelector(
          'video,[class*="article-card"],[class*="fn-art"],' +
          '[class*="quote"]') ||
          [].some.call(card.querySelectorAll('img'), function (im) {
            return im.getBoundingClientRect().width > 60;
          });
        if ((!body || !body.textContent.trim()) && !hasMedia &&
            !card.classList.contains('fn-ctx-preview'))
          card.remove();
        /* "Mostrar este fio" com nome */
        card.querySelectorAll('button,a').forEach(function (b) {
          if ((b.textContent || '').trim() === 'Mostrar este fio' &&
              handle)
            b.textContent = 'Mostrar fio de @' + handle;
        });
      });
  }

  /* ---------- perfil ---------------------------------------- */
  function fixProfile() {
    if (route() !== 'profile') return;
    var h = (location.hash || '').replace(/^#\/?profile\/?/, '');
    var own = !h || h === meHandle();
    /* Ingressou so nos detalhes (fora de dialog) */
    document.querySelectorAll('span,div,p').forEach(function (el) {
      if (el.children.length) return;
      if (/^Ingressou em/.test((el.textContent || '').trim()) &&
          !el.closest('[role="dialog"],.x-modal,.scorp-options-sheet'))
        el.classList.add('d53-hide');
    });
    if (own) {
      /* sem ... junto da estrela no cabecalho do proprio perfil */
      document.querySelectorAll(
        '[class*="profile-actions"] button,' +
        '[class*="profile-header"] button').forEach(function (b) {
          var label = b.getAttribute('aria-label') || '';
          if (/mais opções|opções do perfil/i.test(label) &&
              !b.closest('article'))
            b.classList.add('d53-hide');
        });
    }
    /* rotulo visivel discreto nas abas de icone */
    document.querySelectorAll(
      '.x-m4a-profile-tabs .x-tab').forEach(function (tab) {
        if (tab.querySelector('.d53-tab-label')) return;
        var label = tab.getAttribute('aria-label') ||
          tab.getAttribute('title') || '';
        if (!label || tab.textContent.trim()) return;
        var s = document.createElement('span');
        s.className = 'd53-tab-label';
        s.textContent = label;
        tab.appendChild(s);
      });
    /* "Voces tem conexao" sem bolinha solta */
    document.querySelectorAll('span').forEach(function (el) {
      if (el.children.length) return;
      var t = (el.textContent || '').trim();
      if ((t === '·' || t === '•' || t === '.') &&
          /conex/i.test((el.parentElement || {}).textContent || ''))
        el.classList.add('d53-hide');
    });
  }

  /* ---------- FAB: icone unico + ---------------------------- */
  function fixFab() {
    var fab = document.getElementById('fn-fab');
    if (fab && !fab.querySelector('.d53-plus')) {
      fab.innerHTML = '<svg class="d53-plus" width="26" height="26" ' +
        'viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
        'stroke-width="2.2" stroke-linecap="round" aria-hidden="true">' +
        '<path d="M12 5v14M5 12h14"/></svg>';
    }
  }

  /* ---------- busca -> perfil (QA 00:03) -------------------- */
  document.addEventListener('click', function (e) {
    var row = e.target.closest &&
      e.target.closest('[class*="search"] [class*="item"],' +
        '[class*="search-result"],[class*="user-row"],' +
        '.scorp-search-dropdown-item,.scorp-search-item');
    if (!row) return;
    if (e.target.closest('button') &&
        /seguir|seguindo/i.test(e.target.closest('button')
          .textContent || '')) return;
    var m = /@([\w.]+)/.exec(row.textContent || '');
    if (!m) return;
    e.preventDefault();
    e.stopPropagation();
    location.hash = '#profile/' + encodeURIComponent(m[1]);
  }, true);

  /* composer focado: FAB fora */
  document.addEventListener('focusin', function (e) {
    if (e.target.matches &&
        e.target.matches('textarea,[contenteditable="true"]'))
      document.documentElement.classList.add('d53-composing');
  });
  document.addEventListener('focusout', function () {
    setTimeout(function () {
      var a = document.activeElement;
      if (!a || !a.matches ||
          !a.matches('textarea,[contenteditable="true"]'))
        document.documentElement.classList.remove('d53-composing');
    }, 150);
  });

  /* ---------- ciclo ----------------------------------------- */
  var scheduled = false, last = 0;
  function run() {
    route();
    dedupe();
    filterTestAccounts();
    fixProfile();
    fixFab();
    var whoEl = document.querySelector('.lt-who');
    if (whoEl) {
      var wr = whoEl.getBoundingClientRect();
      document.documentElement.classList.toggle('d53-who-visible',
        wr.top < innerHeight && wr.bottom > 0);
    } else document.documentElement.classList.remove(
      'd53-who-visible');
    document.querySelectorAll('button,[role="button"]').forEach(
      function (b) {
        if ((b.textContent || '').trim() === 'Cinza escuro')
          b.classList.add('d53-hide');
      });
    fixAvatars();
    sweepBlue(document);
    checkSession();
  }
  function tick() {
    if (scheduled) return;
    var wait = Math.max(0, 220 - (Date.now() - last));
    scheduled = true;
    setTimeout(function () {
      scheduled = false;
      last = Date.now();
      try { run(); } catch (e) { console.error('dono2353', e); }
    }, wait);
  }
  /* temas so Preto e Branco (dono 00:13): cinza migra p/ Preto */
  try {
    var bootTheme = localStorage.getItem('scorp_theme_boot');
    if (document.documentElement.getAttribute('data-theme') === 'dim') {
      var target = bootTheme === 'light' ? 'light' : 'lights-out';
      document.documentElement.setAttribute('data-theme', target);
      localStorage.setItem('scorp_theme_boot', target);
      localStorage.setItem('scorp_theme_choice', '1');
    }
  } catch (e) {}
  purgeAnonCache();
  new MutationObserver(tick).observe(document.documentElement, {
    childList: true, subtree: true
  });
  window.addEventListener('hashchange', tick);
  tick();
  var bootTicks = 0;
  var bootTimer = setInterval(function () {
    tick();
    if (++bootTicks > 10) clearInterval(bootTimer);
  }, 1500);
})();
