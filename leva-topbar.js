/* Leva 26/12 01:48 (dono): topbar Feed/Politica/Noticias/
   Esportes + tres linhas, editar perfil com previa, menu sem
   vazar, carteira minimalista, Premium com exemplos, GIF sem X,
   flash de pagina, 3 pontinhos = modal de mensagem, long-press
   sem zoom/moldura, figurinha ao lado do nome aparecendo. */
(function () {
  'use strict';
  if (window.__SCORP_LEVA_TOPBAR__) return;
  window.__SCORP_LEVA_TOPBAR__ = true;
  var API = 'https://scorp-teste-api.oneseek2.workers.dev';
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g,
      function (c) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;',
          '"': '&quot;' }[c];
      });
  }
  function token() {
    try { return localStorage.getItem('scorp_auth_token_v1') || ''; }
    catch (e) { return ''; }
  }
  function stateUsers() {
    try {
      var st = JSON.parse(localStorage.getItem(
        'x_complete_app_state_v1') || 'null');
      return (st && st.users) || [];
    } catch (e) { return []; }
  }
  function meUser() {
    try {
      var snap = JSON.parse(localStorage.getItem(
        'scorp_session_snapshot_v1') || 'null');
      return (snap && snap.user) || null;
    } catch (e) { return null; }
  }

  var css = document.createElement('style');
  css.id = 'leva-topbar-css';
  css.textContent =
    /* ---- topbar home: abas grandes, negrito, linha esticada ---- */
    '.x-home-tabs-row{position:relative;display:flex!important;' +
    'align-items:stretch;overflow-x:auto;scrollbar-width:none;' +
    'padding:0 6px}' +
    '.x-home-tabs-row::-webkit-scrollbar{display:none}' +
    '.x-home-tabs-row .x-tab{flex:1 0 auto;padding:14px 14px 12px;' +
    'font-size:17px!important;font-weight:800!important;' +
    'letter-spacing:-.01em;white-space:nowrap;position:relative;' +
    'background:none;border:none;color:inherit;cursor:pointer;' +
    'opacity:.62;transition:opacity .18s}' +
    '.x-home-tabs-row .x-tab.active,.x-home-tabs-row .x-tab.lt-on' +
    '{opacity:1}' +
    '.x-home-tabs-row .x-tab .fn-feed-tab-icon{display:none!important}' +
    '.lt-ink{position:absolute;bottom:1px;height:3.5px;border-radius:99px;' +
    'background:#1d9bf0;transition:left .28s cubic-bezier(.2,.8,.3,1),' +
    'width .28s cubic-bezier(.2,.8,.3,1);pointer-events:none}' +
    '.lt-more{flex:0 0 48px;display:flex;align-items:center;' +
    'justify-content:center;background:none;border:none;' +
    'color:inherit;cursor:pointer;opacity:.85}' +
    '.lt-more svg{width:24px;height:24px}' +
    /* ---- modal generico da leva (igual mensagem) ---- */
    '.lt-back{position:fixed;inset:0;z-index:1400;' +
    'background:rgba(0,0,0,.28);display:flex;align-items:flex-end;' +
    'justify-content:center}' +
    '.lt-sheet{width:min(560px,calc(100vw - 20px));max-height:86dvh;' +
    'overflow:auto;background:#1c1e21;color:#f5f5f5;' +
    'border-radius:26px;margin-bottom:12px;padding:10px 18px 22px;' +
    'box-shadow:0 18px 50px rgba(0,0,0,.45);' +
    'animation:lt-up .3s cubic-bezier(.2,.8,.3,1)}' +
    'html[data-theme="light"] .lt-sheet{background:#fff;color:#111}' +
    '@keyframes lt-up{from{transform:translateY(46px);opacity:.4}' +
    'to{transform:none;opacity:1}}' +
    '.lt-grab{width:44px;height:5px;border-radius:99px;' +
    'background:rgba(127,127,127,.55);margin:2px auto 12px}' +
    '.lt-sheet h2{font-size:19px;margin:2px 0 6px}' +
    '.lt-sheet p{opacity:.7;line-height:1.45;margin:0 0 12px}' +
    '.lt-opt{display:flex;align-items:center;gap:12px;width:100%;' +
    'padding:14px 4px;background:none;border:none;color:inherit;' +
    'font:inherit;font-size:16px;text-align:left;cursor:pointer;' +
    'border-bottom:1px solid rgba(127,127,127,.16)}' +
    '.lt-opt:last-child{border-bottom:none}' +
    '.lt-opt .lt-check{margin-left:auto;width:26px;height:26px;' +
    'border-radius:50%;border:2px solid rgba(127,127,127,.5);' +
    'display:flex;align-items:center;justify-content:center;' +
    'color:#fff;font-size:14px;flex:0 0 26px}' +
    '.lt-opt.on .lt-check{background:#1d9bf0;border-color:#1d9bf0}' +
    /* ---- menu: fim sem vazar/cortar ---- */
    '.x-mobile-drawer .fn-footer-links{position:static!important;' +
    'padding:14px 20px calc(26px + env(safe-area-inset-bottom))' +
    '!important}' +
    '.x-mobile-drawer{overflow-y:auto!important;' +
    'overscroll-behavior:contain}' +
    /* ---- carteira minimalista, botoes pra cima ---- */
    '.fn-monet .fn-illus,.fn-monet .fn-ico-chip{display:none!important}' +
    '.fn-monet{padding-top:6px!important}' +
    '.fn-monet-wallet{background:none!important;padding:8px 0!important;' +
    'box-shadow:none!important}' +
    '.fn-monet-wallet strong{font-size:34px!important}' +
    '.fn-emp .fn-illus{display:none!important}' +
    /* ---- flash de pagina anterior ---- */
    'main.x-main{transition:none}' +
    /* ---- long-press sem zoom/moldura; 3 pontinhos = mensagem ---- */
    'article.x-post-card{transform:none!important}' +
    '.scorp-options-backdrop{background:rgba(0,0,0,.28)!important;' +
    'backdrop-filter:none!important}' +
    '.scorp-options-backdrop>*{transform:none!important;' +
    'animation:lt-up .28s cubic-bezier(.2,.8,.3,1)!important}' +
    /* ---- figurinha ao lado do nome ---- */
    '.lt-name-sticker{width:22px;height:22px;object-fit:contain;' +
    'vertical-align:-5px;margin-left:5px}' +
    /* ---- editar perfil: previa ao vivo ---- */
    '.lt-edit-preview{border:1px solid rgba(127,127,127,.25);' +
    'border-radius:20px;overflow:hidden;margin:0 0 16px}' +
    '.lt-edit-cover{height:86px;background:linear-gradient(120deg,' +
    '#1d9bf0,#7856ff);background-size:cover;background-position:center}' +
    '.lt-edit-body{padding:0 16px 16px}' +
    '.lt-edit-ava{width:72px;height:72px;border-radius:50%;' +
    'object-fit:cover;margin-top:-36px;border:4px solid var(--bg,#000);' +
    'background:#333}' +
    'html[data-theme="light"] .lt-edit-ava{border-color:#fff}' +
    '.lt-edit-name{font-size:20px;font-weight:800;margin-top:8px;' +
    'display:flex;align-items:center;flex-wrap:wrap}' +
    '.lt-edit-handle{opacity:.6}.lt-edit-bio{margin-top:6px;' +
    'line-height:1.45;white-space:pre-wrap}' +
    /* ---- premium exemplos ---- */
    '.lt-prem-ex{display:flex;flex-direction:column;gap:14px;' +
    'margin:18px 0}' +
    '.lt-prem-card{border:1px solid rgba(127,127,127,.25);' +
    'border-radius:20px;padding:16px}' +
    '.lt-prem-card h3{margin:0 0 10px;font-size:16px}' +
    '.lt-prem-row{display:flex;align-items:center;gap:12px}' +
    '.lt-prem-ava{width:52px;height:52px;border-radius:50%;' +
    'background:linear-gradient(135deg,#1d9bf0,#7856ff);color:#fff;' +
    'display:flex;align-items:center;justify-content:center;' +
    'font-weight:800;font-size:20px;flex:0 0 52px}' +
    '.lt-ring-gold{box-shadow:0 0 0 3px #d4af37}' +
    '.lt-ring-grad{box-shadow:0 0 0 3px #7856ff,0 0 0 5px #e0245e}' +
    '.lt-heart{color:#e0245e;font-size:22px}' +
    '.lt-who{padding:16px 0 8px;border-bottom:1px solid rgba(127,127,127,.2)}' +
    '.lt-who h2{font-size:19px;margin:0 16px 12px}' +
    '.lt-who-row{display:flex;gap:12px;overflow-x:auto;padding:0 16px 10px;scrollbar-width:none}' +
    '.lt-who-card{flex:0 0 168px;border:1px solid rgba(127,127,127,.25);border-radius:20px;padding:16px 12px;text-align:center}' +
    '.lt-who-card img{width:58px;height:58px;border-radius:50%;object-fit:cover}' +
    '.lt-who-card b{display:block;margin-top:8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.lt-who-card small{opacity:.6;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.lt-who-card p{opacity:.72;font-size:13px;line-height:1.4;min-height:36px;margin:8px 0}' +
    '.lt-who-card button{border:none;background:#1d9bf0;color:#fff;font:inherit;font-weight:700;padding:8px 22px;border-radius:999px;cursor:pointer}' +
    '.lt-who-card button.on{background:rgba(127,127,127,.25);color:inherit}' +
    '.lt-ads-badge{font-size:11px;opacity:.55;border:1px solid rgba(127,127,127,.4);border-radius:6px;padding:1px 5px;margin-left:7px;vertical-align:2px}' +
    '.lt-ads-cta{display:block;width:100%;margin-top:10px;border:none;background:#1d9bf0;color:#fff;font:inherit;font-weight:700;padding:12px;border-radius:14px;cursor:pointer;text-align:center}' +
    '.lt-ad-form{display:flex;flex-direction:column;gap:10px;margin-top:14px}' +
    '.lt-ad-form input,.lt-ad-form textarea{border:none;background:rgba(127,127,127,.16);color:inherit;font:inherit;border-radius:14px;padding:13px}' +
    /* editar perfil: exemplo no meio, comandos embaixo; tocar
       num comando sobe o exemplo e barra de escrever embaixo */
    '.lt-edit-preview{transition:margin .3s cubic-bezier(.2,.8,.3,1)}' +
    '.lt-edit-focus .lt-edit-preview{position:sticky;top:0;z-index:5;' +
    'margin:0 16px 10px!important;background:var(--bg,#000)}' +
    '.lt-edit-focus .lt-edit-cover{height:44px}' +
    '.lt-edit-focus .lt-edit-ava{width:48px;height:48px;margin-top:-24px}' +
    '.lt-write-bar{position:fixed;left:12px;right:12px;z-index:1500;' +
    'bottom:calc(12px + env(safe-area-inset-bottom));display:flex;' +
    'gap:8px;align-items:center;background:#2b2b2e;color:#fff;' +
    'border-radius:999px;padding:8px 8px 8px 18px;' +
    'box-shadow:0 14px 44px rgba(0,0,0,.5);' +
    'animation:lt-up .28s cubic-bezier(.2,.8,.3,1)}' +
    '.lt-write-bar label{font-size:13px;opacity:.7;white-space:nowrap}' +
    '.lt-write-bar input,.lt-write-bar textarea{flex:1;min-width:0;' +
    'background:rgba(255,255,255,.1);border:none;color:#fff;font:inherit;' +
    'border-radius:999px;padding:11px 14px;outline:none;resize:none}' +
    '.lt-write-bar button{flex:0 0 auto;border:none;background:#1d9bf0;' +
    'color:#fff;font:inherit;font-weight:700;border-radius:999px;' +
    'padding:11px 18px;cursor:pointer}' +
    '.lt-edit-hide{display:none!important}' +
    '@media (prefers-reduced-motion:reduce){.lt-sheet,.lt-ink' +
    '{animation:none;transition:none}}';
  document.head.appendChild(css);

  /* ================= 1. Topbar home ================= */
  var BASE_TABS = [
    ['feed', 'Feed'], ['politica', 'Política'],
    ['noticias', 'Notícias'], ['esportes', 'Esportes']];
  var EXTRA_TABS = [
    ['videos', 'Vídeos', '#videos'],
    ['comunidades', 'Comunidades', '#communities'],
    ['listas', 'Listas', '#lists'],
    ['espacos', 'Espaços', '#spaces'],
    ['criadores', 'Criadores', '#para-criadores'],
    ['seguindo', 'Seguindo', null]];
  var CAT_RE = {
    politica: /pol[ií]tic|governo|presidente|elei[çc]|senado|c[âa]mara|congresso|lula|bolsonaro|stf|ministro/i,
    noticias: /not[ií]cia|urgente|agora:|acaba de|morreu|preso|acidente|chuva|enchente/i,
    esportes: /futebol|gol|jogo|campeonato|flamengo|corinthians|palmeiras|s[ãa]o paulo|sele[çc][ãa]o|copa|f[óo]rmula|ufc|luta/i
  };
  function extraTabs() {
    try {
      return JSON.parse(localStorage.getItem('lt_extra_tabs') || '[]');
    } catch (e) { return []; }
  }
  var activeCat = 'feed';
  function classify(text) {
    for (var k in CAT_RE) if (CAT_RE[k].test(text)) return k;
    return 'feed';
  }
  function applyCatFilter() {
    document.querySelectorAll('article.x-post-card').forEach(
      function (card) {
        if (activeCat === 'feed' || activeCat === 'seguindo') {
          card.style.display = '';
          return;
        }
        var cat = classify(card.innerText || '');
        card.style.display = cat === activeCat ? '' : 'none';
      });
    var row = document.querySelector('.x-home-tabs-row');
    if (!row) return;
    var empty = row.parentNode.querySelector('.lt-cat-empty');
    var visible = [...document.querySelectorAll(
      'article.x-post-card')].some(function (c) {
        return c.style.display !== 'none';
      });
    if (!visible && activeCat !== 'feed') {
      if (!empty) {
        empty = document.createElement('p');
        empty.className = 'lt-cat-empty';
        empty.style.cssText = 'padding:28px 20px;opacity:.65;' +
          'text-align:center;line-height:1.5';
        row.parentNode.insertBefore(empty, row.nextSibling);
      }
      var label = (BASE_TABS.concat(EXTRA_TABS).filter(
        function (t) { return t[0] === activeCat; })[0] || [])[1];
      empty.textContent = 'Nada de ' + (label || activeCat) +
        ' no feed agora. Posts são classificados pelo texto; ' +
        'sem categoria, caem em Feed.';
      empty.style.display = '';
    } else if (empty) empty.style.display = 'none';
  }
  function moveInk(row) {
    var ink = row.querySelector('.lt-ink');
    var on = row.querySelector('.x-tab.lt-on, .x-tab.active');
    if (!ink || !on) return;
    ink.style.left = on.offsetLeft + 5 + 'px';
    ink.style.width = Math.max(36, on.offsetWidth - 10) + 'px';
  }
  function openTabsModal() {
    closeLt();
    var chosen = extraTabs();
    var back = document.createElement('div');
    back.className = 'lt-back';
    back.innerHTML = '<div class="lt-sheet" role="dialog" ' +
      'aria-label="Adicionar às abas"><div class="lt-grab"></div>' +
      '<h2>Adicionar às abas</h2><p>Escolhe o que aparece ao ' +
      'lado de Feed, Política, Notícias e Esportes. Fica salvo ' +
      'neste aparelho.</p>' +
      EXTRA_TABS.map(function (t) {
        return '<button type="button" class="lt-opt' +
          (chosen.includes(t[0]) ? ' on' : '') +
          '" data-lt-tab="' + t[0] + '">' + esc(t[1]) +
          '<span class="lt-check">' +
          (chosen.includes(t[0]) ? '✓' : '') + '</span></button>';
      }).join('') + '</div>';
    back.addEventListener('click', function (e) {
      if (e.target === back) { closeLt(); return; }
      var b = e.target.closest('[data-lt-tab]');
      if (!b) return;
      var id = b.dataset.ltTab;
      var cur = extraTabs();
      cur = cur.includes(id)
        ? cur.filter(function (x) { return x !== id; })
        : cur.concat(id);
      try {
        localStorage.setItem('lt_extra_tabs', JSON.stringify(cur));
      } catch (err) {}
      b.classList.toggle('on', cur.includes(id));
      b.querySelector('.lt-check').textContent =
        cur.includes(id) ? '✓' : '';
      buildTopbar(true);
    });
    document.body.appendChild(back);
  }
  function closeLt() {
    document.querySelectorAll('.lt-back').forEach(function (el) {
      el.remove();
    });
  }
  function buildTopbar(force) {
    var row = document.querySelector('.x-home-tabs-row');
    if (!row) return;
    var sig = BASE_TABS.map(function (t) { return t[0]; })
      .concat(extraTabs()).join(',');
    if (!force && row.dataset.ltSig === sig) {
      moveInk(row);
      return;
    }
    row.dataset.ltSig = sig;
    var tabs = BASE_TABS.concat(EXTRA_TABS.filter(function (t) {
      return extraTabs().includes(t[0]);
    }));
    row.innerHTML = tabs.map(function (t) {
      return '<button type="button" class="x-tab' +
        (activeCat === t[0] ? ' lt-on active' : '') +
        '" data-lt-cat="' + t[0] + '">' + esc(t[1]) + '</button>';
    }).join('') +
      '<button type="button" class="lt-more" ' +
      'aria-label="Adicionar abas"><svg viewBox="0 0 24 24" ' +
      'fill="none" stroke="currentColor" stroke-width="2.4" ' +
      'stroke-linecap="round"><path d="M12 5v14M5 12h14"/>' +
      '</svg></button><span class="lt-ink"></span>';
    row.querySelector('.lt-more').addEventListener('click',
      openTabsModal);
    row.querySelectorAll('[data-lt-cat]').forEach(function (b) {
      b.addEventListener('click', function () {
        var id = b.dataset.ltCat;
        var extra = EXTRA_TABS.filter(function (t) {
          return t[0] === id;
        })[0];
        if (extra && extra[2]) { location.hash = extra[2]; return; }
        activeCat = id;
        row.querySelectorAll('.x-tab').forEach(function (t) {
          t.classList.toggle('lt-on', t === b);
          t.classList.toggle('active', t === b);
        });
        moveInk(row);
        applyCatFilter();
      });
    });
    requestAnimationFrame(function () { moveInk(row); });
    applyCatFilter();
  }

  /* ================= 10. Figurinha ao lado do nome ============ */
  var stickerMap = null, stickerAt = 0;
  async function loadStickers() {
    if (stickerMap && Date.now() - stickerAt < 60000) return;
    stickerAt = Date.now();
    var map = {};
    stateUsers().forEach(function (u) {
      if (u && u.username && u.nameSticker && u.nameSticker.url)
        map[String(u.username).toLowerCase()] = u.nameSticker.url;
    });
    try {
      var r = await fetch(API + '/api/state', {
        headers: token()
          ? { Authorization: 'Bearer ' + token() } : {} });
      if (r.ok) {
        var st = await r.json();
        ((st && st.users) || []).forEach(function (u) {
          if (u && u.username && u.nameSticker &&
              u.nameSticker.url)
            map[String(u.username).toLowerCase()] =
              u.nameSticker.url;
        });
      }
    } catch (e) {}
    var me = meUser();
    if (me && me.username && me.nameSticker && me.nameSticker.url)
      map[String(me.username).toLowerCase()] = me.nameSticker.url;
    stickerMap = map;
    paintStickers();
  }
  function stickerImg(url) {
    var img = document.createElement('img');
    img.className = 'lt-name-sticker';
    img.src = url;
    img.alt = '';
    img.loading = 'lazy';
    img.onerror = function () { img.remove(); };
    return img;
  }
  function paintStickers() {
    if (!stickerMap) return;
    document.querySelectorAll('article.x-post-card').forEach(
      function (card) {
        var h = card.querySelector('.x-post-handle');
        var name = card.querySelector(
          '.x-post-name, .x-post-author-name');
        if (!h || !name) return;
        var handle = String(h.textContent || '').trim()
          .replace(/^@/, '').toLowerCase();
        var url = stickerMap[handle];
        var old = name.parentNode.querySelector(
          ':scope > .lt-name-sticker');
        if (!url) { if (old) old.remove(); return; }
        if (old && old.src === url) return;
        if (old) old.remove();
        name.after(stickerImg(url));
      });
    var pm = /^#profile\/([A-Za-z0-9_]+)/.exec(location.hash || '');
    if (pm) {
      var url2 = stickerMap[pm[1].toLowerCase()];
      var names = document.querySelectorAll(
        '.x-profile-name, [class*="profile-name"], ' +
        '.x-profile-info h1, .x-profile-info h2');
      if (!names.length) {
        names = [...document.querySelectorAll('main *')].filter(
          function (el) {
            return el.children.length === 0 &&
              el.textContent.trim().length > 1 &&
              el.parentNode && /@/.test(
                el.parentNode.textContent || '') &&
              !/^@/.test(el.textContent.trim());
          }).slice(0, 3);
      }
      names.forEach(
        function (name) {
          if (name.closest('article')) return;
          var old = name.parentNode.querySelector(
            ':scope > .lt-name-sticker');
          if (!url2) { if (old) old.remove(); return; }
          if (old && old.src === url2) return;
          if (old) old.remove();
          name.after(stickerImg(url2));
        });
    }
  }

  /* ================= 2. Editar perfil com previa ============== */
  function enhanceEditProfile() {
    var modal = document.querySelector(
      '.scorp-edit-profile-page') || document.querySelector(
      '.x-modal-backdrop, .scorp-options-backdrop');
    if (!modal || modal.querySelector('.lt-edit-preview')) return;
    var title = modal.innerText || '';
    if (!/Editar perfil/i.test(title.slice(0, 200))) return;
    var inputs = modal.querySelectorAll('input, textarea');
    if (!inputs.length) return;
    var me = meUser() || {};
    var prev = document.createElement('div');
    prev.className = 'lt-edit-preview';
    prev.innerHTML = '<div class="lt-edit-cover"></div>' +
      '<div class="lt-edit-body">' +
      '<img class="lt-edit-ava" alt="">' +
      '<div class="lt-edit-name"><span data-lt-p-name></span></div>' +
      '<div class="lt-edit-handle" data-lt-p-handle></div>' +
      '<div class="lt-edit-bio" data-lt-p-bio></div></div>';
    var header = modal.querySelector('.x-sticky-header');
    if (header && header.nextSibling)
      header.parentNode.insertBefore(prev, header.nextSibling);
    else {
      var host = inputs[0].closest('form') || inputs[0].parentNode;
      host.parentNode.insertBefore(prev, host);
    }
    prev.style.margin = '14px 16px 16px';
    var ava = prev.querySelector('.lt-edit-ava');
    var cover = prev.querySelector('.lt-edit-cover');
  
  /* ============ Quem seguir + Ads (dono 01:56) ============ */
  var adPosts = null;
  async function loadAds() {
    try {
      var r = await fetch(API + '/api/state', {
        headers: token()
          ? { Authorization: 'Bearer ' + token() } : {} });
      if (!r.ok) return;
      var st = await r.json();
      adPosts = (st.posts || []).filter(function (p) { return p.ad; });
      paintAds();
    } catch (e) {}
  }
  function paintAds() {
    if (!adPosts) return;
    var byId = {};
    adPosts.forEach(function (p) { byId[p.id] = p; });
    document.querySelectorAll('article.x-post-card').forEach(
      function (card) {
        var text = card.innerText || '';
        var ad = adPosts.find(function (p) {
          return p.content && text.includes(p.content.slice(0, 40));
        });
        if (!ad || card.querySelector('.lt-ads-badge')) return;
        var name = card.querySelector(
          '.x-post-name, .x-post-author-name');
        if (name) {
          var b = document.createElement('span');
          b.className = 'lt-ads-badge';
          b.textContent = 'Ads';
          name.after(b);
        }
        var cta = document.createElement('button');
        cta.type = 'button';
        cta.className = 'lt-ads-cta';
        cta.textContent = 'Saiba mais';
        cta.addEventListener('click', function (e) {
          e.stopPropagation();
          window.open(ad.ad.url, '_blank', 'noopener');
        });
        card.appendChild(cta);
      });
    /* Videos curtos: botao Saiba mais unico abaixo */
    if (/^#shorts|^#videos/.test(location.hash || '')) {
      var vidAd = adPosts.find(function (p) {
        return p.media && p.media[0] &&
          p.media[0].type === 'video';
      }) || adPosts[0];
      var cap = document.querySelector('.scorp-short-caption');
      var host = cap || document.querySelector(
        '.scorp-shorts-overlay, .scorp-short-item, main');
      if (vidAd && host &&
          !document.querySelector('.lt-ads-cta')) {
        var bar = document.createElement('div');
        bar.style.cssText = cap
          ? 'margin-top:10px;max-width:calc(100vw - 96px)'
          : 'position:fixed;left:14px;right:86px;' +
            'bottom:calc(96px + env(safe-area-inset-bottom));' +
            'z-index:90';
        bar.innerHTML = '<p style="margin:0 0 8px;font-size:14px">' +
          esc(vidAd.content) +
          '<span class="lt-ads-badge">Ads</span></p>' +
          '<button type="button" class="lt-ads-cta" ' +
          'style="margin:0">Saiba mais</button>';
        bar.querySelector('button').addEventListener('click',
          function () {
            window.open(vidAd.ad.url, '_blank', 'noopener');
          });
        (cap ? cap.appendChild(bar) : document.body.appendChild(bar));
        setTimeout(function () { bar.remove(); }, 30000);
      }
    }
  }
  function enhanceWho() {
    if (location.hash && location.hash !== '#home') return;
    var posts = document.querySelectorAll('article.x-post-card');
    if (posts.length < 2 ||
        document.querySelector('.lt-who')) return;
    var me = meUser() || {};
    var users = stateUsers().filter(function (u) {
      return u && u.username && u.username !== me.username &&
        /^u_[0-9a-f]{16}$/.test(u.id || '') &&
        !/prova|auditoria|qa_|teste|cloudflare/i.test(u.username+' '+(u.name||''));
    }).slice(0, 8);
    if (!users.length) return;
    var sec = document.createElement('section');
    sec.className = 'lt-who';
    sec.innerHTML = '<h2>Quem seguir</h2><div class="lt-who-row">' +
      users.map(function (u) {
        return '<div class="lt-who-card">' +
          '<img src="' + esc(u.avatar ||
            './assets/default_avatar.svg') + '" alt="">' +
          '<b>' + esc(u.name || u.username) + '</b>' +
          '<small>@' + esc(u.username) + '</small>' +
          '<p>' + esc(String(u.bio || '').slice(0, 70)) + '</p>' +
          '<button type="button" data-lt-follow="' +
          esc(u.username) + '">Seguir</button></div>';
      }).join('') + '</div>';
    sec.querySelectorAll('[data-lt-follow]').forEach(
      function (b) {
        b.addEventListener('click', async function () {
          b.disabled = true;
          try {
            var r = await fetch(API + '/api/follow', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json',
                Authorization: 'Bearer ' + token() },
              body: JSON.stringify(
                { username: b.dataset.ltFollow }) });
            var d = await r.json();
            if (!r.ok) throw new Error(d.error || 'Erro');
            b.textContent = d.following ? 'Seguindo' : 'Seguir';
            b.classList.toggle('on', !!d.following);
          } catch (e) { b.textContent = 'Seguir'; }
          b.disabled = false;
        });
      });
    var anchor = posts[Math.min(2, posts.length - 1)];
    anchor.parentNode.insertBefore(sec, anchor.nextSibling);
  }
  function enhanceAdsPage() {
    if (!/^#scorp-ads/.test(location.hash || '')) return;
    var host = document.querySelector(
      '#scorp-funcoes-page, main');
    if (!host || host.querySelector('.lt-ad-form')) return;
    var me = meUser() || {};
    var wrap = document.createElement('div');
    wrap.innerHTML =
      '<form class="lt-ad-form">' +
      '<strong>Publicar anúncio</strong>' +
      '<span style="opacity:.65;font-size:13px">Ambiente de ' +
      'teste: sem cobrança real e sem promessa de alcance. ' +
      'Sai como post normal, só com selo Ads discreto.</span>' +
      '<textarea name="text" rows="3" maxlength="280" ' +
      'placeholder="Texto do anúncio"></textarea>' +
      '<input name="url" type="url" ' +
      'placeholder="Link de destino (https://...)">' +
      '<input name="media" type="file" ' +
      'accept="image/*,video/*">' +
      '<strong>Ver como fica</strong>' +
      '<article class="x-post-card" style="padding:14px;' +
      'border:1px solid rgba(127,127,127,.25);' +
      'border-radius:18px"><b>' + esc(me.name || 'Você') +
      '</b><span class="lt-ads-badge">Ads</span>' +
      '<p data-lt-ad-prev style="margin:8px 0">Seu texto ' +
      'aparece aqui.</p><div data-lt-ad-media></div>' +
      '<button type="button" class="lt-ads-cta">Saiba mais' +
      '</button></article>' +
      '<button type="submit" class="lt-ads-cta">Publicar ' +
      'anúncio</button><p data-lt-ad-status role="status"></p>' +
      '</form>';
    host.appendChild(wrap);
    var form = wrap.querySelector('form');
    var mediaData = '', mediaType = 'image';
    form.text.addEventListener('input', function () {
      wrap.querySelector('[data-lt-ad-prev]').textContent =
        form.text.value || 'Seu texto aparece aqui.';
    });
    form.media.addEventListener('change', function () {
      var f = form.media.files && form.media.files[0];
      if (!f) return;
      mediaType = /^video\//.test(f.type) ? 'video' : 'image';
      var reader = new FileReader();
      reader.onload = function () {
        mediaData = String(reader.result || '');
        wrap.querySelector('[data-lt-ad-media]').innerHTML =
          mediaType === 'video'
            ? '<video src="' + mediaData +
              '" controls style="width:100%;border-radius:14px">' +
              '</video>'
            : '<img src="' + mediaData +
              '" style="width:100%;border-radius:14px" alt="">';
      };
      reader.readAsDataURL(f);
    });
    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      var status = wrap.querySelector('[data-lt-ad-status]');
      status.textContent = 'Publicando…';
      try {
        var r = await fetch(API + '/api/ads', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json',
            Authorization: 'Bearer ' + token() },
          body: JSON.stringify({ text: form.text.value,
            url: form.url.value, mediaUrl: mediaData,
            mediaType: mediaType }) });
        var d = await r.json();
        if (!r.ok) throw new Error(d.error || 'Erro');
        status.textContent = 'Anúncio publicado como post ' +
          'normal com selo Ads.';
        loadAds();
      } catch (err) { status.textContent = err.message; }
    });
  }

  function sync() {
      var vals = [...inputs].map(function (i) { return i.value; });
      var nameInput = [...inputs].find(function (i) {
        return /Seu nome/i.test(i.placeholder || '');
      });
      var name = (nameInput && nameInput.value) ||
        me.name || 'Seu nome';
      prev.querySelector('[data-lt-p-name]').textContent = name;
      prev.querySelector('[data-lt-p-handle]').textContent =
        '@' + (me.username || 'voce');
      var bio = [...modal.querySelectorAll('textarea')]
        .map(function (t) { return t.value; })[0];
      prev.querySelector('[data-lt-p-bio]').textContent =
        bio || me.bio || 'Sua bio aparece aqui.';
      var nameBox = prev.querySelector('.lt-edit-name');
      var old = nameBox.querySelector('.lt-name-sticker');
      var url = stickerMap && me.username &&
        stickerMap[String(me.username).toLowerCase()];
      if (url && !old) nameBox.appendChild(stickerImg(url));
      if (!url && old) old.remove();
    }
    if (me.avatar) ava.src = me.avatar;
    if (me.banner) cover.style.backgroundImage =
      'url(' + me.banner + ')';
    modal.querySelectorAll('input[type="file"]').forEach(
      function (f, idx) {
        f.addEventListener('change', function () {
          var file = f.files && f.files[0];
          if (!file) return;
          var url = URL.createObjectURL(file);
          if (idx === 0 && me.banner) cover.style.backgroundImage =
            'url(' + url + ')';
          else ava.src = url;
        });
      });
    /* sem duplicar capa/foto: some a capa gigante repetida, o
       avatar quadrado cortado e os botoes Escolher soltos; tocar
       na capa/foto do exemplo escolhe o arquivo */
    modal.querySelectorAll('button').forEach(function (b) {
      var t = String(b.textContent || '').trim();
      if (/^(Remover capa|Escolher capa do aparelho|Escolher foto do aparelho)$/.test(t)) {
        var host = b.closest('div');
        (host && host !== modal ? host : b).classList.add('lt-edit-hide');
        b.classList.add('lt-edit-hide');
      }
    });
    modal.querySelectorAll('div, span, p').forEach(function (el) {
      if (prev.contains(el)) return;
      if (/^Sem imagem de capa$/.test(
          String(el.textContent || '').trim())) {
        var host = el.parentElement;
        if (host && host !== modal &&
            !host.querySelector('input, textarea'))
          host.classList.add('lt-edit-hide');
        el.classList.add('lt-edit-hide');
      }
    });
    modal.querySelectorAll('img').forEach(function (img) {
      if (prev.contains(img)) return;
      var r = img.getBoundingClientRect();
      if (r.width >= 40) {
        var host = img.parentElement;
        if (host && host !== modal &&
            !host.querySelector('input, textarea'))
          host.classList.add('lt-edit-hide');
        img.classList.add('lt-edit-hide');
      }
    });
    var fileInputs = modal.querySelectorAll('input[type="file"]');
    cover.style.cursor = 'pointer';
    cover.title = 'Trocar capa';
    cover.addEventListener('click', function () {
      if (fileInputs[0]) fileInputs[0].click();
    });
    ava.style.cursor = 'pointer';
    ava.title = 'Trocar foto';
    ava.addEventListener('click', function () {
      var f = fileInputs[fileInputs.length - 1];
      if (f) f.click();
    });
    /* barra de escrever embaixo ao tocar num comando */
    function fieldLabel(i) {
      var lab = i.closest('label') ||
        (i.parentElement && i.parentElement.querySelector('label'));
      var t = lab ? String(lab.textContent || '').trim() : '';
      return (t || i.placeholder || 'Editar').replace(/\s*\*$/, '')
        .slice(0, 24);
    }
    inputs.forEach(function (i) {
      if (i.type === 'file' || i.type === 'hidden') return;
      i.addEventListener('focus', function () {
        modal.classList.add('lt-edit-focus');
        document.querySelectorAll('.lt-write-bar')
          .forEach(function (el) { el.remove(); });
        var bar = document.createElement('div');
        bar.className = 'lt-write-bar';
        bar.innerHTML = '<label></label>' +
          (i.tagName === 'TEXTAREA'
            ? '<textarea rows="1"></textarea>'
            : '<input type="text">') +
          '<button type="button">Pronto</button>';
        bar.querySelector('label').textContent = fieldLabel(i);
        var w = bar.querySelector('input, textarea');
        w.value = i.value || '';
        w.addEventListener('input', function () {
          i.value = w.value;
          i.dispatchEvent(new Event('input', { bubbles: true }));
          i.dispatchEvent(new Event('change', { bubbles: true }));
          sync();
        });
        bar.querySelector('button').addEventListener('click',
          function () {
            bar.remove();
            modal.classList.remove('lt-edit-focus');
            if (document.activeElement) document.activeElement.blur();
          });
        document.body.appendChild(bar);
        setTimeout(function () { w.focus(); }, 60);
      });
    });
    inputs.forEach(function (i) {
      i.addEventListener('input', sync);
    });
    sync();
  }

  /* ================= 7. Flash de pagina anterior ============== */
  var navTimer = null;
  window.addEventListener('hashchange', function () {
    document.querySelectorAll('.lt-write-bar')
      .forEach(function (el) { el.remove(); });
    /* Sem fade: voltar/entrar nunca fica preto (dono 02:12) */
    clearTimeout(navTimer);
    navTimer = setTimeout(sync, 60);
  });

  /* ================= 8/9. 3 pontinhos e long-press ============ */
  function cleanOptions() {
    document.querySelectorAll('.scorp-options-backdrop').forEach(
      function (el) {
        el.querySelectorAll(
          '[class*="clone"], [class*="preview"], ' +
          '[class*="peek"]').forEach(function (n) { n.remove(); });
      });
    document.querySelectorAll('article.x-post-card').forEach(
      function (card) {
        if (card.style.transform) card.style.transform = '';
      });
  }


  /* ============ Quem seguir + Ads (dono 01:56) ============ */
  var adPosts = null;
  async function loadAds() {
    try {
      var r = await fetch(API + '/api/state', {
        headers: token()
          ? { Authorization: 'Bearer ' + token() } : {} });
      if (!r.ok) return;
      var st = await r.json();
      adPosts = (st.posts || []).filter(function (p) { return p.ad; });
      paintAds();
    } catch (e) {}
  }
  function paintAds() {
    if (!adPosts) return;
    var byId = {};
    adPosts.forEach(function (p) { byId[p.id] = p; });
    document.querySelectorAll('article.x-post-card').forEach(
      function (card) {
        var text = card.innerText || '';
        var ad = adPosts.find(function (p) {
          return p.content && text.includes(p.content.slice(0, 40));
        });
        if (!ad || card.querySelector('.lt-ads-badge')) return;
        var name = card.querySelector(
          '.x-post-name, .x-post-author-name');
        if (name) {
          var b = document.createElement('span');
          b.className = 'lt-ads-badge';
          b.textContent = 'Ads';
          name.after(b);
        }
        var cta = document.createElement('button');
        cta.type = 'button';
        cta.className = 'lt-ads-cta';
        cta.textContent = 'Saiba mais';
        cta.addEventListener('click', function (e) {
          e.stopPropagation();
          window.open(ad.ad.url, '_blank', 'noopener');
        });
        card.appendChild(cta);
      });
    /* Videos curtos: botao Saiba mais unico abaixo */
    if (/^#shorts|^#videos/.test(location.hash || '')) {
      var vidAd = adPosts.find(function (p) {
        return p.media && p.media[0] &&
          p.media[0].type === 'video';
      }) || adPosts[0];
      var cap = document.querySelector('.scorp-short-caption');
      var host = cap || document.querySelector(
        '.scorp-shorts-overlay, .scorp-short-item, main');
      if (vidAd && host &&
          !document.querySelector('.lt-ads-cta')) {
        var bar = document.createElement('div');
        bar.style.cssText = cap
          ? 'margin-top:10px;max-width:calc(100vw - 96px)'
          : 'position:fixed;left:14px;right:86px;' +
            'bottom:calc(96px + env(safe-area-inset-bottom));' +
            'z-index:90';
        bar.innerHTML = '<p style="margin:0 0 8px;font-size:14px">' +
          esc(vidAd.content) +
          '<span class="lt-ads-badge">Ads</span></p>' +
          '<button type="button" class="lt-ads-cta" ' +
          'style="margin:0">Saiba mais</button>';
        bar.querySelector('button').addEventListener('click',
          function () {
            window.open(vidAd.ad.url, '_blank', 'noopener');
          });
        (cap ? cap.appendChild(bar) : document.body.appendChild(bar));
        setTimeout(function () { bar.remove(); }, 30000);
      }
    }
  }
  function enhanceWho() {
    if (location.hash && location.hash !== '#home') return;
    var posts = document.querySelectorAll('article.x-post-card');
    if (posts.length < 2 ||
        document.querySelector('.lt-who')) return;
    var me = meUser() || {};
    var users = stateUsers().filter(function (u) {
      return u && u.username && u.username !== me.username &&
        !/prova|auditoria|qa_|teste|cloudflare/i.test(u.username+' '+(u.name||''));
    }).slice(0, 8);
    if (!users.length) return;
    var sec = document.createElement('section');
    sec.className = 'lt-who';
    sec.innerHTML = '<h2>Quem seguir</h2><div class="lt-who-row">' +
      users.map(function (u) {
        return '<div class="lt-who-card">' +
          '<img src="' + esc(u.avatar ||
            './assets/default_avatar.svg') + '" alt="">' +
          '<b>' + esc(u.name || u.username) + '</b>' +
          '<small>@' + esc(u.username) + '</small>' +
          '<p>' + esc(String(u.bio || '').slice(0, 70)) + '</p>' +
          '<button type="button" data-lt-follow="' +
          esc(u.username) + '">Seguir</button></div>';
      }).join('') + '</div>';
    sec.querySelectorAll('[data-lt-follow]').forEach(
      function (b) {
        b.addEventListener('click', async function () {
          b.disabled = true;
          try {
            var r = await fetch(API + '/api/follow', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json',
                Authorization: 'Bearer ' + token() },
              body: JSON.stringify(
                { username: b.dataset.ltFollow }) });
            var d = await r.json();
            if (!r.ok) throw new Error(d.error || 'Erro');
            b.textContent = d.following ? 'Seguindo' : 'Seguir';
            b.classList.toggle('on', !!d.following);
          } catch (e) { b.textContent = 'Seguir'; }
          b.disabled = false;
        });
      });
    var anchor = posts[Math.min(2, posts.length - 1)];
    anchor.parentNode.insertBefore(sec, anchor.nextSibling);
  }
  function enhanceAdsPage() {
    if (!/^#scorp-ads/.test(location.hash || '')) return;
    var host = document.querySelector(
      '#scorp-funcoes-page, main');
    if (!host || host.querySelector('.lt-ad-form')) return;
    var me = meUser() || {};
    var wrap = document.createElement('div');
    wrap.innerHTML =
      '<form class="lt-ad-form">' +
      '<strong>Publicar anúncio</strong>' +
      '<span style="opacity:.65;font-size:13px">Ambiente de ' +
      'teste: sem cobrança real e sem promessa de alcance. ' +
      'Sai como post normal, só com selo Ads discreto.</span>' +
      '<textarea name="text" rows="3" maxlength="280" ' +
      'placeholder="Texto do anúncio"></textarea>' +
      '<input name="url" type="url" ' +
      'placeholder="Link de destino (https://...)">' +
      '<input name="media" type="file" ' +
      'accept="image/*,video/*">' +
      '<strong>Ver como fica</strong>' +
      '<article class="x-post-card" style="padding:14px;' +
      'border:1px solid rgba(127,127,127,.25);' +
      'border-radius:18px"><b>' + esc(me.name || 'Você') +
      '</b><span class="lt-ads-badge">Ads</span>' +
      '<p data-lt-ad-prev style="margin:8px 0">Seu texto ' +
      'aparece aqui.</p><div data-lt-ad-media></div>' +
      '<button type="button" class="lt-ads-cta">Saiba mais' +
      '</button></article>' +
      '<button type="submit" class="lt-ads-cta">Publicar ' +
      'anúncio</button><p data-lt-ad-status role="status"></p>' +
      '</form>';
    host.appendChild(wrap);
    var form = wrap.querySelector('form');
    var mediaData = '', mediaType = 'image';
    form.text.addEventListener('input', function () {
      wrap.querySelector('[data-lt-ad-prev]').textContent =
        form.text.value || 'Seu texto aparece aqui.';
    });
    form.media.addEventListener('change', function () {
      var f = form.media.files && form.media.files[0];
      if (!f) return;
      mediaType = /^video\//.test(f.type) ? 'video' : 'image';
      var reader = new FileReader();
      reader.onload = function () {
        mediaData = String(reader.result || '');
        wrap.querySelector('[data-lt-ad-media]').innerHTML =
          mediaType === 'video'
            ? '<video src="' + mediaData +
              '" controls style="width:100%;border-radius:14px">' +
              '</video>'
            : '<img src="' + mediaData +
              '" style="width:100%;border-radius:14px" alt="">';
      };
      reader.readAsDataURL(f);
    });
    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      var status = wrap.querySelector('[data-lt-ad-status]');
      status.textContent = 'Publicando…';
      try {
        var r = await fetch(API + '/api/ads', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json',
            Authorization: 'Bearer ' + token() },
          body: JSON.stringify({ text: form.text.value,
            url: form.url.value, mediaUrl: mediaData,
            mediaType: mediaType }) });
        var d = await r.json();
        if (!r.ok) throw new Error(d.error || 'Erro');
        status.textContent = 'Anúncio publicado como post ' +
          'normal com selo Ads.';
        loadAds();
      } catch (err) { status.textContent = err.message; }
    });
  }


  /* Curtos fullscreen: link na descricao vira Saiba mais unico
     logo abaixo dela, sem pisar acoes (dono 02:16) */
  function enhanceShortsLink() {
    if (!/^#shorts|^#videos/.test(location.hash || '')) return;
    document.querySelectorAll('.scorp-short-caption').forEach(
      function (cap) {
        if (cap.querySelector('.lt-ads-cta')) return;
        var a = cap.querySelector('a[href^="http"]');
        var url = a && a.href;
        if (!url) {
          var m = /https?:\/\/\S+/.exec(cap.textContent || '');
          url = m && m[0];
        }
        if (!url) return;
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'lt-ads-cta';
        b.textContent = 'Saiba mais';
        b.style.cssText = 'display:block;margin-top:10px;' +
          'max-width:calc(100vw - 96px)';
        b.addEventListener('click', function (e) {
          e.stopPropagation();
          window.open(url, '_blank', 'noopener');
        });
        cap.appendChild(b);
      });
  }
  function sync() {
    if (!document.querySelector('.lt-edit-preview'))
      document.querySelectorAll('.lt-write-bar')
        .forEach(function (el) { el.remove(); });
    buildTopbar(false);
    enhanceShortsLink();
    paintStickers();
    enhanceEditProfile();
    cleanOptions(); enhanceWho(); enhanceAdsPage(); paintAds();
    if (activeCat !== 'feed') applyCatFilter();
  }
  var obs = new MutationObserver(function () {
    clearTimeout(obs._t);
    obs._t = setTimeout(sync, 120);
  });
  obs.observe(document.body, { childList: true, subtree: true });
  loadStickers(); loadAds();
  setInterval(loadStickers, 60000);
  sync();
  setTimeout(sync, 800);
})();
