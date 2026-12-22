/* Pedido do Italo em 2026-12-22 (site de teste):
   Nos três pontinhos dos vídeos e do post, as opções abrem lá em cima
   mesmo: o modal expande arredondado, com o mesmo design cinza opaco do
   modal que abria embaixo no menu e a mesma animação.
   Correção do Italo no mesmo dia: a página do fundo fica FIXA, sem se
   mexer nem espremer; sem a linha fininha (handle) nem a régua do topo;
   apertar no X minimiza o modal de volta para os três pontinhos.
   Fechar tocando fora continua valendo (backdrop do próprio app). */
(function () {
  var OPEN_CLASS = 'scorp-opcoes-topo-open';
  var EASE = 'cubic-bezier(.32,.72,0,1)';
  var css = [
    /* --- Fundo FIXO: nada de espremer/deslocar a página atrás --- */
    '.x-main .delta-route-view{width:auto!important;margin-left:0!important;margin-right:0!important;transform:none!important}',
    'html.' + OPEN_CLASS + ' body{overscroll-behavior:none}',
    /* Backdrop mais leve para o efeito atrás aparecer (cinza do modal fica) */
    'html.' + OPEN_CLASS + ':not(#_) .scorp-options-backdrop,' +
    'html.' + OPEN_CLASS + ':not(#_) .scorp-short-more-backdrop{' +
      'background:rgba(0,0,0,.38)!important;-webkit-backdrop-filter:blur(2px)!important;backdrop-filter:blur(2px)!important}',
    'html[data-theme="light"].' + OPEN_CLASS + ':not(#_) .scorp-options-backdrop,' +
    'html[data-theme="light"].' + OPEN_CLASS + ':not(#_) .scorp-short-more-backdrop{background:rgba(15,20,25,.32)!important}',

    /* --- Modal ancorado no topo, expandindo arredondado --- */
    'html:not(#_) .scorp-options-backdrop,html:not(#_) .scorp-short-more-backdrop{' +
      'align-items:flex-start!important;justify-content:center!important;' +
      'padding:calc(max(10px,var(--safe-top,0px)) + 8px) 10px 10px!important}',
    'html:not(#_) .scorp-options-sheet,html:not(#_) .scorp-short-more-sheet{' +
      'width:100%!important;max-width:560px!important;margin:0!important;' +
      'max-height:min(74dvh,calc(100dvh - max(10px,var(--safe-top,0px)) - 28px))!important;' +
      'border-radius:28px!important;padding:14px 12px 12px!important;' +
      'box-shadow:0 24px 64px rgba(0,0,0,.55)!important;' +
      'transform-origin:calc(100% - 30px) 0!important;' +
      'animation:scorp-opcoes-expandir .36s ' + EASE + ' both!important}',
    'html:not(#_) .scorp-options-sheet.is-dragging,html:not(#_) .scorp-short-more-sheet.is-dragging{animation:none!important}',
    'html:not(#_) .scorp-options-sheet.is-closing,html:not(#_) .scorp-short-more-sheet.is-closing{' +
      'animation:scorp-opcoes-recolher .19s ' + EASE + ' both!important}',
    '@keyframes scorp-opcoes-expandir{' +
      '0%{opacity:0;transform:translateY(-16px) scale(.93,.88)}' +
      '62%{opacity:1;transform:translateY(2px) scale(1.008,1.004)}' +
      '100%{opacity:1;transform:translateY(0) scale(1,1)}}',
    '@keyframes scorp-opcoes-recolher{' +
      '0%{opacity:1;transform:translateY(0) scale(1,1)}' +
      '100%{opacity:0;transform:translateY(-12px) scale(.95,.92)}}',

    /* --- Opções bem feitas: ícone + texto, respiro, alvo grande --- */
    'html:not(#_) .scorp-options-list,html:not(#_) .scorp-short-more-list{' +
      'gap:2px!important;max-height:none!important;min-height:0!important;overflow-y:auto!important;padding:2px 0 4px!important}',
    'html:not(#_) .scorp-options-item,html:not(#_) .scorp-short-more-row{' +
      'min-height:52px!important;padding:12px 14px!important;gap:16px!important;' +
      'border-radius:16px!important;font-size:15.5px!important;font-weight:600!important;line-height:1.3!important}',
    'html:not(#_) .scorp-options-item:hover,html:not(#_) .scorp-options-item:active,' +
    'html:not(#_) .scorp-short-more-row:hover,html:not(#_) .scorp-short-more-row:active{background:rgba(255,255,255,.07)!important}',
    'html[data-theme="light"]:not(#_) .scorp-options-item:hover,html[data-theme="light"]:not(#_) .scorp-options-item:active,' +
    'html[data-theme="light"]:not(#_) .scorp-short-more-row:hover,html[data-theme="light"]:not(#_) .scorp-short-more-row:active{background:rgba(15,20,25,.06)!important}',
    'html:not(#_) .scorp-options-ico{width:22px!important;height:22px!important;flex:none!important}',
    'html:not(#_) .scorp-options-item svg,html:not(#_) .scorp-short-more-row svg{width:22px!important;height:22px!important;flex:none}',
    'html:not(#_) .scorp-options-head{padding:4px 8px 12px!important;border-bottom:none!important}',
    /* Sem a linha fininha de cima (handle) nem régua no cabeçalho */
    'html:not(#_) .scorp-options-sheet .scorp-sheet-handle,'+
    'html:not(#_) .scorp-short-more-sheet .scorp-sheet-handle{display:none!important}',
    'html:not(#_) .scorp-short-more-sheet .scorp-options-head{border-bottom:none!important}',
    'html:not(#_) .scorp-short-more-group{padding:6px 4px!important}',
    'html:not(#_) .scorp-options-sheet .scorp-repost-sheet-cancel{' +
      'margin-top:8px!important;min-height:48px!important;border-radius:999px!important;font-weight:700!important}',

    /* --- Movimento reduzido: sem animação, efeito direto --- */
    '@media (prefers-reduced-motion:reduce){' +
      'html:not(#_) .scorp-options-sheet,html:not(#_) .scorp-short-more-sheet{animation:none!important}' +
      '.scorp-short-video{transition:none!important}}',
    'html[data-reduce-motion="true"]:not(#_) .scorp-options-sheet,' +
    'html[data-reduce-motion="true"]:not(#_) .scorp-short-more-sheet{animation:none!important}',
    'html[data-reduce-motion="true"] .scorp-short-video{transition:none!important}'
  ].join('\n');
  var style = document.createElement('style');
  style.id = 'modal-opcoes-topo';
  style.textContent = css;
  document.head.appendChild(style);

  /* Liga o efeito dos posts espremidos só enquanto o modal está aberto
     (na saída, is-closing, os posts já voltam junto com o recolher). */
  var scheduled = false;
  function sync() {
    scheduled = false;
    var open = document.querySelector(
      '.scorp-options-backdrop:not(.is-closing),.scorp-short-more-backdrop:not(.is-closing)');
    document.documentElement.classList.toggle(OPEN_CLASS, !!open);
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

  /* --- Minimiza de volta para os três pontinhos ---
     Guarda o botão que abriu o modal; ao fechar (X, Cancelar ou tocar
     fora), o modal encolhe animado até esse botão, como se voltasse
     para dentro dele. A expansão de abertura nasce do mesmo ponto. */
  var originBtn = null, originRect = null;
  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest(
      '.x-post-more-btn,.scorp-short-more-btn,button[aria-label="Mais opções"]');
    if (btn && !btn.closest('.scorp-options-sheet,.scorp-short-more-sheet')) {
      originBtn = btn;
      originRect = btn.getBoundingClientRect();
    }
  }, true);

  function sheetEl() {
    return document.querySelector('.scorp-options-sheet,.scorp-short-more-sheet');
  }
  /* Origem da expansão = centro dos três pontinhos */
  new MutationObserver(function () {
    var sheet = sheetEl();
    if (!sheet || sheet.dataset.scorpOrigin || !originRect) return;
    sheet.dataset.scorpOrigin = '1';
    var r = sheet.getBoundingClientRect();
    var ox = Math.max(0, Math.min(r.width, originRect.left + originRect.width / 2 - r.left));
    sheet.style.transformOrigin = ox + 'px 0';
  }).observe(document.documentElement, { childList: true, subtree: true });

  document.addEventListener('click', function (e) {
    var closer = e.target.closest && e.target.closest(
      '.scorp-sheet-close-btn,.scorp-repost-sheet-cancel');
    var backdrop = e.target.classList && (
      e.target.classList.contains('scorp-options-backdrop') ||
      e.target.classList.contains('scorp-short-more-backdrop'));
    if (!closer && !backdrop) return;
    var sheet = sheetEl();
    if (!sheet || !sheet.animate) return;
    var target = (originBtn && document.contains(originBtn))
      ? originBtn.getBoundingClientRect() : originRect;
    if (!target) return;
    var r = sheet.getBoundingClientRect();
    var dx = (target.left + target.width / 2) - (r.left + r.width / 2);
    var dy = (target.top + target.height / 2) - (r.top + r.height / 2);
    var scale = Math.max(0.05, Math.min(0.16, target.width / r.width));
    /* O app desmonta o modal em ~150ms e cortaria a animação: um clone
       fixo, sem toque, completa o minimizar até os três pontinhos
       enquanto o original fecha por baixo. */
    var clone = sheet.cloneNode(true);
    clone.removeAttribute('id');
    clone.style.cssText = '';
    var imp = function (k, v) { clone.style.setProperty(k, v, 'important'); };
    imp('position', 'fixed'); imp('left', r.left + 'px'); imp('top', r.top + 'px');
    imp('width', r.width + 'px'); imp('height', r.height + 'px');
    imp('max-height', 'none'); imp('margin', '0'); imp('z-index', '99995');
    imp('pointer-events', 'none'); imp('animation', 'none');
    imp('overflow', 'hidden'); imp('transform-origin', 'center center');
    document.body.appendChild(clone);
    var anim = clone.animate([
      { transform: 'translate(0,0) scale(1)', opacity: 1, borderRadius: '28px' },
      { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + scale + ')',
        opacity: 0, borderRadius: '999px' }
    ], { duration: 340, easing: EASE, fill: 'forwards' });
    var drop = function () { if (clone.parentNode) clone.parentNode.removeChild(clone); };
    if (anim && anim.finished) anim.finished.then(drop).catch(drop);
    setTimeout(drop, 600);
  }, true);
})();
