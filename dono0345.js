/* Dono 03:45: Pensando na IA, Premium/Configuracoes so modal
   deslizante, categoria perfil desliza, editar fixo, Saiba mais
   colado na midia, curtos com Saiba mais, DM sem interceptador. */
(function () {
  'use strict';
  if (window.__DONO0345__) return;
  window.__DONO0345__ = true;

  var css = document.createElement('style');
  css.textContent =
    /* ===== 1. IA: Pensando... animado ===== */
    '.fn-oscix-loading{display:inline-flex!important;align-items:center;gap:2px;' +
    'font-size:16px;font-weight:600}' +
    '.d345-think{background:linear-gradient(100deg,currentColor 35%,' +
    'rgba(150,160,170,.45) 50%,currentColor 65%);background-size:220% 100%;' +
    '-webkit-background-clip:text;background-clip:text;color:transparent;' +
    'animation:d345shimmer 1.25s linear infinite}' +
    '@keyframes d345shimmer{from{background-position:180% 0}' +
    'to{background-position:-40% 0}}' +
    '.d345-dots i{display:inline-block;width:5px;height:5px;border-radius:50%;' +
    'background:currentColor;margin-left:3px;opacity:.35;' +
    'animation:d345dot 1.1s ease-in-out infinite}' +
    '.d345-dots i:nth-child(2){animation-delay:.16s}' +
    '.d345-dots i:nth-child(3){animation-delay:.32s}' +
    '@keyframes d345dot{0%,100%{opacity:.3;transform:translateY(0)}' +
    '45%{opacity:1;transform:translateY(-3px)}}' +

    /* ===== 2/4. Premium e Configuracoes: MODAL embaixo ===== */
    '.d345-backdrop{position:fixed;inset:0;z-index:1185;' +
    'background:rgba(0,0,0,.28);animation:d345fade .2s ease}' +
    '@keyframes d345fade{from{opacity:0}to{opacity:1}}' +
    'html:not(#_):not(#_):not(#_):not(#_):not(#_) .d345-sheet{' +
    'position:fixed!important;left:10px!important;right:10px!important;' +
    'bottom:calc(10px + env(safe-area-inset-bottom))!important;' +
    'top:auto!important;margin:0 auto!important;max-width:560px!important;' +
    'width:auto!important;height:auto!important;min-height:0!important;' +
    'max-height:84dvh!important;overflow-y:auto!important;' +
    'overflow-x:hidden!important;overscroll-behavior:contain!important;' +
    '-webkit-overflow-scrolling:touch!important;touch-action:pan-y!important;' +
    'border-radius:28px!important;z-index:1205!important;' +
    'box-shadow:0 22px 60px rgba(0,0,0,.5)!important;' +
    'padding-top:18px!important;box-sizing:border-box!important;' +
    'animation:d345up .34s cubic-bezier(.2,.8,.3,1) both!important}' +
    '@keyframes d345up{from{transform:translateY(56px);opacity:.4}' +
    'to{transform:translateY(0);opacity:1}}' +
    '.d345-sheet::before{content:"";position:sticky;top:0;display:block;' +
    'width:44px;height:5px;border-radius:99px;margin:-8px auto 8px;' +
    'background:rgba(150,150,150,.6);z-index:8;pointer-events:none}' +
    '#scorp-funcoes-page.d345-sheet{background:#232528!important;' +
    'color:#f5f7fa!important;padding-bottom:18px!important}' +
    'html[data-theme="light"] #scorp-funcoes-page.d345-sheet{' +
    'background:#f4f5f6!important;color:#0f1419!important}' +
    '#scorp-funcoes-page.d345-sheet .scorp-subpage{' +
    'max-width:none!important;padding:0 4px!important}' +
    '#scorp-funcoes-page.d345-sheet .x-sticky-header{' +
    'position:sticky!important;top:0!important;background:inherit!important;' +
    'z-index:7!important}' +
    /* pagina de Configuracoes do bundle vira folha do modal */
    'html:not(#_):not(#_):not(#_):not(#_):not(#_) .d345-settings{' +
    'background:#2a2d31!important;color:#f5f7fa!important;' +
    'padding:18px 6px 16px!important}' +
    'html[data-theme="light"]:not(#_):not(#_):not(#_):not(#_):not(#_)' +
    ' .d345-settings{background:#f4f5f6!important;color:#0f1419!important}' +
    '.d345-dragging{transition:none!important;animation:none!important}' +
    '.d345-snap{transition:transform .26s cubic-bezier(.2,.8,.3,1)!important}' +

    /* ===== 3. Categoria do perfil desliza sem travar ===== */
    'html:not(#_):not(#_):not(#_):not(#_):not(#_) .x-m4a-profile-tabs{' +
    'touch-action:pan-x pan-y!important;overscroll-behavior-x:contain!important;'+
    'scroll-behavior:auto!important;scroll-snap-type:none!important;' +
    'scroll-padding-left:8px!important;cursor:grab}' +
    'html:not(#_):not(#_):not(#_):not(#_):not(#_) ' +
    '.x-m4a-profile-tabs .x-tab{touch-action:pan-x pan-y!important;' +
    '-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}' +

    /* ===== 5. Editar perfil fixo, sem pular ===== */
    'html:has(.scorp-edit-profile-page) body{overflow:hidden!important;' +
    'overscroll-behavior:none!important}' +
    'html:not(#_):not(#_):not(#_):not(#_) .scorp-edit-profile-page{' +
    'position:fixed!important;inset:0!important;height:100dvh!important;' +
    'max-height:100dvh!important;overflow:hidden!important;' +
    'overscroll-behavior:none!important;touch-action:pan-y}' +
    '.scorp-edit-profile-page .d31-edit{' +
    'height:calc(100dvh - 57px - env(safe-area-inset-bottom))!important;' +
    'overflow:hidden!important}' +

    /* ===== 6/7. Saiba mais colado na midia, acima das acoes ===== */
    'html:not(#_):not(#_):not(#_):not(#_):not(#_) article .lt-ads-cta{' +
    'margin:6px 0 2px 64px!important;position:relative!important;z-index:3}' +
    '.scorp-shorts-overlay .lt-short-ads,.scorp-short-item .lt-short-ads{' +
    'display:block!important;margin:0 0 10px!important;max-width:calc(100vw - 96px);' +
    'position:relative!important;z-index:95!important;pointer-events:auto!important}' +
    '.scorp-shorts-overlay .lt-ads-cta,.scorp-short-caption .lt-ads-cta{' +
    'pointer-events:auto!important;position:relative!important;z-index:96!important}' +

    /* ===== Organizacao 03:51: UM modal, UM botao ===== */
    'html:not(#_):not(#_):not(#_):not(#_):not(#_) :is(.x-modal,' +
    '.fn-ctx-menu,.ca-sheet,.lt-sheet,.fn-settings-sheet,' +
    '.scorp-options-sheet,.fn-sheet,.d31-msg-menu,[role="dialog"])' +
    ':not(.d345-sheet){background:#2b2b2e!important;color:#f5f7fa!important;' +
    'border:none!important;border-radius:26px!important;' +
    'box-shadow:0 22px 60px rgba(0,0,0,.5)!important}' +
    'html:not(#_):not(#_):not(#_):not(#_):not(#_) :is(.x-modal,' +
    '.fn-ctx-menu,.ca-sheet,.lt-sheet,.fn-settings-sheet) ' +
    ':is(h1,h2,h3,p,span,small,label,div,button){color:inherit}' +
    /* modal antigo do bundle nao pisca: colheita le escondido */
    '.scorp-options-backdrop{visibility:hidden!important;' +
    'pointer-events:none!important}' +
    /* Configuracoes/Premium nunca pagina, nem no primeiro frame */
    'html:not(#_):not(#_):not(#_):not(#_):not(#_) ' +
    ':is([data-testid="settings-root"],.delta-settings-root){' +
    'position:fixed!important;left:10px!important;right:10px!important;' +
    'bottom:calc(10px + env(safe-area-inset-bottom))!important;' +
    'top:auto!important;max-width:560px!important;margin:0 auto!important;' +
    'max-height:84dvh!important;overflow-y:auto!important;' +
    'background:#2b2b2e!important;color:#f5f7fa!important;' +
    'border-radius:28px!important;z-index:1205!important}' +
    'html:not(#_):not(#_):not(#_):not(#_):not(#_) ' +
    '#scorp-funcoes-page:has(.fn-prem){position:fixed!important;' +
    'left:10px!important;right:10px!important;' +
    'bottom:calc(10px + env(safe-area-inset-bottom))!important;' +
    'top:auto!important;max-width:560px!important;margin:0 auto!important;' +
    'max-height:84dvh!important;overflow-y:auto!important;' +
    'background:#232528!important;color:#f5f7fa!important;' +
    'border-radius:28px!important;z-index:1205!important}' +
    /* botoes: secundario cinza leve, primario/ativo azul */
    'html:not(#_):not(#_):not(#_):not(#_) :is(.x-btn-secondary,' +
    '.x-btn-outline,.delta-btn-outline){background:#d7dbdc!important;' +
    'color:#0f1419!important;border:none!important;border-radius:999px!important}' +
    'html:not(#_):not(#_):not(#_):not(#_) :is(.x-btn-primary,' +
    '.delta-btn-solid){background:#1d9bf0!important;color:#fff!important;' +
    'border:none!important;border-radius:999px!important}' +
    /* ===== 8. DM: nada invisivel intercepta toque ===== */
    '.d345-dead{pointer-events:none!important}' +
    'body:has(.x-dm-layout) #fn-settings-bg,' +
    'body:has(.fn-room-page) #fn-settings-bg{pointer-events:none!important}';
  document.head.appendChild(css);

  function isDM() {
    return /^#dm|^#mensagens|^#messages/.test(location.hash || '') ||
      !!document.querySelector('.x-dm-layout, .fn-room-page, .fn-rooms');
  }

  /* ============ 1. Pensando... ============ */
  function paintThinking() {
    document.querySelectorAll('.fn-oscix-loading').forEach(
      function (el) {
        if (el.dataset.d345) return;
        el.dataset.d345 = '1';
        el.innerHTML = '<span class="d345-think">Pensando</span>' +
          '<span class="d345-dots" aria-hidden="true">' +
          '<i></i><i></i><i></i></span>';
        el.setAttribute('aria-label', 'Oscix pensando');
      });
  }

  /* ============ 2/4. Modal: backdrop + arrastar ============ */
  function ensureBackdrop(id, onClose) {
    var back = document.getElementById(id);
    if (!back) {
      back = document.createElement('div');
      back.id = id;
      back.className = 'd345-backdrop';
      back.addEventListener('click', onClose);
      document.body.appendChild(back);
    }
    return back;
  }
  function removeBackdrop(id) {
    var back = document.getElementById(id);
    if (back) back.remove();
  }
  function closePremium() {
    var page = document.getElementById('scorp-funcoes-page');
    removeBackdrop('d345-premium-back');
    if (page) {
      page.style.transition = 'transform .24s cubic-bezier(.2,.8,.3,1)';
      page.style.setProperty('transform', 'translateY(110%)', 'important');
    }
    setTimeout(function () {
      var x = document.getElementById('fn-back');
      if (x) x.click();
      else if (location.hash === '#premium') location.hash = '#home';
    }, 400);
  }
  function premiumModal() {
    var page = document.getElementById('scorp-funcoes-page');
    var onPremium = location.hash === '#premium' ||
      (page && page.querySelector('.fn-prem'));
    if (!page || !onPremium) {
      removeBackdrop('d345-premium-back');
      return;
    }
    page.style.removeProperty('transform');
    page.style.removeProperty('transition');
    if (!page.classList.contains('d345-sheet')) {
      page.classList.add('d345-sheet');
      page.setAttribute('role', 'dialog');
      page.setAttribute('aria-modal', 'true');
      page.setAttribute('aria-label', 'Scorp Premium');
      page.scrollTop = 0;
    }
    ensureBackdrop('d345-premium-back', closePremium);
  }
  function settingsRoot() {
    return document.querySelector(
      '[data-testid="settings-root"], .delta-settings-root, ' +
      '.scorp-settings-page, [class*="settings-page"]');
  }
  function settingsModal() {
    var root = settingsRoot();
    var onSettings = /^#settings(\/|$)/.test(location.hash || '');
    if (!root || !onSettings) {
      if (!onSettings) removeBackdrop('d345-settings-back');
      return;
    }
    /* pagina apagada: o conteudo real vive so na folha do modal */
    root.style.removeProperty('transform');
    root.style.removeProperty('transition');
    root.classList.add('fn-settings-sheet', 'd345-sheet', 'd345-settings');
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    root.setAttribute('aria-label', 'Configurações');
    if (!document.getElementById('fn-settings-backdrop'))
      ensureBackdrop('d345-settings-back', function () {
        var x = document.getElementById('fn-settings-close');
        if (x) x.click();
        else location.hash = '#home';
      });
  }

  /* arrastar folha pra baixo: Premium/Configuracoes/modal.
     Comeca no topo/alca ou quando rolagem interna esta no topo
     e o gesto e pra baixo; rolar opcoes continua normal. */
  var drag = null;
  document.addEventListener('pointerdown', function (e) {
    var sheet = e.target.closest &&
      e.target.closest('.d345-sheet, .x-modal, .fn-ctx-menu, ' +
        '.ca-sheet, .lt-sheet, .fn-settings-sheet');
    if (!sheet) return;
    if (e.target.closest('input, textarea, select, a')) return;
    var r = sheet.getBoundingClientRect();
    drag = { sheet: sheet, y0: e.clientY, x0: e.clientX, dy: 0,
      t0: Date.now(), id: e.pointerId, moved: false,
      fromTop: e.clientY - r.top < 84,
      scrollTop: sheet.scrollTop };
  }, true);
  document.addEventListener('pointermove', function (e) {
    if (!drag || e.pointerId !== drag.id) return;
    var dy = e.clientY - drag.y0;
    var dx = Math.abs(e.clientX - drag.x0);
    if (!drag.moved) {
      if (dy < 10 || dx > dy) return;
      /* so arrasta a folha se veio do topo ou conteudo no topo */
      if (!drag.fromTop && drag.sheet.scrollTop > 2) {
        drag = null; return;
      }
      drag.moved = true;
      drag.sheet.classList.add('d345-dragging');
    }
    drag.dy = Math.max(0, dy);
    drag.sheet.style.setProperty('transform',
      'translateY(' + drag.dy + 'px)', 'important');
    e.preventDefault();
  }, { capture: true, passive: false });
  function endDrag(e) {
    if (!drag || e.pointerId !== drag.id) return;
    var d = drag; drag = null;
    d.sheet.classList.remove('d345-dragging');
    if (!d.moved) return;
    var vel = d.dy / Math.max(1, Date.now() - d.t0);
    if (d.dy > 100 || (d.dy > 44 && vel > 0.55)) {
      if (d.sheet.id === 'scorp-funcoes-page') closePremium();
      else {
        d.sheet.style.transition =
          'transform .24s cubic-bezier(.2,.8,.3,1)';
        d.sheet.style.setProperty('transform',
          'translateY(110%)', 'important');
        setTimeout(function () {
          removeBackdrop('d345-settings-back');
          var back = d.sheet.closest('.x-modal-backdrop, ' +
            '.fn-ctx-backdrop, .ca-sheet-wrap, .lt-back, ' +
            '#fn-settings-backdrop');
          var x = d.sheet.querySelector(
            '[data-close], button[aria-label*="Fechar" i]') ||
            document.getElementById('fn-settings-close');
          if (x) x.click();
          else if (back) back.click();
          else if (d.sheet.classList.contains('d345-settings') ||
              d.sheet.classList.contains('fn-settings-sheet'))
            location.hash = '#home';
          else if (back) back.remove();
        }, 400);
      }
    } else {
      d.sheet.classList.add('d345-snap');
      d.sheet.style.removeProperty('transform');
      setTimeout(function () {
        d.sheet.classList.remove('d345-snap');
      }, 300);
    }
    var block = function (ev) {
      ev.stopPropagation(); ev.preventDefault();
      document.removeEventListener('click', block, true);
    };
    document.addEventListener('click', block, true);
    setTimeout(function () {
      document.removeEventListener('click', block, true);
    }, 350);
  }
  document.addEventListener('pointerup', endDrag, true);
  document.addEventListener('pointercancel', endDrag, true);

  /* ============ 3. Categoria perfil: arrastar com mouse/toque
     sem o clique da aba disparar no fim do deslize ============ */
  var tabDrag = null;
  document.addEventListener('pointerdown', function (e) {
    var row = e.target.closest &&
      e.target.closest('.x-m4a-profile-tabs');
    if (!row) return;
    tabDrag = { row: row, x0: e.clientX, sl: row.scrollLeft,
      id: e.pointerId, moved: false };
  }, true);
  document.addEventListener('pointermove', function (e) {
    if (!tabDrag || e.pointerId !== tabDrag.id) return;
    var dx = e.clientX - tabDrag.x0;
    if (Math.abs(dx) > 8) tabDrag.moved = true;
    if (tabDrag.moved && e.pointerType === 'mouse') {
      tabDrag.row.scrollLeft = tabDrag.sl - dx;
      e.preventDefault();
    }
  }, { capture: true, passive: false });
  document.addEventListener('pointerup', function (e) {
    if (!tabDrag || e.pointerId !== tabDrag.id) return;
    var moved = tabDrag.moved;
    tabDrag = null;
    if (!moved) return;
    var block = function (ev) {
      if (ev.target.closest('.x-m4a-profile-tabs')) {
        ev.stopPropagation(); ev.preventDefault();
      }
      document.removeEventListener('click', block, true);
    };
    document.addEventListener('click', block, true);
    setTimeout(function () {
      document.removeEventListener('click', block, true);
    }, 300);
  }, true);

  /* ============ 6. Saiba mais colado na midia ============ */
  function placeCtas() {
    document.querySelectorAll('article.x-post-card .lt-ads-cta')
      .forEach(function (cta) {
        if (cta.dataset.d345Placed) return;
        var card = cta.closest('article');
        var media = card.querySelector(
          '.x-post-media, [class*="media"] img, [class*="media"] video, ' +
          'img.x-post-image, video');
        var actions = card.querySelector(
          '.x-post-actions, [class*="post-actions"]');
        var anchor = media && media.closest(
          '.x-post-media, [class*="media-wrap"], [class*="media"]');
        if (anchor && anchor !== card) anchor.after(cta);
        else if (actions) actions.before(cta);
        else return;
        cta.dataset.d345Placed = '1';
      });
    /* curtos: Saiba mais no topo da descricao, nao embaixo */
    document.querySelectorAll(
      '.scorp-short-caption .lt-short-ads, ' +
      '.scorp-short-caption > .lt-ads-cta').forEach(function (el) {
        var cap = el.closest('.scorp-short-caption');
        if (cap && cap.firstChild !== el) cap.prepend(el);
      });
  }
  /* curtos: garante Saiba mais quando ha link/anuncio na legenda */
  var adCache = null, adFetchAt = 0;
  function loadAdCache() {
    if (Date.now() - adFetchAt < 30000) return;
    adFetchAt = Date.now();
    var tok = '';
    try { tok = localStorage.getItem('scorp_auth_token_v1') || ''; }
    catch (e) {}
    fetch('/api/state', {
      headers: tok ? { Authorization: 'Bearer ' + tok } : {}
    }).then(function (r) { return r.json(); }).then(function (st) {
      adCache = (st.posts || []).filter(function (p) { return p.ad; });
      shortsCta();
    }).catch(function () {});
  }
  function shortsCta() {
    loadAdCache();
    if (!/^#shorts|^#videos/.test(location.hash || '')) {
      document.querySelectorAll('body > .lt-short-ads')
        .forEach(function (el) { el.remove(); });
      return;
    }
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
        var bar = document.createElement('div');
        bar.className = 'lt-short-ads';
        bar.innerHTML = '<button type="button" class="lt-ads-cta" ' +
          'style="margin:0">Saiba mais</button>';
        bar.querySelector('button').addEventListener('click',
          function (e) {
            e.stopPropagation();
            window.open(url, '_blank', 'noopener');
          });
        cap.prepend(bar);
      });
    /* anuncio de video aberto nos curtos: casa pelo texto/video */
    if (adCache && adCache.length &&
        !document.querySelector('.lt-short-ads .lt-ads-cta')) {
      var host = document.querySelector(
        '.scorp-shorts-overlay, .scorp-short-item');
      if (host) {
        var text = host.innerText || '';
        var vid = host.querySelector('video');
        var ad = adCache.find(function (p) {
          return (p.content && text.includes(p.content.slice(0, 32))) ||
            (vid && p.media && p.media[0] &&
             vid.src && vid.src.includes(
               String(p.media[0].url).split('/').pop()));
        });
        if (ad) {
          var cap2 = host.querySelector(
            '.scorp-short-caption, [class*="caption"]');
          var bar2 = document.createElement('div');
          bar2.className = 'lt-short-ads';
          bar2.innerHTML = '<button type="button" class="lt-ads-cta" ' +
            'style="margin:0">Saiba mais</button>';
          bar2.querySelector('button').addEventListener('click',
            function (e) {
              e.stopPropagation();
              window.open(ad.ad.url, '_blank', 'noopener');
            });
          if (cap2) cap2.prepend(bar2);
          else {
            bar2.style.cssText = 'position:fixed;left:14px;' +
              'bottom:calc(150px + env(safe-area-inset-bottom));' +
              'z-index:95';
            document.body.appendChild(bar2);
          }
        }
      }
    }
  }

  /* ============ 8. DM: remover interceptador invisivel ============ */
  var DEAD_SEL = '.fn-ctx-backdrop, .scorp-options-backdrop, ' +
    '.x-modal-backdrop, .lt-back, .ca-sheet-wrap, .d31-msg-back, ' +
    '#fn-settings-backdrop, #fn-settings-bg, .fn-visitor-gate, ' +
    '[class*="backdrop"], [class*="overlay"]';
  function clearDMBlockers() {
    if (!isDM()) return;
    document.querySelectorAll(DEAD_SEL).forEach(function (el) {
      if (el.closest('.x-dm-layout, .fn-room-page, .fn-rooms') &&
          el.querySelector('button, input, textarea, a')) return;
      var cs = getComputedStyle(el);
      var r = el.getBoundingClientRect();
      var covers = r.width >= innerWidth * 0.9 &&
        r.height >= innerHeight * 0.7;
      if (!covers) return;
      /* modal legitimo com conteudo NUNCA sai (fade inicial tem
         opacity 0 e era apagado: DM nao clicava nada) */
      if (el.querySelector('[role="dialog"], .x-modal, .fn-ctx-menu, ' +
          '.ca-sheet, .lt-sheet, button, input, textarea') ||
          (el.textContent || '').trim()) return;
      var closing = /closing/.test(el.className || '');
      var invisible = cs.opacity === '0' ||
        cs.visibility === 'hidden' || cs.display === 'none';
      var empty = !el.querySelector(
        'button, input, textarea, a, [role="dialog"]') &&
        !(el.textContent || '').trim();
      /* backdrop legitimo tem folha visivel dentro/perto */
      var hasSheet = !!el.querySelector(
        '.fn-ctx-menu, .ca-sheet, .lt-sheet, .d345-sheet, ' +
        '[role="dialog"]');
      if (closing || invisible || (empty && !hasSheet)) {
        el.classList.add('d345-dead');
        el.style.pointerEvents = 'none';
        if (closing || invisible) el.remove();
      }
    });
    /* camada fixa vazia por cima da DM (sem classe conhecida) */
    document.querySelectorAll('body > div').forEach(function (el) {
      if (el.id === 'root' || el.querySelector(
          '.x-dm-layout, .fn-room-page, main')) return;
      var cs = getComputedStyle(el);
      if (cs.position !== 'fixed') return;
      var r = el.getBoundingClientRect();
      if (r.width < innerWidth * 0.95 ||
          r.height < innerHeight * 0.8) return;
      if (el.querySelector('button, input, textarea, a')) return;
      if ((el.textContent || '').trim()) return;
      el.style.pointerEvents = 'none';
      el.classList.add('d345-dead');
    });
  }

  var tabSaved = { left: 0, active: '' };
  document.addEventListener('scroll', function (e) {
    var row = e.target;
    if (row && row.classList &&
        row.classList.contains('x-m4a-profile-tabs')) {
      tabSaved.left = row.scrollLeft;
      var a = row.querySelector('.x-tab.active');
      tabSaved.active = a ? a.textContent.trim() : '';
    }
  }, true);
  function restoreTabs() {
    document.querySelectorAll('.x-m4a-profile-tabs').forEach(
      function (row) {
        var a = row.querySelector('.x-tab.active');
        var active = a ? a.textContent.trim() : '';
        if (tabSaved.left > 4 && row.scrollLeft === 0 &&
            active === tabSaved.active)
          row.scrollLeft = tabSaved.left;
      });
  }
  var scheduled = false;
  function sync() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(function () {
      scheduled = false;
      paintThinking();
      premiumModal();
      settingsModal();
      placeCtas();
      shortsCta();
      clearDMBlockers();
      restoreTabs();
    });
  }
  new MutationObserver(sync).observe(document.documentElement,
    { childList: true, subtree: true });
  window.addEventListener('hashchange', function () {
    setTimeout(sync, 60);
    setTimeout(sync, 350);
  });
  setInterval(sync, 900);
  sync();
})();
