/* Capricho pedido pelo Italo em 2026-12-22 (site de teste):
   1. Sem linhas divisórias demais (modais e configurações): respiro separa.
   2. Perfil: botões no lugar certo, espaçamento alinhado às margens.
   3. DM: sem a chave/engrenagem no topo; modal novo nas opções e no "+"
      (o do "+" abre mais embaixo).
   4. Space minimizado dentro da barra de navegação, com os ícones de
      quem está no palco/falando e o nome do Space.
   5. Barra de navegação mais para o meio, fora dos cantos.
   6. Modal novo (topo, arredondado, expandindo) em TODOS os três
      pontinhos — inclusive perfil e DM, que abriam popover antigo.
   Identidade Scørp: cinza/preto/branco, modais cinza opaco, sem azul. */
(function () {
  var EASE = 'cubic-bezier(.32,.72,0,1)';
  var css = [
    /* ===== 1. Divisórias: fora o excesso, respiro separa ===== */
    '.x-popover-divider,.x-modal-divider,.scorp-sheet-divider,.delta-set-divider,' +
    '.x-settings-divider,.sp-divider,.x-dm-divider{display:none!important}',
    'html:not(#_) .delta-set-row,html:not(#_) .delta-set-profile-card,' +
    'html:not(#_) .rx-settings-row,html:not(#_) .x-settings-item,' +
    'html:not(#_) .x-settings-row-btn,html:not(#_) .sr-set-section,' +
    'html:not(#_) .delta-set-group,html:not(#_) .x-modal-header,' +
    'html:not(#_) .x-modal-footer,html:not(#_) .x-modal-section,' +
    'html:not(#_) .x-reply-sheet-header,html:not(#_) .scorp-options-head,' +
    'html:not(#_) .x-dm-list-header,html:not(#_) .x-dm-chat-header,' +
    'html:not(#_) .x-dm-conv-item,html:not(#_) .x-tabs,' +
    'html:not(#_) .x-m4a-profile-tabs,html:not(#_) .sp-tabs-underline,' +
    'html:not(#_) .x-sticky-header,html:not(#_) .scorp-profile-sticky.show-name,' +
    'html:not(#_) .x-notif-item,html:not(#_) .x-notification-item,' +
    'html:not(#_) .x-user-row,html:not(#_) .x-list-row,' +
    'html:not(#_) .x-comm-rule-item,html:not(#_) .x-drawer-item,' +
    'html:not(#_) .x-detail-reply-dock,html:not(#_) .x-dm-tabs{' +
      'border-top:none!important;border-bottom:none!important;box-shadow:none!important}',
    /* Configurações: grupos com respiro, linhas como blocos suaves */
    'html:not(#_) .delta-set-group{display:flex!important;flex-direction:column!important;gap:4px!important}',
    'html:not(#_) .delta-set-row,html:not(#_) .delta-set-profile-card{' +
      'border-radius:16px!important;padding:14px 16px!important}',
    'html:not(#_) .delta-set-row:active,html:not(#_) .rx-settings-row:active{' +
      'background:color-mix(in srgb,var(--text-primary,#e7e9ea) 6%,transparent)!important}',
    'html:not(#_) .sr-set-section{margin-top:28px!important}',
    /* Itens de modal/sheet sem régua entre eles */
    'html:not(#_) .x-popover-item,html:not(#_) .scorp-options-item,' +
    'html:not(#_) .scorp-short-more-row,html:not(#_) .scorp-repost-sheet-item,' +
    'html:not(#_) .x-modal [class*="row"],html:not(#_) .scorp-sheet [class*="row"]{' +
      'border-top:none!important;border-bottom:none!important}',

    /* ===== 2. Perfil: botões alinhados, espaçamento certo ===== */
    'html:not(#_) .x-profile-top-bar{padding:8px 16px!important;gap:12px!important;align-items:flex-start!important}',
    'html:not(#_) .x-m4a-profile-actions{padding:0!important;margin-left:auto!important;' +
      'justify-content:flex-end!important;align-items:center!important;gap:8px!important}',
    'html:not(#_) .x-m4a-profile-actions .x-m4a-profile-circle-btn,' +
    'html:not(#_) .x-m4a-profile-actions .x-icon-btn{' +
      'width:40px!important;height:40px!important;min-width:40px!important;flex:none!important;' +
      'border:none!important;background:color-mix(in srgb,var(--text-primary,#e7e9ea) 8%,transparent)!important}',
    'html:not(#_) .x-m4a-profile-actions .x-btn{min-height:40px!important;padding:0 20px!important;' +
      'border:none!important;background:color-mix(in srgb,var(--text-primary,#e7e9ea) 10%,transparent)!important;' +
      'color:var(--text-primary)!important;font-weight:700!important}',
    'html:not(#_) .x-m4a-profile-name-row{gap:12px!important;align-items:center!important;flex-wrap:wrap!important}',
    'html:not(#_) .x-profile-details{padding:16px!important}',
    'html:not(#_) .x-profile-stats{margin:12px 0 0!important;padding:0 16px!important;gap:28px!important}',
    'html:not(#_) .x-profile-stat-btn{padding:0!important;min-height:40px!important}',
    'html:not(#_) .x-m4a-profile-tabs{padding:10px 16px!important;gap:8px!important}',
    'html:not(#_) .scorp-profile-sticky-content{padding:6px 12px!important}',

    /* ===== 3. DM: sem chave no topo, cabeçalho no lugar ===== */
    'html:not(#_) .x-dm-list-header-actions button[aria-label*="privacidade" i],' +
    'html:not(#_) .x-dm-e2ee-bar{display:none!important}',
    'html:not(#_) .x-dm-list-header{padding:12px 16px!important;align-items:center!important}',
    'html:not(#_) .x-dm-list-header-actions{gap:8px!important;margin-left:auto!important}',
    'html:not(#_) .x-dm-chat-header{padding:8px 16px!important}',
    'html:not(#_) .x-dm-chat-header-row{width:100%!important;padding:6px 0!important;' +
      'align-items:center!important;gap:12px!important}',
    'html:not(#_) .x-dm-chat-header-left{flex:1!important;min-width:0!important;align-items:center!important;gap:6px!important}',
    'html:not(#_) .x-dm-chat-header-actions{margin-left:auto!important;flex:none!important}',
    'html:not(#_) .x-dm-conv-item{padding:14px 16px!important}',
    /* "+" da DM: modal novo abrindo mais embaixo */
    'html:not(#_) .scorp-dm-attach-tray{position:fixed!important;left:10px!important;right:10px!important;' +
      'bottom:calc(10px + var(--safe-bottom,0px))!important;z-index:9992!important;width:auto!important;' +
      'max-width:560px!important;margin:0 auto!important;border-radius:28px!important;border:none!important;' +
      'padding:16px 14px calc(14px + var(--safe-bottom,0px))!important;' +
      'box-shadow:0 24px 64px rgba(0,0,0,.55)!important;' +
      'animation:cap-modal-baixo .36s ' + EASE + ' both!important}',
    'html:not(#_) .scorp-dm-attach-tray{background:#202327!important}',
    'html[data-theme="dim"]:not(#_) .scorp-dm-attach-tray{background:#24282f!important}',
    'html[data-theme="light"]:not(#_) .scorp-dm-attach-tray{background:#eef1f3!important}',
    'html:not(#_) .x-dm-picker-panel::before,html:not(#_) .scorp-dm-attach-tray::before{display:none!important;content:none!important}',
    'html:not(#_) .scorp-dm-attach-grid{gap:8px!important}',
    'html:not(#_) .scorp-dm-attach-tile{border:none!important;border-radius:20px!important;' +
      'background:rgba(255,255,255,.06)!important;min-height:84px!important}',
    'html[data-theme="light"]:not(#_) .scorp-dm-attach-tile{background:rgba(15,20,25,.05)!important}',
    '@keyframes cap-modal-baixo{0%{opacity:0;transform:translateY(28px) scale(.96)}' +
      '62%{opacity:1;transform:translateY(-2px) scale(1.006)}100%{opacity:1;transform:translateY(0) scale(1)}}',
    '.cap-scrim{position:fixed;inset:0;z-index:9991;background:rgba(0,0,0,.38);' +
      '-webkit-backdrop-filter:blur(2px);backdrop-filter:blur(2px);animation:cap-fade .25s ease both}',
    '@keyframes cap-fade{from{opacity:0}to{opacity:1}}',

    /* ===== 5. Barra de navegação mais para o meio ===== */
    '@media (max-width:767px){' +
      'html:not(#_) .scorp-mobile-dock-stack{padding:0 28px calc(10px + var(--safe-bottom,0px))!important;' +
        'gap:8px!important;box-sizing:border-box!important;background:transparent!important}' +
      'html:not(#_) .scorp-mobile-dock-stack>nav.x-mobile-bottom-nav{' +
        'width:100%!important;height:58px!important;min-height:58px!important;padding:0 8px!important;' +
        'border-radius:999px!important;border:none!important;' +
        'box-shadow:0 12px 36px rgba(0,0,0,.38)!important;' +
        'display:flex!important;align-items:center!important;justify-content:space-between!important}' +
      'html:not(#_) .x-mobile-nav-btn{flex:1 1 0!important;height:58px!important;position:relative!important;' +
        'display:flex!important;align-items:center!important;justify-content:center!important}' +
      'html:not(#_) .x-mobile-nav-btn .x-nav-icon-wrap{display:flex!important;align-items:center!important;justify-content:center!important}' +
      'html:not(#_) .x-mobile-nav-btn[aria-current="page"]::before,' +
      'html:not(#_) .x-mobile-nav-btn.active::before,' +
      'html:not(#_) .x-mobile-nav-btn.is-active::before{' +
        'left:50%!important;top:50%!important;transform:translate(-50%,-50%)!important}' +
      'html.rx-nav-collapsed .scorp-mobile-dock-stack>nav.x-mobile-bottom-nav{' +
        'transform:scale(.88)!important;transform-origin:center bottom!important}' +
      'html:not(#_) .scorp-android-fab{right:28px!important;' +
        'bottom:calc(80px + var(--safe-bottom,0px))!important}' +
      'html:not(#_) .scorp-android-fab.has-space-dock{' +
        'bottom:calc(144px + var(--safe-bottom,0px))!important}' +
    '}',

    /* ===== 4. Space minimizado na barra, com quem está falando ===== */
    '@media (max-width:767px){' +
      'html:not(#_) .scorp-mobile-dock-stack>.sp-mini-dock.is-nav-integrated{' +
        'width:100%!important;max-width:100%!important;height:56px!important;min-height:56px!important;' +
        'border:none!important;border-radius:999px!important;margin:0!important;' +
        'padding:6px 8px 6px 14px!important;gap:8px!important;align-items:center!important;' +
        'box-shadow:0 12px 36px rgba(0,0,0,.38)!important;animation:cap-space-in .38s ' + EASE + ' both!important}' +
      'html[data-theme="lights-out"]:not(#_) .scorp-mobile-dock-stack>.sp-mini-dock.is-nav-integrated{background:#202327!important}' +
      'html[data-theme="dim"]:not(#_) .scorp-mobile-dock-stack>.sp-mini-dock.is-nav-integrated{background:#24282f!important}' +
      'html[data-theme="light"]:not(#_) .scorp-mobile-dock-stack>.sp-mini-dock.is-nav-integrated{background:#eef1f3!important}' +
    '}',
    '@keyframes cap-space-in{from{opacity:0;transform:translateY(14px) scale(.97)}to{opacity:1;transform:none}}',
    'html:not(#_) .sp-mini-expand-btn{gap:10px!important;min-width:0!important}',
    'html:not(#_) .sp-mini-title{font-size:14px!important;font-weight:800!important}',
    'html:not(#_) .sp-mini-sub{font-size:12px!important}',
    '.cap-space-avatars{display:inline-flex;align-items:center;flex:none;padding-left:2px}',
    '.cap-space-avatars img{width:30px;height:30px;border-radius:50%;object-fit:cover;' +
      'border:2px solid var(--bg-elevated,#202327);margin-left:-9px;background:var(--bg,#0b0c0e)}',
    '.cap-space-avatars img:first-child{margin-left:0}',
    '.cap-space-avatars img.is-speaking{box-shadow:0 0 0 2px var(--text-primary,#e7e9ea);' +
      'animation:cap-speaking 1.2s ease-in-out infinite}',
    '@keyframes cap-speaking{0%,100%{transform:scale(1)}50%{transform:scale(1.09)}}',
    'html:not(#_) .sp-mini-dock .sp-wave{display:inline-flex!important;align-items:flex-end!important;gap:2.5px!important;height:16px!important;flex:none!important}',
    'html:not(#_) .sp-mini-dock .sp-wave span{width:3px!important;border-radius:2px!important;background:var(--text-primary,#e7e9ea)!important;' +
      'animation:cap-wave 1s ease-in-out infinite}',
    'html:not(#_) .sp-mini-dock .sp-wave span:nth-child(1){height:8px!important}html:not(#_) .sp-mini-dock .sp-wave span:nth-child(2){height:15px!important;animation-delay:.15s}html:not(#_) .sp-mini-dock .sp-wave span:nth-child(3){height:10px!important;animation-delay:.3s}' +
    
    '@keyframes cap-wave{0%,100%{transform:scaleY(.45)}50%{transform:scaleY(1)}}',

    /* ===== 6. Modal novo em todos os três pontinhos (popover antigo) ===== */
    /* O wrap com transform virava a caixa do fixed e espremia o modal */
    'html:not(#_) .x-popover-wrap{transform:none!important;animation:none!important}',
    /* Modal aberto fica acima da topbar fixa da página */
    'html:has(.x-popover) .x-profile-top-bar{z-index:9993!important}',
    'html:has(.x-popover) .scorp-profile-sticky{z-index:1!important}',
    'html:not(#_) .x-popover{position:fixed!important;left:10px!important;right:10px!important;' +
      'top:calc(max(10px,var(--safe-top,0px)) + 8px)!important;width:auto!important;' +
      'max-width:560px!important;margin:0 auto!important;min-width:0!important;' +
      'max-height:min(74dvh,calc(100dvh - 40px))!important;overflow-y:auto!important;' +
      'border-radius:28px!important;border:none!important;padding:44px 12px 12px!important;' +
      'box-shadow:0 24px 64px rgba(0,0,0,.55)!important;z-index:9992!important;background:#202327!important;' +
      'transform-origin:calc(100% - 30px) 0!important;' +
      'animation:cap-modal-topo .36s ' + EASE + ' both!important}',
    '@keyframes cap-modal-topo{0%{opacity:0;transform:translateY(-16px) scale(.93,.88)}' +
      '62%{opacity:1;transform:translateY(2px) scale(1.008,1.004)}' +
      '100%{opacity:1;transform:translateY(0) scale(1,1)}}',
    'html[data-theme="dim"]:not(#_) .x-popover{background:#24282f!important}',
    'html[data-theme="light"]:not(#_) .x-popover{background:#eef1f3!important}',
    'html:not(#_) .x-popover button.x-popover-item{min-height:52px!important;padding:12px 14px!important;gap:16px!important;' +
      'border-radius:16px!important;font-size:15.5px!important;font-weight:600!important;line-height:1.3!important;' +
      'width:100%!important;text-align:left!important;background:transparent!important}',
    'html:not(#_) .x-popover button.x-popover-item:active,html:not(#_) .x-popover button.x-popover-item:hover{' +
      'background:rgba(255,255,255,.07)!important}',
    'html[data-theme="light"]:not(#_) .x-popover button.x-popover-item:active,' +
    'html[data-theme="light"]:not(#_) .x-popover button.x-popover-item:hover{background:rgba(15,20,25,.06)!important}',
    'html:not(#_) .x-popover button.x-popover-item svg{width:22px!important;height:22px!important;flex:none!important}',
    '.cap-pop-close{position:absolute;top:10px;right:10px;width:36px;height:36px;border:none;' +
      'border-radius:50%;background:rgba(255,255,255,.08);color:inherit;font-size:17px;line-height:1;' +
      'display:flex;align-items:center;justify-content:center;cursor:pointer;z-index:2}',
    'html[data-theme="light"] .cap-pop-close{background:rgba(15,20,25,.07)}',

    '@media (prefers-reduced-motion:reduce){' +
      'html:not(#_) .x-popover,html:not(#_) .scorp-dm-attach-tray,' +
      'html:not(#_) .scorp-mobile-dock-stack>.sp-mini-dock.is-nav-integrated{animation:none!important}' +
      '.cap-space-avatars img.is-speaking{animation:none!important}}',
    'html[data-reduce-motion="true"]:not(#_) .x-popover,' +
    'html[data-reduce-motion="true"]:not(#_) .scorp-dm-attach-tray{animation:none!important}'
  ].join('\n');
  var style = document.createElement('style');
  style.id = 'capricho-italo';
  style.textContent = css;
  document.head.appendChild(style);

  /* ---------- Origem: o botão que abriu (três pontinhos, +, etc.) ---------- */
  var originBtn = null, originRect = null;
  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('button');
    if (!btn) return;
    if (btn.closest('.x-popover,.scorp-dm-attach-tray,.scorp-options-sheet,.scorp-short-more-sheet')) return;
    originBtn = btn;
    originRect = btn.getBoundingClientRect();
  }, true);

  function minimizeClone(el, targetRect) {
    if (!el || !targetRect || !el.animate) return;
    var r = el.getBoundingClientRect();
    if (!r.width) return;
    var clone = el.cloneNode(true);
    clone.querySelectorAll('.cap-pop-close').forEach(function (n) { n.remove(); });
    clone.removeAttribute('id');
    clone.style.cssText = '';
    var imp = function (k, v) { clone.style.setProperty(k, v, 'important'); };
    imp('position', 'fixed'); imp('left', r.left + 'px'); imp('top', r.top + 'px');
    imp('right', 'auto'); imp('bottom', 'auto');
    imp('width', r.width + 'px'); imp('height', r.height + 'px');
    imp('max-width', 'none'); imp('max-height', 'none'); imp('margin', '0');
    imp('z-index', '99996'); imp('pointer-events', 'none'); imp('animation', 'none');
    imp('overflow', 'hidden'); imp('transform-origin', 'center center');
    document.body.appendChild(clone);
    var dx = (targetRect.left + targetRect.width / 2) - (r.left + r.width / 2);
    var dy = (targetRect.top + targetRect.height / 2) - (r.top + r.height / 2);
    var scale = Math.max(0.05, Math.min(0.16, targetRect.width / r.width));
    var anim = clone.animate([
      { transform: 'translate(0,0) scale(1)', opacity: 1, borderRadius: '28px' },
      { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + scale + ')',
        opacity: 0, borderRadius: '999px' }
    ], { duration: 340, easing: EASE, fill: 'forwards' });
    var drop = function () { if (clone.parentNode) clone.parentNode.removeChild(clone); };
    if (anim && anim.finished) anim.finished.then(drop).catch(drop);
    setTimeout(drop, 650);
  }
  function originNow() {
    return (originBtn && document.contains(originBtn))
      ? originBtn.getBoundingClientRect() : originRect;
  }

  /* ---------- Modal novo: X, scrim, origem da expansão ---------- */
  var scrim = null;
  function setScrim(on, onClick, anchor) {
    if (on && !scrim) {
      scrim = document.createElement('div');
      scrim.className = 'cap-scrim';
      scrim.addEventListener('click', function () { if (scrim._onClick) scrim._onClick(); });
      /* Mesmo contexto do modal: fora dele, o scrim cobriria o modal */
      var host = (anchor && anchor.parentElement) ||
        document.querySelector('.delta-route-view') || document.body;
      host.appendChild(scrim);
    }
    if (scrim) scrim._onClick = onClick;
    if (!on && scrim) { scrim.remove(); scrim = null; }
  }
  function closePopover(pop) {
    minimizeClone(pop, originNow());
    setScrim(false);
    /* Fecha pelo próprio app: tocar de novo no botão que abriu alterna.
       Espera um tico: se o app já fechou no toque fora, não reabre. */
    setTimeout(function () {
      if (!document.contains(pop)) return;
      if (originBtn && document.contains(originBtn)) originBtn.click();
      else document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    }, 70);
  }
  function dressPopover(pop) {
    if (!pop || pop.dataset.capDressed) return;
    pop.dataset.capDressed = '1';
    var wrap = pop.closest('.x-popover-wrap');
    if (wrap) { wrap.style.position = 'relative'; wrap.style.zIndex = '9993'; }
    pop.style.zIndex = '9994';
    var r = pop.getBoundingClientRect();
    var o = originNow();
    if (o && r.width) {
      var ox = Math.max(0, Math.min(r.width, o.left + o.width / 2 - r.left));
      pop.style.transformOrigin = ox + 'px 0';
    }
    var x = document.createElement('button');
    x.type = 'button';
    x.className = 'cap-pop-close';
    x.setAttribute('aria-label', 'Fechar opções');
    x.textContent = '✕';
    x.addEventListener('click', function (ev) {
      ev.stopPropagation();
      closePopover(pop);
    });
    pop.appendChild(x);
    setScrim(true, function () { closePopover(pop); }, pop.closest('.x-popover-wrap') || pop);
  }
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var pop = document.querySelector('.x-popover');
    if (pop) { minimizeClone(pop, originNow()); setScrim(false); }
  }, true);
  document.addEventListener('click', function (e) {
    var item = e.target.closest && e.target.closest('.x-popover-item');
    if (item) {
      var pop = item.closest('.x-popover');
      if (pop) { minimizeClone(pop, originNow()); setScrim(false); }
    }
  }, true);

  /* ---------- DM "+": scrim e minimizar de volta pro + ---------- */
  function dressAttach(tray) {
    if (!tray || tray.dataset.capDressed) return;
    tray.dataset.capDressed = '1';
    setScrim(true, function () {
      minimizeClone(tray, originNow());
      setScrim(false);
      setTimeout(function () {
        if (document.contains(tray) && originBtn && document.contains(originBtn)) originBtn.click();
      }, 70);
    }, tray);
  }

  /* ---------- Space: ícones de quem está no palco/falando ---------- */
  var stageCache = [];
  try { stageCache = JSON.parse(sessionStorage.getItem('cap-space-stage') || '[]'); } catch (e) {}
  function scanStage() {
    var imgs = document.querySelectorAll(
      '[data-testid="sp-stage-speakers-grid"] .sp-person, .sp-prejoin-host .sp-avatar-stack img');
    if (!imgs.length) return;
    var list = [];
    imgs.forEach(function (node) {
      var img = node.tagName === 'IMG' ? node : node.querySelector('img');
      if (!img || !img.src) return;
      var speaking = !!(node.querySelector && node.querySelector('.sp-avatar-ring.speaking'));
      list.push({ src: img.src, alt: img.alt || '', speaking: speaking });
    });
    if (list.length) {
      stageCache = list.slice(0, 4);
      try { sessionStorage.setItem('cap-space-stage', JSON.stringify(stageCache)); } catch (e) {}
    }
  }
  function dressMiniDock(dock) {
    if (!dock) return;
    scanStage();
    if (!stageCache.length) {
      try { stageCache = JSON.parse(sessionStorage.getItem('cap-space-stage') || '[]'); } catch (e) {}
    }
    var expand = dock.querySelector('.sp-mini-expand-btn');
    if (!expand) return;
    var avatars = stageCache.slice();
    if (!avatars.length) {
      var host = document.querySelector('.x-space-embed-host-avatar img, .x-space-embed img');
      var me = document.querySelector('.x-mobile-avatar-trigger img, .x-home-mobile-bar .x-avatar');
      if (host && host.src) avatars.push({ src: host.src, alt: host.alt || '', speaking: true });
      if (me && me.src && (!avatars[0] || avatars[0].src !== me.src)) {
        avatars.push({ src: me.src, alt: me.alt || '', speaking: false });
      }
    }
    var sig = avatars.map(function (a) { return a.src + (a.speaking ? '*' : ''); }).join('|');
    var box = expand.querySelector('.cap-space-avatars');
    if (box && box.dataset.sig === sig) return;
    if (box) box.remove();
    if (!avatars.length) return;
    box = document.createElement('span');
    box.className = 'cap-space-avatars';
    box.dataset.sig = sig;
    box.setAttribute('aria-hidden', 'true');
    avatars.slice(0, 4).forEach(function (a) {
      var img = document.createElement('img');
      img.src = a.src;
      img.alt = '';
      if (a.speaking) img.className = 'is-speaking';
      box.appendChild(img);
    });
    var info = expand.querySelector('.sp-mini-info');
    expand.insertBefore(box, info || null);
  }

  /* ---------- Observador único, leve ---------- */
  var scheduled = false;
  function sync() {
    scheduled = false;
    var pop = document.querySelector('.x-popover');
    if (pop) dressPopover(pop);
    var tray = document.querySelector('.scorp-dm-attach-tray');
    if (tray) dressAttach(tray);
    if (!pop && !tray) setScrim(false);
    scanStage();
    dressMiniDock(document.querySelector('.sp-mini-dock.is-nav-integrated'));
  }
  function schedule() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(sync);
  }
  sync();
  new MutationObserver(schedule).observe(document.documentElement, {
    childList: true, subtree: true, attributes: true, attributeFilter: ['class']
  });
})();
