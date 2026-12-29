/* cadastro.js — Boas-vindas + cadastro em 6 páginas próprias (dono, 26/12 00:16).
   Módulo autônomo: carregar DEPOIS do funcoes.js (defer), antes do bundle.
   <script src="./cadastro.js?v=1" defer></script>
   Desligar: remover a tag, ou localStorage scorp_cadastro_off_v1=1, ou ?cadastro=off.
   API pública: window.ScorpCadastro = { open(step), close(), preview() }.
   Sem Google/Apple. Login existente continua: "Entrar" clica no botão de
   login do bundle (welcome/guest bar); só se ele não existir é que abre a
   tela mínima própria (POST /api/auth/login, mesma sessão). */
(function () {
  'use strict';
  if (window.__scorpCadastro) return;
  window.__scorpCadastro = true;

  var API = 'https://scorp-teste-api.oneseek2.workers.dev';
  var TOKEN_KEY = 'scorp_auth_token_v1';
  var SNAP_KEY = 'scorp_session_snapshot_v1';
  var PREVIEW_KEY = 'scorp_cadastro_preview_v1';
  var OFF_KEY = 'scorp_cadastro_off_v1';

  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function ssGet(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }
  function disabled() {
    if (lsGet(OFF_KEY) === '1') return true;
    try { return new URLSearchParams(location.search).get('cadastro') === 'off'; }
    catch (e) { return false; }
  }
  function loggedIn() {
    if (lsGet(TOKEN_KEY)) return true;
    try {
      var s = JSON.parse(lsGet(SNAP_KEY) || 'null');
      return !!(s && s.authToken && s.user && s.user.id);
    } catch (e) { return false; }
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* Logo existente (favicon.svg / .scorp-pure-logo-svg do bundle), sem o
     fundo: símbolo grande, currentColor, cortes na cor do fundo. */
  var LOGO = '<svg class="cad-logo" viewBox="0 0 340 440" role="img" aria-label="Ø" aria-hidden="true">' +
    '<g transform="translate(34 38) scale(0.8)">' +
    '<path fill="currentColor" stroke="var(--cad-bg)" stroke-width="7" stroke-linejoin="bevel" ' +
    'd="M 170 12 L 265 108 L 269 177 L 174 183 L 287 250 L 298 319 L 184 428 L 49 322 L 55 258 L 174 257 L 53 184 L 55 113 Z"/>' +
    '<path fill="none" stroke="var(--cad-bg)" stroke-width="9" stroke-linecap="square" d="M 174 82 L 174 183 L 269 177"/>' +
    '<path fill="none" stroke="var(--cad-bg)" stroke-width="9" stroke-linecap="square" d="M 181 257 L 181 328"/>' +
    '</g></svg>';

  var CSS = [
    /* ---- barra de pré-visualização existente (.scorp-guest-web-bar):
       centralizada de verdade, legível, Entrar/Criar conta ---- */
    'html:not(#_):not(#_) .scorp-guest-web-bar{position:fixed!important;left:50%!important;right:auto!important;',
    'transform:translateX(-50%)!important;bottom:calc(14px + env(safe-area-inset-bottom,0px))!important;',
    'width:min(560px,calc(100vw - 24px))!important;max-width:calc(100vw - 24px)!important;box-sizing:border-box!important;',
    'display:flex!important;align-items:center!important;justify-content:space-between!important;gap:14px!important;',
    'padding:12px 14px!important;border-radius:18px!important;z-index:2147483000!important;',
    'background:#0a0a0a!important;color:#f5f7fa!important;border:1px solid rgba(255,255,255,.22)!important;',
    'box-shadow:0 10px 34px rgba(0,0,0,.38)!important;font-family:Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif!important}',
    'html[data-theme="light"]:not(#_):not(#_) .scorp-guest-web-bar{background:#fff!important;color:#0f1419!important;',
    'border-color:rgba(15,20,25,.16)!important;box-shadow:0 10px 34px rgba(15,20,25,.16)!important}',
    'html:not(#_):not(#_) .scorp-guest-web-copy{min-width:0!important;display:flex!important;flex-direction:column!important;gap:1px!important;text-align:left!important}',
    'html:not(#_):not(#_) .scorp-guest-web-copy strong{font-size:15px!important;line-height:1.25!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}',
    'html:not(#_):not(#_) .scorp-guest-web-copy span{font-size:12.5px!important;line-height:1.3!important;opacity:.72!important}',
    'html:not(#_):not(#_) .scorp-guest-web-actions{display:flex!important;gap:8px!important;flex:0 0 auto!important;align-items:center!important}',
    'html:not(#_):not(#_) .scorp-guest-web-actions button{min-height:40px!important;padding:0 16px!important;border-radius:999px!important;',
    'font-size:14.5px!important;font-weight:700!important;white-space:nowrap!important;cursor:pointer!important}',
    '@media (max-width:520px){html:not(#_):not(#_) .scorp-guest-web-copy span{display:none!important}',
    'html:not(#_):not(#_) .scorp-guest-web-actions button{padding:0 13px!important}}',
    /* QA 02:03: a regra acima (display:flex) vencia a do index.html e a
       barra cobria o fim de Ajuda/Status. Pagina interna aberta = sem
       barra de pre-visualizacao (mesma intencao do QA 17:38). */
    'html:not(#_):not(#_) body:has(#scorp-funcoes-page) .scorp-guest-web-bar{display:none!important}',
    /* QA 22:03: banner de previa nao cobre modal Escolher feed
       nem o pe da pagina de Configuracoes */
    'html:not(#_):not(#_) body:has(.d1837-back) .scorp-guest-web-bar{display:none!important}',
    'html:not(#_):not(#_) body:has(.delta-settings-root) .scorp-guest-web-bar{display:none!important}',

    /* ---- cadastro: página própria, sem modal cinza ---- */
    '#scorp-cadastro{--cad-bg:#000;--cad-fg:#f5f7fa;--cad-muted:rgba(245,247,250,.66);',
    '--cad-line:rgba(245,247,250,.34);--cad-line-focus:#f5f7fa;--cad-accent:#f5f7fa;',
    '--cad-btn-bg:#f5f7fa;--cad-btn-fg:#000;--cad-btn2-line:rgba(245,247,250,.4);',
    '--cad-err:#f4212e;--cad-ok:#00ba7c;position:fixed;inset:0;z-index:2147483100;',
    'height:var(--cad-vh,100dvh);background:var(--cad-bg);color:var(--cad-fg);',
    'font-family:Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;',
    '-webkit-font-smoothing:antialiased;overscroll-behavior:none}',
    'html[data-theme="light"] #scorp-cadastro{--cad-bg:#fff;--cad-fg:#0f1419;',
    '--cad-muted:rgba(15,20,25,.66);--cad-line:rgba(15,20,25,.3);--cad-line-focus:#0f1419;',
    '--cad-accent:#0f1419;--cad-btn-bg:#0f1419;--cad-btn-fg:#fff;--cad-btn2-line:rgba(15,20,25,.35)}',
    '#scorp-cadastro *{box-sizing:border-box}',
    '#scorp-cadastro .cad-inner{height:100%;max-width:520px;margin:0 auto;display:flex;',
    'flex-direction:column;padding:calc(10px + env(safe-area-inset-top,0px)) 28px calc(18px + env(safe-area-inset-bottom,0px))}',
    '@media (min-width:768px){#scorp-cadastro .cad-inner{max-width:560px;padding-left:40px;padding-right:40px}}',
    '#scorp-cadastro .cad-top{height:48px;flex:0 0 48px;display:flex;align-items:center;justify-content:space-between}',
    '#scorp-cadastro .cad-iconbtn{width:44px;height:44px;margin-left:-12px;border:0;background:transparent;',
    'color:var(--cad-fg);cursor:pointer;display:inline-flex;align-items:center;justify-content:center;border-radius:50%;padding:0}',
    '#scorp-cadastro .cad-iconbtn:active{background:rgba(127,127,127,.16)}',
    '#scorp-cadastro .cad-x{margin-left:0;margin-right:-12px}',
    '#scorp-cadastro .cad-progress{display:flex;gap:5px;flex:1;max-width:180px;margin:0 14px}',
    '#scorp-cadastro .cad-progress i{height:3px;flex:1;border-radius:99px;background:var(--cad-line);opacity:.55}',
    '#scorp-cadastro .cad-progress i.on{background:var(--cad-accent);opacity:1}',
    '#scorp-cadastro .cad-body{flex:1;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;',
    'display:flex;flex-direction:column;scrollbar-width:none}',
    '#scorp-cadastro .cad-body::-webkit-scrollbar{display:none}',
    '#scorp-cadastro h1{font-size:31px;line-height:1.16;font-weight:800;letter-spacing:-.02em;margin:26px 0 10px;outline:none}',
    '#scorp-cadastro .cad-sub{font-size:16px;line-height:1.45;color:var(--cad-muted);margin:0 0 8px}',
    '#scorp-cadastro .cad-field{margin-top:30px}',
    '#scorp-cadastro label.cad-label{display:block;font-size:13.5px;font-weight:600;color:var(--cad-muted);margin-bottom:2px}',
    '#scorp-cadastro .cad-inputrow{display:flex;align-items:flex-end;gap:8px;border-bottom:1.5px solid var(--cad-line)}',
    '#scorp-cadastro .cad-inputrow:focus-within{border-bottom-color:var(--cad-line-focus)}',
    '#scorp-cadastro .cad-inputrow.err{border-bottom-color:var(--cad-err)}',
    '#scorp-cadastro input.cad-input{flex:1;min-width:0;border:0!important;outline:none!important;background:transparent!important;',
    'color:var(--cad-fg);font:inherit;font-size:17px;line-height:1.35;padding:9px 0 10px;border-radius:0!important;',
    'box-shadow:none!important;-webkit-appearance:none;appearance:none}',
    '#scorp-cadastro input.cad-input::placeholder{color:var(--cad-muted);opacity:.65}',
    '#scorp-cadastro .cad-at{font-size:17px;color:var(--cad-muted);padding-bottom:10px}',
    '#scorp-cadastro .cad-eye{border:0;background:transparent;color:var(--cad-accent);font:inherit;',
    'font-size:14px;font-weight:600;cursor:pointer;padding:8px 2px 10px;white-space:nowrap}',
    '#scorp-cadastro .cad-hint{min-height:20px;font-size:13.5px;line-height:1.4;color:var(--cad-muted);margin-top:7px}',
    '#scorp-cadastro .cad-hint.err{color:var(--cad-err)}',
    '#scorp-cadastro .cad-hint.ok{color:var(--cad-ok)}',
    '#scorp-cadastro .cad-foot{flex:0 0 auto;padding-top:16px}',
    '#scorp-cadastro .cad-btn{display:block;width:100%;min-height:52px;border-radius:999px;border:0;',
    'background:var(--cad-btn-bg);color:var(--cad-btn-fg);font:inherit;font-size:16.5px;font-weight:700;cursor:pointer;padding:0 22px}',
    '#scorp-cadastro .cad-btn:disabled{opacity:.45;cursor:default}',
    '#scorp-cadastro .cad-btn2{background:transparent;color:var(--cad-fg);border:1.5px solid var(--cad-btn2-line);margin-top:12px}',
    '#scorp-cadastro .cad-link{color:var(--cad-accent);text-decoration:none;cursor:pointer}',
    '#scorp-cadastro .cad-logo{height:118px;width:auto;display:block;color:var(--cad-fg)}',
    '@media (min-width:768px){#scorp-cadastro .cad-logo{height:140px}}',
    '#scorp-cadastro .cad-welcome{flex:1;display:flex;flex-direction:column}',
    '#scorp-cadastro .cad-welcome-logo{margin-top:9dvh}',
    '#scorp-cadastro .cad-welcome h1{font-size:38px;margin-top:34px}',
    '#scorp-cadastro .cad-spacer{flex:1;min-height:36px}',
    '#scorp-cadastro .cad-dob{display:flex;gap:22px}',
    '#scorp-cadastro .cad-dob .cad-field{margin-top:30px}',
    '#scorp-cadastro .cad-dob .d{width:64px}#scorp-cadastro .cad-dob .m{width:64px}#scorp-cadastro .cad-dob .y{width:96px}',
    '#scorp-cadastro .cad-dob input{text-align:left}',
    '#scorp-cadastro .cad-row{display:flex;align-items:center;justify-content:space-between;gap:16px;',
    'padding:17px 0;border-bottom:1px solid var(--cad-line)}',
    '#scorp-cadastro .cad-row:first-of-type{margin-top:16px}',
    '#scorp-cadastro .cad-row .k{font-size:13px;color:var(--cad-muted);margin-bottom:2px}',
    '#scorp-cadastro .cad-row .v{font-size:16.5px;font-weight:600;overflow-wrap:anywhere}',
    '#scorp-cadastro .cad-edit{border:0;background:transparent;color:var(--cad-accent);font:inherit;',
    'font-size:15px;font-weight:600;cursor:pointer;padding:10px 2px;flex:0 0 auto}',
    '#scorp-cadastro .cad-accept{display:flex;gap:12px;align-items:flex-start;margin-top:26px;',
    'font-size:15px;line-height:1.5;cursor:pointer}',
    '#scorp-cadastro .cad-accept input{width:22px;height:22px;flex:0 0 22px;margin:1px 0 0;accent-color:var(--cad-accent)}',
    '#scorp-cadastro .cad-doc p{font-size:15.5px;line-height:1.6;color:var(--cad-fg);margin:0 0 14px}',
    '#scorp-cadastro .cad-doc{padding-bottom:24px}',
    '#scorp-cadastro .cad-success{flex:1;display:flex;flex-direction:column;justify-content:center}',
    '#scorp-cadastro .cad-check{width:64px;height:64px;border-radius:50%;background:var(--cad-ok);',
    'display:flex;align-items:center;justify-content:center;margin-bottom:22px}',
    '@media (prefers-reduced-motion:reduce){#scorp-cadastro *{transition:none!important;animation:none!important}}'
  ].join('');

  var state = {
    step: 1, name: '', username: '', email: '', password: '',
    dobD: '', dobM: '', dobY: '', accept: false, doc: null, docBack: 5,
    userStatus: '', userStatusKind: '', userTaken: false, busy: false,
    errors: {}
  };
  var root = null, userTimer = null, userAbort = null, userSeq = 0;

  function injectCss() {
    if (document.getElementById('scorp-cadastro-css')) return;
    var s = document.createElement('style');
    s.id = 'scorp-cadastro-css';
    s.textContent = CSS;
    (document.head || document.documentElement).appendChild(s);
  }

  function syncVh() {
    if (!root) return;
    var h = window.visualViewport ? window.visualViewport.height : window.innerHeight;
    root.style.setProperty('--cad-vh', Math.round(h) + 'px');
  }

  function progress(step) {
    var out = '<div class="cad-progress" aria-hidden="true">';
    for (var i = 1; i <= 6; i++) out += '<i class="' + (i <= step ? 'on' : '') + '"></i>';
    return out + '</div>';
  }
  var BACK = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>';
  var XICON = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';
  var CHECK = '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';

  function topBar(step, opts) {
    opts = opts || {};
    var left = opts.back
      ? '<button type="button" class="cad-iconbtn" data-cad="back" aria-label="Voltar">' + BACK + '</button>'
      : '<span style="width:44px;margin-left:-12px"></span>';
    var right = opts.x
      ? '<button type="button" class="cad-iconbtn cad-x" data-cad="preview" aria-label="Pré-visualizar sem conta">' + XICON + '</button>'
      : '<span style="width:44px;margin-right:-12px"></span>';
    return '<div class="cad-top">' + left + progress(step) + right + '</div>';
  }
  function field(id, label, inputHtml, hint, hintKind) {
    return '<div class="cad-field"><label class="cad-label" for="' + id + '">' + label + '</label>' +
      inputHtml +
      '<div class="cad-hint ' + (hintKind || '') + '" id="' + id + '-hint" role="status">' + esc(hint || '') + '</div></div>';
  }
  function inputRow(inner, err) {
    return '<div class="cad-inputrow' + (err ? ' err' : '') + '">' + inner + '</div>';
  }

  function birthDateStr() {
    if (!state.dobD || !state.dobM || state.dobY.length !== 4) return '';
    return state.dobY + '-' + ('0' + state.dobM).slice(-2) + '-' + ('0' + state.dobD).slice(-2);
  }
  function ageOf(d, m, y) {
    var now = new Date(), age = now.getFullYear() - y;
    if (now.getMonth() < m - 1 || (now.getMonth() === m - 1 && now.getDate() < d)) age--;
    return age;
  }
  function dobError() {
    var d = +state.dobD, m = +state.dobM, y = +state.dobY;
    if (!state.dobD || !state.dobM || state.dobY.length !== 4) return 'Preencha dia, mês e ano.';
    var dt = new Date(y, m - 1, d);
    if (dt.getFullYear() !== y || dt.getMonth() !== m - 1 || dt.getDate() !== d || y < 1900)
      return 'Essa data não existe. Confira dia, mês e ano.';
    var age = ageOf(d, m, y);
    if (age < 18) return 'Você precisa ter 18 anos ou mais para criar uma conta.';
    if (age > 120) return 'Confira o ano de nascimento.';
    return '';
  }

  var DOCS = {
    termos: {
      title: 'Termos de Uso', hash: '#legal/terms',
      body: '<p>Ao criar uma conta, você concorda em usar a plataforma com respeito: nada de spam, assédio, conteúdo ilegal ou se passar por outra pessoa. Contas que quebrarem as regras podem ser restringidas ou removidas.</p>' +
        '<p>Você é responsável pelo que publica e por manter sua senha em segurança. O cadastro é só para maiores de 18 anos.</p>' +
        '<p>Este é um ambiente de teste: recursos, contas e dados podem mudar ou ser apagados durante o desenvolvimento.</p>'
    },
    privacidade: {
      title: 'Política de Privacidade', hash: '#legal/privacy',
      body: '<p>Guardamos os dados da sua conta (nome, @usuário, e-mail) para você entrar e usar a plataforma. Da data de nascimento, guardamos só o ano — para confirmar que você tem 18 anos ou mais.</p>' +
        '<p>Seus dados não são vendidos. Em Configurações → Privacidade e seus dados você pode exportar suas informações e pedir a exclusão da conta, conforme a LGPD.</p>' +
        '<p>Este é um ambiente de teste: não use uma senha que você usa em outros serviços importantes.</p>'
    }
  };

  function render() {
    if (!root) return;
    var e = state.errors, html = '';
    if (state.doc) {
      var doc = DOCS[state.doc];
      html = topBar(5, { back: true }) +
        '<div class="cad-body cad-doc"><h1 tabindex="-1">' + doc.title + '</h1>' + doc.body +
        '<p><a class="cad-link" href="' + doc.hash + '" data-cad="doc-full">Ver a página completa</a></p></div>' +
        '<div class="cad-foot"><button type="button" class="cad-btn" data-cad="doc-back">Voltar</button></div>';
    } else if (state.step === 1) {
      html = topBar(1, { x: true }) +
        '<div class="cad-body"><div class="cad-welcome">' +
        '<div class="cad-welcome-logo">' + LOGO + '</div>' +
        '<h1 tabindex="-1">Acontecendo agora.</h1>' +
        '<p class="cad-sub">Pessoas reais, conversa de verdade e o que está rolando — sem robô fingindo ser gente.</p>' +
        '<div class="cad-spacer"></div></div></div>' +
        '<div class="cad-foot">' +
        '<button type="button" class="cad-btn" data-cad="create">Criar conta</button>' +
        '<button type="button" class="cad-btn cad-btn2" data-cad="login">Entrar</button></div>';
    } else if (state.step === 2) {
      html = topBar(2, { back: true }) +
        '<div class="cad-body"><form data-cad-form novalidate>' +
        '<h1 tabindex="-1">Suas informações</h1>' +
        '<p class="cad-sub">Como você quer ser chamado por aqui.</p>' +
        field('cad-name', 'Nome completo',
          inputRow('<input class="cad-input" id="cad-name" name="name" type="text" autocomplete="name" autocapitalize="words" maxlength="80" placeholder="Seu nome" value="' + esc(state.name) + '">', e.name),
          e.name || '', e.name ? 'err' : '') +
        field('cad-username', 'Nome de usuário',
          inputRow('<span class="cad-at">@</span><input class="cad-input" id="cad-username" name="username" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" maxlength="30" placeholder="seuusuario" value="' + esc(state.username) + '">', e.username || state.userTaken),
          e.username || state.userStatus || '3 a 30 caracteres: letras, números, ponto, hífen ou underline.',
          (e.username || state.userTaken) ? 'err' : state.userStatusKind) +
        '</form></div>' +
        '<div class="cad-foot"><button type="button" class="cad-btn" data-cad="next">Continuar</button></div>';
    } else if (state.step === 3) {
      html = topBar(3, { back: true }) +
        '<div class="cad-body"><form data-cad-form novalidate>' +
        '<h1 tabindex="-1">Dados de acesso</h1>' +
        '<p class="cad-sub">É com isso que você entra na sua conta.</p>' +
        field('cad-email', 'E-mail',
          inputRow('<input class="cad-input" id="cad-email" name="email" type="email" autocomplete="email" autocapitalize="none" autocorrect="off" spellcheck="false" inputmode="email" placeholder="voce@email.com" value="' + esc(state.email) + '">', e.email),
          e.email || '', e.email ? 'err' : '') +
        field('cad-password', 'Senha',
          inputRow('<input class="cad-input" id="cad-password" name="password" type="password" autocomplete="new-password" placeholder="Sua senha" value="' + esc(state.password) + '">' +
            '<button type="button" class="cad-eye" data-cad="eye" aria-label="Mostrar senha">Mostrar</button>', e.password),
          e.password || 'Mínimo de 6 caracteres.', e.password ? 'err' : '') +
        '</form></div>' +
        '<div class="cad-foot"><button type="button" class="cad-btn" data-cad="next">Continuar</button></div>';
    } else if (state.step === 4) {
      html = topBar(4, { back: true }) +
        '<div class="cad-body"><form data-cad-form novalidate>' +
        '<h1 tabindex="-1">Sua data de nascimento</h1>' +
        '<p class="cad-sub">A conta é só para maiores de 18 anos. Guardamos só o ano de nascimento — o dia e o mês não ficam salvos.</p>' +
        '<div class="cad-dob">' +
        '<div class="cad-field d"><label class="cad-label" for="cad-dob-d">Dia</label>' +
        inputRow('<input class="cad-input" id="cad-dob-d" type="text" inputmode="numeric" autocomplete="bday-day" maxlength="2" placeholder="DD" value="' + esc(state.dobD) + '">', e.dob) + '</div>' +
        '<div class="cad-field m"><label class="cad-label" for="cad-dob-m">Mês</label>' +
        inputRow('<input class="cad-input" id="cad-dob-m" type="text" inputmode="numeric" autocomplete="bday-month" maxlength="2" placeholder="MM" value="' + esc(state.dobM) + '">', e.dob) + '</div>' +
        '<div class="cad-field y"><label class="cad-label" for="cad-dob-y">Ano</label>' +
        inputRow('<input class="cad-input" id="cad-dob-y" type="text" inputmode="numeric" autocomplete="bday-year" maxlength="4" placeholder="AAAA" value="' + esc(state.dobY) + '">', e.dob) + '</div>' +
        '</div><div class="cad-hint ' + (e.dob ? 'err' : '') + '" role="status">' + esc(e.dob || '') + '</div>' +
        '</form></div>' +
        '<div class="cad-foot"><button type="button" class="cad-btn" data-cad="next">Continuar</button></div>';
    } else if (state.step === 5) {
      var dob = ('0' + state.dobD).slice(-2) + '/' + ('0' + state.dobM).slice(-2) + '/' + state.dobY;
      function row(k, v, step) {
        return '<div class="cad-row"><div><div class="k">' + k + '</div><div class="v">' + esc(v) + '</div></div>' +
          '<button type="button" class="cad-edit" data-cad="edit" data-step="' + step + '">Editar</button></div>';
      }
      html = topBar(5, { back: true }) +
        '<div class="cad-body"><h1 tabindex="-1">Confira seus dados</h1>' +
        row('Nome', state.name, 2) + row('Usuário', '@' + state.username, 2) +
        row('E-mail', state.email, 3) + row('Nascimento', dob, 4) +
        '<label class="cad-accept"><input type="checkbox" id="cad-accept"' + (state.accept ? ' checked' : '') + '>' +
        '<span>Li e aceito os <a class="cad-link" href="#legal/terms" data-cad="doc" data-doc="termos">Termos de Uso</a> e a ' +
        '<a class="cad-link" href="#legal/privacy" data-cad="doc" data-doc="privacidade">Política de Privacidade</a>.</span></label>' +
        '<div class="cad-hint ' + (e.review ? 'err' : '') + '" role="status">' + esc(e.review || '') + '</div>' +
        '</div>' +
        '<div class="cad-foot"><button type="button" class="cad-btn" data-cad="submit"' +
        (state.accept && !state.busy ? '' : ' disabled') + '>' +
        (state.busy ? 'Criando sua conta…' : 'Criar conta') + '</button></div>';
    } else if (state.step === 6) {
      html = topBar(6, {}) +
        '<div class="cad-body"><div class="cad-success">' +
        '<div class="cad-check">' + CHECK + '</div>' +
        '<h1 tabindex="-1" style="margin-top:0">Conta criada, ' + esc(state.name.split(' ')[0] || '') + '.</h1>' +
        '<p class="cad-sub">Seu @ é <strong>@' + esc(state.username) + '</strong>. Coloque uma foto e uma bio para as pessoas te reconhecerem.</p>' +
        '</div></div>' +
        '<div class="cad-foot">' +
        '<button type="button" class="cad-btn" data-cad="profile">Configurar perfil</button>' +
        '<button type="button" class="cad-btn cad-btn2" data-cad="enter">Entrar</button></div>';
    } else if (state.step === 'login') {
      html = topBar(1, { back: true }) +
        '<div class="cad-body"><form data-cad-form novalidate>' +
        '<h1 tabindex="-1">Entrar</h1>' +
        field('cad-login-id', 'E-mail ou @usuário',
          inputRow('<input class="cad-input" id="cad-login-id" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="voce@email.com" value="' + esc(state.email) + '">', e.login),
          '', '') +
        field('cad-login-pass', 'Senha',
          inputRow('<input class="cad-input" id="cad-login-pass" type="password" autocomplete="current-password" placeholder="Sua senha">' +
            '<button type="button" class="cad-eye" data-cad="eye" aria-label="Mostrar senha">Mostrar</button>', e.login),
          e.login || '', e.login ? 'err' : '') +
        '</form></div>' +
        '<div class="cad-foot"><button type="button" class="cad-btn" data-cad="login-submit"' +
        (state.busy ? ' disabled' : '') + '>' + (state.busy ? 'Entrando…' : 'Entrar') + '</button></div>';
    }
    root.querySelector('.cad-inner').innerHTML = html;
    syncVh();
    var h = root.querySelector('h1');
    if (h && document.activeElement && root.contains(document.activeElement) === false) h.focus({ preventScroll: true });
  }

  function go(step) { state.step = step; state.doc = null; render(); }
  function open(step) {
    injectCss();
    if (!root) {
      root = document.createElement('div');
      root.id = 'scorp-cadastro';
      root.setAttribute('role', 'dialog');
      root.setAttribute('aria-modal', 'true');
      root.innerHTML = '<div class="cad-inner"></div>';
      document.body.appendChild(root);
      bind();
      if (window.visualViewport) {
        window.visualViewport.addEventListener('resize', syncVh);
        window.visualViewport.addEventListener('scroll', syncVh);
      }
      window.addEventListener('resize', syncVh);
    }
    root.style.display = '';
    document.documentElement.style.overflow = 'hidden';
    go(step || 1);
  }
  function close() {
    if (root) root.style.display = 'none';
    document.documentElement.style.overflow = '';
  }
  function preview() {
    try { sessionStorage.setItem(PREVIEW_KEY, '1'); } catch (err) {}
    close();
    /* Fecha a boas-vindas do bundle para o visitante navegar de verdade. */
    var btn = document.querySelector('.scorp-welcome-close-btn');
    if (btn) btn.click();
  }

  function saveSession(data) {
    var user = data.user || {};
    var token = data.token || data.sessionToken || '';
    var snapUser = {};
    for (var k in user) snapUser[k] = user[k];
    if (!snapUser.avatar) snapUser.avatar = './assets/default_avatar.svg';
    if (snapUser.banner == null) snapUser.banner = '';
    var snap = {
      currentUserId: user.id, user: snapUser, authToken: token,
      savedAt: new Date().toISOString()
    };
    try {
      localStorage.setItem(TOKEN_KEY, token);
      localStorage.setItem(SNAP_KEY, JSON.stringify(snap));
      sessionStorage.setItem(SNAP_KEY, JSON.stringify(snap));
      sessionStorage.removeItem(PREVIEW_KEY);
    } catch (err) {}
  }

  function checkUsername() {
    var u = state.username.trim().replace(/^@/, '');
    state.username = u;
    clearTimeout(userTimer);
    if (!u) { state.userStatus = ''; state.userStatusKind = ''; state.userTaken = false; return; }
    if (!/^[A-Za-z0-9_.-]{3,30}$/.test(u)) {
      state.userStatus = 'Use de 3 a 30 caracteres: letras, números, ponto, hífen ou underline.';
      state.userStatusKind = 'err'; state.userTaken = false; updateUserHint(); return;
    }
    state.userStatus = 'Conferindo…'; state.userStatusKind = ''; state.userTaken = false;
    updateUserHint();
    var seq = ++userSeq;
    userTimer = setTimeout(function () {
      if (userAbort) userAbort.abort();
      userAbort = ('AbortController' in window) ? new AbortController() : null;
      fetch(API + '/api/auth/username-available?u=' + encodeURIComponent(u), {
        signal: userAbort ? userAbort.signal : undefined, cache: 'no-store'
      }).then(function (r) {
        if (!r.ok) throw new Error('http ' + r.status);
        return r.json();
      }).then(function (d) {
        if (seq !== userSeq) return;
        if (d && d.available) {
          state.userStatus = '@' + u + ' está livre.'; state.userStatusKind = 'ok'; state.userTaken = false;
        } else if (d && d.reason === 'formato') {
          state.userStatus = 'Use de 3 a 30 caracteres: letras, números, ponto, hífen ou underline.';
          state.userStatusKind = 'err'; state.userTaken = false;
        } else {
          state.userStatus = 'Esse @ já está em uso. Tente outro.';
          state.userStatusKind = 'err'; state.userTaken = true;
        }
        updateUserHint();
      }).catch(function (err) {
        if (seq !== userSeq || (err && err.name === 'AbortError')) return;
        /* Endpoint fora do ar não trava o cadastro: valida no envio. */
        state.userStatus = 'Não deu para conferir agora — a gente confere ao criar a conta.';
        state.userStatusKind = ''; state.userTaken = false;
        updateUserHint();
      });
    }, 450);
  }
  function updateUserHint() {
    if (!root || state.step !== 2) return;
    var hint = root.querySelector('#cad-username-hint');
    if (hint) {
      hint.textContent = state.errors.username || state.userStatus ||
        '3 a 30 caracteres: letras, números, ponto, hífen ou underline.';
      hint.className = 'cad-hint ' + ((state.errors.username || state.userTaken) ? 'err' : state.userStatusKind);
    }
    var row = root.querySelector('#cad-username');
    if (row && row.parentNode) row.parentNode.classList.toggle('err', !!(state.errors.username || state.userTaken));
  }

  function validateStep() {
    var e = {};
    if (state.step === 2) {
      if (state.name.trim().length < 2) e.name = 'Escreva seu nome.';
      var u = state.username.trim().replace(/^@/, '');
      state.username = u;
      if (!/^[A-Za-z0-9_.-]{3,30}$/.test(u))
        e.username = 'Use de 3 a 30 caracteres: letras, números, ponto, hífen ou underline.';
      else if (state.userTaken) e.username = 'Esse @ já está em uso. Tente outro.';
    } else if (state.step === 3) {
      state.email = state.email.trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email)) e.email = 'Esse e-mail não parece válido.';
      if (state.password.length < 6) e.password = 'A senha precisa de pelo menos 6 caracteres.';
    } else if (state.step === 4) {
      var dErr = dobError();
      if (dErr) e.dob = dErr;
    }
    state.errors = e;
    return Object.keys(e).length === 0;
  }

  function apiError(data, status) {
    return (data && data.error) || ('Algo deu errado (' + status + '). Tente de novo.');
  }

  function submit() {
    if (!state.accept || state.busy) return;
    state.busy = true; state.errors = {}; render();
    fetch(API + '/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: state.name.trim(), username: state.username.trim(),
        email: state.email.trim().toLowerCase(), password: state.password,
        birthDate: birthDateStr()
      })
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (d) {
        return { status: r.status, data: d };
      });
    }).then(function (res) {
      state.busy = false;
      if (res.status >= 200 && res.status < 300 && res.data && res.data.user && (res.data.token || res.data.sessionToken)) {
        saveSession(res.data);
        state.password = '';
        go(6);
        return;
      }
      var msg = apiError(res.data, res.status);
      if (res.status === 409 && /usu|@/i.test(msg)) {
        state.userTaken = true; state.userStatus = msg; state.userStatusKind = 'err';
        state.errors = { username: msg }; go(2);
      } else if (res.status === 409 && /e-?mail/i.test(msg)) {
        state.errors = { email: msg }; go(3);
      } else if (/nascimento|18 anos/i.test(msg)) {
        state.errors = { dob: msg }; go(4);
      } else if (/senha/i.test(msg)) {
        state.errors = { password: msg }; go(3);
      } else if (/usu/i.test(msg)) {
        state.errors = { username: msg }; go(2);
      } else if (/e-?mail/i.test(msg)) {
        state.errors = { email: msg }; go(3);
      } else {
        state.errors = { review: msg }; render();
      }
    }).catch(function () {
      state.busy = false;
      state.errors = { review: 'Sem conexão com o servidor. Confira sua internet e tente de novo — seus dados continuam aqui.' };
      render();
    });
  }

  function openExistingLogin() {
    close();
    var tries = 0;
    (function attempt() {
      var btn = document.querySelector('[data-testid="scorp-welcome-login-btn"]') ||
        document.querySelector('[data-testid="scorp-guest-login-btn"]');
      if (btn) { btn.click(); return; }
      if (++tries < 12) { setTimeout(attempt, 200); return; }
      /* Bundle sem botão de login alcançável: tela mínima própria. */
      state.errors = {}; open('login');
    })();
  }

  function loginSubmit() {
    if (state.busy) return;
    var idEl = root.querySelector('#cad-login-id');
    var passEl = root.querySelector('#cad-login-pass');
    var id = (idEl ? idEl.value : '').trim();
    var pass = passEl ? passEl.value : '';
    if (!id || !pass) {
      state.errors = { login: 'Preencha e-mail/@usuário e senha.' }; render(); return;
    }
    state.busy = true; state.errors = {}; render();
    fetch(API + '/api/auth/login', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ identifier: id.replace(/^@/, ''), password: pass })
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (d) {
        return { status: r.status, data: d };
      });
    }).then(function (res) {
      state.busy = false;
      if (res.status >= 200 && res.status < 300 && res.data && res.data.user && (res.data.token || res.data.sessionToken)) {
        saveSession(res.data);
        location.hash = '#home';
        location.reload();
        return;
      }
      state.errors = { login: apiError(res.data, res.status) };
      render();
    }).catch(function () {
      state.busy = false;
      state.errors = { login: 'Sem conexão com o servidor. Tente de novo.' };
      render();
    });
  }

  function bind() {
    root.addEventListener('input', function (ev) {
      var t = ev.target, id = t.id;
      if (id === 'cad-name') state.name = t.value;
      else if (id === 'cad-username') {
        state.username = t.value.replace(/^@+/, '');
        if (t.value !== state.username) t.value = state.username;
        delete state.errors.username;
        checkUsername();
      }
      else if (id === 'cad-email') state.email = t.value;
      else if (id === 'cad-password') state.password = t.value;
      else if (id === 'cad-accept') { state.accept = t.checked; render(); }
      else if (id === 'cad-dob-d' || id === 'cad-dob-m' || id === 'cad-dob-y') {
        t.value = t.value.replace(/\D/g, '');
        if (id === 'cad-dob-d') state.dobD = t.value;
        if (id === 'cad-dob-m') state.dobM = t.value;
        if (id === 'cad-dob-y') state.dobY = t.value;
        var max = id === 'cad-dob-y' ? 4 : 2;
        if (t.value.length >= max) {
          var next = id === 'cad-dob-d' ? '#cad-dob-m' : id === 'cad-dob-m' ? '#cad-dob-y' : null;
          if (next) { var n = root.querySelector(next); if (n) n.focus(); }
        }
      }
    });
    root.addEventListener('submit', function (ev) {
      ev.preventDefault();
      if (state.step === 'login') loginSubmit();
      else if (state.step >= 2 && state.step <= 4) next();
      else if (state.step === 5) submit();
    });
    root.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') {
        if (state.doc) { state.doc = null; render(); }
        else if (state.step === 1) preview();
        else back();
      }
    });
    root.addEventListener('click', function (ev) {
      var b = ev.target.closest && ev.target.closest('[data-cad]');
      if (!b) return;
      var act = b.getAttribute('data-cad');
      if (act === 'preview') preview();
      else if (act === 'create') { state.errors = {}; go(2); }
      else if (act === 'login') openExistingLogin();
      else if (act === 'back') back();
      else if (act === 'next') next();
      else if (act === 'edit') { state.errors = {}; go(+b.getAttribute('data-step')); }
      else if (act === 'submit') submit();
      else if (act === 'login-submit') loginSubmit();
      else if (act === 'doc') {
        ev.preventDefault();
        state.docBack = state.step; state.doc = b.getAttribute('data-doc'); render();
      }
      else if (act === 'doc-back') { state.doc = null; render(); }
      else if (act === 'doc-full') {
        /* Página legal real do bundle (#legal/terms|privacy); dados do
           formulário ficam guardados e "Criar conta" reabre onde parou. */
        ev.preventDefault();
        var hash = DOCS[state.doc] ? DOCS[state.doc].hash : '#legal/terms';
        try { sessionStorage.setItem(PREVIEW_KEY, '1'); } catch (err) {}
        close();
        var closeBtn = document.querySelector('.scorp-welcome-close-btn');
        if (closeBtn) closeBtn.click();
        location.hash = hash;
      }
      else if (act === 'eye') {
        var input = b.parentNode.querySelector('input');
        if (input) {
          var show = input.type === 'password';
          input.type = show ? 'text' : 'password';
          b.textContent = show ? 'Ocultar' : 'Mostrar';
          b.setAttribute('aria-label', show ? 'Ocultar senha' : 'Mostrar senha');
          input.focus();
        }
      }
      else if (act === 'profile') { location.hash = '#edit-profile'; location.reload(); }
      else if (act === 'enter') { location.hash = '#home'; location.reload(); }
    });
  }
  function back() {
    state.errors = {};
    if (state.doc) { state.doc = null; render(); return; }
    if (state.step === 'login' || state.step === 2) go(1);
    else if (typeof state.step === 'number' && state.step > 1 && state.step < 6) go(state.step - 1);
  }
  function next() {
    if (!validateStep()) { render(); return; }
    state.errors = {};
    go(state.step + 1);
  }

  /* "Criar conta" da barra de pré-visualização / boas-vindas do bundle
     abre este fluxo (o login do bundle continua igual). */
  document.addEventListener('click', function (ev) {
    if (disabled() || loggedIn()) return;
    var b = ev.target.closest && ev.target.closest(
      '[data-testid="scorp-guest-signup-btn"],[data-testid="scorp-welcome-signup-btn"]');
    if (!b || (root && root.contains(b))) return;
    ev.preventDefault();
    ev.stopPropagation();
    state.errors = {};
    open(state.name || state.username ? state.step === 1 ? 2 : state.step : 2);
  }, true);

  /* Cartao de boas-vindas do bundle ("Criar conta ou entrar") caia no
     cadastro antigo do bundle (nome/e-mail/senha juntos, etapas
     velhas). Rota principal e este fluxo de 6 paginas. */
  document.addEventListener('click', function (ev) {
    if (disabled() || loggedIn()) return;
    var b = ev.target.closest && ev.target.closest('button,a');
    if (!b || (root && root.contains(b))) return;
    if ((b.textContent || '').trim() !== 'Criar conta ou entrar') return;
    ev.preventDefault();
    ev.stopPropagation();
    state.errors = {};
    open(1);
  }, true);

  /* QA 02:03: boas-vindas so na home. Link direto p/ Ajuda/Status/etc.
     (primeira visita) abre a pagina pedida, sem cobrir ate fechar no X. */
  function welcomeRoute() {
    var hash = location.hash || '';
    return hash === '' || hash === '#' || hash === '#home';
  }
  function boot() {
    injectCss(); /* barra de pré-visualização corrigida mesmo sem abrir */
    if (disabled() || loggedIn()) return;
    if (ssGet(PREVIEW_KEY) === '1') return;
    if (!welcomeRoute()) return;
    open(1);
  }
  window.addEventListener('hashchange', function () {
    if (!root || root.style.display === 'none') return;
    if (state.step === 1 && !state.doc && !welcomeRoute()) preview();
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  window.ScorpCadastro = {
    open: function (step) { open(step || 1); },
    close: close,
    preview: preview
  };
})();
