/* Varredura 28/12 21:00 (autonomia do dono): correcoes provadas
   clicando 390/1280.
   1) Tema: botoes novos de Exibicao (Cinza escuro/Preto/Branco)
      nao tinham data-theme-choice e o data-theme nunca mudava
      (Branco selecionado, tela preta). Clique aplica na hora e
      o boot le scorp.theme.
   2) Explorar: fileira de abas (Assuntos do momento...) com
      altura colapsada (18px) cortada sob a busca.
   3) Folhas/modais quase transparentes viram opacos (conforto,
      nada de modal transparente absurdo).
   4) Notificacoes: abrir a pagina marca lidas no servidor
      (POST /api/notifications/read-all, API v34).
   5) Switches de acessibilidade com consumo: reduceMotion,
      boldText e fontSize do estado viram CSS de verdade.
   6) Exibicao: linha "Remover transparencia" invertida nos
      temas Branco/Preto e botao de tema selecionado sem
      contraste (branco no branco no Preto). */
(function () {
  'use strict';
  if (window.__DONO2100__) return;
  window.__DONO2100__ = true;
  var API = 'https://scorp-teste-api.oneseek2.workers.dev';
  var H = 'html' + ':not(#_)'.repeat(12) + ' ';

  var css = document.createElement('style');
  css.textContent =
    /* PC tem trilhos proprios: nada de coluna forcada aqui. */
    /* acessibilidade com consumo */
    H + '.d2100-reduce-motion *{animation-duration:.001s!important;' +
    'transition-duration:.001s!important}' +
    H + '.d2100-bold-text body{font-weight:600!important}' +
    H + '.d2100-font-lg body{font-size:17px!important}' +
    /* Exibicao: botao de tema legivel nos 3 temas (ativo
       branco/preto conforme tema, inativo chip do tema) e
       linha de Configuracoes nunca invertida */
    'html' + ':not(#_)'.repeat(20) +
    ' .scorp-theme-seg-btn{color:inherit!important}' +
    'html' + ':not(#_)'.repeat(20) +
    ' .scorp-theme-seg-btn *{color:inherit!important;' +
    '-webkit-text-fill-color:inherit!important}' +
    'html[data-theme="light"]' + ':not(#_)'.repeat(20) +
    ' .scorp-theme-seg-btn:not(.active){' +
    'background:#eef1f3!important;color:#0f1419!important}' +
    'html:not([data-theme="light"])' + ':not(#_)'.repeat(20) +
    ' .scorp-theme-seg-btn:not(.active){' +
    'background:rgba(127,140,152,.22)!important;color:#f5f7fa!important}' +
    'html' + ':not(#_)'.repeat(20) +
    ' .delta-set-row{background:transparent!important;' +
    'background-color:transparent!important}' +
    'html' + ':not(#_)'.repeat(20) +
    ' .delta-set-row .delta-set-row-title{color:inherit!important}' +
    'html[data-theme="light"]' + ':not(#_)'.repeat(22) +
    ' :is(.delta-set-row-title,.delta-set-row-sub,.scorp-theme-seg-btn:not(.active) *)' +
    '{color:#0f1419!important;-webkit-text-fill-color:#0f1419!important}' +
    'html:not([data-theme="light"])' + ':not(#_)'.repeat(22) +
    ' .delta-set-row-title{color:#f5f7fa!important;' +
    '-webkit-text-fill-color:#f5f7fa!important}';
  document.head.appendChild(css);

  /* ---- 1) tema ---- */
  var THEME_BY_LABEL = { 'Cinza escuro': 'dim', 'Preto': 'lights-out',
    'Branco': 'light' };
  function applyTheme(v) {
    if (v !== 'dim' && v !== 'lights-out' && v !== 'light') return;
    document.documentElement.setAttribute('data-theme', v);
    try {
      localStorage.setItem('scorp_theme_boot', v);
      localStorage.setItem('scorp_theme_choice', '1');
    } catch (e) {}
  }
  try {
    var saved = localStorage.getItem('scorp.theme') ||
      localStorage.getItem('scorp_theme_boot');
    if (saved) applyTheme(saved.replace(/"/g, ''));
  } catch (e) {}
  document.addEventListener('click', function (e) {
    var t = e.target;
    for (var depth = 0; t && depth < 4; depth++, t = t.parentElement) {
      var label = String(t.textContent || '').trim();
      if (THEME_BY_LABEL[label] && t.getBoundingClientRect &&
          t.getBoundingClientRect().height <= 64) {
        applyTheme(THEME_BY_LABEL[label]);
        return;
      }
    }
  }, true);

  /* ---- 2) abas do Explorar cortadas ---- */
  function fixExploreTabs() {
    var els = document.querySelectorAll('div,span');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.children.length || el.textContent.trim() !==
          'Assuntos do momento') continue;
      var row = el;
      for (var d = 0; d < 4 && row.parentElement; d++) {
        row = row.parentElement;
        var r = row.getBoundingClientRect();
        if (r.width > innerWidth * 0.8 && r.height > 0 &&
            r.height < 34) {
          row.style.setProperty('min-height', '46px', 'important');
          row.style.setProperty('height', 'auto', 'important');
          row.style.setProperty('overflow', 'visible', 'important');
          row.style.setProperty('align-items', 'center', 'important');
        }
      }
    }
  }

  /* ---- 3) folhas opacas ---- */
  function opaqueSheets() {
    var nodes = document.querySelectorAll(
      '[role="dialog"],[aria-modal="true"]');
    nodes.forEach(function (root) {
      var all = [root].concat([].slice.call(
        root.querySelectorAll('div')));
      all.forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.width < 240 || r.height < 120) return;
        var bg = getComputedStyle(el).backgroundColor;
        var m = /rgba\((\d+),\s*(\d+),\s*(\d+),\s*([\d.]+)\)/
          .exec(bg || '');
        if (m && parseFloat(m[4]) >= 0.55 &&
            parseFloat(m[4]) < 1) {
          el.style.setProperty('background-color',
            'rgb(' + m[1] + ',' + m[2] + ',' + m[3] + ')',
            'important');
        }
      });
    });
  }

  /* ---- 4) notificacoes lidas ao abrir ---- */
  var notifMarkedAt = 0;
  function markNotificationsRead() {
    var heads = document.querySelectorAll('div,span,h1,h2');
    var open = false;
    for (var i = 0; i < heads.length; i++) {
      var el = heads[i];
      if (!el.children.length &&
          el.textContent.trim() === 'Notificações') {
        var r = el.getBoundingClientRect();
        if (r.top >= 0 && r.top < 140 && r.height > 0) {
          open = true; break;
        }
      }
    }
    if (!open || Date.now() - notifMarkedAt < 30000) return;
    var tok = '';
    try { tok = localStorage.getItem('scorp_auth_token_v1') || ''; }
    catch (e) {}
    if (!tok) return;
    notifMarkedAt = Date.now();
    fetch(API + '/api/notifications/read-all', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json',
        Authorization: 'Bearer ' + tok },
      body: '{}'
    }).catch(function () {});
  }

  /* ---- 5) switches com consumo ---- */
  function applyA11y() {
    var s = null;
    try {
      var st = JSON.parse(localStorage.getItem(
        'x_complete_app_state_v1') || 'null');
      s = st && st.settings;
    } catch (e) {}
    if (!s) return;
    var root = document.documentElement;
    root.classList.toggle('d2100-reduce-motion',
      !!s.reduceMotion);
    root.classList.toggle('d2100-bold-text', !!s.boldText);
    root.classList.toggle('d2100-font-lg',
      s.fontSize === 'large' || s.fontSize === 'lg' ||
      (typeof s.fontSize === 'number' && s.fontSize > 16));
  }

  /* ---- QA 21:13: primario branco com texto branco ---- */
  function rgbOf(v) {
    var m = /rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/
      .exec(v || '');
    if (!m || (m[4] !== undefined && +m[4] < 0.85)) return null;
    return [+m[1], +m[2], +m[3]];
  }
  function fixInvisibleButtons() {
    document.querySelectorAll('button').forEach(function (b) {
      var r = b.getBoundingClientRect();
      if (r.width < 40 || r.height < 28) return;
      if (!String(b.textContent || '').trim()) return;
      var cs = getComputedStyle(b);
      var bg = rgbOf(cs.backgroundColor), fg = rgbOf(cs.color);
      if (!bg || !fg) return;
      var lightBg = bg[0] > 235 && bg[1] > 235 && bg[2] > 235;
      var lightFg = fg[0] > 235 && fg[1] > 235 && fg[2] > 235;
      var darkBg = bg[0] < 25 && bg[1] < 25 && bg[2] < 25;
      var darkFg = fg[0] < 25 && fg[1] < 25 && fg[2] < 25;
      if (lightBg && lightFg) {
        b.style.setProperty('color', '#0f1419', 'important');
        b.style.setProperty('-webkit-text-fill-color',
          '#0f1419', 'important');
        b.querySelectorAll('*').forEach(function (c) {
          c.style.setProperty('color', '#0f1419', 'important');
          c.style.setProperty('-webkit-text-fill-color',
            '#0f1419', 'important');
        });
      } else if (darkBg && darkFg) {
        b.style.setProperty('color', '#fff', 'important');
        b.style.setProperty('-webkit-text-fill-color',
          '#fff', 'important');
        b.querySelectorAll('*').forEach(function (c) {
          c.style.setProperty('color', '#fff', 'important');
          c.style.setProperty('-webkit-text-fill-color',
            '#fff', 'important');
        });
      }
    });
  }

  /* ---- QA 21:13: deslogado, Perfil/Configuracoes com gate ---- */
  function loggedIn() {
    try { return !!localStorage.getItem('scorp_auth_token_v1'); }
    catch (e) { return false; }
  }
  function openLoginGate() {
    var els = document.querySelectorAll('button,div,span,a');
    for (var i = 0; i < els.length; i++) {
      var t = String(els[i].textContent || '').trim();
      if (t === 'Entrar / Criar conta' || t === 'Entrar') {
        var r = els[i].getBoundingClientRect();
        if (r.height > 0 && r.top >= 0) { els[i].click(); return; }
      }
    }
    location.hash = '#home';
  }
  document.addEventListener('click', function (e) {
    if (loggedIn()) return;
    var t = e.target, label = '';
    for (var d = 0; t && d < 5; d++, t = t.parentElement) {
      label = String(t.textContent || '').trim();
      if (label === 'Perfil' || label === 'Sua conta' ||
          label === 'Segurança e criptografia' ||
          label === 'Afiliados e conta secundária' ||
          label === 'Verificação e planos') break;
      label = '';
    }
    if (!label) return;
    /* so itens de navegacao/menu e linhas de Configuracoes */
    var inNav = e.target.closest &&
      e.target.closest('nav,aside,[class*="rail"],[class*="drawer"],' +
        '[class*="sidebar"],[class*="menu"],.delta-set-row,' +
        '[class*="settings"]');
    if (!inNav && label === 'Perfil') {
      var r = e.target.getBoundingClientRect &&
        e.target.getBoundingClientRect();
      if (!r || r.left > 320) return;
    }
    e.preventDefault();
    e.stopPropagation();
    openLoginGate();
  }, true);

  /* ---- QA 21:13: banner de previa nao cobre o rodape ---- */
  var guestCss = document.createElement('style');
  guestCss.textContent =
    'body:has(.scorp-guest-web-bar) main,' +
    'body:has(.scorp-guest-web-bar) [class*="feed-column"]' +
    '{padding-bottom:110px!important}' +
    /* folhas/popovers do PC contidos na tela, com rolagem */
    '@media (min-width:1025px){' +
    'html' + ':not(#_)'.repeat(10) +
    ' :is(.x-left-more-popover,[class*="more-popover"],' +
    '[class*="drawer"]){max-height:calc(100dvh - 24px)!important;' +
    'overflow-y:auto!important}}';
  document.head.appendChild(guestCss);

  /* ---- login: esqueci minha senha (honesto, sem e-mail) ---- */
  function addForgotPassword() {
    var dialogs = document.querySelectorAll(
      '[role="dialog"],.delta-auth-screen,#scorp-cadastro');
    dialogs.forEach(function (dlg) {
      if (dlg.querySelector('.d2100-forgot')) return;
      var pw = dlg.querySelector('input[type="password"]');
      if (!pw || !/entrar/i.test(dlg.textContent || '')) return;
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'd2100-forgot';
      btn.textContent = 'Esqueci minha senha';
      btn.style.cssText = 'background:none;border:0;cursor:pointer;' +
        'font:inherit;font-size:14px;font-weight:600;' +
        'color:inherit;opacity:.75;padding:10px 4px;display:block';
      btn.addEventListener('click', function () {
        var note = dlg.querySelector('.d2100-forgot-note');
        if (!note) {
          note = document.createElement('p');
          note.className = 'd2100-forgot-note';
          note.style.cssText = 'font-size:14px;line-height:1.45;' +
            'opacity:.8;margin:4px 0 10px';
          note.textContent = 'Neste ambiente de teste ainda não ' +
            'há recuperação por e-mail. Se você perdeu a senha, ' +
            'crie uma conta nova ou fale com o suporte da Scorp.';
          btn.after(note);
        }
      });
      var anchor = pw.closest('div');
      if (anchor && anchor.parentNode)
        anchor.parentNode.insertBefore(btn, anchor.nextSibling);
    });
  }

  var queued = false;
  function tick() {
    fixExploreTabs();
    opaqueSheets();
    markNotificationsRead();
    applyA11y();
    fixInvisibleButtons();
    addForgotPassword();
  }
  function queue() {
    if (queued) return;
    queued = true;
    setTimeout(function () { queued = false; tick(); }, 250);
  }
  function start() {
    if (!document.body) return;
    new MutationObserver(queue).observe(document.body,
      { childList: true, subtree: true });
    tick();
    setInterval(tick, 4000);
  }
  if (document.body) start();
  else document.addEventListener('DOMContentLoaded', start);
})();
