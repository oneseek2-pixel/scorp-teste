/* Video dono 29/12 14:57: paginas sobrepostas fantasma
   (feed/perfil/Amigos/Bate-papo/menu), skeleton + Sem posts,
   folha/compartilhar/detalhe duplicados, Publicar anuncio
   duplicado com Saiba mais/FAB sobre a barra, zoom.
   Causa: varias camadas anexam nos fora do React (pagina
   funcoes fixa, formulario Ads no main, folhas) e nao removem
   ao trocar de rota; toques rapidos empilham folha/modal.
   Esta camada e a ultima: UMA rota e UM modal por vez.
   Nunca remove no do React (removeChild = tela preta):
   so nos de camada e duplicados de folha. */
(function () {
  'use strict';
  if (window.__DONO1555__) return;
  window.__DONO1555__ = true;
  var H = 'html' + ':not(#_)'.repeat(24) + ' ';

  var css = document.createElement('style');
  css.id = 'dono1555-style';
  css.textContent =
    /* zoom: iOS amplia ao focar campo <16px; fonte 16 evita.
       Double-tap zoom fora, pinch continua do sistema. */
    H + 'input,' + H + 'select,' + H + 'textarea{' +
    'font-size:16px!important}' +
    H + 'body{touch-action:manipulation}' +
    /* fantasma: snapshot da pagina anterior nunca visivel */
    H + '.scorp-stack-snapshot-host,' +
    H + '.scorp-stack-snapshot-view,' +
    H + '.scorp-stack-scrim,' + H + '.scorp-swipe-back-scrim,' +
    H + '.scorp-nav-veil{display:none!important}' +
    /* pagina de camada opaca de verdade, acima do bundle e
       abaixo de folha/modal; barra inferior continua visivel */
    H + '#scorp-funcoes-page{background:var(--bg,#000)!important;' +
    'z-index:230!important;overscroll-behavior:contain}' +
    /* folha/modal: um so, opaco, sem pagina vazando por tras */
    H + '.fn-ctx-backdrop,' + H + '.x-modal-backdrop,' +
    H + '.scorp-options-backdrop,' +
    H + '.x-reply-sheet-backdrop{z-index:1400!important}' +
    H + '.x-modal{max-height:calc(100dvh - 24px)!important;' +
    'overflow-y:auto!important;box-sizing:border-box!important}' +
    /* compartilhar: handle unico, Enviar dentro, rotulo sem
       quebrar em 3 linhas */
    H + '.x-modal .scorp-sheet-handle ~ .scorp-sheet-handle,' +
    H + '.x-modal .scorp-drag-handle ~ .scorp-drag-handle' +
    '{display:none!important}' +
    H + '.x-modal button{max-width:100%!important;' +
    'box-sizing:border-box!important}' +
    /* FAB nunca sobre folha/modal/menu/pagina de camada */
    'html.d1555-overlay #fn-fab,' +
    'html.d1555-overlay .scorp-android-fab,' +
    'html.d1555-overlay [data-testid="scorp-home-fab"]' +
    '{display:none!important}' +
    /* Ads: formulario em fluxo, Saiba mais fora do card sem
       sobrepor a barra */
    H + '.lt-ad-form{display:flex!important;flex-direction:column;' +
    'gap:12px;padding:16px 0 120px!important;box-sizing:border-box}' +
    H + '.lt-ad-form .lt-ads-cta{position:static!important;' +
    'width:100%!important}' +
    /* design videos dono 29/12 15:09: preto/branco, sem
       azul/rosa salvo selo; padrao recriado, sem marca alheia */
    H + '.fn-share-app{filter:grayscale(1)!important}' +
    H + '.x-modal{width:min(100vw,560px)!important;' +
    'margin:0 auto!important;padding-left:16px!important;' +
    'padding-right:16px!important}' +
    H + '.x-share-action-btn{width:100%!important;min-width:0!important;display:flex!important;align-items:center!important;gap:12px!important;text-align:left!important}' +
    H + '.x-share-action-label{flex:1!important;min-width:0!important;white-space:normal!important;' +
    'text-align:left!important;line-height:1.25!important}' +
    H + '.x-modal .x-btn-primary{flex:1 1 auto!important;' +
    'min-width:0!important;width:auto!important}' +
    /* perfil: abas Posts Respostas Reposts Midia, traco branco */
    
    H + ':is(.x-profile-tabs,.x-m4a-profile-tabs) button' +
    '{position:relative!important}' +
    H + ':is(.x-profile-tabs,.x-m4a-profile-tabs) ' +
    ':is(button.active,button[aria-selected="true"],' +
    '.x-tab.active){color:var(--text,#fff)!important;' +
    'box-shadow:inset 0 -3px 0 currentColor!important}' +
    /* deixar de seguir vermelho, Cancelar neutro */
    H + '.d1555-unfollow{color:#f4212e!important;font-weight:700!important}' +
    /* card verificacao + Sugeridos + feed tabs (camada) */
    '.d1555-verify{margin:16px;padding:16px;border-radius:16px;' +
    'background:rgba(127,127,127,.14);display:flex;gap:12px;' +
    'align-items:center}' +
    '.d1555-verify b{display:block;font-size:16px}' +
    '.d1555-verify small{opacity:.7}' +
    '.d1555-verify .ck{color:#00ba7c;font-size:26px;line-height:1}' +
    '.d1555-obter{margin-left:auto;background:#fff;color:#000;' +
    'border:none;border-radius:999px;padding:8px 18px;' +
    'font-weight:700;cursor:pointer}' +
    'html[data-theme="light"] .d1555-obter{background:#000;color:#fff}' +
    '.d1555-feedtabs{display:flex;position:sticky;top:53px;z-index:90;' +
    'background:var(--bg,#000)}' +
    '.d1555-feedtabs button{flex:1;background:none;border:none;' +
    'color:inherit;opacity:.65;font-size:15px;font-weight:700;' +
    'padding:14px 0;cursor:pointer;position:relative}' +
    '.d1555-feedtabs button.is-on{opacity:1}' +
    '.d1555-feedtabs button.is-on:after{content:"";position:absolute;' +
    'left:50%;transform:translateX(-50%);bottom:0;width:56px;' +
    'height:4px;border-radius:4px;background:currentColor}' +
    '.d1555-hide{display:none!important}' +
    '.d1555-pill{position:fixed;left:50%;transform:translateX(-50%);' +
    'bottom:calc(104px + env(safe-area-inset-bottom,0px));z-index:95;' +
    'border:none;border-radius:999px;padding:10px 18px;font-weight:700;' +
    'cursor:pointer;background:rgba(127,127,127,.35);color:inherit;' +
    'backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}' +
    '.d1555-sug{padding:8px 16px 24px}' +
    '.d1555-sug h2{font-size:20px;margin:16px 0 8px}' +
    '.d1555-sug-row{display:flex;align-items:center;gap:12px;padding:10px 0}' +
    '.d1555-sug-row img{width:40px;height:40px;border-radius:50%;' +
    'object-fit:cover}' +
    '.d1555-sug-row .who{flex:1;min-width:0}' +
    '.d1555-sug-row .who b{display:block;white-space:nowrap;' +
    'overflow:hidden;text-overflow:ellipsis}' +
    '.d1555-sug-row .who small{opacity:.65}' +
    /* Premium segmentado + cards */
    H + '.d58-seg{display:flex;background:rgba(127,127,127,.18);' +
    'border-radius:999px;padding:4px;margin:16px 0}' +
    H + '.d58-seg-btn{flex:1;border:none;background:none;color:inherit;' +
    'border-radius:999px;padding:9px 0;font-weight:700;cursor:pointer}' +
    H + '.d58-seg-btn.is-on{background:#fff;color:#000}' +
    'html[data-theme="light"] .d58-seg-btn.is-on{background:#000;color:#fff}' +
    H + '.d58-plans{display:grid;grid-template-columns:1fr 1fr;' +
    'gap:12px;margin:0 0 16px}' +
    H + '.d58-plan{background:rgba(127,127,127,.14);border-radius:16px;' +
    'padding:16px;display:flex;flex-direction:column;gap:6px}' +
    H + '.d58-plan-price{font-size:24px;font-weight:800}' +
    H + '.d58-plan small{opacity:.7;line-height:1.35}' +
    /* editar perfil: campos visiveis com contador */
    H + '.d31-edit{height:auto!important;min-height:0!important;' +
    'padding:0 16px 120px!important;border:none!important;' +
    'background:none!important}' +
    /* menu perfil/folha arredondado */
    H + ':is(.fn-ctx-sheet,.x-options-sheet,.scorp-options-sheet)' +
    '{border-radius:24px 24px 0 0!important;overflow:hidden}';
  document.head.appendChild(css);

  var FN_ROUTES = { articles: 1, history: 1, live: 1, about: 1,
    download: 1, downloads: 1, s9: 1, shorts: 1, videos: 1,
    'scorp-ads': 1, empresas: 1, carteira: 1, premium: 1,
    'programa-criadores': 1, novidades: 1, 'para-criadores': 1,
    status: 1, ajuda: 1, amigos: 1, 'feed-transparente': 1,
    creators: 1, criadores: 1 };
  function route() {
    return (location.hash || '').replace(/^#\/?/, '')
      .split('/')[0].split('?')[0];
  }
  function visible(el) {
    var r = el.getBoundingClientRect();
    var s = getComputedStyle(el);
    return r.width > 0 && r.height > 0 &&
      s.display !== 'none' && s.visibility !== 'hidden';
  }
  function dedupe(sel) {
    var els = Array.prototype.filter.call(
      document.querySelectorAll(sel), visible);
    els.slice(0,-1).forEach(function(el){el.classList.add('d1555-dup')});els.slice(-1).forEach(function(el){el.classList.remove('d1555-dup')});
    return els.length ? 1 : 0;
  }

  /* --- design videos 15:09 --- */
  function stateLocal() {
    try {
      return JSON.parse(localStorage.getItem(
        'x_complete_app_state_v1') || 'null');
    } catch (e) { return null; }
  }
  function design() {
    var r = route();
    /* abas perfil: ordem Posts Respostas Reposts Midia */
    var order = { Posts: 1, Respostas: 2, Reposts: 3,
      'Mídia': 4, Midia: 4, Colab: 5, Artigos: 6,
      Destaques: 7, Curtidas: 8 };
    document.querySelectorAll(
      '.x-profile-tabs button,.x-m4a-profile-tabs button')
      .forEach(function (b) {
        var t = (b.textContent || '').trim().replace(/^[▾▼]\s*/, '');
        if (order[t]) b.style.order = order[t];
      });
    /* deixar de seguir vermelho */
    document.querySelectorAll('button').forEach(function (b) {
      if ((b.textContent || '').trim() === 'Deixar de seguir')
        b.classList.add('d1555-unfollow');
    });
    /* card verificacao no proprio perfil */
    var editBtn = Array.prototype.find.call(
      document.querySelectorAll('button'), function (b) {
        return (b.textContent || '').trim() === 'Editar perfil';
      });
    if (r === 'profile' && editBtn &&
        !document.querySelector('.d1555-verify')) {
      var tabs = document.querySelector(
        '.x-profile-tabs,.x-m4a-profile-tabs');
      if (tabs && tabs.parentNode) {
        var card = document.createElement('div');
        card.className = 'd1555-verify';
        card.innerHTML = '<span class="ck">✔</span><div>' +
          '<b>Verificação</b><small>Selo azul e exclusivo ' +
          'com o Premium</small></div>' +
          '<button type="button" class="d1555-obter">Obter</button>';
        card.querySelector('.d1555-obter').onclick = function () {
          location.hash = '#premium';
        };
        tabs.parentNode.insertBefore(card, tabs);
      }
    }
    if (r !== 'profile')
      document.querySelectorAll('.d1555-verify,.d1555-sug')
        .forEach(function (el) { el.remove(); });
    /* Sugeridos no perfil alheio (dados reais do estado) */
    if (r === 'profile' && !editBtn &&
        !document.querySelector('.d1555-sug')) {
      var st = stateLocal();
      var handle = (location.hash.split('/')[1] || '')
        .split('?')[0].toLowerCase();
      var users = (st && st.users || []).filter(function (u) {
        return u.username && u.username.toLowerCase() !== handle &&
          u.id !== (st && st.currentUserId) &&
          !/^(prova|qa|teste)/i.test(u.username);
      }).slice(0, 3);
      var main = document.querySelector('main');
      if (users.length && main) {
        var sug = document.createElement('section');
        sug.className = 'd1555-sug';
        sug.innerHTML = '<h2>Sugeridos</h2>' + users.map(
          function (u) {
            return '<div class="d1555-sug-row">' +
              '<img alt="" src="' + (u.avatar ||
                './assets/default_avatar.svg') + '">' +
              '<div class="who"><b>' + (u.name || u.username) +
              '</b><small>@' + u.username + '</small></div>' +
              '<button type="button" class="d1555-obter" ' +
              'data-h="' + u.username + '">Seguir</button></div>';
          }).join('');
        sug.querySelectorAll('[data-h]').forEach(function (b) {
          b.onclick = function () {
            location.hash = '#profile/' + b.dataset.h;
          };
        });
        main.appendChild(sug);
      }
    }
    /* feed Para voce / Seguindo + Mostrar posts pill vidro */
    if (r === 'home' || r === '') {
      var feedMain = document.querySelector('main');
      if (feedMain && !document.querySelector('.d1555-feedtabs')) {
        var ft = document.createElement('div');
        ft.className = 'd1555-feedtabs';
        ft.innerHTML = '<button type="button" class="is-on" ' +
          'data-feed="foryou">Para você</button>' +
          '<button type="button" data-feed="following">' +
          'Seguindo</button>';
        ft.querySelectorAll('button').forEach(function (b) {
          b.onclick = function () {
            ft.querySelectorAll('button').forEach(function (x) {
              x.classList.toggle('is-on', x === b);
            });
            var st2 = stateLocal();
            var following = {};
            if (st2) {
              var byId = {};
              (st2.users || []).forEach(function (u) {
                byId[u.id] = u.username;
              });
              (st2.follows || st2.following || []).forEach(
                function (f) {
                  var id = f.followingId || f.followeeId || f.to;
                  if (f.followerId === st2.currentUserId && id)
                    following['@' + byId[id]] = 1;
                });
              var me = byId[st2.currentUserId];
              if (me) following['@' + me] = 1;
            }
            document.querySelectorAll('article.x-post-card')
              .forEach(function (a) {
                if (b.dataset.feed !== 'following') {
                  a.classList.remove('d1555-hide'); return;
                }
                var m = (a.textContent || '').match(/@[\w]+/);
                a.classList.toggle('d1555-hide',
                  !(m && following[m[0]]));
              });
          };
        });
        var top = feedMain.querySelector(
          'header,.x-topbar,.x-mobile-topbar');
        if (top && top.parentNode === feedMain)
          feedMain.insertBefore(ft, top.nextSibling);
        else if (top && top.parentNode)
          top.parentNode.insertBefore(ft, top.nextSibling);
        else feedMain.insertBefore(ft, feedMain.firstChild);
      }
      if (!document.querySelector('.d1555-pill')) {
        var pill = document.createElement('button');
        pill.type = 'button';
        pill.className = 'd1555-pill d1555-hide';
        pill.textContent = 'Mostrar posts';
        pill.onclick = function () {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        };
        document.body.appendChild(pill);
      }
      var p2 = document.querySelector('.d1555-pill');
      if (p2) p2.classList.toggle('d1555-hide',
        window.scrollY < 700);
    } else {
      document.querySelectorAll('.d1555-feedtabs,.d1555-pill')
        .forEach(function (el) { el.remove(); });
    }
  }
  function guard() {
    var r = route();
    /* pagina de camada fora da rota dela = fantasma: sai.
       No criado por camada, nao pelo React. */
    var page = document.getElementById('scorp-funcoes-page');
    if (page && !FN_ROUTES[r]) page.remove();
    if (page && r === 'premium' &&
        document.querySelector('.d58-h')) page.remove();
    /* formulario Ads so na pagina Ads */
    if (r !== 'scorp-ads')
      document.querySelectorAll('.lt-ad-form').forEach(
        function (f) { var w = f.parentNode; if (w) w.remove(); });
    /* um modal/folha por vez: duplicado antigo sai, fica o
       ultimo (o do toque mais recente) */
    var open = 0;
    open += dedupe('.fn-ctx-backdrop');
    open += dedupe('.x-modal-backdrop');
    open += dedupe('.scorp-options-backdrop');
    open += dedupe('.x-reply-sheet-backdrop');
    open += dedupe('#scorp-funcoes-modal');
    /* menu aberto + folha aberta juntos: menu fecha */
    var drawer = document.querySelector(
      '.x-mobile-drawer.is-open');
    if (drawer && open) {
      drawer.classList.remove('is-open');
      document.querySelectorAll(
        '.x-mobile-drawer-scrim.is-open,' +
        '.x-mobile-drawer-backdrop.is-open')
        .forEach(function (el) { el.classList.remove('is-open'); });
      drawer = null;
    }
    /* Amigos: skeleton e Sem posts nunca juntos */
    document.querySelectorAll('.fn-amigos-empty').forEach(
      function (empty) {
        var body = empty.closest('.scorp-subpage-body') ||
          empty.parentNode;
        if (!body) return;
        body.querySelectorAll(
          '.scorp-skeleton-list,.fn-skel,[class*="skeleton"]')
          .forEach(function (sk) {
            if (!empty.contains(sk)) sk.style.display = 'none';
          });
      });
    /* detalhe: mesmo post duas vezes seguidas (sugeridos
       repetindo o aberto) — esconde a copia fora do topo */
    if (r === 'post') {
      var seen = {};
      document.querySelectorAll('article.x-post-card')
        .forEach(function (a) {
          var link = a.querySelector('a[href*="#post/"]');
          var key = a.getAttribute('data-post-id') ||
            (link && link.getAttribute('href')) || '';
          if (!key) return;
          if (seen[key]) a.style.display = 'none';
          else seen[key] = 1;
        });
    }
    var overlay = open > 0 || !!drawer ||
      !!document.getElementById('scorp-funcoes-page');
    document.documentElement.classList.toggle(
      'd1555-overlay', overlay);
    try { design(); } catch (e) {}
  }
  var scheduled = false;
  function schedule() {
    if (scheduled) return;
    scheduled = true;
    setTimeout(function () {
      scheduled = false;
      try { guard(); } catch (e) {}
    }, 60);
  }
  window.addEventListener('hashchange', function () {
    /* troca de rota fecha folha/menu da pagina anterior:
       nada de folha fantasma sobre a pagina nova */
    document.querySelectorAll('.fn-ctx-backdrop,.scorp-options-backdrop,.x-modal-backdrop,.x-reply-sheet-backdrop').forEach(function(el){el.classList.add('d1555-dup')});setTimeout(function(){document.querySelectorAll('.d1555-dup').forEach(function(el){el.classList.remove('d1555-dup')})},350);
    document.querySelectorAll(
      '.x-mobile-drawer.is-open,.x-mobile-drawer-scrim.is-open,' +
      '.x-mobile-drawer-backdrop.is-open')
      .forEach(function (el) { el.classList.remove('is-open'); });
    schedule();
    setTimeout(schedule, 400);
  });
  document.addEventListener('click', schedule, true);
  new MutationObserver(schedule).observe(
    document.documentElement, { childList: true, subtree: true });
  setInterval(guard, 1500);
  guard();
  /* ===== dono1555: modais cinza + design fiel + arbitro ===== */
  var css2=document.createElement('style');css2.id='dono1555-design';
  css2.textContent=
  '.d1555-dup,.d1555-tab-off{display:none!important}'+
  /* MODAIS CINZA dos videos: folha cinza escura arredondada, fundo leve */
  H+':is(.fn-ctx-sheet,.x-options-sheet,.scorp-options-sheet,.x-modal,.x-reply-sheet,.ca-sheet,.d58-sheet,.fp-sheet){background:#16181c!important;color:#e7e9ea!important;border-radius:24px 24px 0 0!important;border:none!important;box-shadow:0 -8px 40px rgba(0,0,0,.55)!important}'+
  'html[data-theme="light"] :is(.fn-ctx-sheet,.x-options-sheet,.scorp-options-sheet,.x-modal,.x-reply-sheet){background:#fff!important;color:#0f1419!important}'+
  H+':is(.fn-ctx-backdrop,.x-modal-backdrop,.scorp-options-backdrop,.x-reply-sheet-backdrop,.ca-sheet-wrap,.d58-sheet-back){background:rgba(0,0,0,.55)!important;backdrop-filter:none!important}'+
  H+':is(.fn-ctx-sheet,.x-options-sheet,.scorp-options-sheet) button{background:transparent!important;color:inherit!important;min-height:48px!important;font-size:16px!important;padding:12px 20px!important}'+
  H+'.x-modal input,'+H+'.x-modal textarea{background:transparent!important;color:inherit!important}'+
  /* menu lateral opaco preto, sem translucido sobreposto */
  H+'.x-mobile-drawer{background:#000!important;opacity:1!important;backdrop-filter:none!important;width:min(82vw,320px)!important;z-index:1500!important}'+
  'html[data-theme="light"] .x-mobile-drawer{background:#fff!important}'+
  H+'.x-drawer-item{font-size:20px!important;font-weight:700!important;padding:12px 20px!important;gap:20px!important;background:transparent!important}'+
  /* PERFIL: banner/avatar nunca cortados, topo livre */
  H+'.x-profile-banner,'+H+'.x-m4a-profile-banner{height:156px!important;min-height:156px!important;margin-top:0!important;display:block!important}'+
  H+'.x-profile-avatar-lg,'+H+'.x-m4a-profile-avatar-btn img{width:84px!important;height:84px!important;border-radius:50%!important;border:4px solid #000!important;object-fit:cover!important}'+
  /* abas perfil: 4 principais, sem sobrepor, traco branco */
  H+':is(.x-profile-tabs,.x-m4a-profile-tabs){display:flex!important;flex-wrap:nowrap!important;overflow:hidden!important;border-bottom:none!important}'+
  H+':is(.x-profile-tabs,.x-m4a-profile-tabs) button{flex:1 1 0!important;min-width:0!important;padding:16px 4px 14px!important;font-size:15px!important;font-weight:700!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;background:transparent!important}'+
  /* post fiel */
  H+'article.x-post-card{padding:12px 16px 8px!important;border-bottom:none!important;background:transparent!important}'+
  H+'.x-post-text{font-size:15px!important;line-height:20px!important}'+
  H+'.x-post-actions{display:flex!important;justify-content:space-between!important;max-width:425px!important}'+
  H+'.x-action-btn svg{width:19px!important;height:19px!important}'+
  H+'.x-action-btn.liked,'+H+'.x-action-btn.is-liked{color:#fff!important}'+
  'html[data-theme="light"] .x-action-btn.liked{color:#000!important}'+
  /* artigo sem card cinza gigante */
  H+'[class*="article-card"],'+H+'[class*="x-article"]{background:transparent!important;border:none!important}'+
  /* Quem seguir: card cinza arredondado */
  H+'[class*="who-to-follow"],'+H+'[class*="quem-seguir"],'+H+'.fn-who{margin:12px 16px!important;padding:16px!important;border-radius:16px!important;background:#16181c!important}'+
  'html[data-theme="light"] [class*="who-to-follow"]{background:#f7f9f9!important}'+
  /* barra pill vidro + FAB 45 branco */
  H+'.x-mobile-bottom-nav{left:15px!important;right:15px!important;bottom:calc(10px + env(safe-area-inset-bottom,0px))!important;height:56px!important;border-radius:28px!important;background:rgba(22,24,28,.78)!important;backdrop-filter:blur(20px)!important;border:1px solid rgba(255,255,255,.14)!important;padding:0 10px!important;z-index:1200!important}'+
  'html[data-theme="light"] .x-mobile-bottom-nav{background:rgba(255,255,255,.85)!important}'+
  H+'#fn-fab,'+H+'.scorp-android-fab{width:45px!important;height:45px!important;border-radius:50%!important;background:#fff!important;color:#000!important;bottom:calc(84px + env(safe-area-inset-bottom,0px))!important;right:15px!important;z-index:1100!important}'+
  'html.d1555-overlay #fn-fab,html.d1555-overlay .scorp-android-fab{display:none!important}'+
  /* curtos: lateral curtir comentar repost compartilhar, sem capsula cinza */
  H+'.scorp-short-rail{background:transparent!important;backdrop-filter:none!important;border:none!important;box-shadow:none!important}'+
  H+'.scorp-short-rail-btn{background:transparent!important;color:#fff!important;text-shadow:0 1px 6px rgba(0,0,0,.7)}'+
  /* pagina camada opaca, uma por vez */
  H+'#scorp-funcoes-page{background:#000!important;z-index:230!important}'+
  'html[data-theme="light"] #scorp-funcoes-page{background:#fff!important}'+
  H+'#d58-page{background:#000!important;z-index:240!important}'+
  'html[data-theme="light"] #d58-page{background:#fff!important}'+
  /* Amigos/Bate-papo sem skeleton+empty juntos */
  H+'.fn-amigos-empty{padding:32px 16px!important;text-align:center!important}'+H+'[class*="like"] svg,'+H+'[class*="like"] svg path{fill:#fff!important;color:#fff!important}'+'html[data-theme="light"] [class*="like"] svg{fill:#000!important;color:#000!important}';
  document.head.appendChild(css2);
  function arbiter(){
    var r=route();
    /* uma pagina de camada por rota */
    var d58=document.getElementById('d58-page');
    var fn=document.getElementById('scorp-funcoes-page');
    if(d58&&fn) fn.style.display='none';
    else if(fn) fn.style.display='';
    /* abas perfil: so Posts Respostas Reposts Midia */
    var tabOrder={Posts:1,Respostas:2,Reposts:3,'Mídia':4,Midia:4};
    document.querySelectorAll('.x-profile-tabs button,.x-m4a-profile-tabs button').forEach(function(b){
      var t=(b.textContent||'').trim().replace(/^[▾▼]\s*/,'');
      if(tabOrder[t]){b.style.setProperty('display','block','important');b.style.order=tabOrder[t];}
      else b.style.setProperty('display','none','important');
    });
    /* curtos ordem lateral */
    document.querySelectorAll('.scorp-short-rail-btn').forEach(function(b){
      var a=(b.getAttribute('aria-label')||b.textContent||'').toLowerCase();
      b.style.order=/curt|like/.test(a)?1:/coment|respost|reply/.test(a)?2:/repost/.test(a)?3:/compart|share|enviar/.test(a)?4:5;
    });

    document.querySelectorAll('article.x-post-card *').forEach(function(e){
      if(e.children.length===0&&/Artigo ·/.test(e.textContent||'')){
        var c=e;for(var i=0;i<7&&c.parentElement;i++){c=c.parentElement;
          if(c.tagName==='ARTICLE')break;c.style.background='transparent';c.style.border='none';}
      }});
    document.querySelectorAll('h2,h3').forEach(function(h){
      if((h.textContent||'').trim()==='Quem seguir'&&h.parentElement){
        h.parentElement.style.background=document.documentElement.dataset.theme==='light'?'#f7f9f9':'#16181c';
        h.parentElement.style.borderRadius='16px';h.parentElement.style.margin='12px 16px';
        h.parentElement.style.padding='16px';}});
    document.querySelectorAll('.x-action-btn.like,#scorp-funcoes-page [class*="like"]').forEach(function(e){
      e.style.color=document.documentElement.dataset.theme==='light'?'#000':'#fff';});

    document.querySelectorAll('.x-mobile-nav-btn').forEach(function(b){
      if(!b.textContent.trim()&&!b.querySelector('svg,img:not(.d1323-img-broken)')){
        var st=stateLocal();var me=(st&&st.users||[]).find(function(u){return u.id===st.currentUserId});
        b.textContent=((me&&(me.name||me.username))||'S').slice(0,1).toUpperCase();
        b.style.color='#fff';b.style.fontWeight='800';}});

    /* juiz frames: FAB so feed, folha sem post dentro, drawer scrim */
    var fab=document.querySelector('#fn-fab,.scorp-android-fab');
    if(fab) fab.style.display=(r==='home'||r==='')?'':'none';
    document.querySelectorAll('.fn-ctx-sheet,.x-options-sheet,.scorp-options-sheet').forEach(function(sh){
      sh.querySelectorAll('article.x-post-card,.x-post-row').forEach(function(p){p.style.display='none'});});
    var drawer=document.querySelector('.x-mobile-drawer.is-open');
    document.documentElement.classList.toggle('d1555-overlay',!!drawer||!!document.querySelector('.fn-ctx-backdrop:not(.d1555-dup),.x-modal-backdrop:not(.d1555-dup)'));
    var rail=document.querySelector('.scorp-short-rail');
    if(rail){rail.style.display='flex';rail.style.flexDirection='column';}
  }
  window.addEventListener('hashchange',function(){setTimeout(arbiter,80);setTimeout(arbiter,450)});
  new MutationObserver(function(){setTimeout(arbiter,90)}).observe(document.documentElement,{childList:true,subtree:true});
  setInterval(arbiter,1600);arbiter();
})();
