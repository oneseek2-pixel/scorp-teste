/* Dono 04:32: IA so Pensando + acoes na mensagem, DM + abre de
   verdade (menu estava atras da sala), gestos animados sem abrir
   menu no deslize, Premium/menu design de modal proprio, botoes
   DM menores, Saiba mais canto direito sem linha no card. */
(function () {
  'use strict';
  if (window.__DONO0432__) return;
  window.__DONO0432__ = true;

  var css = document.createElement('style');
  css.textContent =
    /* ===== 1. IA: so Pensando, sem topo/meta, texto novo =====
       Topo escondido leva junto #fn-oscix-new (Novo chat) e os
       tres pontinhos (cujo modal tambem tem Novo chat). Na caixa
       (.fn-oscix-box-row) so ha + (criar agente, nao e Novo
       chat), seletor de modelo e enviar: nenhum equivalente ja
       existente. Sem reexibir o topo inteiro e sem inventar UI
       nova, Novo chat fica sem acesso nesta camada; caminho
       seguro exige decisao de design (ex.: reaproveitar o botao
       existente na caixa) fora desta correcao minima. */
    '.fn-oscix-top{display:none!important}' +
    '.d345-think{background-image:linear-gradient(100deg,#f5f7fa 35%,' +
    'rgba(150,160,170,.45) 50%,#f5f7fa 65%)!important}' +
    'html[data-theme="light"] .d345-think{background-image:' +
    'linear-gradient(100deg,#0f1419 35%,rgba(90,100,110,.45) 50%,#0f1419 65%)!important}' +
    '.fn-oscix-msg .fn-oscix-meta{display:none!important}' +
    '.fn-oscix-msg.ox{animation:d432in .45s cubic-bezier(.2,.8,.3,1) both!important}' +
    '@keyframes d432in{from{opacity:0}to{opacity:1}}' +
    '.d31-word,.fn-oscix-word{animation:none!important;opacity:1!important;' +
    'transform:none!important;filter:none!important;display:inline!important}' +
    '.d432-actions{display:flex;gap:4px;margin-top:8px}' +
    '.d432-actions button{width:34px;height:34px;border:none;border-radius:50%;' +
    'background:transparent;color:inherit;opacity:.62;cursor:pointer;' +
    'display:inline-flex;align-items:center;justify-content:center;padding:0}' +
    '.d432-actions button svg{width:18px;height:18px;pointer-events:none}' +
    '.d432-actions button:active{transform:scale(.9)}' +
    '.d432-actions button.on{opacity:1;color:#1d9bf0}' +
    '.d432-actions button.on svg{fill:currentColor}' +
    '.d432-actions button.done{opacity:1;color:#00ba7c}' +

    /* ===== 2. DM + abre: menu/sheet acima da sala (z 900) ===== */
    '.ca-plus-menu{z-index:1750!important}' +
    '.ca-sheet-wrap{z-index:1760!important}' +
    '.ca-cam{z-index:1770!important}' +
    '.ca-toast{z-index:1780!important}' +
    /* gestos DM animados: sala entra deslizando, linhas suaves */
    '.fn-room-page{animation:d432room .3s cubic-bezier(.2,.8,.3,1) both}' +
    '@keyframes d432room{from{transform:translateX(36px);opacity:.5}' +
    'to{transform:translateX(0);opacity:1}}' +
    '.x-dm-conv-item,.fn-room-row{transition:transform .22s ' +
    'cubic-bezier(.2,.8,.3,1)!important;touch-action:pan-y!important}' +
    '.fn-swipe-actions{transition:transform .22s cubic-bezier(.2,.8,.3,1),' +
    'opacity .22s ease!important}' +
    /* deslize nao abre menu: sem gesto horizontal da borda */
    'html,body{touch-action:pan-y pinch-zoom}' +
    '.x-main,.x-dm-layout,.fn-rooms{touch-action:pan-y}' +

    /* ===== 3. Menu/Premium: modal proprio cinza escuro ===== */
    'html:not(#_):not(#_):not(#_):not(#_) .x-mobile-drawer{' +
    'background:#2b2b2e!important;color:#f5f7fa!important;' +
    'border:none!important;border-radius:0 26px 26px 0!important;' +
    'box-shadow:22px 0 60px rgba(0,0,0,.5)!important}' +
    '.x-mobile-drawer :is(.x-drawer-item,.x-drawer-user-btn){color:#f5f7fa!important}' +
    'html:not(#_):not(#_):not(#_):not(#_):not(#_) #scorp-funcoes-page.d345-sheet{background:#2b2b2e!important;' +
    'color:#f5f7fa!important;border:none!important}' +
    'html[data-theme="light"] #scorp-funcoes-page.d345-sheet{' +
    'background:#2b2b2e!important;color:#f5f7fa!important}' +
    '#scorp-funcoes-page.d345-sheet .x-sticky-header{display:none!important}' +
    '.d432-prem-head{display:flex;align-items:center;gap:10px;' +
    'padding:2px 18px 10px;position:sticky;top:0;background:#2b2b2e;z-index:9}' +
    '.d432-prem-head b{font-size:19px;flex:1}' +
    '.d432-prem-head button{width:36px;height:36px;border:none;border-radius:50%;' +
    'background:rgba(255,255,255,.12);color:#fff;cursor:pointer;font-size:16px}' +
    '#scorp-funcoes-page.d345-sheet .fn-prem-card,' +
    '#scorp-funcoes-page.d345-sheet [class*="plan-card"]{' +
    'background:#3a3a3e!important;border:none!important;border-radius:20px!important;' +
    'color:#f5f7fa!important}' +

    /* ===== 4. Botoes DM menores ===== */
    'html:not(#_):not(#_):not(#_) .ca-round{flex:0 0 40px!important;' +
    'width:40px!important;height:40px!important}' +
    '.ca-round svg{width:20px!important;height:20px!important}' +
    '.ca-sticker-btn{width:36px!important;height:36px!important;flex:0 0 36px!important}' +
    '.ca-sticker-btn svg{width:20px!important;height:20px!important}' +
    'html:not(#_):not(#_):not(#_) .x-dm-list-pane.ca-dm-simple .ca-dm-new{' +
    'width:40px!important;height:40px!important;flex:0 0 40px!important}' +
    '.x-dm-list-pane.ca-dm-simple .ca-dm-new svg{width:21px!important;height:21px!important}' +
    'html:not(#_):not(#_):not(#_) .x-dm-list-pane.ca-dm-simple .ca-dm-search{' +
    'height:46px!important}' +
    '.fn-room-icon-btn{width:38px!important;height:38px!important}' +
    '.ca-plus-menu button{padding:11px 12px!important;font-size:15.5px!important}' +
    '.ca-plus-menu button svg{width:21px!important;height:21px!important;flex:0 0 21px!important}' +

    /* ===== 5. Saiba mais canto direito, card sem linha ===== */
    'html:not(#_):not(#_):not(#_):not(#_):not(#_):not(#_) article .lt-ads-cta{' +
    'display:block!important;width:fit-content!important;' +
    'margin:6px 16px 2px auto!important}' +
    'html:not(#_):not(#_):not(#_):not(#_):not(#_) article.d432-ad-card{border:none!important;border-bottom:none!important;' +
    'box-shadow:none!important}' +
    '.lt-short-ads{display:flex!important;justify-content:flex-end!important;' +
    'width:100%!important}' +
    '.scorp-short-caption .lt-ads-cta{margin-left:auto!important}' +

    /* torcedor no perfil (so perfil, fora das publicacoes):
       nome longo nao estoura a coluna; texto encolhe com … */
    '.d432-fan{display:inline-flex;align-items:center;gap:7px;margin:8px 0 2px;' +
    'padding:6px 13px;border-radius:999px;background:rgba(127,127,127,.16);' +
    'font-size:13.5px;font-weight:700;border:none;color:inherit;cursor:pointer;' +
    'max-width:100%;box-sizing:border-box;min-width:0}' +
    '.d432-fan i{width:10px;height:10px;border-radius:50%;flex:0 0 10px}' +
    '.d432-fan-name{flex:1 1 auto;min-width:0;overflow:hidden;' +
    'text-overflow:ellipsis;white-space:nowrap}' +
    '.d432-fan small{opacity:.6;font-weight:600;flex:0 0 auto}' +
    '.d432-fan-back{position:fixed;inset:0;z-index:1790;background:rgba(0,0,0,.28)}' +
    '.d432-fan-modal{position:fixed;left:10px;right:10px;z-index:1791;' +
    'bottom:calc(10px + env(safe-area-inset-bottom));max-width:560px;margin:0 auto;' +
    'background:#2b2b2e;color:#f5f7fa;border-radius:26px;padding:20px;' +
    'box-shadow:0 22px 60px rgba(0,0,0,.5);animation:d432up .3s cubic-bezier(.2,.8,.3,1) both}' +
    '@keyframes d432up{from{transform:translateY(48px);opacity:.4}to{transform:none;opacity:1}}' +
    '.d432-fan-modal h3{margin:0 0 6px;font-size:18px}' +
    '.d432-fan-modal p{margin:0 0 14px;opacity:.7;font-size:13.5px;line-height:1.45}' +
    '.d432-fan-modal input{width:100%;box-sizing:border-box;border:none;outline:none;' +
    'background:rgba(255,255,255,.1);color:#fff;font:inherit;border-radius:999px;' +
    'padding:13px 18px;margin-bottom:14px}' +
    '.d432-fan-colors{display:flex;gap:10px;margin-bottom:18px}' +
    '.d432-fan-colors button{width:34px;height:34px;border-radius:50%;border:3px solid transparent;cursor:pointer;padding:0}' +
    '.d432-fan-colors button.on{border-color:#fff}' +
    '.d432-fan-row{display:flex;gap:10px}' +
    '.d432-fan-row button{flex:1;border:none;border-radius:999px;padding:13px;' +
    'font:inherit;font-weight:700;cursor:pointer;background:#d7dbdc;color:#0f1419}' +
    '.d432-fan-row button.primary{background:#1d9bf0;color:#fff}' +
    '@media (prefers-reduced-motion:reduce){.fn-room-page,' +
    '.fn-oscix-msg.ox{animation:none!important}}';
  document.head.appendChild(css);

  /* deslize da borda esquerda nao abre menu (home e DM):
     bloqueia gesto horizontal nascendo na borda; rolagem
     vertical e swipe nos chats continuam. */
  var edge = null;
  document.addEventListener('touchstart', function (e) {
    var t = e.touches && e.touches[0];
    edge = t && t.clientX < 26 ? { x: t.clientX, y: t.clientY } : null;
  }, { capture: true, passive: true });
  document.addEventListener('touchmove', function (e) {
    if (!edge) return;
    var t = e.touches && e.touches[0];
    if (!t) return;
    var dx = t.clientX - edge.x, dy = Math.abs(t.clientY - edge.y);
    if (edge.blocked || (dx > 14 && dx > dy)) {
      edge.blocked = true;
      e.preventDefault();
      e.stopPropagation();
    } else if (dy > 14) edge = null;
  }, { capture: true, passive: false });
  document.addEventListener('touchend', function () { edge = null; edgeP = null; },
    { capture: true, passive: true });
  var edgeP = null;
  document.addEventListener('pointerdown', function (e) {
    edgeP = e.clientX < 26 && e.pointerType !== 'mouse'
      ? { x: e.clientX, y: e.clientY } : null;
  }, { capture: true, passive: true });
  document.addEventListener('pointermove', function (e) {
    if (!edgeP) return;
    var dx = e.clientX - edgeP.x, dy = Math.abs(e.clientY - edgeP.y);
    if (edgeP.blocked || (dx > 14 && dx > dy)) {
      edgeP.blocked = true;
      e.preventDefault();
      e.stopPropagation();
    } else if (dy > 14) edgeP = null;
  }, { capture: true, passive: false });

  /* ===== 1. Acoes em cada mensagem da IA ===== */
  var ICON = {
    like: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 10v12"/><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"/></svg>',
    dislike: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 14V2"/><path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z"/></svg>',
    share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="m16 6-4-4-4 4"/><path d="M12 2v13"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>'
  };
  function msgText(msg) {
    var clone = msg.cloneNode(true);
    clone.querySelectorAll(
      '.d432-actions,.fn-oscix-meta,.fn-oscix-sources,.fn-oscix-src')
      .forEach(function (el) { el.remove(); });
    return (clone.innerText || clone.textContent || '').trim();
  }
  function voteKey(text) {
    var h = 0;
    for (var i = 0; i < text.length; i++)
      h = ((h << 5) - h + text.charCodeAt(i)) | 0;
    return 'd432_vote_' + h;
  }
  function copyText(text, btn) {
    function done() {
      var old = btn.innerHTML;
      btn.innerHTML = ICON.check;
      btn.classList.add('done');
      setTimeout(function () {
        btn.innerHTML = old;
        btn.classList.remove('done');
      }, 1400);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () {
        fallback();
      });
    } else fallback();
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.cssText = 'position:fixed;opacity:0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (e) {}
      ta.remove();
      done();
    }
  }
  function paintAiActions() {
    document.querySelectorAll('.fn-oscix-msg.ox').forEach(
      function (msg) {
        if (msg.querySelector('.fn-oscix-loading')) return;
        var text = msgText(msg);
        if (!text) return;
        if (msg.dataset.d432Seen !== text) {
          msg.dataset.d432Seen = text;
          msg.dataset.d432SeenAt = String(Date.now());
          var oldBar = msg.querySelector('.d432-actions');
          if (oldBar) oldBar.remove();
          return;
        }
        if (Date.now() - Number(msg.dataset.d432SeenAt || 0) < 900)
          return;
        var bar = msg.querySelector('.d432-actions');
        if (bar && bar.dataset.text === text.slice(0, 80)) return;
        if (bar) bar.remove();
        bar = document.createElement('div');
        bar.className = 'd432-actions';
        bar.dataset.text = text.slice(0, 80);
        bar.innerHTML =
          '<button type="button" data-d432="like" aria-label="Curtir resposta">' +
            ICON.like + '</button>' +
          '<button type="button" data-d432="dislike" aria-label="Descurtir resposta">' +
            ICON.dislike + '</button>' +
          '<button type="button" data-d432="share" aria-label="Compartilhar resposta">' +
            ICON.share + '</button>' +
          '<button type="button" data-d432="copy" aria-label="Copiar resposta">' +
            ICON.copy + '</button>';
        var key = voteKey(text);
        var saved = '';
        try { saved = localStorage.getItem(key) || ''; } catch (e) {}
        if (saved) {
          var on = bar.querySelector('[data-d432="' + saved + '"]');
          if (on) on.classList.add('on');
        }
        bar.addEventListener('click', function (e) {
          var b = e.target.closest('[data-d432]');
          if (!b) return;
          e.preventDefault();
          e.stopPropagation();
          var act = b.dataset.d432;
          var now = msgText(msg);
          if (act === 'like' || act === 'dislike') {
            var was = b.classList.contains('on');
            bar.querySelectorAll('[data-d432="like"],[data-d432="dislike"]')
              .forEach(function (x) { x.classList.remove('on'); });
            if (!was) b.classList.add('on');
            try {
              if (was) localStorage.removeItem(key);
              else localStorage.setItem(key, act);
            } catch (err) {}
          } else if (act === 'copy') {
            copyText(now, b);
          } else if (act === 'share') {
            if (navigator.share) {
              navigator.share({ title: 'Oscix', text: now })
                .catch(function () {});
            } else copyText(now, b);
          }
        });
        msg.appendChild(bar);
      });
  }

  /* ===== 3. Premium: cabecalho proprio do modal ===== */
  function premiumHead() {
    var page = document.getElementById('scorp-funcoes-page');
    if (!page || !page.classList.contains('d345-sheet')) return;
    if (!page.querySelector('.fn-prem')) return;
    if (page.querySelector('.d432-prem-head')) return;
    var head = document.createElement('div');
    head.className = 'd432-prem-head';
    head.innerHTML = '<b>Scorp Premium</b>' +
      '<button type="button" aria-label="Fechar Premium">' +
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" ' +
      'stroke="currentColor" stroke-width="2.4" stroke-linecap="round">' +
      '<path d="M18 6 6 18M6 6l12 12"/></svg></button>';
    head.querySelector('button').addEventListener('click',
      function () {
        var back = document.getElementById('d345-premium-back');
        if (back) back.click();
        else location.hash = '#home';
      });
    page.prepend(head);
  }

  /* ===== 5. Card de anuncio sem linha ao redor ===== */
  function adCards() {
    document.querySelectorAll('article .lt-ads-cta').forEach(
      function (cta) {
        var card = cta.closest('article');
        if (card) card.classList.add('d432-ad-card');
      });
  }


  /* ===== Torcedor/time no perfil (04:35) ===== */
  var FAN_COLORS = { blue:'#1d9bf0', red:'#f4212e', green:'#00ba7c',
    purple:'#7856ff', orange:'#ff7a00', gold:'#e8b400', pink:'#f91880',
    teal:'#00b8a9' };
  function stateUser(username) {
    try {
      var st = JSON.parse(localStorage.getItem(
        'x_complete_app_state_v1') || 'null');
      if (!st) return null;
      return (st.users || []).find(function (u) {
        return String(u.username || '').toLowerCase() ===
          String(username || '').toLowerCase();
      }) || null;
    } catch (e) { return null; }
  }
  function myUsername() {
    try {
      var snap = JSON.parse(localStorage.getItem(
        'scorp_session_snapshot_v1') || 'null');
      if (snap && snap.user) return snap.user.username;
      var st = JSON.parse(localStorage.getItem(
        'x_complete_app_state_v1') || 'null');
      var me = st && (st.users || []).find(function (u) {
        return String(u.id) === String(st.currentUserId);
      });
      return me && me.username;
    } catch (e) { return null; }
  }
  function fanApi(body, method) {
    var tok = '';
    try { tok = localStorage.getItem('scorp_auth_token_v1') || ''; }
    catch (e) {}
    return fetch('/api/profile/fan-team', {
      method: method || 'POST',
      headers: { 'Content-Type': 'application/json',
        Authorization: 'Bearer ' + tok },
      body: body ? JSON.stringify(body) : undefined
    }).then(function (r) { return r.json(); });
  }
  function openFanPicker(current) {
    document.querySelectorAll('.d432-fan-back,.d432-fan-modal')
      .forEach(function (el) { el.remove(); });
    var back = document.createElement('div');
    back.className = 'd432-fan-back';
    var modal = document.createElement('div');
    modal.className = 'd432-fan-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-label', 'Meu time');
    var color = (current && current.color) || 'blue';
    modal.innerHTML = '<h3>Meu time</h3>' +
      '<p>Aparece só no teu perfil, fora das publicações. ' +
      'Sem escudo oficial: só o nome que tu escrever e uma cor.</p>' +
      '<input maxlength="40" placeholder="Nome do time" ' +
      'aria-label="Nome do time">' +
      '<div class="d432-fan-colors">' +
      Object.keys(FAN_COLORS).map(function (c) {
        return '<button type="button" data-fan-color="' + c +
          '" aria-label="Cor ' + c + '" style="background:' +
          FAN_COLORS[c] + '"></button>';
      }).join('') + '</div>' +
      '<div class="d432-fan-row">' +
      (current ? '<button type="button" data-fan="remove">Tirar</button>' : '') +
      '<button type="button" data-fan="save" class="primary">Salvar</button></div>';
    var input = modal.querySelector('input');
    input.value = current ? current.name : '';
    function paintColors() {
      modal.querySelectorAll('[data-fan-color]').forEach(
        function (b) {
          b.classList.toggle('on', b.dataset.fanColor === color);
        });
    }
    paintColors();
    modal.querySelector('.d432-fan-colors').addEventListener(
      'click', function (e) {
        var b = e.target.closest('[data-fan-color]');
        if (!b) return;
        color = b.dataset.fanColor;
        paintColors();
      });
    function close() { back.remove(); modal.remove(); }
    back.addEventListener('click', close);
    /* erro visivel no modal (inclusive sem rede): modal fica
       aberto e nada e apagado/salvo pela metade */
    function fanError(msg) {
      var err = modal.querySelector('.d432-fan-err');
      if (!err) {
        err = document.createElement('p');
        err.className = 'd432-fan-err';
        err.setAttribute('role', 'alert');
        err.style.cssText = 'color:#f4212e;opacity:1';
        modal.appendChild(err);
      }
      err.textContent = msg;
    }
    modal.querySelector('[data-fan="save"]').addEventListener(
      'click', function () {
        var name = input.value.trim();
        if (name.length < 2) { input.focus(); return; }
        fanApi({ name: name, color: color }).then(function (d) {
          if (!(d && d.fanTeam)) {
            fanError((d && d.error) ||
              'Não deu para salvar agora. Tenta de novo.');
            return;
          }
          try {
            localStorage.setItem('d432_fan_' +
              String(myUsername() || '').toLowerCase(),
              JSON.stringify(d.fanTeam));
          } catch (e) {}
          close();
          document.querySelectorAll('.d432-fan')
            .forEach(function (el) { el.remove(); });
          sync();
        }).catch(function () {
          fanError('Sem conexão. Não deu para salvar agora — ' +
            'confere a internet e tenta de novo.');
        });
      });
    var rm = modal.querySelector('[data-fan="remove"]');
    if (rm) rm.addEventListener('click', function () {
      fanApi(null, 'DELETE').then(function (d) {
        if (d && d.error) {
          fanError(d.error);
          return;
        }
        try {
          localStorage.removeItem('d432_fan_' +
            String(myUsername() || '').toLowerCase());
        } catch (e) {}
        close();
        document.querySelectorAll('.d432-fan')
          .forEach(function (el) { el.remove(); });
        sync();
      }).catch(function () {
        fanError('Sem conexão. Não deu para tirar agora — ' +
          'confere a internet e tenta de novo.');
      });
    });
    document.body.appendChild(back);
    document.body.appendChild(modal);
    setTimeout(function () { input.focus(); }, 250);
  }
  /* fetched POR username (antes um so global: visitar um perfil
     sem time bloqueava buscar o time de todos os outros).
     Valor: 'pending'/'done' ou timestamp da falha (retry apos
     15s, sem martelar /api/state offline a cada sync). */
  var fanFetched = {};
  function paintFan() {
    var m = /^#profile\/([^/?]+)/.exec(location.hash || '');
    if (!m) {
      /* fora de perfil chip nao fica vazando na tela */
      document.querySelectorAll('.d432-fan')
        .forEach(function (el) { el.remove(); });
      return;
    }
    var username = decodeURIComponent(m[1]);
    var userKey = username.toLowerCase();
    /* chip de OUTRO perfil nunca persiste nem bloqueia este:
       sai na hora (perfil A -> B reusa o mesmo DOM) */
    document.querySelectorAll('.d432-fan').forEach(function (el) {
      if (el.dataset.fanUser !== userKey) el.remove();
    });
    var user = stateUser(username);
    var fan = user && user.fanTeam;
    if (!fan) {
      try {
        fan = JSON.parse(localStorage.getItem('d432_fan_' +
          userKey) || 'null');
      } catch (e) {}
    }
    var own = String(myUsername() || '').toLowerCase() === userKey;
    var fetchState = fanFetched[userKey];
    if (!fan && fetchState !== 'pending' && fetchState !== 'done' &&
        !(typeof fetchState === 'number' &&
          Date.now() - fetchState < 15000)) {
      fanFetched[userKey] = 'pending';
      var tok = '';
      try { tok = localStorage.getItem('scorp_auth_token_v1') || ''; }
      catch (e) {}
      fetch('/api/state', { headers: tok
        ? { Authorization: 'Bearer ' + tok } : {} })
        .then(function (r) { return r.json(); })
        .then(function (st) {
          fanFetched[userKey] = 'done';
          var u = (st.users || []).find(function (x) {
            return String(x.username || '').toLowerCase() ===
              userKey;
          });
          if (u && u.fanTeam) {
            try {
              localStorage.setItem('d432_fan_' + userKey,
                JSON.stringify(u.fanTeam));
            } catch (e) {}
            /* so repinta se ainda estamos neste perfil; chip de
               outro perfil aberto no meio nao e tocado */
            var now = /^#profile\/([^/?]+)/.exec(
              location.hash || '');
            if (now && decodeURIComponent(now[1]).toLowerCase() ===
                userKey) {
              document.querySelectorAll('.d432-fan')
                .forEach(function (el) { el.remove(); });
              sync();
            }
          }
        }).catch(function () {
          fanFetched[userKey] = Date.now();
        });
    }
    if (!fan && !own) {
      document.querySelectorAll('.d432-fan')
        .forEach(function (el) { el.remove(); });
      return;
    }
    var anchor = document.querySelector(
      '.x-profile-bio, [class*="profile-bio"], .x-profile-handle, ' +
      '[class*="profile-handle"]');
    if (!anchor) return;
    /* chip certo ja no lugar certo: nao mexe. Chip velho (time
       mudou, virou/deixou de ser proprio, ancora trocou no
       re-render): remove e repinta, nao bloqueia. */
    var sig = userKey + '|' + (own ? 'own' : 'other') + '|' +
      (fan ? fan.name + '|' + fan.color : '');
    var existing = document.querySelector('.d432-fan');
    if (existing) {
      if (existing.dataset.fanSig === sig &&
          existing.previousElementSibling === anchor) return;
      existing.remove();
    }
    var chip = document.createElement(own ? 'button' : 'span');
    chip.className = 'd432-fan';
    chip.dataset.fanUser = userKey;
    chip.dataset.fanSig = sig;
    if (own) chip.type = 'button';
    chip.innerHTML = fan
      ? '<i style="background:' +
        (FAN_COLORS[fan.color] || FAN_COLORS.blue) + '"></i>' +
        '<span class="d432-fan-name">Torcedor · ' +
        fan.name.replace(/[<>&"]/g, '') + '</span>' +
        (own ? '<small>editar</small>' : '')
      : '<i style="background:#1d9bf0"></i>' +
        '<span class="d432-fan-name">Adicionar meu time</span>';
    if (own) chip.addEventListener('click', function () {
      openFanPicker(fan);
    });
    anchor.after(chip);
  }

  var scheduled = false;
  function sync() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(function () {
      scheduled = false;
      paintAiActions();
      premiumHead();
      adCards();
      paintFan();
    });
  }
  new MutationObserver(sync).observe(document.documentElement,
    { childList: true, subtree: true });
  window.addEventListener('hashchange', function () {
    setTimeout(sync, 80);
  });
  setInterval(sync, 1000);
  sync();
})();
