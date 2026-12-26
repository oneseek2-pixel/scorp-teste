/* Varredura 11 agentes 26/12 11:41 — correcoes prioritarias.
   Design revertido mantido: menu quadrado cor do tema. */
(function () {
  'use strict';
  if (window.__DONO1211__) return;
  window.__DONO1211__ = true;
  var H = 'html:not(#_):not(#_):not(#_):not(#_):not(#_):not(#_) ';
  var css = document.createElement('style');
  css.textContent =
    /* modal branco-no-branco / preto-no-preto: filhos herdam tema */
    H + ':is(.x-modal,[role="dialog"],.ca-sheet,.fn-ctx-menu,.lt-sheet,.fn-sheet) *{color:inherit!important}' +
    'html[data-theme="light"] ' + H + ':is(.x-modal,[role="dialog"],.ca-sheet,.fn-ctx-menu,.lt-sheet,.fn-sheet){background:#fff!important;color:#0f1419!important}' +
    'html[data-theme="light"] :is(.x-modal,[role="dialog"],.ca-sheet) :is(button,a,input,textarea,select){color:#0f1419!important}' +
    /* settings profundo: cabecalho claro no Branco */
    'html[data-theme="light"] :is([data-testid="settings-root"],.delta-settings-root) :is(header,[class*="header"],[class*="Header"]){background:#f4f5f6!important;color:#0f1419!important}' +
    'html[data-theme="light"] :is([data-testid="settings-root"],.delta-settings-root) *{color:inherit!important}' +
    /* busca settings: input sem retangulo dentro da pilula */
    ':is([data-testid="settings-root"],.delta-settings-root) input{background:transparent!important;border:none!important;outline:none!important;box-shadow:none!important}' +
    /* Saiba mais: menor, direita, colado, visivel nos curtos */
    H + '.lt-ads-cta{width:auto!important;min-width:92px!important;max-width:120px!important;height:32px!important;padding:0 14px!important;margin:6px 12px 6px auto!important;font-size:13px!important;border-radius:999px!important;background:#d7dbdc!important;color:#0f1419!important;position:relative!important;z-index:30!important;display:flex!important;align-items:center!important;justify-content:center!important}' +
    '#shorts .lt-ads-cta,.scorp-shorts-overlay .lt-ads-cta{position:absolute!important;right:12px!important;bottom:96px!important;margin:0!important}' +
    /* Ads header nao corta tempo */
    'article .lt-ads-badge,article [class*="ads-badge"]{flex:0 0 auto!important}' +
    'article :is([class*="post-header"],[class*="PostHeader"]){min-width:0!important;overflow:hidden!important}' +
    /* DM busca PC nao vira bola; spinner fora */
    '.x-dm-list-pane :is([aria-label="Abrir pesquisa"],[class*="dm-search"],[class*="search-pill"]){max-height:54px!important;height:54px!important}' +
    '.x-dm-list-pane [class*="spinner"],.x-dm-list-pane [class*="Spinner"]{display:none!important}' +
    /* plus menu: GIF sem duplicar, cor tema */
    '.ca-plus-menu .ca-plus-gif{display:none!important}' +
    'html[data-theme="light"] .ca-plus-menu{background:#fff!important;color:#0f1419!important}' +
    'html[data-theme="light"] .ca-plus-menu button{color:#0f1419!important}' +
    /* Premium sem exemplos no topo */
    '.d345-sheet [class*="prem-example"],.d345-sheet [class*="example-carousel"],.d345-sheet [class*="showcase"]{display:none!important}' +
    /* torcedor reserva espaco, sem empurrar layout */
    '[class*="fan-chip"],[data-fan-chip]{min-height:36px!important}' +
    /* Oscix fontes no Branco legivel */
    'html[data-theme="light"] [class*="oscix"] [class*="source"],html[data-theme="light"] [class*="fn-oscix"] a{color:#0f1419!important;background:#e7e9ea!important}' +
    /* editar perfil Salvar cinza leve */
    'html:not([data-theme="light"]) :is(#edit-profile,[class*="edit-profile"]) button{--d1211:1}' +
    /* drawer rodape nao corta / sem 17 itens */
    '.x-mobile-drawer [class*="drawer-footer"] a:nth-child(n+3){display:none!important}' +
    /* sheet arrastar: alca sem rolagem do navegador */
    '.d345-sheet,.x-modal,[data-testid="settings-root"]{overscroll-behavior:contain!important}';
  document.head.appendChild(css);

  function q(s, r) { return (r || document).querySelector(s); }
  function qa(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function txt(el) { return (el && el.textContent || '').trim(); }

  /* --- overlays nao sobrevivem a troca de rota; Escape fecha --- */
  function cleanOverlays() {
    qa('.fn-ctx-backdrop,.ca-plus-menu,.scorp-options-backdrop').forEach(function (e) {
      /* fechamento intencional: observer do menu + nao ressuscita */
      if (e.classList.contains('ca-plus-menu')) e.dataset.caClosedIntentional = '1';
      e.remove();
    });
  }
  window.addEventListener('hashchange', function () {
    cleanOverlays();
    /* barra de escrever do editar perfil nao vaza */
    if (!/edit-profile/.test(location.hash))
      qa('[class*="edit-write"],[class*="write-bar"],.d31-write-bar').forEach(function (e) { e.remove(); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') cleanOverlays();
  }, true);

  /* --- swipe horizontal nao abre menu de contexto do post --- */
  var sx = 0, sy = 0, swiped = false, swipeFromPost = false;
  document.addEventListener('touchstart', function (e) {
    var t = e.touches[0]; sx = t.clientX; sy = t.clientY; swiped = false;
    /* so swipe que comeca num post/conversa fecha menu; toque nos
       3 pontinhos da DM (botao) nunca mata o menu que vai abrir */
    swipeFromPost = !!(e.target.closest &&
      e.target.closest('article,.x-dm-conv-item,.fn-room-row') &&
      !e.target.closest('button,a,[role="button"],.fn-ctx-backdrop'));
  }, { passive: true, capture: true });
  document.addEventListener('touchmove', function (e) {
    if (!swipeFromPost) return;
    var t = e.touches[0];
    if (Math.abs(t.clientX - sx) > 28 && Math.abs(t.clientX - sx) > Math.abs(t.clientY - sy)) {
      swiped = true;
      qa('.fn-ctx-backdrop').forEach(function (el) { el.remove(); });
      setTimeout(function () { swiped = false; }, 600);
    }
  }, { passive: true, capture: true });
  document.addEventListener('touchend', function () {
    swipeFromPost = false;
    setTimeout(function () { swiped = false; }, 600);
  }, { passive: true, capture: true });
  new MutationObserver(function () {
    if (swiped && swipeFromPost)
      qa('.fn-ctx-backdrop').forEach(function (el) { el.remove(); });
  }).observe(document.documentElement, { childList: true, subtree: true });

  /* --- menu +/filtro da DM nao some sozinho, mas escolher um
     item fecha de vez: toque num botao do menu (ou fechamento
     marcado pelo chat-anexos) e intencional, nao ressuscita --- */
  /* plusAllowClose vale so para o gesto que o ligou: reseta ao
     abrir o menu (no adicionado) e expira em 2s. Sem isso, um
     fechamento intencional antigo vazava para o menu reaberto e
     a remocao espontanea seguinte nao ressuscitava mais. O
     fechamento intencional de verdade continua marcado no no
     (caClosedIntentional) e nunca ressuscita. */
  var plusAllowClose = false, plusAllowCloseAt = 0;
  document.addEventListener('pointerdown', function (e) {
    var inMenu = e.target.closest && e.target.closest('.ca-plus-menu');
    var onItem = e.target.closest && e.target.closest('.ca-plus-menu button');
    plusAllowClose = !inMenu || !!onItem;
    plusAllowCloseAt = Date.now();
  }, true);
  new MutationObserver(function (muts) {
    muts.forEach(function (m) {
      Array.prototype.forEach.call(m.addedNodes, function (n) {
        if (n.nodeType === 1 && n.classList &&
            n.classList.contains('ca-plus-menu'))
          plusAllowClose = false; /* abriu (ou ressuscitou): zera */
      });
      Array.prototype.forEach.call(m.removedNodes, function (n) {
        if (n.nodeType !== 1 || !n.classList ||
            !n.classList.contains('ca-plus-menu')) return;
        var allow = plusAllowClose &&
          Date.now() - plusAllowCloseAt < 2000;
        plusAllowClose = false; /* gesto consumido, nao vaza */
        if (!(n.dataset && n.dataset.caClosedIntentional) &&
            !allow && /messages|dm-/.test(location.hash) &&
            !document.querySelector('.ca-plus-menu')) {
          document.body.appendChild(n);
        }
      });
    });
  }).observe(document.body, { childList: true });

  /* --- arrastar modal pra baixo fecha (Premium/Config) --- */
  var drag = null;
  document.addEventListener('pointerdown', function (e) {
    var sheet = e.target.closest && e.target.closest('.d345-sheet,[data-testid="settings-root"],.delta-settings-root');
    if (!sheet) return;
    var r = sheet.getBoundingClientRect();
    if (e.clientY - r.top > 72) return; /* so alca/topo */
    drag = { sheet: sheet, y: e.clientY, dy: 0 };
    sheet.style.touchAction = 'none';
  }, true);
  document.addEventListener('pointermove', function (e) {
    if (!drag) return;
    drag.dy = Math.max(0, e.clientY - drag.y);
    drag.sheet.style.transform = 'translateY(' + drag.dy + 'px)';
  }, true);
  document.addEventListener('pointerup', function () {
    if (!drag) return;
    var sheet = drag.sheet, dy = drag.dy; drag = null;
    sheet.style.transform = '';
    if (dy > 110) {
      var x = sheet.querySelector('button[aria-label*="Fechar"],button[aria-label*="fechar"]');
      if (x) x.click();
      else if (location.hash !== '#home') location.hash = '#home';
    }
  }, true);

  /* --- Sair sai de verdade --- */
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('button');
    if (!b || txt(b) !== 'Sair') return;
    var box = b.closest('.x-modal,[role="dialog"],.fn-ctx-menu,body');
    if (!/Sair da conta/.test(box ? box.textContent : '')) return;
    e.preventDefault(); e.stopPropagation();
    try {
      var tok = localStorage.getItem('scorp_auth_token_v1');
      if (tok) fetch('https://scorp-teste-api.oneseek2.workers.dev/api/auth/logout',
        { method: 'POST', headers: { Authorization: 'Bearer ' + tok } }).catch(function () {});
      Object.keys(localStorage).forEach(function (k) {
        if (/scorp.*(auth|token|snapshot|session|state)/i.test(k)) localStorage.removeItem(k);
      });
      sessionStorage.clear();
    } catch (err) {}
    location.hash = '#home';
    setTimeout(function () { location.reload(); }, 150);
  }, true);

  /* --- cadastro antigo nao fura 18+: Criar conta do login abre o novo --- */
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('button,a');
    if (!b) return;
    var t = txt(b);
    if (/Ainda não tem conta/.test(t) || (t === 'Criar conta' && /Etapa 1 de 2|Crie sua conta/.test(document.body.textContent))) {
      e.preventDefault(); e.stopPropagation();
      if (window.__scorpCadastroNovo) window.__scorpCadastroNovo();
      else location.hash = '#cadastro';
    }
  }, true);

  /* --- busca: sem botao Videos, foco no 1o toque, placeholder --- */
  function fixSearch() {
    qa('button[aria-label="Abrir página de Vídeos"]').forEach(function (b) { b.remove(); });
    qa('input[placeholder*="Buscar pessoas"]').forEach(function (i) {
      i.placeholder = 'Buscar pessoas e assuntos';
    });
    qa('input[placeholder="Configurações de busca"]').forEach(function (i) {
      i.placeholder = 'Buscar nas configurações';
    });
  }
  document.addEventListener('click', function (e) {
    var inp = e.target.closest && e.target.closest('input[type="search"],input[placeholder*="Buscar"]');
    if (inp) setTimeout(function () { inp.focus(); }, 60);
  }, true);

  /* --- textos: gramatica, acentos Premium ---
     Conversor US$->R$ removido (26/12): a fonte ja esta em R$
     (funcoes.js sem literal US$, wmoney formata R$; bundle idem)
     e varrer o body alterava texto de post de usuario. */
  /* Texto de usuario NUNCA e alterado: post (article, menos o
     card Premium .fn-emp-card), bolha de sala/DM, previa da
     lista, bio, descricao de grupo, resposta do Oscix e campo
     editavel ficam fora. Cada troca ainda e escopada na UI
     dela (Premium, Configuracoes, contador ancorado no inicio
     do no, rotulo exato de botao fora do menu de contexto). */
  var USER_CONTENT = 'article:not(.fn-emp-card),[data-fn-msg],' +
    '.fn-room-bubble,.x-dm-messages,.x-dm-conv-item,.fn-room-row,' +
    '.fn-room-details-desc,.fn-room-member,[class*="bio"],' +
    '[class*="Bio"],[class*="post-text"],[class*="PostText"],' +
    '[class*="oscix"],[contenteditable="true"]';
  var FIXABLE = /1 membros|1 assinantes|Configurações de busca|So quem tem|Seus numeros|num lugar so|Usó único|Deixar de seguir/;
  function fixTexts(root) {
    var walker = document.createTreeWalker(root || document.body, NodeFilter.SHOW_TEXT);
    var n;
    while ((n = walker.nextNode())) {
      var v = n.nodeValue, o = v;
      if (!FIXABLE.test(v)) continue;
      var el = n.parentElement;
      if (!el) continue;
      /* .x-follow-hover e rotulo de botao da UI, mesmo dentro
         de article; o resto do conteudo do usuario, nunca */
      if (el.closest(USER_CONTENT) && !el.closest('.x-follow-hover'))
        continue;
      if (el.closest('.fn-emp,.d345-sheet')) {
        v = v.replace(/\bSo quem tem\b/g, 'Só quem tem')
             .replace(/Seus numeros/g, 'Seus números')
             .replace(/num lugar so/g, 'num lugar só')
             .replace(/Usó único/g, 'Uso único');
      }
      if (el.closest('[data-testid="settings-root"],.delta-settings-root'))
        v = v.replace(/Configurações de busca/g, 'Buscar nas configurações');
      /* contador da UI comeca o no ("1 membros · @handle");
         frase de usuario com a expressao no meio nao entra */
      if (/^\s*1 (membros|assinantes)\b/.test(v))
        v = v.replace(/\b1 membros\b/g, '1 membro')
             .replace(/\b1 assinantes\b/g, '1 assinante');
      /* so o rotulo exato do botao Seguir/Seguindo; item do
         menu de contexto ("Deixar de seguir") mantem o nome
         da acao, e texto solto nunca vira "Seguindo" */
      if (v.trim() === 'Deixar de seguir' && el.closest('button') &&
          !el.closest('.fn-ctx-menu'))
        v = v.replace('Deixar de seguir', 'Seguindo');
      if (v !== o) n.nodeValue = v;
    }
  }

  /* --- Saiba mais duplicado: fica 1 por card --- */
  function dedupeCta() {
    qa('article, #shorts > *, .scorp-shorts-overlay').forEach(function (card) {
      var ctas = qa('.lt-ads-cta', card);
      ctas.slice(1).forEach(function (c) { c.remove(); });
    });
    var all = qa('#shorts .lt-ads-cta');
    if (all.length > 2) all.slice(2).forEach(function (c) { c.remove(); });
  }

  /* --- novo grupo sem @: preenche do nome --- */
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('button');
    if (!b || !/Criar (grupo|canal)/.test(txt(b))) return;
    var inputs = qa('input');
    var nameI = inputs.filter(function (i) { return /nome/i.test(i.placeholder || ''); })[0];
    var handleI = inputs.filter(function (i) { return /@|usuário|handle/i.test(i.placeholder || ''); })[0];
    if (nameI && handleI && !handleI.value && nameI.value) {
      handleI.value = nameI.value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 24) +
        '_' + Math.random().toString(36).slice(2, 6);
      handleI.dispatchEvent(new Event('input', { bubbles: true }));
      handleI.dispatchEvent(new Event('change', { bubbles: true }));
    }
  }, true);

  /* --- carteira: saque sem saldo explica ---
     Saldo lido so do elemento da Carteira ("Saldo disponivel"
     em .fn-monet-wallet strong), nunca do body inteiro — um
     "R$ 0,00" em extrato/post nao pode bloquear quem tem saldo.
     Sem elemento legivel, nao intercepta. Rele no clique. */
  function walletBalance() {
    var el = q('.fn-wallet-page .fn-monet-wallet strong');
    if (!el) return null;
    var m = /R\$\s*([\d.]+,\d{2})/.exec(el.textContent || '');
    if (!m) return null;
    var val = parseFloat(m[1].replace(/\./g, '').replace(',', '.'));
    return isNaN(val) ? null : val;
  }
  /* Interceptacao em capture no document, nao no botao: no
     mesmo no, o handler original (registrado antes) rodava
     primeiro e abria o saque mesmo com saldo zero. Em capture
     no document o clique e barrado antes de descer ao botao,
     so quando o saldo e exatamente 0; com saldo (ou sem saldo
     legivel) o clique passa normal para o handler original. */
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('#fn-wallet-sacar-open');
    if (!b || walletBalance() !== 0) return;
    e.preventDefault(); e.stopImmediatePropagation();
    alert('Seu saldo está em R$ 0,00. Publique como Premium aprovado para acumular e sacar.');
  }, true);

  /* --- visitante nao entra em perfil/carteira como @visitante.
     Configuracoes NUNCA e expulsa daqui: o guardiao rodava a
     cada 700ms e, sem token no aparelho, Conteudo e interesses
     abria por instantes e fechava sozinha pra home (dono 13:01).
     Sessao em snapshot tambem conta como logado. --- */
  function guardVisitor() {
    var logged = false;
    try {
      logged = !!localStorage.getItem('scorp_auth_token_v1');
      if (!logged) {
        var snap = JSON.parse(
          localStorage.getItem('scorp_session_snapshot_v1') || 'null');
        logged = !!(snap && (snap.user || snap.authToken));
      }
    } catch (e) {}
    if (!logged && /^#(profile|carteira)/.test(location.hash)) {
      location.hash = '#home';
    }
  }

  var tick = 0;
  setInterval(function () {
    tick++;
    fixSearch(); dedupeCta(); guardVisitor();
    if (tick % 2 === 0) fixTexts(document.body);
    /* Premium: esconde carrossel de exemplos (cards @usuario no topo) */
    if (/premium/.test(location.hash)) {
      qa('.d345-sheet *').forEach(function (el) {
        if (el.children.length && /@usuario/.test(el.textContent) &&
            el.getBoundingClientRect().height > 120 &&
            el.getBoundingClientRect().height < 340) el.style.display = 'none';
      });
    }
    /* settings empilhado: fica so a folha de cima */
    var sheets = qa('[data-testid="settings-root"],.delta-settings-root');
    if (sheets.length > 1) sheets.slice(0, -1).forEach(function (s) { s.style.display = 'none'; });
  }, 700);
  fixSearch();
})();
