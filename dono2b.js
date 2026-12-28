/* Onda 2b (27/12): DM/Oscix. Camada final de CSS + injecao do
   Denunciar no menu dos 3 pontinhos da DM. Logica na fonte:
   chat-anexos (menu +, solicitacoes, GIFs), funcoes (menu unico
   long-press, selo detalhes, Mais/Denunciar/Bloquear, Oscix,
   membros rolado, placeholder canal, sem 409 Oscix), dono1211
   (sem ressuscitar menu +), dono0310 (long-press duplicado
   removido). Superficies: Cinza elevado #2f333a, Preto modal
   #141518, Branco #fff; radius 16; fundo atras escurecido leve. */
(function () {
  'use strict';
  if (window.__DONO2B__) return;
  window.__DONO2B__ = true;
  var N = ':not(#_):not(#_):not(#_):not(#_):not(#_):not(#_)' +
    ':not(#_):not(#_):not(#_):not(#_):not(#_):not(#_)';
  var H = 'html' + N + ' ';
  var D = 'html[data-theme="dim"]' + N + ' ';
  var P = 'html[data-theme="lights-out"]' + N + ' ';
  var L = 'html[data-theme="light"]' + N + ' ';
  var css = document.createElement('style');
  css.textContent =
    /* ===== 1. Pilula do cabecalho usa o espaco disponivel =====
       Nome so truncava com espaco sobrando: esquerda e pilula
       flexiveis ate o limite, acoes fixas. DM e grupo/canal. */
    H + '.x-dm-chat-header-row{display:flex!important;' +
    'align-items:center!important;gap:8px!important;width:100%!important}' +
    H + '.x-dm-chat-header-left{flex:1 1 auto!important;' +
    'min-width:0!important;display:flex!important;' +
    'align-items:center!important;gap:6px!important}' +
    H + '.x-dm-chat-user-btn{flex:1 1 auto!important;' +
    'min-width:0!important;max-width:none!important}' +
    H + '.x-dm-chat-user-meta{flex:1 1 auto!important;' +
    'min-width:0!important;max-width:none!important}' +
    H + '.x-dm-chat-user-name{max-width:none!important}' +
    H + '.x-dm-chat-header-actions{flex:0 0 auto!important}' +
    H + '.fn-room-head{display:flex!important;' +
    'align-items:center!important;gap:6px!important}' +
    H + '.fn-room-head-main{flex:1 1 auto!important;' +
    'min-width:0!important;max-width:none!important}' +
    H + '.fn-room-head-name{max-width:none!important}' +
    /* ===== 2. Reacoes dentro da folha unica (long-press) ===== */
    H + '.fn-ctx-reactions{display:flex!important;' +
    'justify-content:space-between!important;gap:2px!important;' +
    'padding:8px 14px 12px!important}' +
    H + '.fn-ctx-reactions button{border:none!important;' +
    'background:transparent!important;font-size:27px!important;' +
    'line-height:1!important;padding:6px!important;cursor:pointer!important;' +
    'border-radius:50%!important;flex:1!important}' +
    H + '.fn-ctx-reactions button:active{transform:scale(1.25)!important}' +
    /* ===== 3. Menu + e folha de anexos na cor do tema ===== */
    H + '.ca-plus-menu{border-radius:16px!important}' +
    D + '.ca-plus-menu{background:#2f333a!important;color:#fff!important}' +
    P + '.ca-plus-menu{background:#141518!important;color:#fff!important}' +
    L + '.ca-plus-menu{background:#fff!important;color:#0f1419!important;' +
    'box-shadow:0 14px 44px rgba(15,20,25,.22)!important}' +
    L + '.ca-plus-menu button{color:#0f1419!important}' +
    H + '.ca-sheet{border-radius:16px 16px 0 0!important}' +
    D + '.ca-sheet{background:#2f333a!important;color:#fff!important}' +
    P + '.ca-sheet{background:#141518!important;color:#fff!important}' +
    L + '.ca-sheet{background:#fff!important;color:#0f1419!important}' +
    H + '.ca-sheet-wrap{background:rgba(0,0,0,.22)!important}' +
    H + '.ca-sheet-body{overscroll-behavior:contain!important;' +
    '-webkit-overflow-scrolling:touch!important}' +
    /* ===== 4. Central de denuncias sem sobreposicao =====
       Motivos ficavam presos numa caixa de 240px com rolagem
       interna bloqueada e a secao Explique por cima. Agora a
       pagina inteira rola ate Enviar. */
    H + '.scorp-report-reasons{max-height:none!important;' +
    'height:auto!important;overflow:visible!important}' +
    H + '.scorp-report-page{overflow-y:auto!important;' +
    'overscroll-behavior:contain!important;' +
    'padding-bottom:calc(28px + env(safe-area-inset-bottom,0px))!important}' +
    H + '.scorp-report-reason-btn{height:auto!important;' +
    'min-height:52px!important}' +
    /* ===== 5. Confirmacao DM em card legivel (um modal so) =====
       Faixa inline transparente sobre os rabiscos vira card
       solido na superficie do tema, abaixo do cabecalho. */
    H + '.x-dm-confirm-strip{position:relative!important;' +
    'z-index:60!important;margin:10px 12px!important;' +
    'padding:16px!important;border-radius:16px!important;' +
    'display:flex!important;flex-wrap:wrap!important;' +
    'align-items:center!important;gap:12px!important;' +
    'box-shadow:0 14px 44px rgba(0,0,0,.35)!important}' +
    D + '.x-dm-confirm-strip{background:#2f333a!important;color:#fff!important}' +
    P + '.x-dm-confirm-strip{background:#141518!important;color:#fff!important}' +
    L + '.x-dm-confirm-strip{background:#fff!important;color:#0f1419!important;' +
    'box-shadow:0 14px 44px rgba(15,20,25,.20)!important}' +
    H + '.x-dm-confirm-strip-text{flex:1 1 180px!important;' +
    'min-width:0!important;line-height:1.45!important}' +
    H + '.x-dm-confirm-strip-actions{display:flex!important;' +
    'gap:8px!important;flex:0 0 auto!important;margin-left:auto!important}';
  document.head.appendChild(css);

  /* Denunciar no menu dos 3 pontinhos da DM (bundle so traz
     Bloquear). Item clonado do Bloquear p/ mesma cara; clique
     abre a denuncia do funcoes. Um item so, nunca duplica. */
  function injectReport() {
    if (!/^#messages\//.test(location.hash || '')) return;
    var menus = document.querySelectorAll(
      '.x-popover, [role="menu"], .scorp-options-sheet');
    menus.forEach(function (menu) {
      /* folha nossa (Mais/long-press) ja tem Denunciar */
      if (menu.closest('.fn-ctx-backdrop')) return;
      if (menu.querySelector('[data-d2b-report]')) return;
      var block = Array.prototype.find.call(
        menu.querySelectorAll('button'), function (b) {
          return /^Bloquear\s+@/.test(
            String(b.textContent || '').trim());
        });
      if (!block) return;
      var m = /@([A-Za-z0-9_]+)/.exec(block.textContent || '');
      if (!m) return;
      var item = block.cloneNode(true);
      item.dataset.d2bReport = '1';
      item.removeAttribute('id');
      /* troca so o rotulo, mantem icone/estrutura do item */
      var walker = document.createTreeWalker(
        item, NodeFilter.SHOW_TEXT);
      var node;
      while ((node = walker.nextNode())) {
        if (/Bloquear/.test(node.nodeValue)) {
          node.nodeValue = node.nodeValue.replace(
            /Bloquear\s+@[A-Za-z0-9_]+/,
            'Denunciar @' + m[1]);
          break;
        }
      }
      item.addEventListener('click', function (e) {
        e.preventDefault(); e.stopPropagation();
        /* NUNCA menu.remove(): o popover e no do React e o
           removeChild derrubava a conversa (tela em branco).
           Fecha pelo caminho do bundle: 3 pontinhos de novo. */
        var dots = document.querySelector(
          '.x-dm-chat-header button[aria-label="Opções da conversa"]');
        if (dots) dots.click();
        setTimeout(function () {
          if (window.__fnDmReport) window.__fnDmReport(m[1]);
        }, 60);
      }, true);
      block.parentNode.insertBefore(item, block);
    });
  }
  /* Aceitar/Recusar solicitacao persiste no servidor (onda 2c:
     apos reload voltava Caixa vazia + Aceitar/Recusar). O bundle
     so muda o estado local e o sync nao apagava o
     requestForUserId antigo; recusar nem entrava no sync
     (conversa some da lista local). Aqui o clique tambem grava
     no servidor; o bundle segue cuidando da tela. */
  function dmRequestConvId() {
    var m = /^#messages\/([^/?#]+)/.exec(location.hash || '');
    var seg = m ? decodeURIComponent(m[1]) : '';
    try {
      var st = JSON.parse(localStorage.getItem(
        'x_complete_app_state_v1') || 'null');
      var convs = (st && st.conversations) || [];
      var byId = convs.filter(function (c) {
        return c && String(c.id) === seg;
      })[0];
      if (byId) return byId.id;
      var handle = seg.replace(/^@/, '').toLowerCase();
      var user = ((st && st.users) || []).filter(function (u) {
        return String(u.username || '').toLowerCase() === handle;
      })[0];
      if (user) {
        var conv = convs.filter(function (c) {
          return c && c.isRequest &&
            (c.participantIds || []).indexOf(user.id) >= 0;
        })[0];
        if (conv) return conv.id;
      }
    } catch (e) {}
    return seg && seg[0] !== '@' ? seg : '';
  }
  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest(
      '.x-dm-request-banner-actions button');
    if (!btn) return;
    var label = String(btn.textContent || '').trim();
    var action = /^Aceitar$/i.test(label) ? 'accept'
      : /^Recusar$/i.test(label) ? 'decline' : '';
    if (!action) return;
    var convId = dmRequestConvId();
    if (!convId) return;
    var tok = '';
    try { tok = localStorage.getItem('scorp_auth_token_v1') || ''; }
    catch (err) {}
    fetch('https://scorp-teste-api.oneseek2.workers.dev' +
      '/api/dm/request-action', {
        method: 'POST', keepalive: true,
        headers: { 'Content-Type': 'application/json',
          Authorization: 'Bearer ' + tok },
        body: JSON.stringify({ conversationId: convId,
          action: action })
      }).catch(function () {});
  }, true);

  var obs = new MutationObserver(function () { injectReport(); });
  function start() {
    if (!document.body) return;
    obs.observe(document.body, { childList: true, subtree: true });
    injectReport();
  }
  if (document.body) start();
  else document.addEventListener('DOMContentLoaded', start);
})();
