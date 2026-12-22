/* Scørp teste — conteúdo subindo + linhas/fios nos comentários.
   Pedido do Italo (2026-12-22): no feed e nas páginas estava tudo fixo,
   sem animação de subir; e no feed as linhas e fios também nos comentários.
   - Posts/cards/linhas entram subindo com fade discreto ao abrir a página
     (escalonado) e ao rolar (IntersectionObserver), sem travar a rolagem
     nem a topbar fixa. Depois da entrada o transform sai por completo.
   - Comentários/respostas ganham linha fininha separando e fio vertical
     ligando a thread (post aberto, comentários de vídeo curto, painel de
     publicação e thread de resposta no feed). */
(function () {
  'use strict';
  if (window.__SCORP_SUBIDA_FIOS__) return;
  window.__SCORP_SUBIDA_FIOS__ = true;

  var EASE = 'cubic-bezier(.22,1,.36,1)';
  var css = [
    /* ===== 1. Conteúdo subindo (feed e páginas) ===== */
    '.subida-item{opacity:0;transform:translate3d(0,18px,0);' +
      'transition:opacity .5s ease,transform .58s ' + EASE + ';will-change:opacity,transform}',
    '.subida-item.subida-in{opacity:1;transform:translate3d(0,0,0)}',
    '.subida-done{opacity:1!important;transform:none!important;transition:none!important;will-change:auto}',

    /* ===== 2. Linhas e fios nos comentários ===== */
    /* Linha fininha separando comentários/respostas (mesma do feed) */
    'html:not(#_) .x-reply-item,html:not(#_) .scorp-pub-comments-panel .x-reply-item,' +
    'html:not(#_) .scorp-short-comments-sheet .x-reply-item,' +
    'html:not(#_) .scorp-replies-thread-list .x-post-card:not(.has-child-connector),' +
    'html:not(#_) .scorp-reply-branch-child .x-post-card,' +
    'html:not(#_) .x-m4a-thread-continuation-item:not(.has-next) .x-post-card,' +
    'html:not(#_) .scorp-feed-followed-reply-thread>.x-post-card:last-child{' +
      'border-bottom:1px solid color-mix(in srgb,var(--text-primary,#e7e9ea) 8%,transparent)!important}',
    'html:not(#_) .x-reply-item:last-child{border-bottom:none!important}',
    /* Fio vertical ligando comentário ao próximo (centro do avatar) */
    'html:not(#_) .x-reply-item{position:relative}',
    'html:not(#_) .x-reply-item::before{content:"";position:absolute;left:35px;top:58px;bottom:-2px;' +
      'width:2px;border-radius:2px;pointer-events:none;' +
      'background:color-mix(in srgb,var(--text-primary,#e7e9ea) 16%,transparent)}',
    'html:not(#_) .x-reply-item:last-child::before{display:none}',
    /* Fio nos posts de thread que não trazem o elemento do bundle */
    'html:not(#_) .scorp-reply-branch-parent .x-post-card,' +
    'html:not(#_) .scorp-feed-followed-reply-thread>.x-post-card:not(:last-child),' +
    'html:not(#_) .x-m4a-thread-ancestors .x-post-card{position:relative}',
    'html:not(#_) .scorp-reply-branch-parent .x-post-card::before,' +
    'html:not(#_) .scorp-feed-followed-reply-thread>.x-post-card:not(:last-child)::before,' +
    'html:not(#_) .x-m4a-thread-ancestors .x-post-card::before{' +
      'content:"";position:absolute;left:35px;top:58px;bottom:-2px;width:2px;border-radius:2px;' +
      'pointer-events:none;background:color-mix(in srgb,var(--text-primary,#e7e9ea) 16%,transparent)}',
    /* Fio que o bundle já desenha: garantir visível e no mesmo tom */
    'html:not(#_) .x-thread-line,html:not(#_) .scorp-thread-line-bottom,' +
    'html:not(#_) .scorp-thread-line-top,html:not(#_) .x-thread-line-top{' +
      'width:2px!important;border-radius:2px!important;' +
      'background:color-mix(in srgb,var(--text-primary,#e7e9ea) 16%,transparent)!important}',

    '@media (prefers-reduced-motion:reduce){.subida-item{opacity:1;transform:none;transition:none}}',
    'html[data-reduce-motion="true"] .subida-item{opacity:1;transform:none;transition:none}'
  ].join('\n');
  var style = document.createElement('style');
  style.id = 'scorp-subida-fios';
  style.textContent = css;
  document.head.appendChild(style);

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  function motionOff() {
    return reduced.matches ||
      document.documentElement.getAttribute('data-reduce-motion') === 'true';
  }

  /* O que sobe: posts, respostas, cards e linhas das páginas.
     Fora: topbar, barra inferior, modais/sheets/drawer (já têm animação
     própria), compor e skeletons. */
  var SEL = [
    '.x-post-card', '.x-post', '.x-reply-item',
    '.x-user-row', '.x-notif-item', '.x-trend-item',
    '.x-comm-card', '.x-list-row', '.x-space-card', '.sp-card',
    '.scorp-article-card', '.x-dm-conv-item',
    '.delta-set-row', '.delta-set-card',
    '.scorp-prem-bento-card', '.scorp-ts-card', '.s9-creator', '.s9-item', '.s9-balance',
    '.x-connect-card', '.scorp-draft-card'
  ].join(',');
  var EXCLUDE = 'header,nav,footer,[role="dialog"],[role="menu"],' +
    '.x-modal,.x-reply-sheet,.scorp-sheet,.x-mobile-drawer,.x-popover,' +
    '.scorp-options-sheet,.scorp-short-more-sheet,.x-sticky-header,' +
    '.x-mobile-bottom-nav,.scorp-mobile-dock-stack,.skp-row,.sk-post,' +
    '.scorp-skeleton-post,.x-compose-page,.scorp-compose-page';

  var io = null;
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          reveal(en.target, 0);
          io.unobserve(en.target);
        }
      });
    }, { root: null, rootMargin: '0px 0px -6% 0px', threshold: 0.04 });
  }

  function finish(el) {
    el.classList.remove('subida-item', 'subida-in');
    el.classList.add('subida-done');
    el.style.transitionDelay = '';
  }
  function reveal(el, delay) {
    if (el.classList.contains('subida-done')) return;
    el.style.transitionDelay = delay ? delay + 'ms' : '';
    /* dois frames: garante o estado inicial pintado antes de subir */
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        el.classList.add('subida-in');
        setTimeout(function () { finish(el); }, 680 + delay);
      });
    });
  }

  function scan() {
    if (motionOff()) return;
    var nodes = document.querySelectorAll(SEL);
    var vh = window.innerHeight || 800;
    var stagger = 0;
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (el.classList.contains('subida-item') ||
          el.classList.contains('subida-done')) continue;
      if (el.closest(EXCLUDE)) continue;
      /* card dentro de card/post já animado: não duplicar */
      if (el.parentElement && el.parentElement.closest('.subida-item,.subida-done') &&
          !el.classList.contains('x-post-card') && !el.classList.contains('x-reply-item')) continue;
      var r = el.getBoundingClientRect();
      if (r.height === 0 && r.width === 0) continue;
      el.classList.add('subida-item');
      if (r.bottom < 40) {
        /* já passou (rolagem restaurada): entra direto, sem piscar */
        finish(el);
      } else if (r.top < vh) {
        reveal(el, Math.min(stagger, 6) * 55);
        stagger++;
      } else if (io) {
        io.observe(el);
      } else {
        reveal(el, 0);
      }
    }
  }

  var scanTimer = null;
  function scheduleScan() {
    if (scanTimer) return;
    scanTimer = setTimeout(function () { scanTimer = null; scan(); }, 60);
  }

  /* Troca de página: limpa as marcas e anima a página nova subindo */
  function reset() {
    var marked = document.querySelectorAll('.subida-item,.subida-done');
    for (var i = 0; i < marked.length; i++) {
      marked[i].classList.remove('subida-item', 'subida-in', 'subida-done');
      marked[i].style.transitionDelay = '';
      if (io) io.unobserve(marked[i]);
    }
    scheduleScan();
  }
  window.addEventListener('hashchange', function () { setTimeout(reset, 30); });

  new MutationObserver(function (records) {
    for (var i = 0; i < records.length; i++) {
      if (records[i].addedNodes.length || records[i].removedNodes.length) { scheduleScan(); return; }
    }
  }).observe(document.documentElement, { childList: true, subtree: true });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', scheduleScan);
  } else {
    scheduleScan();
  }
  /* rede de segurança: nada pode ficar invisível esperando */
  setInterval(function () {
    scan();
    var stuck = document.querySelectorAll('.subida-item:not(.subida-in)');
    var vh = window.innerHeight || 800;
    for (var i = 0; i < stuck.length; i++) {
      var r = stuck[i].getBoundingClientRect();
      if (r.top < vh && r.bottom > 0) reveal(stuck[i], 0);
    }
  }, 1600);
})();
