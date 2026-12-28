/* Dono 03:46 (28/12): "Perfil selo dourado tera circulo de
   perfil quadrado e no cinza verificado sera no meio nao no
   canto o circulo de perfil".
   Interpretacao aplicada (documentada p/ o dono corrigir no
   print se era outra coisa):
   1) Conta/canal com selo DOURADO (time Scorp + canal oficial
      dourado): foto/avatar QUADRADO, cantos retos
      (border-radius 0, sem clip circular), em toda superficie
      onde o avatar aparece (perfil grande, feed/post,
      comentarios, busca, Quem seguir, DM lista/conversa/
      detalhes, membros, menu/drawer, dock/topbar da propria
      conta dourada, notificacoes).
   2) Verificado CINZA (oficial) — CORRECAO dono 28/12 04:22:
      o selo NAO vai dentro/no meio da foto. A BOLOTA de perfil
      (avatar redondo) e que fica no meio do perfil, identidade
      centrada; selo cinza ao lado do nome, lugar normal, um so.
      Todo cinza ganha tag discreta de categoria (Politico /
      Organizacao / Partido politico / Governo; sem categoria
      definida, Organizacao) e o dourado ganha tag discreta
      "Empresa verificada" no perfil, alem do chip Time Scorp.
   3) Premium azul: avatar redondo como hoje, selo azul ao
      lado do nome. Comum: redondo, nenhum selo. Roxo: idem.
   Esta camada NAO injeta/converte selo de nome: so le a
   verdade (lista do time + verified do estado + selo ja
   pintado pela fonte unica) e muda a FORMA do avatar. */
(function () {
  'use strict';
  if (window.__DONO0346__) return;
  window.__DONO0346__ = true;

  /* Mesmo conjunto do time da fonte unica (funcoes.js) +
     canal oficial dourado @scorp_atualizacoes. */
  var GOLD = { scorp: 1, scorpe: 1, scorpsteps: 1, oscix: 1,
    muforce: 1, italo: 1, italoyy: 1,
    scorp_atualizacoes: 1 };
  /* Dono 28/12 04:12: @italoo verificado cinza (selo no meio do
     avatar redondo), fora do dourado/quadrado. */
  var GRAY = { italoo: 1 };
  var GRAY_SVG = '<svg viewBox="0 0 22 22" fill="#829aab" ' +
    'aria-hidden="true" style="width:100%;height:100%;display:block">' +
    '<path d="M20.396 11c-.018-.646-.215-1.275-.57-1.816-.354-.54-.852-.972-1.438-1.246.223-.607.27-1.264.14-1.897-.131-.634-.437-1.218-.882-1.687-.47-.445-1.053-.75-1.687-.882-.633-.13-1.29-.083-1.897.14-.273-.587-.704-1.086-1.245-1.44S11.647 1.62 11 1.604c-.646.017-1.273.213-1.813.568s-.969.854-1.24 1.44c-.608-.223-1.267-.272-1.902-.14-.635.13-1.22.436-1.69.882-.445.47-.749 1.055-.878 1.688-.13.633-.08 1.29.144 1.896-.587.274-1.087.705-1.443 1.245-.356.54-.555 1.17-.574 1.817.02.647.218 1.276.574 1.817.356.54.856.972 1.443 1.245-.224.606-.274 1.263-.144 1.896.13.634.433 1.218.877 1.688.47.443 1.054.747 1.687.878.633.132 1.29.084 1.897-.136.274.586.705 1.084 1.246 1.439.54.354 1.17.551 1.816.569.647-.016 1.276-.213 1.817-.567s.972-.854 1.245-1.44c.604.239 1.266.296 1.903.164.636-.132 1.22-.447 1.68-.907.46-.46.776-1.044.908-1.681s.075-1.299-.165-1.903c.586-.274 1.084-.705 1.439-1.246.354-.54.551-1.17.569-1.816zM9.662 14.85l-3.429-3.428 1.293-1.302 2.072 2.072 4.4-4.794 1.347 1.246z"/></svg>';

  /* camada final: especificidade acima das camadas openui/dono
     (12x :not + classe de pagina) p/ o quadrado vencer o
     circulo pintado antes, sem tocar nas camadas antigas */
  var H = 'html' + ':not(#_)'.repeat(14) + ' ';
  var css = document.createElement('style');
  css.textContent =
    /* dourado: quadrado de bordas ARREDONDADAS (dono 28/12
       04:12; squircle raio 28%, visivel em todo tamanho, ainda
       quadrado — nao circulo) */
    H + '.d346-square.d346-square{border-radius:28%!important;' +
    'clip-path:none!important}' +
    H + '.d346-square-wrap.d346-square-wrap{border-radius:28%!important;' +
    'clip-path:none!important;overflow:hidden!important}' +
    /* cinza (correcao dono 28/12 04:22): selo NAO vai dentro
       da foto; a BOLOTA de perfil e que fica no meio do perfil,
       redonda. Selo cinza ao lado do nome, lugar normal. */
    /* 04:29: avatar no meio vale p/ TODOS os perfis e as acoes
       vao embaixo (figurinha-perfil.js); aqui so a bolota redonda
       do cinza, sem absoluto sobrepondo botoes (print @italoo) */
    H + '.d346-gray-profile .x-profile-avatar-lg{' +
    'border-radius:50%!important}' +
    /* tag discreta de categoria (cinza) / Empresa verificada
       (dourado): pequena, cinza, sem poluir */
    H + '.d346-verify-tag{order:3!important;' +
    'display:inline-flex!important;align-items:center!important;' +
    'gap:4px!important;margin-top:6px!important;' +
    'padding:0!important;border-radius:0!important;' +
    /* dono 04:33: sem linha ao redor da tag, so texto discreto */
    'border:none!important;' +
    'color:#829aab!important;font-size:11.5px!important;' +
    'font-weight:600!important;line-height:1.5!important;' +
    'letter-spacing:.02em!important;background:transparent!important}' +
    /* fechamento 28/12 C: conta que nao existe = estado vazio
       limpo centrado, sem @/tag/selo soltos embaixo */
    H + '.d346-notfound .x-profile-details{display:none!important}' +
    H + '.d346-notfound .x-m4a-empty-state{order:2!important;' +
    'text-align:center!important;align-items:center!important}' +
    H + '.d346-notfound .x-m4a-empty-actions{' +
    'justify-content:center!important}';
  document.head.appendChild(css);

  /* verified do estado (cinza/azul reais), cache 15s */
  var vmap = {}, vmapAt = 0;
  function refreshMap() {
    if (Date.now() - vmapAt < 15000) return;
    vmapAt = Date.now();
    try {
      var st = JSON.parse(localStorage.getItem(
        'x_complete_app_state_v1') || 'null');
      (st && st.users || []).forEach(function (u) {
        if (u && u.username && u.verified &&
            u.verified !== 'none')
          vmap[String(u.username).toLowerCase()] = u.verified;
      });
    } catch (e) {}
  }
  function kindForHandle(h) {
    h = String(h || '').replace(/^@/, '').toLowerCase();
    if (!h) return '';
    if (GOLD[h]) return 'gold';
    if (GRAY[h]) return 'gray';
    var v = vmap[h];
    return (v === 'gold' || v === 'gray' || v === 'blue' ||
      v === 'purple') ? v : '';
  }
  function ownHandle() {
    try {
      var s = JSON.parse(localStorage.getItem(
        'scorp_session_snapshot_v1') || 'null');
      return s && s.user && s.user.username
        ? String(s.user.username).toLowerCase() : '';
    } catch (e) { return ''; }
  }
  function exactHandle(el) {
    var m = String((el && (el.innerText || el.textContent)) || '')
      .trim().match(/^@([A-Za-z0-9_.]+)$/);
    return m ? m[1].toLowerCase() : '';
  }
  /* Selo ja pintado pela fonte unica dentro do bloco (vitrine
     Premium/demo fora: ali e exemplo, nao conta). */
  function sealKindIn(block) {
    var seals = block.querySelectorAll(
      '.x-verified-icon[data-verified]');
    for (var i = 0; i < seals.length; i++) {
      var b = seals[i];
      if (b.dataset.fnDemo === '1') continue;
      if (b.closest('.scorp-prem-official-badges,' +
          '.scorp-prem-bento-ico,.d132-team-chip')) continue;
      var k = b.dataset.verified;
      if (k === 'gold' || k === 'gray' || k === 'blue' ||
          k === 'purple') return k;
    }
    var roomSeals = block.querySelectorAll('.fn-room-seal svg');
    for (var j = 0; j < roomSeals.length; j++) {
      var f = String(roomSeals[j].getAttribute('fill') || '')
        .toLowerCase();
      if (f === '#e2b719') return 'gold';
      if (f === '#1d9bf0') return 'blue';
      if (f === '#829aab') return 'gray';
    }
    return '';
  }
  function handlesIn(block) {
    var out = {}, list = [];
    block.querySelectorAll('[class*="handle"]').forEach(
      function (el) {
        var h = exactHandle(el);
        if (h && !out[h]) { out[h] = 1; list.push(h); }
      });
    return list;
  }
  var ROW = 'article,li,.fn-room-row,.fn-room-member,.x-user-row,' +
    '.lt-who-card,.scorp-search-dropdown-item,.scorp-search-item,' +
    '.x-dm-thread,.x-dm-chat-header,.fn-room-head,' +
    '.fn-room-details,.fn-dm-details,.x-drawer-user-btn,' +
    '[class*="notification"],[class*="comment"],' +
    '[class*="member"],[class*="follower"],[class*="following"],' +
    '.x-post-author,.scorp-hover-card';
  function kindForAvatar(el) {
    /* detalhes da sala: avatar grande, dono e o @ da sala no
       subtitulo + selo ao lado do nome da sala */
    if (el.classList && el.classList.contains('fn-room-big-ava')) {
      var sc = el.closest('.fn-room-details-scroll');
      var sub = sc && sc.querySelector('.fn-room-details-sub');
      var sm = sub && String(sub.textContent || '')
        .match(/@([A-Za-z0-9_.]+)/);
      var sk0 = sc && sealKindIn(
        sc.querySelector('.fn-room-details-name') || sc);
      return (sm && kindForHandle(sm[1])) || sk0 || '';
    }
    if (el.classList &&
        el.classList.contains('fn-dm-details-avatar')) {
      var hero = el.closest('.fn-dm-details-hero');
      var hh = hero && hero.querySelector(
        '.fn-dm-details-handle');
      var hk = hh && kindForHandle(exactHandle(hh));
      if (hk) return hk;
      return hero ? sealKindIn(hero) : '';
    }
    /* perfil aberto: foto grande manda o hash */
    if (el.classList && el.classList.contains(
        'x-profile-avatar-lg')) {
      var pm = /^#profile\/([\w.]+)/.exec(location.hash || '');
      if (pm) return kindForHandle(pm[1]);
      var ph = el.closest('.x-m4a-profile-page');
      var hel = ph && ph.querySelector('.x-m4a-profile-handle');
      var hm = hel && String(hel.textContent || '')
        .match(/@([A-Za-z0-9_.]+)/);
      if (hm) return kindForHandle(hm[1]);
    }
    /* avatar da propria conta (dock/topbar/menu/composer) */
    if (el.closest('.delta-dock-avatar,.x-mobile-avatar-trigger,' +
        '.x-drawer-user-btn,[class*="composer"]')) {
      var own = ownHandle();
      if (own) return kindForHandle(own);
    }
    var node = el.parentElement;
    for (var depth = 0; node && depth < 7;
         depth++, node = node.parentElement) {
      if (!node.querySelectorAll) continue;
      var isRow = node.matches && node.matches(ROW);
      var avatars = node.querySelectorAll(
        'img.x-avatar,img.x-profile-avatar-lg,' +
        'img.scorp-search-profile-avatar,.fn-room-ava,' +
        '.fn-room-member-ava,.fn-room-head-ava,' +
        '.lt-who-card img,.delta-dock-avatar img');
      /* bloco com varios avatares (lista inteira): sobe nao,
         desce nao — o dono e do item, nao da lista */
      if (avatars.length > 1 && depth > 0 && !isRow) continue;
      if (!isRow && depth < 2) continue;
      var hs = handlesIn(node);
      if (!hs.length && isRow) {
        var found = {}, fl = [];
        String(node.innerText || node.textContent || '')
          .replace(/@([A-Za-z0-9_.]+)/g, function (m, h) {
            h = h.toLowerCase();
            if (!found[h]) { found[h] = 1; fl.push(h); }
            return m;
          });
        if (fl.length === 1) hs = fl;
      }
      if (hs.length === 1) {
        var k = kindForHandle(hs[0]);
        if (k) return k;
        /* mapa ainda nao conhece o @: selo ja pintado pela
           fonte unica no mesmo item e a verdade */
        if (avatars.length <= 1) {
          var sk1 = sealKindIn(node);
          if (sk1) return sk1;
        }
        /* handle unico comum: nao e dourado/cinza, para aqui
           (nao herda selo do vizinho) */
        if (isRow) return '';
      }
      if (hs.length > 1 && isRow &&
          node.matches('article,.x-post-author')) {
        /* post: autor e o handle do cabecalho, mencao no texto
           nao conta */
        var ah = node.querySelector(
          '.x-post-handle,[class*="author-handle"]');
        var ak = ah && kindForHandle(exactHandle(ah) ||
          (String(ah.textContent || '')
            .match(/@([A-Za-z0-9_.]+)/) || [])[1]);
        if (ak) return ak;
        if (avatars.length <= 1) {
          var sk2 = sealKindIn(node);
          if (sk2) return sk2;
        }
        if (ah) return '';
      }
      /* sem @ legivel (DM/canal/notificacao): selo pintado no
         mesmo item de um avatar so manda */
      if (avatars.length <= 1) {
        var sk = sealKindIn(node);
        if (sk) return sk;
      }
      if (node.matches && node.matches(
          'article,.fn-room-row,.fn-room-member,.lt-who-card,.x-user-row,' +
          '.scorp-search-dropdown-item,.x-dm-thread'))
        return '';
    }
    return '';
  }
  function candidates() {
    var out = [];
    document.querySelectorAll(
      'img.x-avatar,img.x-profile-avatar-lg,' +
      'img.scorp-search-profile-avatar,.lt-who-card img,' +
      '.delta-dock-avatar img,.x-mobile-avatar-trigger img,' +
      '.fn-room-ava,.fn-room-member-ava,.fn-room-head-ava,' +
      '.fn-room-big-ava,' +
      '[class*="avatar"] img,img[class*="avatar"]')
      .forEach(function (el) {
        if (el.closest('.scorp-shorts-overlay,.x-lightbox,' +
            '[class*="banner"],.scorp-prem-official-badges'))
          return;
        var r = el.getBoundingClientRect();
        if (r.width < 14 || r.width > 180) return;
        if (Math.abs(r.width - r.height) > 10) return;
        out.push(el);
      });
    return out;
  }
  function unmark(el) {
    el.classList.remove('d346-square');
    var p = el.parentElement;
    if (p) {
      p.classList.remove('d346-square-wrap');
      var ov = p.querySelector(':scope > .d346-gray-center');
      if (ov) ov.remove();
    }
    if (el.querySelector) {
      var inner = el.querySelector(':scope > .d346-gray-center');
      if (inner) inner.remove();
    }
    delete el.dataset.d346;
  }
  function markGold(el) {
    el.classList.add('d346-square');
    var p = el.parentElement;
    /* caixa que recorta em circulo (botao do avatar, dock) */
    if (p && /avatar|ava|dock/.test(String(p.className || '')))
      p.classList.add('d346-square-wrap');
    el.querySelectorAll && el.querySelectorAll('img')
      .forEach(function (im) {
        im.classList.add('d346-square');
      });
    el.dataset.d346 = 'gold';
  }
  function markGray(el) {
    /* correcao 04:22: nada dentro da foto; avatar segue bolota
       redonda e o selo cinza fica ao lado do nome (fonte unica) */
    el.dataset.d346 = 'gray';
    el.classList.remove('d346-square');
    var p = el.parentElement;
    if (p) {
      p.classList.remove('d346-square-wrap');
      var ov = p.querySelector(':scope > .d346-gray-center');
      if (ov) ov.remove();
    }
  }
  /* Categoria do cinza (dono 04:22): Politico / Organizacao /
     Partido politico / Governo. Sem categoria definida no
     estado, a mais neutra: Organizacao (@italoo incluido —
     corrigir no print se for outra). */
  var GRAY_CATEGORY = { italoo: 'Organização' };
  function grayCategory(h) {
    return GRAY_CATEGORY[h] || 'Organização';
  }
  function enhanceProfileTag() {
    var page = document.querySelector('.x-m4a-profile-page');
    if (!page) return;
    var pm = /^#profile\/([\w.]+)/.exec(location.hash || '');
    var hel = page.querySelector('.x-m4a-profile-handle');
    var hm = hel && String(hel.textContent || '')
      .match(/@([A-Za-z0-9_.]+)/);
    var h = (pm ? pm[1] : (hm ? hm[1] : '')).toLowerCase();
    var kind = h ? kindForHandle(h) : '';
    /* fechamento 28/12 C: tag/selo so p/ conta que EXISTE
       (nome real pintado ou usuario no estado local do
       aparelho). @italoo nao existe no servidor: na tela
       "esta conta nao existe" nada de tag Organizacao solta;
       quando a conta existir/logar, regra cinza volta. */
    var notFound = /esta conta não existe/i.test(
      page.textContent || '');
    page.classList.toggle('d346-notfound', notFound);
    var nameEl = page.querySelector('.x-m4a-profile-name');
    var exists = !notFound && !!(
      (nameEl && nameEl.textContent.trim()) || vmap[h] ||
      (function () {
        try {
          var st = JSON.parse(localStorage.getItem(
            'x_complete_app_state_v1') || 'null');
          return (st && st.users || []).some(function (u) {
            return String(u.username || '').toLowerCase() === h;
          });
        } catch (e) { return false; }
      })());
    page.classList.toggle('d346-gray-profile',
      kind === 'gray' && exists);
    var details = page.querySelector('.x-profile-details');
    var tag = page.querySelector('.d346-verify-tag');
    var label = !exists ? ''
      : kind === 'gray' ? grayCategory(h)
      : kind === 'gold' ? 'Empresa verificada' : '';
    if (!label || !details) { if (tag) tag.remove(); return; }
    if (!tag) {
      tag = document.createElement('span');
      tag.className = 'd346-verify-tag';
      var chip = details.querySelector('.d132-team-chip');
      var anchor = chip || hel;
      if (anchor && anchor.parentNode === details)
        details.insertBefore(tag, anchor.nextSibling);
      else details.appendChild(tag);
    }
    if (tag.textContent !== label) tag.textContent = label;
    tag.setAttribute('aria-label', label);
  }
  function tick() {
    refreshMap();
    enhanceProfileTag();
    candidates().forEach(function (el) {
      var kind = kindForAvatar(el);
      if (kind === 'gold') {
        if (el.dataset.d346 !== 'gold') unmark(el);
        markGold(el);
      } else if (kind === 'gray') {
        if (el.dataset.d346 === 'gold') unmark(el);
        markGray(el);
      } else if (el.dataset.d346) {
        unmark(el);
      }
    });
    /* correcao 04:22: nenhum selo dentro da foto, nunca */
    document.querySelectorAll('.d346-gray-center')
      .forEach(function (ov) { ov.remove(); });
  }
  var queued = false;
  function queue() {
    if (queued) return;
    queued = true;
    setTimeout(function () { queued = false; tick(); }, 120);
  }
  function start() {
    if (!document.body) return;
    new MutationObserver(queue).observe(document.body,
      { childList: true, subtree: true });
    tick();
    setInterval(tick, 2000);
  }
  if (document.body) start();
  else document.addEventListener('DOMContentLoaded', start);
  window.addEventListener('hashchange', queue);
  window.__D346_TICK__ = tick;
})();
