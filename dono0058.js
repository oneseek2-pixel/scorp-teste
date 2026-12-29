/* Leva dono 29/12 00:58+00:59: Configuracoes/Chat/Estudio do
   Criador/Premium/Analises em PAGINA cheia opaca (sem modal de
   fundo de opcoes), minimalista preto/branco, sem linhas, zero
   azul (so selo Premium), ilustracao/video ORIGINAL Scorp leve
   (poster + mp4 ~100KB, lazy, sem autoplay pesado/economia),
   controles reais/persistentes ou texto honesto. Barra inferior
   mobile pill flutuante vidro legivel, ativo pilula discreta.
   Padrao recriado, sem copiar marca/asset/codigo de terceiros. */
(function () {
  'use strict';
  if (window.__DONO0058__) return;
  window.__DONO0058__ = true;
  var API = 'https://scorp-teste-api.oneseek2.workers.dev';
  var H = 'html' + ':not(#_)'.repeat(24) + ' ';

  function token() { try { return localStorage.getItem('scorp_auth_token_v1') || ''; } catch (e) { return ''; } }
  function snapUser() {
    try { var s = JSON.parse(localStorage.getItem('scorp_session_snapshot_v1') || 'null'); return (s && s.user) || null; }
    catch (e) { return null; }
  }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function norm(t) { return String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  function isPremium(u) { u = u || snapUser(); return !!(u && u.premiumTier === 'premium' &&
    (!u.premiumExpiresAt || Date.parse(u.premiumExpiresAt) > Date.now())); }
  function api(path, opts) {
    opts = opts || {}; opts.headers = Object.assign({ 'Content-Type': 'application/json' },
      token() ? { Authorization: 'Bearer ' + token() } : {}, opts.headers || {});
    return fetch(API + path, opts).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (d) {
        if (!r.ok) throw new Error(d.error || ('Erro ' + r.status)); return d; }); });
  }

  /* ---------- preferencias reais deste aparelho ---------- */
  var PREF_KEY = 'scorp_d58_prefs_v1';
  var prefs = {};
  try { prefs = JSON.parse(localStorage.getItem(PREF_KEY) || '{}') || {}; } catch (e) { prefs = {}; }
  function pref(k, d) { return prefs[k] === undefined ? d : prefs[k]; }
  function setPref(k, v) { prefs[k] = v; try { localStorage.setItem(PREF_KEY, JSON.stringify(prefs)); } catch (e) {} applyPrefs(); }
  function applyPrefs() {
    var root = document.documentElement;
    root.classList.toggle('d58-reduce-motion', !!pref('reduceMotion', false));
    root.classList.toggle('d58-hide-counts', !!pref('hideCounts', false));
    root.classList.toggle('d58-compact-feed', !!pref('compactFeed', false));
    root.style.setProperty('--d58-font', pref('fontScale', 'padrao') === 'grande' ? '1.12' :
      pref('fontScale', 'padrao') === 'pequeno' ? '.94' : '1');
    try {
      localStorage.setItem('scorp_font_scale', pref('fontScale', 'padrao'));
      localStorage.setItem('scorp_reduce_motion', pref('reduceMotion', false) ? '1' : '0');
    } catch (e) {}
  }
  function setTheme(light) {
    var v = light ? 'light' : 'lights-out';
    try {
      localStorage.setItem('scorp_theme_boot', v);
      localStorage.setItem('scorp_theme_choice', '1');
      var st = JSON.parse(localStorage.getItem('x_complete_app_state_v1') || 'null');
      if (st && st.settings) { st.settings.theme = v; localStorage.setItem('x_complete_app_state_v1', JSON.stringify(st)); }
    } catch (e) {}
    document.documentElement.setAttribute('data-theme', v);
    var tc = document.querySelector('meta[name="theme-color"]');
    if (tc) tc.setAttribute('content', light ? '#ffffff' : '#000000');
  }
  function isLight() { return document.documentElement.getAttribute('data-theme') === 'light'; }

  /* ---------- CSS ---------- */
  var css = document.createElement('style'); css.id = 'dono0058-style';
  css.textContent =
  'html{--d58-bg:#000;--d58-surface:#16181c;--d58-text:#f5f7fa;--d58-muted:#8b98a5;' +
  '--d58-chip:rgba(127,140,152,.20);--d58-primary:#fff;--d58-on-primary:#0f1419;--d58-red:#f4212e}' +
  'html[data-theme="light"]{--d58-bg:#fff;--d58-surface:#f2f4f6;--d58-text:#0f1419;' +
  '--d58-muted:#536471;--d58-chip:rgba(15,20,25,.07);--d58-primary:#0f1419;--d58-on-primary:#fff}' +
  'html.d58-reduce-motion *,html.d58-reduce-motion *::before,html.d58-reduce-motion *::after{' +
  'animation-duration:.001s!important;transition-duration:.001s!important}' +
  'html.d58-hide-counts .x-post-actions button span,html.d58-hide-counts .x-post-action-count{display:none!important}' +
  'html.d58-compact-feed article.x-post-card{padding-top:8px!important;padding-bottom:8px!important}' +
  /* pagina cheia opaca, sem fundo de modal, sem fantasma */
  '.d58-page{position:fixed;inset:0;z-index:750;background:var(--d58-bg);color:var(--d58-text);' +
  'overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;' +
  'font-size:calc(16px*var(--d58-font,1));animation:none}' +
  '.d58-wrap{max-width:640px;margin:0 auto;padding:0 0 calc(108px + env(safe-area-inset-bottom,0px))}' +
  '.d58-head{position:sticky;top:0;z-index:5;background:var(--d58-bg);display:flex;align-items:center;' +
  'gap:14px;padding:calc(14px + env(safe-area-inset-top,0px)) 16px 12px}' +
  '.d58-back{width:42px;height:42px;border:none;border-radius:50%;background:transparent;color:var(--d58-text);' +
  'display:flex;align-items:center;justify-content:center;cursor:pointer;flex:0 0 auto;padding:0}' +
  '.d58-back:active{background:var(--d58-chip)}' +
  '.d58-title{font-size:21px;font-weight:800;letter-spacing:-.02em;line-height:1.15}' +
  '.d58-subtitle{font-size:14px;color:var(--d58-muted);margin-top:2px}' +
  '.d58-search{margin:6px 16px 14px;display:flex;align-items:center;gap:10px;background:var(--d58-surface);' +
  'border-radius:999px;padding:0 16px;height:50px;color:var(--d58-muted)}' +
  '.d58-search{box-sizing:border-box}.d58-search input{flex:1;min-width:0;background:transparent!important;background-color:transparent!important;border:none!important;outline:none;color:var(--d58-text);' +
  'font-size:16px;height:100%;box-shadow:none!important}' +
  '.d58-account{margin:2px 16px 18px;display:flex;align-items:center;gap:14px;width:calc(100% - 32px);' +
  'text-align:left;background:transparent;border:none;color:var(--d58-text);cursor:pointer;padding:8px 4px;border-radius:20px}' +
  '.d58-account img{width:56px;height:56px;border-radius:50%;object-fit:cover;background:var(--d58-chip)}' +
  '.d58-account b{font-size:18px;display:block}.d58-account span{color:var(--d58-muted);font-size:14.5px}' +
  '.d58-section{font-size:13px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;' +
  'color:var(--d58-muted);margin:26px 20px 6px}' +
  '.d58-row{display:flex;align-items:center;gap:16px;width:100%;text-align:left;background:transparent;' +
  'border:none;color:var(--d58-text);cursor:pointer;padding:15px 20px;min-height:58px;box-sizing:border-box}' +
  '.d58-row:active{background:var(--d58-chip)}' +
  '.d58-row svg{flex:0 0 auto}.d58-row-main{flex:1;min-width:0}' +
  '.d58-row-label{font-size:17px;font-weight:600;line-height:1.25}' +
  '.d58-row-sub{font-size:14px;color:var(--d58-muted);line-height:1.4;margin-top:2px}' +
  '.d58-chev{color:var(--d58-muted);flex:0 0 auto}' +
  '.d58-row.d58-danger .d58-row-label{color:var(--d58-red)}' +
  '.d58-row[disabled]{opacity:.45;cursor:default}' +
  '.d58-note{margin:14px 20px;font-size:14.5px;line-height:1.55;color:var(--d58-muted)}' +
  '.d58-note b{color:var(--d58-text)}' +
  '.d58-card{margin:14px 16px;background:var(--d58-surface);border-radius:24px;padding:20px}' +
  '.d58-card h3{margin:0 0 8px;font-size:18px}.d58-card p{margin:0;font-size:15px;line-height:1.55;color:var(--d58-muted)}' +
  '.d58-hero{margin:8px 16px 18px;border-radius:26px;overflow:hidden;background:#000;position:relative;aspect-ratio:16/9}' +
  '.d58-hero video,.d58-hero img{width:100%;height:100%;object-fit:cover;display:block}' +
  '.d58-hero-play{position:absolute;right:14px;bottom:14px;width:48px;height:48px;border-radius:50%;border:none;' +
  'background:rgba(255,255,255,.92);color:#0f1419;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0}' +
  '.d58-hero-cap{margin:-8px 20px 16px;font-size:12.5px;color:var(--d58-muted)}' +
  '.d58-h{font-size:30px;font-weight:850;letter-spacing:-.03em;line-height:1.12;margin:10px 20px 8px}' +
  '.d58-lead{font-size:16.5px;line-height:1.55;color:var(--d58-muted);margin:0 20px 18px}' +
  '.d58-btn{display:flex;align-items:center;justify-content:center;gap:8px;width:calc(100% - 40px);margin:12px 20px;' +
  'min-height:54px;border:none;border-radius:999px;font-size:16.5px;font-weight:800;cursor:pointer;padding:0 22px;box-sizing:border-box}' +
  '.d58-btn-primary{background:var(--d58-primary);color:var(--d58-on-primary)}' +
  '.d58-btn-ghost{background:var(--d58-chip);color:var(--d58-text)}' +
  '.d58-btn-danger{background:transparent;color:var(--d58-red)}' +
  '.d58-btn[disabled]{opacity:.5;cursor:default}' +
  '.d58-field{margin:14px 20px}.d58-field label{display:block;font-size:14px;font-weight:700;margin-bottom:8px}' +
  '.d58-field input,.d58-field textarea{width:100%;box-sizing:border-box;background:var(--d58-surface);border:none;' +
  'border-radius:16px;padding:15px 16px;font-size:16px;color:var(--d58-text);outline:none;box-shadow:none!important}' +
  '.d58-switch{flex:0 0 auto;width:54px;height:32px;border-radius:999px;border:none;background:var(--d58-chip);' +
  'position:relative;cursor:pointer;padding:0;transition:background .18s}' +
  '.d58-switch::after{content:"";position:absolute;top:3px;left:3px;width:26px;height:26px;border-radius:50%;' +
  'background:var(--d58-muted);transition:transform .18s,background .18s}' +
  '.d58-switch[aria-checked="true"]{background:var(--d58-primary)}' +
  '.d58-switch[aria-checked="true"]::after{transform:translateX(22px);background:var(--d58-on-primary)}' +
  '.d58-seg{display:flex;gap:6px;margin:10px 20px;background:var(--d58-surface);border-radius:999px;padding:5px}' +
  '.d58-seg button{flex:1;border:none;background:transparent;color:var(--d58-muted);border-radius:999px;' +
  'min-height:44px;font-size:15px;font-weight:700;cursor:pointer;padding:0 8px}' +
  '.d58-seg button[aria-pressed="true"]{background:var(--d58-primary);color:var(--d58-on-primary)}' +
  '.d58-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:14px 16px}' +
  '.d58-stat{background:var(--d58-surface);border-radius:20px;padding:16px 12px;text-align:center}' +
  '.d58-stat b{font-size:22px;display:block}.d58-stat span{font-size:12.5px;color:var(--d58-muted)}' +
  '.d58-toast{margin:14px 20px;background:var(--d58-surface);border-radius:16px;padding:14px 16px;' +
  'font-size:14.5px;line-height:1.5;display:none}.d58-toast.show{display:block}' +
  '.d58-empty{margin:28px 20px;text-align:center;color:var(--d58-muted);font-size:15px;line-height:1.55}' +
  /* confirmacao: modal so aqui, folha opaca, fundo leve */
  '.d58-confirm-back{position:fixed;inset:0;z-index:2147482100;background:rgba(0,0,0,.38);' +
  'display:flex;align-items:flex-end;justify-content:center}' +
  '.d58-confirm{background:var(--d58-surface);color:var(--d58-text);width:100%;max-width:560px;' +
  'border-radius:28px 28px 0 0;padding:24px 20px calc(20px + env(safe-area-inset-bottom,0px));box-sizing:border-box}' +
  '.d58-confirm h3{margin:0 0 8px;font-size:19px}.d58-confirm p{margin:0 0 8px;color:var(--d58-muted);line-height:1.55;font-size:15px}' +
  '.d58-confirm .d58-btn{width:100%;margin:10px 0 0}' +
  'html.d58-open #fn-fab,html.d58-open .scorp-android-fab,' +
  'html.d58-open [data-testid="scorp-home-fab"],html.d58-open .scorp-guest-web-bar{display:none!important}' +
  /* ===== SITE WEB (dono 02:07): nao e app nativo dentro do site.
     PC 3 colunas com trilhos, tablet trilho de icones + centro,
     celular web barra plana de largura total (sem pill flutuante
     de app, sem vidro), hover/teclado, modal centrado no PC. */
  '@media (min-width:1280px){' +
  H + '.x-shell{display:grid!important;grid-template-columns:275px minmax(0,600px) 350px!important;' +
  'justify-content:center!important;max-width:1265px!important;margin:0 auto!important;width:100%!important}' +
  H + '.x-left-nav{display:flex!important;width:275px!important;position:sticky!important;top:0!important;' +
  'height:100dvh!important;padding:12px 16px 20px!important;background:var(--d58-bg)!important}' +
  H + '.x-main{width:600px!important;max-width:600px!important;min-width:0!important;' +
  'border-left:1px solid var(--d58-chip)!important;border-right:1px solid var(--d58-chip)!important;padding-bottom:24px!important}' +
  H + '.x-shell:has(.x-main.wide-mode){grid-template-columns:275px minmax(0,950px)!important;max-width:1225px!important}' +
  H + '.x-main.wide-mode{width:100%!important;max-width:950px!important}' +
  H + ':is(.x-right-sidebar,.x-right-rail,.x-right-col){display:block!important;width:350px!important;margin-left:0!important;' +
  'max-width:350px!important;position:sticky!important;top:0!important;height:100dvh!important;' +
  'overflow-y:auto!important;padding:12px 20px 32px!important;background:var(--d58-bg)!important;scrollbar-width:none}' +
  H + ':is(.scorp-mobile-dock-stack,.x-mobile-bottom-nav,.delta-dock){display:none!important}' +
  H + ':is(#fn-fab,.scorp-android-fab,[data-testid="scorp-home-fab"]){display:none!important}' +
  H + '.d58-page{left:max(275px,calc((100vw - 1265px)/2 + 275px))!important;right:max(350px,calc((100vw - 1265px)/2 + 350px))!important}' +
  H + '.d58-wrap{max-width:600px!important}' +
  '}' +
  '@media (min-width:1025px) and (max-width:1279px){' +
  H + '.x-shell{display:grid!important;grid-template-columns:88px minmax(0,600px) 320px!important;justify-content:center!important;max-width:1008px!important;margin:0 auto!important}' +
  H + '.x-left-nav{display:flex!important;width:88px!important;position:sticky!important;top:0!important;height:100dvh!important;background:var(--d58-bg)!important}' +
  H + '.x-main{width:100%!important;max-width:600px!important;border-left:1px solid var(--d58-chip)!important;border-right:1px solid var(--d58-chip)!important;padding-bottom:24px!important}' +
  H + ':is(.x-right-sidebar,.x-right-rail,.x-right-col){display:block!important;width:320px!important;margin-left:0!important;position:sticky!important;top:0!important;height:100dvh!important;overflow-y:auto!important;padding:12px 16px 32px!important;background:var(--d58-bg)!important;scrollbar-width:none}' +
  H + ':is(.scorp-mobile-dock-stack,.x-mobile-bottom-nav,.delta-dock,#fn-fab,.scorp-android-fab){display:none!important}' +
  H + '.d58-page{left:max(88px,calc((100vw - 1008px)/2 + 88px))!important;right:max(320px,calc((100vw - 1008px)/2 + 320px))!important}' +
  '}' +
  '@media (min-width:768px) and (max-width:1024px){' +
  H + '.x-shell{display:grid!important;grid-template-columns:88px minmax(0,640px)!important;' +
  'justify-content:center!important;max-width:728px!important;margin:0 auto!important}' +
  H + '.x-left-nav{display:flex!important;width:88px!important;position:sticky!important;top:0!important;height:100dvh!important}' +
  H + '.x-main{width:100%!important;max-width:640px!important;border-left:1px solid var(--d58-chip)!important;' +
  'border-right:1px solid var(--d58-chip)!important;padding-bottom:24px!important}' +
  H + ':is(.x-right-sidebar,.x-right-rail,.x-right-col){display:none!important}' +
  H + ':is(.scorp-mobile-dock-stack,.x-mobile-bottom-nav,.delta-dock){display:none!important}' +
  H + '.d58-page{left:max(88px,calc((100vw - 728px)/2 + 88px))!important;right:max(0px,calc((100vw - 728px)/2))!important}' +
  '}' +
  '@media (max-width:767px){' +
  H + '.x-shell{display:block!important}' +
  H + ':is(.x-left-nav,.x-right-sidebar,.x-right-rail,.x-right-col){display:none!important}' +
  H + '.x-main{width:100%!important;max-width:100%!important;border:none!important;' +
  'padding-bottom:calc(64px + env(safe-area-inset-bottom,0px))!important}' +
  /* barra web plana: encostada, sem flutuar, sem pill, sem vidro */
  H + '.scorp-mobile-dock-stack{display:flex!important;left:0!important;right:0!important;width:100%!important;' +
  'bottom:0!important;height:calc(56px + env(safe-area-inset-bottom,0px))!important;' +
  'border-radius:0!important;border:none!important;border-top:1px solid var(--d58-chip)!important;' +
  'overflow:visible!important;background:var(--d58-bg)!important;backdrop-filter:none!important;' +
  '-webkit-backdrop-filter:none!important;box-shadow:none!important;padding:0!important}' +
  H + '.scorp-mobile-dock-stack .x-mobile-bottom-nav,' +
  H + '.scorp-mobile-dock-stack .delta-dock{background:var(--d58-bg)!important;height:56px!important;' +
  'display:flex!important;align-items:stretch!important;padding:0!important;border:none!important;border-radius:0!important}' +
  H + '.scorp-mobile-dock-stack .x-mobile-nav-btn{flex:1 1 0!important;height:56px!important;' +
  'margin:0!important;border-radius:0!important;background:transparent!important;' +
  'display:flex!important;flex-direction:column!important;gap:2px!important;align-items:center!important;justify-content:center!important;' +
  'font-size:10px!important;color:var(--d58-muted)!important}' +
  H + '.scorp-mobile-dock-stack .x-mobile-nav-btn.active,' +
  H + '.scorp-mobile-dock-stack .x-mobile-nav-btn.is-active{background:transparent!important;' +
  'color:var(--d58-text)!important;box-shadow:inset 0 2px 0 var(--d58-text)!important}' +
  H + '#fn-fab{bottom:calc(72px + env(safe-area-inset-bottom,0px))!important;border-radius:16px!important}' +
  '}' +
  /* web: hover, foco, link, rolagem */
  '@media (hover:hover){' +
  H + ':is(.x-nav-item,.x-mobile-nav-btn,.d58-row,article.x-post-card):hover{background:var(--d58-chip)!important}' +
  H + 'a:hover{text-decoration:underline}' +
  H + 'article.x-post-card:hover{background:var(--d58-chip)!important}' +
  '}' +
  H + ':focus-visible{outline:2px solid var(--d58-text)!important;outline-offset:2px!important}' +
  H + 'a{color:inherit;text-decoration:none}' +
  H + ':is(.scorp-wizard-seg.active,.scorp-wizard-seg.done,.x-tab.active::after){background:var(--d58-text)!important}' +
  /* modal centrado no PC/tablet, folha embaixo so no celular */
  '@media (min-width:768px){' +
  H + ':is(.x-modal-backdrop,.scorp-options-backdrop,.scorp-sheet-backdrop,.x-reply-sheet-backdrop:not(.is-over-short),.lt-back,.d1837-back,.ca-sheet-wrap)' +
  '{display:flex!important;align-items:center!important;justify-content:center!important;padding:24px!important;box-sizing:border-box!important}' +
  H + ':is(.x-modal,.scorp-options-sheet,.scorp-repost-sheet,.lt-sheet,.d1837-sheet,.x-reply-sheet:not(.scorp-short-comments-sheet))' +
  '{position:relative!important;inset:auto!important;width:min(560px,92vw)!important;max-width:560px!important;' +
  'max-height:88dvh!important;margin:0 auto!important;border-radius:24px!important}' +
  H + '.d58-confirm-back{align-items:center!important;padding:24px!important;box-sizing:border-box!important}' +
  H + '.d58-confirm{border-radius:24px!important}' +
  '}';
  document.head.appendChild(css);
  applyPrefs();

  /* ---------- icones (Lucide, traco) ---------- */
  function ico(paths, size) {
    return '<svg width="' + (size || 24) + '" height="' + (size || 24) + '" viewBox="0 0 24 24" fill="none" ' +
      'stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + paths + '</svg>';
  }
  var I = {
    back: '<path d="m15 18-6-6 6-6"/>', chev: '<path d="m9 18 6-6-6-6"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
    lock: '<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    gem: '<path d="M6 3h12l4 6-10 13L2 9Z"/><path d="M11 3 8 9l4 13 4-13-3-6"/><path d="M2 9h20"/>',
    feed: '<path d="M4 6h16M4 12h16M4 18h10"/>',
    chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    compass: '<circle cx="12" cy="12" r="10"/><path d="m16.24 7.76-2.12 6.36-6.36 2.12 2.12-6.36 6.36-2.12z"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
    mic: '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/>',
    access: '<circle cx="12" cy="5" r="2"/><path d="M5 9h14M12 9v5m0 0-3 6m3-6 3 6"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20"/>',
    db: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>',
    wallet: '<path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/>',
    chart: '<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M7 13v3M12 9v7M17 5v11"/>',
    play: '<polygon points="6 3 20 12 6 21 6 3" fill="currentColor" stroke="none"/>',
    pause: '<rect x="5" y="4" width="4" height="16" rx="1" fill="currentColor" stroke="none"/><rect x="15" y="4" width="4" height="16" rx="1" fill="currentColor" stroke="none"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
    trash: '<path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
    key: '<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6M15.5 7.5 18 10l3-3"/>',
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    book: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>',
    help: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
    eye: '<path d="M2.06 12.35a1 1 0 0 1 0-.7 10.75 10.75 0 0 1 19.88 0 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-19.88 0"/><circle cx="12" cy="12" r="3"/>'
  };
  function verifiedSvg(size) {
    return '<svg width="' + (size || 18) + '" height="' + (size || 18) + '" viewBox="0 0 24 24" aria-label="Premium" style="vertical-align:-3px">' +
      '<path fill="#1d9bf0" d="M12 1.7 14.5 4l3.3-.5 1 3.2 3 1.5-1.3 3.1 1.3 3.1-3 1.5-1 3.2-3.3-.5L12 22.3 9.5 20l-3.3.5-1-3.2-3-1.5L3.5 12.7 2.2 9.6l3-1.5 1-3.2 3.3.5Z"/>' +
      '<path fill="#fff" d="m10.6 15.6-2.7-2.7 1.4-1.4 1.3 1.3 4.1-4.1 1.4 1.4Z"/></svg>';
  }

  /* ---------- blocos ---------- */
  function hero(name, label) {
    return '<div class="d58-hero"><video muted loop playsinline preload="none" ' +
      'poster="./assets/d58/' + name + '.webp" data-d58-video="./assets/d58/' + name + '.mp4" ' +
      'aria-label="' + esc(label) + '"></video>' +
      '<button type="button" class="d58-hero-play" data-d58-play aria-label="Reproduzir ilustração animada">' +
      ico(I.play, 20) + '</button></div>';
  }
  function row(icon, label, sub, attrs) {
    return '<button type="button" class="d58-row" ' + (attrs || '') + '>' + ico(icon) +
      '<span class="d58-row-main"><span class="d58-row-label">' + esc(label) + '</span>' +
      (sub ? '<span class="d58-row-sub" style="display:block">' + esc(sub) + '</span>' : '') +
      '</span>' + ico(I.chev, 20).replace('<svg', '<svg class="d58-chev"') + '</button>';
  }
  function switchRow(icon, label, sub, key, dflt) {
    var on = !!pref(key, dflt);
    return '<div class="d58-row" role="group">' + ico(icon) +
      '<span class="d58-row-main"><span class="d58-row-label">' + esc(label) + '</span>' +
      (sub ? '<span class="d58-row-sub" style="display:block">' + esc(sub) + '</span>' : '') + '</span>' +
      '<button type="button" class="d58-switch" role="switch" aria-checked="' + on + '" ' +
      'aria-label="' + esc(label) + '" data-d58-pref="' + key + '"></button></div>';
  }
  function segRow(label, sub, key, options, dflt) {
    var cur = pref(key, dflt);
    return '<div style="padding:8px 0 4px"><div class="d58-row" style="cursor:default;min-height:0;padding-bottom:2px">' +
      '<span class="d58-row-main"><span class="d58-row-label">' + esc(label) + '</span>' +
      (sub ? '<span class="d58-row-sub" style="display:block">' + esc(sub) + '</span>' : '') + '</span></div>' +
      '<div class="d58-seg" role="group" aria-label="' + esc(label) + '">' + options.map(function (o) {
        return '<button type="button" data-d58-seg="' + key + '" data-val="' + esc(o[0]) + '" aria-pressed="' +
          (cur === o[0]) + '">' + esc(o[1]) + '</button>'; }).join('') + '</div></div>';
  }
  function note(html) { return '<p class="d58-note">' + html + '</p>'; }
  function section(t) { return '<h2 class="d58-section">' + esc(t) + '</h2>'; }
  function toastEl() { return '<div class="d58-toast" role="status" data-d58-toast></div>'; }
  function showToast(page, msg) {
    var t = page.querySelector('[data-d58-toast]'); if (!t) return;
    t.textContent = msg; t.classList.add('show');
    t.scrollIntoView({ block: 'nearest', behavior: pref('reduceMotion', false) ? 'auto' : 'smooth' });
  }
  function confirmSheet(title, body, actionLabel, onAction) {
    var back = document.createElement('div'); back.className = 'd58-confirm-back';
    back.innerHTML = '<div class="d58-confirm" role="alertdialog" aria-modal="true" aria-label="' + esc(title) + '">' +
      '<h3>' + esc(title) + '</h3><p>' + esc(body) + '</p>' +
      '<button type="button" class="d58-btn d58-btn-primary" data-act="yes" style="background:var(--d58-red);color:#fff">' +
      esc(actionLabel) + '</button>' +
      '<button type="button" class="d58-btn d58-btn-ghost" data-act="no">Cancelar</button></div>';
    document.body.appendChild(back);
    back.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (e.target === back || (b && b.dataset.act === 'no')) back.remove();
      else if (b && b.dataset.act === 'yes') { back.remove(); onAction(); }
    });
  }
  function clearLocalMedia() {
    var jobs = [];
    if (window.caches) jobs.push(caches.keys().then(function (ks) {
      return Promise.all(ks.filter(function (k) { return /media/i.test(k); })
        .map(function (k) { return caches.delete(k); })); }).catch(function () {}));
    jobs.push(new Promise(function (res) {
      try {
        var req = indexedDB.open('scorp_test_uploads', 1);
        req.onsuccess = function () {
          try { var tx = req.result.transaction('files', 'readwrite');
            tx.objectStore('files').clear(); tx.oncomplete = res; tx.onerror = res; }
          catch (e) { res(); } };
        req.onerror = res;
      } catch (e) { res(); }
    }));
    return Promise.all(jobs);
  }
  function storageEstimate(el) {
    if (!navigator.storage || !navigator.storage.estimate) { el.textContent = 'Este navegador não informa o uso.'; return; }
    navigator.storage.estimate().then(function (e) {
      var mb = function (n) { return (n / 1048576).toFixed(1).replace('.', ',') + ' MB'; };
      el.textContent = 'Usando ' + mb(e.usage || 0) + ' neste aparelho' +
        (e.quota ? ' de ' + mb(e.quota) + ' disponíveis para o site.' : '.');
    }).catch(function () { el.textContent = 'Não deu para medir agora.'; });
  }

  /* ---------- Configuracoes: lista ---------- */
  var SETTINGS = [
    ['conta', I.user, 'Conta', 'nome @ dados sair', function (u) { return u ? '@' + u.username : 'Entre para ver sua conta'; }],
    ['seguranca', I.shield, 'Segurança', 'senha sessoes acesso protecao', null],
    ['privacidade', I.lock, 'Privacidade', 'amigos proximos bloqueados dados lgpd exportar', null],
    ['assinatura', I.gem, 'Assinatura', 'premium plano selo codigo fila', function (u) { return isPremium(u) ? 'Premium ativo' : 'Plano gratuito'; }],
    ['timeline', I.feed, 'Timeline', 'feed metricas contadores compacto', null],
    ['chat', I.chat, 'Chat', 'mensagens dm solicitacoes chamadas armazenamento midia senha gestos', null],
    ['explorar', I.compass, 'Explorar', 'interesses tendencias busca assuntos', null],
    ['notificacoes', I.bell, 'Notificações', 'alertas curtidas mencoes spaces marcar lidas', null],
    ['espacos', I.mic, 'Espaços', 'spaces audio ao vivo gravacoes', null],
    ['acessibilidade', I.access, 'Acessibilidade', 'texto grande animacoes contraste', null],
    ['aparencia', I.sun, 'Aparência', 'tema preto branco exibicao', function () { return isLight() ? 'Branco' : 'Preto'; }],
    ['idiomas', I.globe, 'Idiomas', 'idioma portugues regiao traducao', function () { return 'Português'; }],
    ['armazenamento', I.db, 'Armazenamento', 'dados cache midia apagar uso', null]
  ];
  function settingsList(u) {
    var head = u
      ? '<button type="button" class="d58-account" data-d58-go="#profile/' + esc(u.username) + '">' +
        '<img src="' + esc(u.avatar || './assets/default_avatar.svg') + '" alt="">' +
        '<span style="flex:1;min-width:0"><b>' + esc(u.name || u.username) +
        (isPremium(u) ? ' ' + verifiedSvg(17) : '') + '</b>' +
        '<span>@' + esc(u.username) + ' · ' + (isPremium(u) ? 'Premium' : 'Plano gratuito') + '</span></span>' +
        ico(I.chev, 20) + '</button>'
      : '<div class="d58-card"><h3>Você não está logado</h3><p>Entre para ver sua conta, ' +
        'segurança e assinatura. Aparência e acessibilidade funcionam sem login.</p></div>' +
        '<button type="button" class="d58-btn d58-btn-primary" data-d58-go="#home">Entrar</button>';
    return head +
      '<div class="d58-search">' + ico(I.search, 20) +
      '<input type="search" placeholder="Buscar configuração" aria-label="Buscar configuração" data-d58-search></div>' +
      '<div data-d58-list>' + SETTINGS.map(function (s) {
        var sub = s[4] ? s[4](u) : '';
        return '<div data-d58-item data-keys="' + esc(norm(s[2] + ' ' + s[3])) + '">' +
          row(s[1], s[2], sub, 'data-d58-sub="' + s[0] + '"') + '</div>';
      }).join('') + '</div>' +
      '<p class="d58-empty" data-d58-noresult hidden>Nenhuma configuração com esse nome.</p>' +
      section('Criador') +
      row(I.chart, 'Estúdio do Criador', 'programas recompensas análises', 'data-d58-go="#para-criadores"') +
      row(I.wallet, 'Carteira', 'saldo em R$ e extratos', 'data-d58-go="#carteira"') +
      row(I.shield, 'Verificação', 'selo azul, dourado e cinza', 'data-d58-go="#settings/verification"') +
      note('Tudo nesta página é página de verdade: cada item abre sua tela, sem modal de opções por cima.');
  }

  /* ---------- subpaginas ---------- */
  function subConta(u) {
    if (!u) return note('Entre para ver e editar sua conta.') +
      '<button type="button" class="d58-btn d58-btn-primary" data-d58-go="#home">Entrar</button>';
    return '<div class="d58-account" style="cursor:default"><img src="' + esc(u.avatar || './assets/default_avatar.svg') + '" alt="">' +
      '<span><b>' + esc(u.name || u.username) + (isPremium(u) ? ' ' + verifiedSvg(17) : '') + '</b>' +
      '<span>@' + esc(u.username) + (u.email ? ' · ' + esc(u.email) : '') + '</span></span></div>' +
      '<div class="d58-field"><label for="d58-name">Nome</label>' +
      '<input id="d58-name" value="' + esc(u.name || '') + '" maxlength="50" autocomplete="name"></div>' +
      '<div class="d58-field"><label for="d58-bio">Bio</label>' +
      '<textarea id="d58-bio" rows="3" maxlength="160">' + esc(u.bio || '') + '</textarea></div>' +
      '<button type="button" class="d58-btn d58-btn-primary" data-d58-action="save-profile">Salvar perfil</button>' +
      '<div class="d58-field"><label for="d58-handle">@usuário</label>' +
      '<input id="d58-handle" value="' + esc(u.username) + '" maxlength="30" autocomplete="off"></div>' +
      '<button type="button" class="d58-btn d58-btn-ghost" data-d58-action="save-handle">Trocar @</button>' +
      toastEl() + section('Sessão') +
      row(I.user, 'Ver meu perfil', '@' + u.username, 'data-d58-go="#profile/' + esc(u.username) + '"') +
      '<button type="button" class="d58-row d58-danger" data-d58-action="logout">' + ico(I.back) +
      '<span class="d58-row-main"><span class="d58-row-label">Sair da conta</span>' +
      '<span class="d58-row-sub" style="display:block">Neste aparelho</span></span></button>' +
      section('Zona séria') +
      note('Excluir a conta ainda não tem botão automático no servidor. Você pode pedir a exclusão ' +
        'dos seus dados: o pedido fica protocolado e a equipe confirma com você antes de apagar qualquer coisa.') +
      '<button type="button" class="d58-btn d58-btn-danger" data-d58-action="delete-request">Pedir exclusão dos meus dados</button>';
  }
  function passwordBlock() {
    return '<div class="d58-field"><label for="d58-pw-cur">Senha atual</label>' +
      '<input id="d58-pw-cur" type="password" autocomplete="current-password"></div>' +
      '<div class="d58-field"><label for="d58-pw-new">Nova senha</label>' +
      '<input id="d58-pw-new" type="password" autocomplete="new-password"></div>' +
      '<button type="button" class="d58-btn d58-btn-primary" data-d58-action="change-password">Alterar senha</button>';
  }
  function subSeguranca(u) {
    if (!u) return note('Entre para cuidar da segurança da sua conta.');
    return section('Senha') + passwordBlock() + toastEl() +
      section('Sessões') +
      note('Encerrar as outras sessões derruba o login nos outros aparelhos. Este aparelho continua logado.') +
      '<button type="button" class="d58-btn d58-btn-ghost" data-d58-action="logout-all">Encerrar outras sessões</button>' +
      section('Proteção') +
      note('<b>Verificação em duas etapas</b> ainda não existe na Scorp — sem interruptor de mentira aqui. ' +
        'Quando existir, ela aparece nesta página.') +
      note('Nunca passe sua senha ou código Premium para ninguém. A Scorp não pede senha por mensagem.');
  }
  function subPrivacidade(u) {
    return section('Quem vê você') +
      row(I.users, 'Amigos próximos', 'Lista de quem vê seus posts exclusivos', 'data-d58-go="#close-friends"') +
      row(I.eye, 'Posts exclusivos para assinantes', 'Recurso Premium, filtrado no servidor', 'data-d58-sub="assinatura"') +
      note('<b>Conta privada</b> completa (aprovar seguidor um a um) ainda não existe no servidor. ' +
        'Hoje a privacidade real é: Amigos próximos, comunidade/lista privada e exclusivo de assinantes, ' +
        'todos filtrados no servidor.') +
      section('Seus dados') +
      (u ? '<button type="button" class="d58-btn d58-btn-ghost" data-d58-action="export-data">' +
        ico(I.download, 20) + ' Baixar cópia dos meus dados</button>' : note('Entre para baixar seus dados.')) +
      switchRow(I.chart, 'Permitir métricas de uso', 'Contagem anônima para melhorar o app, neste aparelho', 'consentMetrics', false) +
      switchRow(I.bell, 'Avisos sobre novidades', 'Só dentro do app; e-mail de marketing não existe', 'consentNews', false) +
      toastEl() +
      note('Bloquear e silenciar continuam no perfil de cada pessoa (três pontinhos). ' +
        'Lista central de bloqueados ainda não existe — quando existir, mora aqui.');
  }
  function subAssinatura(u) {
    var prem = isPremium(u);
    return hero('premium', 'Ilustração original Scorp do Premium') +
      '<h2 class="d58-h">' + (prem ? 'Premium ativo' : 'Plano gratuito') + '</h2>' +
      '<p class="d58-lead">' + (prem
        ? 'Selo azul, monetização e exclusivo de assinantes liberados nesta conta' +
          (u.premiumExpiresAt ? ' até ' + esc(new Date(u.premiumExpiresAt).toLocaleDateString('pt-BR')) + '.' : '.')
        : 'O Premium não se compra com dinheiro: é código de acesso de 1 mês ou fila gratuita de 30 dias. ' +
          'Nenhuma cobrança real acontece aqui.') + '</p>' +
      '<button type="button" class="d58-btn d58-btn-primary" data-d58-go="#premium">' +
      (prem ? 'Ver benefícios do Premium' : 'Atualizar para Premium') + '</button>' +
      row(I.wallet, 'Carteira', 'Saldo em R$, extratos e saque solicitado', 'data-d58-go="#carteira"') +
      row(I.chart, 'Estúdio do Criador', 'Programas, recompensas e análises', 'data-d58-go="#para-criadores"');
  }
  function subTimeline() {
    return section('Feed') +
      switchRow(I.eye, 'Ocultar contadores no feed', 'Some os números de curtir/comentar no feed; abrir o post mostra tudo', 'hideCounts', false) +
      switchRow(I.feed, 'Feed compacto', 'Posts com menos respiro vertical', 'compactFeed', false) +
      note('Esses dois valem neste aparelho e mudam o feed na hora.') +
      section('Atalhos') +
      row(I.feed, 'Abrir a Timeline', 'Seu feed principal', 'data-d58-go="#home"') +
      row(I.play, 'Vídeos curtos', 'Só vídeos curtos, como a Scorp é', 'data-d58-go="#shorts"') +
      row(I.users, 'Amigos', 'Posts dos seus amigos próximos', 'data-d58-go="#amigos"') +
      note('Escolher feed continua tocando no logo da Scorp no topo da Timeline.');
  }
  function subExplorar() {
    var interests = ['Tecnologia', 'Futebol', 'Música', 'Games', 'Cinema', 'Humor', 'Notícias', 'Arte'];
    var chosen = pref('interests', []);
    return section('Interesses') +
      note('Toque para marcar. Fica guardado neste aparelho e ajuda a montar seu Explorar; ' +
        'o servidor ainda não usa isso para ranquear — sem fingir que usa.') +
      '<div style="padding:4px 16px;display:flex;flex-wrap:wrap;gap:8px">' + interests.map(function (t) {
        var on = chosen.indexOf(t) >= 0;
        return '<button type="button" data-d58-interest="' + esc(t) + '" aria-pressed="' + on + '" ' +
          'style="border:none;border-radius:999px;padding:11px 18px;font-size:15px;font-weight:700;cursor:pointer;' +
          (on ? 'background:var(--d58-primary);color:var(--d58-on-primary)'
              : 'background:var(--d58-chip);color:var(--d58-text)') + '">' + esc(t) + '</button>';
      }).join('') + '</div>' +
      section('Atalhos') +
      row(I.compass, 'Abrir Explorar', 'Assuntos e pessoas para descobrir', 'data-d58-go="#explore"') +
      row(I.search, 'Buscar pessoas', 'Pelo nome ou @', 'data-d58-go="#explore"');
  }
  function subNotificacoes(u) {
    return section('Neste aparelho') +
      switchRow(I.bell, 'Avisos dentro do app', 'Sino e contadores na Timeline', 'notifInApp', true) +
      switchRow(I.mic, 'Avisos de Espaços', 'Quando um Space que você segue começar', 'notifSpaces', true) +
      note('Notificação push fora do app ainda não existe — nada de interruptor que não faz nada. ' +
        'As preferências acima ficam guardadas para quando ela existir e valem para os avisos internos.') +
      section('Caixa de entrada') +
      row(I.bell, 'Abrir notificações', 'Curtidas, respostas, seguidores e Spaces', 'data-d58-go="#notifications"') +
      (u ? '<button type="button" class="d58-btn d58-btn-ghost" data-d58-action="read-all">Marcar todas como lidas</button>' : '') +
      toastEl();
  }
  function subEspacos() {
    return section('Espaços') +
      row(I.mic, 'Ver Espaços ao vivo', 'Áudio ao vivo com a comunidade', 'data-d58-go="#spaces"') +
      switchRow(I.bell, 'Avisar quando um Space começar', 'Aviso dentro do app', 'notifSpaces', true) +
      note('Gravação de Space só existe quando quem hospeda grava; as gravações aparecem no próprio Space. ' +
        'Reunião dentro da conversa é chamada na DM, nunca Space.');
  }
  function subAcessibilidade() {
    return section('Texto e movimento') +
      segRow('Tamanho do texto', 'Vale nestas páginas e onde o app usa a mesma preferência', 'fontScale',
        [['pequeno', 'Pequeno'], ['padrao', 'Padrão'], ['grande', 'Grande']], 'padrao') +
      switchRow(I.eye, 'Reduzir animações', 'Menos movimento em todo o site, neste aparelho', 'reduceMotion', false) +
      switchRow(I.sun, 'Alto contraste nestas páginas', 'Texto secundário mais forte aqui', 'highContrast', false) +
      note('Legenda automática em vídeo curto ainda não existe. Vídeo com legenda de quem postou ' +
        'continua aparecendo normalmente.');
  }
  function subAparencia() {
    var light = isLight();
    return section('Tema') +
      '<div class="d58-seg" role="group" aria-label="Tema">' +
      '<button type="button" data-d58-theme="dark" aria-pressed="' + !light + '">Preto</button>' +
      '<button type="button" data-d58-theme="light" aria-pressed="' + light + '">Branco</button></div>' +
      note('Só Preto e Branco, como você pediu. A troca vale na hora e fica guardada neste aparelho.') +
      section('Personalização') +
      note('Cor de destaque muda só #/@/links e coração colorido é Premium — isso continua em ' +
        'Personalizar dentro das Configurações do app. Aqui não entra azul fora do selo Premium.');
  }
  function subIdiomas() {
    return section('Idioma do app') +
      row(I.globe, 'Português (Brasil)', 'Idioma atual de toda a Scorp', 'disabled') +
      note('Outros idiomas ainda não existem — a Scorp nasceu em português e a tradução vem depois, ' +
        'sem menu de mentira.') +
      segRow('Região para tendências', 'Guardado neste aparelho', 'region',
        [['br', 'Brasil'], ['mundo', 'Mundo']], 'br');
  }
  function subArmazenamento() {
    return section('Uso neste aparelho') +
      '<p class="d58-note" data-d58-storage>Medindo…</p>' +
      segRow('Manter mídia baixada', 'Depois do prazo, a limpeza apaga mídia guardada neste aparelho', 'mediaKeep',
        [['7', '7 dias'], ['30', '30 dias'], ['sempre', 'Sempre']], '30') +
      switchRow(I.db, 'Economia de dados', 'Ilustrações animadas não carregam sozinhas; só o poster', 'dataSaver', false) +
      section('Limpeza') +
      '<button type="button" class="d58-btn d58-btn-ghost" data-d58-action="clear-media">Apagar mídia guardada</button>' +
      '<button type="button" class="d58-btn d58-btn-danger" data-d58-action="reset-prefs">Redefinir preferências deste aparelho</button>' +
      toastEl() +
      note('Apagar mídia guardada não apaga posts, mensagens nem sua conta: só arquivos temporários deste aparelho.');
  }

  /* ---------- Chat (subpagina) ---------- */
  function subChat(u) {
    return section('Conversas') +
      row(I.chat, 'Solicitações de mensagem', 'Quem não te segue cai em Solicitações', 'data-d58-go="#messages"') +
      row(I.users, 'Amigos próximos', 'Quem pode te mandar mensagem direto', 'data-d58-go="#close-friends"') +
      segRow('Quem pode iniciar conversa', 'Preferência neste aparelho; o servidor ainda não filtra por ela', 'dmWho',
        [['todos', 'Todos'], ['seguindo', 'Quem sigo'], ['amigos', 'Amigos']], 'todos') +
      section('Notificações e chamadas') +
      switchRow(I.bell, 'Avisos de mensagem nova', 'Dentro do app', 'chatNotif', true) +
      switchRow(I.phone, 'Chamadas na conversa', 'Reunião é chamada dentro da DM', 'chatCalls', true) +
      note('Chamada com câmera/microfone depende do aparelho e da permissão do navegador; ' +
        'se ele negar, a conversa avisa na hora — nada de chamada fingida.') +
      section('Privacidade e gestos') +
      switchRow(I.eye, 'Mostrar que estou ativo', 'Status de atividade em Mensagens', 'chatActive', true) +
      switchRow(I.heart, 'Dois toques para curtir', 'Só em vídeo curto e imagem em tela cheia', 'doubleTapLike', true) +
      note('Deslizar na DM fica desligado, como você mandou: nada de gesto escondido abrindo menu.') +
      section('Senha') +
      (u ? passwordBlock() : note('Entre para alterar sua senha.')) +
      section('Uso de dados') +
      switchRow(I.db, 'Economia de dados', 'Mídia pesada só quando você tocar', 'dataSaver', false) +
      segRow('Qualidade de vídeo', 'Preferência neste aparelho', 'videoQuality',
        [['auto', 'Automática'], ['baixa', 'Baixa'], ['alta', 'Alta']], 'auto') +
      section('Armazenamento do chat') +
      segRow('Manter mídia das conversas', 'Prazo da mídia guardada neste aparelho', 'mediaKeep',
        [['7', '7 dias'], ['30', '30 dias'], ['sempre', 'Sempre']], '30') +
      switchRow(I.download, 'Baixar fotos automaticamente', 'Neste aparelho', 'dlPhotos', true) +
      switchRow(I.play, 'Baixar vídeos automaticamente', 'Neste aparelho', 'dlVideos', false) +
      switchRow(I.book, 'Baixar documentos automaticamente', 'Neste aparelho', 'dlDocs', false) +
      switchRow(I.mic, 'Baixar áudios de voz automaticamente', 'Neste aparelho', 'dlVoice', true) +
      '<p class="d58-note" data-d58-storage>Medindo uso…</p>' +
      '<button type="button" class="d58-btn d58-btn-ghost" data-d58-action="clear-media">Apagar mídia guardada</button>' +
      '<button type="button" class="d58-btn d58-btn-danger" data-d58-action="reset-prefs">Apagar e redefinir preferências</button>' +
      section('Histórico e integrações') +
      row(I.chat, 'Abrir Bate-papo', 'DMs, grupos e canais vivem aqui, nada no feed', 'data-d58-go="#messages"') +
      row(I.key, 'Oscix nas conversas', 'Mencione @oscix para a IA responder com fonte', 'data-d58-go="#oscix"') +
      note('Exportar histórico de conversa ainda não existe. Seus dados gerais saem em Privacidade, ' +
        'em “Baixar cópia dos meus dados”.') +
      section('Solução de problemas') +
      '<p class="d58-note" data-d58-health>Verificando o servidor…</p>' +
      '<button type="button" class="d58-btn d58-btn-ghost" data-d58-action="reload">Recarregar o app</button>' +
      toastEl();
  }

  /* ---------- Premium ---------- */
  function pagePremium(u) {
    var prem = isPremium(u);
    return hero('premium', 'Ilustração original Scorp do Premium') +
      '<h2 class="d58-h">Scorp Premium ' + verifiedSvg(24) + '</h2>' +
       '<p class="d58-lead">Selo azul, monetização e exclusivo de assinantes. Código de 1 mês ou fila gratuita — sem cartão.</p>' +
      (prem ? '<div class="d58-card"><h3>Premium ativo nesta conta</h3><p>Selo, monetização e ' +
        'exclusivo de assinantes liberados' +
        (u.premiumExpiresAt ? ' até ' + esc(new Date(u.premiumExpiresAt).toLocaleDateString('pt-BR')) : '') + '.</p></div>'
        : '<button type="button" class="d58-btn d58-btn-primary" data-d58-scroll="ativar">Atualizar</button>') +
      section('Benefícios') +
      row(I.check, 'Publicar e monetizar', 'R$ 0,54 por publicação aprovada, na Carteira', 'data-d58-go="#programa-criadores"') +
      row(I.users, 'Exclusivo para assinantes', 'Posts só para quem assina você, filtrado no servidor', 'data-d58-go="#para-criadores"') +
      row(I.chart, 'Análises avançadas', 'Números post a post no Estúdio do Criador', 'data-d58-go="#analytics"') +
      row(I.gem, 'Selo azul', 'Um modelo só de selo, ao lado do nome, em todo lugar', 'disabled') +
      '<div id="d58-ativar"></div>' + section('Ativar') +
      (u && !prem
        ? '<div class="d58-field"><label for="d58-code">Código de acesso</label>' +
          '<input id="d58-code" autocomplete="off" inputmode="numeric" placeholder="Digite seu código"></div>' +
          '<button type="button" class="d58-btn d58-btn-primary" data-d58-action="redeem">Ativar com código</button>' +
          '<button type="button" class="d58-btn d58-btn-ghost" data-d58-action="waitlist">Entrar na fila gratuita</button>'
        : u ? '' : '<button type="button" class="d58-btn d58-btn-primary" data-d58-go="#home">Entrar para ativar</button>') +
      toastEl() + note('Código de uso único, validado no servidor.');
  }

  /* ---------- Estudio do Criador + Analises ---------- */
  function walletBalance(u) {
    try {
      var d = JSON.parse(localStorage.getItem('scorp_monet_v1_' + (u && u.id || 'anon')) || 'null');
      if (!d) return null;
      var sum = function (a) { return (a || []).reduce(function (x, y) { return x + Number(y.amountUsd || y.amountBrl || 0); }, 0); };
      return { balance: sum(d.ledger) - sum(d.withdrawals), approved: (d.ledger || []).length };
    } catch (e) { return null; }
  }
  function brl(n) { return 'R$ ' + Number(n || 0).toFixed(2).replace('.', ','); }
  function pageEstudio(u) {
    var w = walletBalance(u);
    return hero('criador', 'Ilustração original Scorp do Estúdio do Criador') +
      '<h2 class="d58-h">Estúdio do Criador</h2>' +
       '<p class="d58-lead">Recompensas, carteira e análises dos seus posts.</p>' +
      '<div class="d58-stats">' +
      '<div class="d58-stat"><b data-d58-stat="posts">–</b><span>Posts</span></div>' +
      '<div class="d58-stat"><b data-d58-stat="likes">–</b><span>Curtidas</span></div>' +
      '<div class="d58-stat"><b>' + (w ? brl(w.balance) : 'R$ 0,00') + '</b><span>Carteira</span></div></div>' +
      section('Programas e recompensas') +
      row(I.gem, 'Programa de Criadores', 'R$ 0,54 por publicação aprovada · só Premium', 'data-d58-go="#programa-criadores"') +
      row(I.wallet, 'Carteira', (w ? w.approved + ' publicação(ões) aprovada(s) · ' : '') + 'saldo, extratos e saque solicitado', 'data-d58-go="#carteira"') +
      row(I.heart, 'Gorjetas', 'Recebidas e enviadas, registradas no servidor', 'data-d58-action="tips"') +
      section('Assinaturas') +
      row(I.users, 'Exclusivo para assinantes', isPremium(u) ? 'Liberado: poste só para assinantes' : 'Recurso Premium', 'data-d58-go="#premium"') +
      note('Sem cobrança real ainda — nada de Pix fingido.') +
      section('Ferramentas') +
      row(I.book, 'Artigos', 'Textos longos com capa', 'data-d58-go="#articles"') +
      row(I.play, 'Vídeos curtos', 'Seu formato principal na Scorp', 'data-d58-go="#shorts"') +
      row(I.mic, 'Espaços ao vivo', 'Áudio ao vivo com a comunidade', 'data-d58-go="#spaces"') +
      row(I.users, 'Afiliados', 'Conta vinculada ao lado do seu selo, só com consentimento', 'data-d58-go="#affiliates"') +
      section('Análises') +
      row(I.chart, 'Análises avançadas', 'Números post a post, sem inventar visualização', 'data-d58-go="#analytics"') +
      section('Apoio') +
      row(I.help, 'Ajuda e suporte', 'Dúvidas, conta e segurança', 'data-d58-go="#ajuda"') +
      toastEl();
  }
  function pageAnalises(u) {
    return hero('analises', 'Ilustração original Scorp de análises') +
      '<h2 class="d58-h">Análises</h2>' +
      '<p class="d58-lead">Seus números reais do servidor. Sem visualização inventada: ' +
      'o que não é medido, não aparece como número.</p>' +
      '<div class="d58-stats">' +
      '<div class="d58-stat"><b data-d58-stat="posts">–</b><span>Posts</span></div>' +
      '<div class="d58-stat"><b data-d58-stat="likes">–</b><span>Curtidas</span></div>' +
      '<div class="d58-stat"><b data-d58-stat="comments">–</b><span>Comentários</span></div>' +
      '<div class="d58-stat"><b data-d58-stat="reposts">–</b><span>Reposts</span></div>' +
      '<div class="d58-stat"><b data-d58-stat="followers">–</b><span>Seguidores</span></div>' +
      '<div class="d58-stat"><b data-d58-stat="following">–</b><span>Seguindo</span></div></div>' +
      '<div data-d58-posts><p class="d58-empty">Carregando seus posts…</p></div>' +
      '<button type="button" class="d58-btn d58-btn-ghost" data-d58-go="#para-criadores">Voltar ao Estúdio</button>';
  }
  function fillStats(page, u) {
    if (!u) return;
    api('/api/state').then(function (st) {
      var mine = (st.posts || []).filter(function (p) { return p.authorId === u.id; });
      var sum = function (keys) { return mine.reduce(function (a, p) {
        for (var i = 0; i < keys.length; i++) if (typeof p[keys[i]] === 'number') return a + p[keys[i]];
        if (Array.isArray(p[keys[0] + 'Ids'])) return a + p[keys[0] + 'Ids'].length;
        return a; }, 0); };
      var set = function (k, v) { page.querySelectorAll('[data-d58-stat="' + k + '"]')
        .forEach(function (el) { el.textContent = v; }); };
      set('posts', mine.length);
      set('likes', sum(['likesCount', 'likeCount', 'likes']));
      set('comments', sum(['commentsCount', 'commentCount', 'repliesCount']));
      set('reposts', sum(['repostsCount', 'repostCount']));
      set('followers', u.followersCount || 0);
      set('following', u.followingCount || 0);
      var host = page.querySelector('[data-d58-posts]');
      if (host) host.innerHTML = mine.length
        ? section('Seus posts') + mine.slice(0, 20).map(function (p) {
            return '<div class="d58-card"><p style="color:var(--d58-text)">' +
              esc(String(p.content || p.text || '(mídia)').slice(0, 180)) + '</p></div>'; }).join('')
        : '<p class="d58-empty">Sem posts ainda. Publique algo e os números aparecem aqui.</p>';
    }).catch(function () {
      page.querySelectorAll('[data-d58-stat]').forEach(function (el) { el.textContent = '–'; });
      var host = page.querySelector('[data-d58-posts]');
      if (host) host.innerHTML = '<p class="d58-empty">Servidor não respondeu agora. Tente de novo em instantes.</p>';
    });
  }


  /* ---------- Busca avancada + Assuntos (padrao 01:37, real) -- */
  function pageBusca() {
    var f = function (id, label, ph) {
      return '<div class="d58-field"><label for="' + id + '">' + label +
        '</label><input id="' + id + '" placeholder="' + ph +
        '" autocomplete="off"></div>';
    };
    return section('Palavras') +
      f('d58-q-all', 'Todas estas palavras', 'ex.: futebol brasil') +
      f('d58-q-phrase', 'Esta frase exata', 'ex.: bom dia') +
      f('d58-q-any', 'Qualquer uma destas', 'ex.: gol OR vitória') +
      f('d58-q-none', 'Nenhuma destas', 'ex.: spoiler') +
      section('Pessoas') +
      f('d58-q-from', 'De', '@usuário') +
      '<button type="button" class="d58-btn d58-btn-primary" ' +
      'data-d58-action="adv-search">Buscar</button>' + toastEl();
  }
  function pageAssuntos() {
    return '<div data-d58-assuntos><p class="d58-empty">Carregando assuntos…</p></div>' +
      section('Explorar') +
      row(I.compass, 'Explorar', 'Principais, recentes, pessoas e mídia', 'data-d58-go="#explore"') +
      row(I.search, 'Busca avançada', 'Palavras, frase e pessoas', 'data-d58-go="#settings/busca"');
  }
  function fillAssuntos(page) {
    var host = page.querySelector('[data-d58-assuntos]');
    if (!host) return;
    api('/api/state?compact=1').then(function (d) {
      var posts = (d && d.state && d.state.posts) || (d && d.posts) || [];
      var count = {};
      posts.forEach(function (p) {
        var txt = String((p && (p.text || p.content)) || '');
        (txt.match(/#[\wÀ-ÿ]+/g) || []).forEach(function (t) {
          var k = t.slice(1).toLowerCase();
          count[k] = (count[k] || 0) + 1;
        });
      });
      var top = Object.keys(count).sort(function (a, b) {
        return count[b] - count[a];
      }).slice(0, 20);
      if (!top.length) {
        host.innerHTML = '<p class="d58-empty">Nenhum assunto em alta agora. ' +
          'Poste com #assunto e ele aparece aqui.</p>';
        return;
      }
      host.innerHTML = top.map(function (t, i) {
        return row(I.chart, '#' + t,
          'Assunto na Scorp · ' + count[t] +
          (count[t] === 1 ? ' post' : ' posts'),
          'data-d58-go="#explore/' + encodeURIComponent(t) + '"');
      }).join('');
    }).catch(function () {
      host.innerHTML = '<p class="d58-empty">Servidor não respondeu agora.</p>';
    });
  }

  /* ---------- roteador de pagina ---------- */
  var SUBS = {
    conta: ['Conta', subConta], seguranca: ['Segurança', subSeguranca],
    privacidade: ['Privacidade', subPrivacidade], assinatura: ['Assinatura', subAssinatura],
    timeline: ['Timeline', subTimeline], chat: ['Chat', subChat],
    explorar: ['Explorar', subExplorar], notificacoes: ['Notificações', subNotificacoes],
    espacos: ['Espaços', subEspacos], acessibilidade: ['Acessibilidade', subAcessibilidade],
    aparencia: ['Aparência', subAparencia], idiomas: ['Idiomas', subIdiomas],
    armazenamento: ['Armazenamento', subArmazenamento],
    busca: ['Busca avançada', pageBusca], assuntos: ['Assuntos do Momento', pageAssuntos]
  };
  var pageEl = null, currentKey = '', prevHash = '#home';
  function parseRoute() {
    var h = (location.hash || '').replace(/^#\/?/, '');
    if (h === 'settings' || h === 'configuracoes') return { key: 'settings', title: 'Configurações', sub: 'Sua conta e o app' };
    var m = /^settings\/([a-z-]+)/.exec(h);
    if (m && SUBS[m[1]]) return { key: 'settings/' + m[1], title: SUBS[m[1]][0], sub: 'Configurações', subSlug: m[1] };
    if (h === 'premium') return { key: 'premium', title: 'Premium', sub: 'Selo e monetização' };
    if (h === 'para-criadores' || h === 'criadores' || h === 'creators' || h === 'estudio')
      return { key: 'estudio', title: 'Estúdio do Criador', sub: 'Programas e recompensas' };
    if (h === 'analytics' || h === 'analises') return { key: 'analises', title: 'Análises', sub: 'Estúdio do Criador' };
    /* busca/assuntos moram em #settings/*: rota desconhecida o
       bundle reverte p/ #home e o overlay ficava orfao por cima */
    if (h === 'busca-avancada') { location.hash = '#settings/busca'; return null; }
    if (h === 'assuntos') { location.hash = '#settings/assuntos'; return null; }
    return null;
  }
  function bodyFor(route, u) {
    if (route.key === 'settings') return settingsList(u);
    if (route.subSlug) return SUBS[route.subSlug][1](u);
    if (route.key === 'premium') return pagePremium(u);
    if (route.key === 'estudio') return pageEstudio(u);
    if (route.key === 'analises') return pageAnalises(u);
    if (route.key === 'busca') return pageBusca();
    if (route.key === 'assuntos') return pageAssuntos();
    return '';
  }
  function render(route) {
    var u = snapUser();
    if (!pageEl) {
      pageEl = document.createElement('div');
      pageEl.className = 'd58-page'; pageEl.id = 'd58-page';
      pageEl.setAttribute('role', 'main');
      document.body.appendChild(pageEl);
    }
    document.documentElement.classList.add('d58-open');
    var bodyHtml;
    try { bodyHtml = bodyFor(route, u); }
    catch (e) { closePage(); location.hash = '#home'; return; }
    pageEl.innerHTML = '<div class="d58-wrap">' +
      '<header class="d58-head"><button type="button" class="d58-back" data-d58-back aria-label="Voltar">' +
      ico(I.back, 26) + '</button><div><div class="d58-title">' + esc(route.title) + '</div>' +
      (route.sub ? '<div class="d58-subtitle">' + esc(route.sub) + '</div>' : '') + '</div></header>' +
      bodyHtml + '</div>';
    pageEl.scrollTop = 0;
    currentKey = route.key;
    try { wire(route); }
    catch (e) { closePage(); location.hash = '#home'; return; }
    if (!pageEl.textContent.trim()) { closePage(); location.hash = '#home'; return; }
    if (route.key === 'estudio' || route.key === 'analises') fillStats(pageEl, u);
    if (route.subSlug === 'assuntos') fillAssuntos(pageEl);
    var st = pageEl.querySelector('[data-d58-storage]');
    if (st) storageEstimate(st);
    var health = pageEl.querySelector('[data-d58-health]');
    if (health) api('/api/health').then(function (d) {
      health.innerHTML = '<b>Servidor no ar</b> (versão ' + esc(d.version || '?') + '). ' +
        'Se uma conversa não carregar, recarregue o app; sua sessão fica guardada.';
    }).catch(function () { health.textContent = 'Servidor não respondeu agora. Suas conversas ficam guardadas na conta.'; });
    if (token()) api('/api/auth/me').then(function (d) {
      if (d && d.authenticated && d.user && currentKey === route.key) {
        var before = JSON.stringify(snapUser() || {});
        try {
          var snap = JSON.parse(localStorage.getItem('scorp_session_snapshot_v1') || '{}');
          snap.user = d.user; snap.currentUserId = d.user.id;
          localStorage.setItem('scorp_session_snapshot_v1', JSON.stringify(snap));
        } catch (e) {}
        if (JSON.stringify(d.user) !== before && route.key === 'settings') render(route);
      }
    }).catch(function () {});
  }
  function closePage() {
    if (pageEl) { pageEl.remove(); pageEl = null; }
    currentKey = '';
    document.documentElement.classList.remove('d58-open');
  }
  function sync() {
    var route = parseRoute();
    if (!route) { if (pageEl) closePage(); return; }
    if (currentKey !== route.key || !pageEl) render(route);
  }
  window.addEventListener('hashchange', function () {
    var h = location.hash || '#home';
    if (!parseRoute()) prevHash = h;
    sync();
  });
  window.addEventListener('popstate', sync);
  /* RAIZ tela preta: pagina fixa z750 ficava por cima quando a
     navegacao do app mudava sem hashchange (barra/menu). Clique
     fora da pagina em botao/link fecha o overlay na hora e a
     navegacao do app prossegue; hashchange reabre se for rota d58. */
  document.addEventListener('click', function (e) {
    if (!pageEl) return;
    if (e.target.closest && e.target.closest('#d58-page')) return;
    if (e.target.closest && e.target.closest('button,a,[role="button"],[role="tab"]'))
      closePage();
  }, true);

  /* ---------- interacoes ---------- */
  function wire(route) {
    var page = pageEl;
    page.querySelector('[data-d58-back]').addEventListener('click', function () {
      if (route.subSlug) { location.hash = '#settings'; }
      else if (route.key === 'analises') { location.hash = '#para-criadores'; }
      else { location.hash = (prevHash && !/^#(settings|premium|para-criadores|analytics)/.test(prevHash)) ? prevHash : '#home'; }
    });
    var search = page.querySelector('[data-d58-search]');
    if (search) search.addEventListener('input', function () {
      var q = norm(search.value.trim()), visible = 0;
      page.querySelectorAll('[data-d58-item]').forEach(function (item) {
        var show = !q || item.dataset.keys.indexOf(q) >= 0;
        item.style.display = show ? '' : 'none'; if (show) visible++;
      });
      var none = page.querySelector('[data-d58-noresult]');
      if (none) none.hidden = visible > 0;
    });
    /* video: lazy, poster primeiro, sem autoplay pesado */
    page.querySelectorAll('[data-d58-video]').forEach(function (video) {
      var btn = video.parentElement.querySelector('[data-d58-play]');
      var load = function () {
        if (!video.src) { video.src = video.dataset.d58Video; video.load(); }
      };
      var toggle = function () {
        load();
        if (video.paused) { video.play().catch(function () {}); btn.innerHTML = ico(I.pause, 20); }
        else { video.pause(); btn.innerHTML = ico(I.play, 20); }
      };
      btn.addEventListener('click', toggle);
      video.addEventListener('click', toggle);
      var saver = pref('dataSaver', false) || pref('reduceMotion', false) ||
        (navigator.connection && navigator.connection.saveData);
      if (!saver && 'IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (entries) {
          entries.forEach(function (en) {
            if (en.isIntersecting) { load(); video.play().catch(function () {});
              btn.innerHTML = ico(I.pause, 20); io.disconnect(); }
          });
        }, { threshold: 0.35 });
        io.observe(video);
      }
    });
    page.onclick = function (e) {
      var sub = e.target.closest('[data-d58-sub]');
      if (sub) {
        location.hash = '#settings/' + sub.dataset.d58Sub;
        return;
      }
      var go = e.target.closest('[data-d58-go]');
      if (go) { location.hash = go.dataset.d58Go; return; }
      var sw = e.target.closest('[data-d58-pref]');
      if (sw) {
        var on = sw.getAttribute('aria-checked') !== 'true';
        sw.setAttribute('aria-checked', String(on));
        setPref(sw.dataset.d58Pref, on);
        if (sw.dataset.d58Pref === 'highContrast') {
          page.style.setProperty('--d58-muted', on ? 'var(--d58-text)' : '');
        }
        return;
      }
      var seg = e.target.closest('[data-d58-seg]');
      if (seg) {
        setPref(seg.dataset.d58Seg, seg.dataset.val);
        seg.parentElement.querySelectorAll('button').forEach(function (b) {
          b.setAttribute('aria-pressed', String(b === seg)); });
        return;
      }
      var themeBtn = e.target.closest('[data-d58-theme]');
      if (themeBtn) {
        setTheme(themeBtn.dataset.d58Theme === 'light');
        themeBtn.parentElement.querySelectorAll('button').forEach(function (b) {
          b.setAttribute('aria-pressed', String(b === themeBtn)); });
        return;
      }
      var interest = e.target.closest('[data-d58-interest]');
      if (interest) {
        var list = pref('interests', []).slice();
        var t = interest.dataset.d58Interest, idx = list.indexOf(t);
        if (idx >= 0) list.splice(idx, 1); else list.push(t);
        setPref('interests', list);
        interest.setAttribute('aria-pressed', String(idx < 0));
        interest.style.background = idx < 0 ? 'var(--d58-primary)' : 'var(--d58-chip)';
        interest.style.color = idx < 0 ? 'var(--d58-on-primary)' : 'var(--d58-text)';
        return;
      }
      var scroll = e.target.closest('[data-d58-scroll]');
      if (scroll) {
        var target = page.querySelector('#d58-ativar');
        if (target) target.scrollIntoView({ behavior: pref('reduceMotion', false) ? 'auto' : 'smooth' });
        return;
      }
      var act = e.target.closest('[data-d58-action]');
      if (act) handleAction(act.dataset.d58Action, act, page);
    };
  }
  function handleAction(action, btn, page) {
    var u = snapUser();
    var busy = function (label) { btn.disabled = true; if (label) btn.dataset.old = btn.textContent, btn.textContent = label; };
    var done = function (msg) { btn.disabled = false;
      if (btn.dataset.old) btn.textContent = btn.dataset.old; if (msg) showToast(page, msg); };
    if (action === 'save-profile') {
      busy('Salvando…');
      api('/api/auth/profile', { method: 'PATCH', body: JSON.stringify({
        name: page.querySelector('#d58-name').value.trim(),
        bio: page.querySelector('#d58-bio').value.trim() }) })
        .then(function () { done('Perfil salvo no servidor.'); })
        .catch(function (err) { done(err.message); });
    } else if (action === 'save-handle') {
      busy('Trocando…');
      api('/api/auth/username', { method: 'PATCH', body: JSON.stringify({
        username: page.querySelector('#d58-handle').value.trim().replace(/^@/, '') }) })
        .then(function () { done('@ atualizado no servidor.'); })
        .catch(function (err) { done(err.message); });
    } else if (action === 'change-password') {
      var cur = page.querySelector('#d58-pw-cur').value;
      var nw = page.querySelector('#d58-pw-new').value;
      if (nw.length < 6) { showToast(page, 'A nova senha precisa de pelo menos 6 caracteres.'); return; }
      if (nw === cur) { showToast(page, 'A nova senha precisa ser diferente da atual.'); return; }
      busy('Alterando…');
      api('/api/auth/change-password', { method: 'POST',
        body: JSON.stringify({ currentPassword: cur, newPassword: nw }) })
        .then(function () {
          page.querySelector('#d58-pw-cur').value = '';
          page.querySelector('#d58-pw-new').value = '';
          done('Senha alterada no servidor.');
        }).catch(function (err) { done(err.message || 'Senha atual incorreta.'); });
    } else if (action === 'logout-all') {
      confirmSheet('Encerrar outras sessões?',
        'Os outros aparelhos vão pedir login de novo. Este aparelho continua logado.',
        'Encerrar outras sessões', function () {
          api('/api/auth/logout-all', { method: 'POST', body: '{}' })
            .then(function () { showToast(page, 'Outras sessões encerradas.'); })
            .catch(function (err) { showToast(page, err.message); });
        });
    } else if (action === 'logout') {
      confirmSheet('Sair da conta?', 'Você sai neste aparelho. Sua conta e seus posts continuam na Scorp.',
        'Sair', function () {
          api('/api/auth/logout', { method: 'POST', body: '{}' }).catch(function () {}).then(function () {
            try {
              localStorage.removeItem('scorp_auth_token_v1');
              localStorage.removeItem('scorp_session_snapshot_v1');
              sessionStorage.removeItem('scorp_session_snapshot_v1');
            } catch (e) {}
            location.hash = '#home'; location.reload();
          });
        });
    } else if (action === 'delete-request') {
      confirmSheet('Pedir exclusão dos dados?',
        'O pedido fica protocolado e nada é apagado sem a equipe confirmar com você.',
        'Enviar pedido', function () {
          api('/api/lgpd/requests', { method: 'POST', body: JSON.stringify({
            rightType: 'exclusao', details: 'Pedido de exclusão feito em Configurações > Conta.' }) })
            .then(function (d) { showToast(page, 'Pedido protocolado' +
              (d.request && d.request.protocol ? ': ' + d.request.protocol : '') + '.'); })
            .catch(function (err) { showToast(page, err.message); });
        });
    } else if (action === 'export-data') {
      busy('Preparando…');
      fetch(API + '/api/lgpd/export', { headers: token() ? { Authorization: 'Bearer ' + token() } : {} })
        .then(function (r) { if (!r.ok) throw new Error('Não deu para exportar agora.'); return r.blob(); })
        .then(function (blob) {
          var a = document.createElement('a');
          a.href = URL.createObjectURL(blob); a.download = 'scorp-meus-dados.json';
          document.body.appendChild(a); a.click(); a.remove();
          setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
          done('Cópia dos seus dados baixada.');
        }).catch(function (err) { done(err.message); });
    } else if (action === 'read-all') {
      busy('Marcando…');
      api('/api/notifications/read-all', { method: 'POST', body: '{}' })
        .then(function () { done('Todas as notificações marcadas como lidas.'); })
        .catch(function (err) { done(err.message); });
    } else if (action === 'clear-media') {
      confirmSheet('Apagar mídia guardada?',
        'Apaga só arquivos temporários deste aparelho. Posts, mensagens e conta ficam intactos.',
        'Apagar mídia', function () {
          clearLocalMedia().then(function () {
            showToast(page, 'Mídia guardada apagada neste aparelho.');
            var st = page.querySelector('[data-d58-storage]');
            if (st) storageEstimate(st);
          });
        });
    } else if (action === 'reset-prefs') {
      confirmSheet('Redefinir preferências?',
        'Tema, economia de dados, interesses e preferências de chat voltam ao padrão neste aparelho.',
        'Redefinir', function () {
          prefs = {};
          try { localStorage.removeItem(PREF_KEY); } catch (e) {}
          applyPrefs(); render(parseRoute());
          showToast(pageEl, 'Preferências redefinidas neste aparelho.');
        });
    } else if (action === 'redeem') {
      var code = page.querySelector('#d58-code').value.trim();
      if (!code) { showToast(page, 'Digite o código de acesso.'); return; }
      busy('Ativando…');
      api('/api/premium/redeem', { method: 'POST', body: JSON.stringify({ code: code }) })
        .then(function () { done('Premium ativado por 1 mês. Recarregando…');
          setTimeout(function () { location.reload(); }, 900); })
        .catch(function (err) { done(err.message || 'Código inválido ou já usado.'); });
    } else if (action === 'waitlist') {
      busy('Entrando…');
      api('/api/premium/waitlist', { method: 'POST', body: JSON.stringify({ join: true }) })
        .then(function (d) { done(d && d.position
          ? 'Você entrou na fila gratuita. Posição ' + d.position + '.'
          : 'Você entrou na fila gratuita de 30 dias.'); })
        .catch(function (err) { done(err.message); });
    } else if (action === 'tips') {
      busy('Consultando…');
      api('/api/tips').then(function (d) {
        done('Gorjetas recebidas: ' + brl(d.receivedBrl) + ' · enviadas: ' + brl(d.sentBrl) +
          '. Ambiente de teste: nenhum dinheiro real se move.');
      }).catch(function (err) { done(err.message); });
    } else if (action === 'adv-search') {
      var val = function (id) {
        var el = page.querySelector('#' + id);
        return el ? el.value.trim() : '';
      };
      var parts = [];
      if (val('d58-q-all')) parts.push(val('d58-q-all'));
      if (val('d58-q-phrase')) parts.push('"' + val('d58-q-phrase') + '"');
      if (val('d58-q-any'))
        parts.push(val('d58-q-any').split(/\s+/).join(' OR '));
      if (val('d58-q-none'))
        val('d58-q-none').split(/\s+/).forEach(function (w) {
          if (w) parts.push('-' + w);
        });
      if (val('d58-q-from'))
        parts.push('from:' + val('d58-q-from').replace(/^@/, ''));
      if (!parts.length) { showToast(page, 'Preencha pelo menos um campo.'); return; }
      location.hash = '#explore/' + encodeURIComponent(parts.join(' '));
    } else if (action === 'reload') {
      location.reload();
    }
  }

  /* ---------- web extras: fullscreen, selo, teclado, inserir ---------- */
  var webCss = document.createElement('style'); webCss.id = 'd58-web-extras';
  webCss.textContent =
    '.d58-fs-btn{position:absolute;top:14px;right:64px;z-index:30;width:42px;height:42px;border:none;border-radius:50%;' +
    'background:rgba(0,0,0,.55);color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer}' +
    '.scorp-shorts-overlay video,.x-lightbox video{object-fit:contain!important}' +
    '.scorp-short-comments-sheet,.x-reply-sheet{background:var(--d58-surface)!important;color:var(--d58-text)!important}' +
    '.sp-chat-page,.ls-chat-list{background:var(--d58-bg)!important;color:var(--d58-text)!important}' +
    '.d58-sheet-back{position:fixed;inset:0;z-index:2147482100;background:rgba(0,0,0,.42);display:flex;align-items:flex-end;justify-content:center}' +
    '.d58-sheet{background:var(--d58-surface);color:var(--d58-text);width:100%;max-width:560px;max-height:88dvh;overflow:auto;' +
    'border-radius:24px 24px 0 0;padding:22px 20px calc(20px + env(safe-area-inset-bottom,0px));box-sizing:border-box}' +
    '@media(min-width:768px){.d58-sheet-back{align-items:center;padding:24px}.d58-sheet{border-radius:24px}}' +
    '.d58-sheet h3{margin:0 0 8px;font-size:20px}.d58-sheet p{color:var(--d58-muted);line-height:1.55}' +
    '.d58-sheet code{display:block;white-space:pre-wrap;word-break:break-all;background:var(--d58-bg);border-radius:14px;padding:14px;font-size:12px;margin:12px 0}';
  document.head.appendChild(webCss);
  function ownSheet(html) {
    document.querySelectorAll('.d58-sheet-back').forEach(function (e) { e.remove(); });
    var back = document.createElement('div'); back.className = 'd58-sheet-back';
    back.innerHTML = '<div class="d58-sheet" role="dialog" aria-modal="true">' + html + '</div>';
    back.addEventListener('click', function (e) { if (e.target === back) back.remove(); });
    document.body.appendChild(back);
    var f = back.querySelector('button'); if (f) f.focus({ preventScroll: true });
    return back;
  }
  var fsBtn = document.createElement('button'); fsBtn.type = 'button'; fsBtn.className = 'd58-fs-btn';
  fsBtn.setAttribute('aria-label', 'Tela cheia'); fsBtn.title = 'Tela cheia';
  fsBtn.style.cssText = 'position:fixed;top:14px;right:64px;z-index:2147482001;display:none';
  fsBtn.innerHTML = ico('<path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"/>', 20);
  fsBtn.addEventListener('click', function () {
    var ov = document.querySelector('.scorp-shorts-overlay,.x-lightbox');
    var v = ov && ov.querySelector('video');
    if (document.fullscreenElement) { document.exitFullscreen().catch(function () {}); return; }
    if (ov && ov.requestFullscreen) ov.requestFullscreen().catch(function () {
      if (v && v.webkitEnterFullscreen) v.webkitEnterFullscreen(); });
    else if (v && v.webkitEnterFullscreen) v.webkitEnterFullscreen();
  });
  document.body.appendChild(fsBtn);
  setInterval(function () {
    var ov = document.querySelector('.scorp-shorts-overlay,.x-lightbox');
    fsBtn.style.display = (ov && ov.querySelector('video')) ? 'flex' : 'none';
  }, 800);
  var lastCard = null;
  document.addEventListener('click', function (e) {
    var card = e.target.closest && e.target.closest('article.x-post-card');
    if (card) lastCard = card;
    var badge = e.target.closest && e.target.closest('.x-verified-icon,[data-verified]');
    if (badge && !badge.closest('button,a') && badge.closest('.x-profile-header,.x-profile-info,[class*="profile"]')) {
      var kind = badge.getAttribute('data-verified') || '';
      var txt = kind === 'gold' ? 'Selo dourado: time ou empresa oficial da Scorp.'
        : kind === 'gray' ? 'Selo cinza: conta oficial verificada.'
        : kind === 'purple' ? 'Selo roxo: humano real, concessão manual.'
        : 'Selo azul: assinante Premium.';
      var back = ownSheet('<h3>Verificação</h3><p>' + txt + '</p>' +
        '<button type="button" class="d58-btn d58-btn-primary" data-d58-badge-go>Ver verificação</button>' +
        '<button type="button" class="d58-btn d58-btn-ghost" data-d58-badge-close>Fechar</button>');
      back.querySelector('[data-d58-badge-go]').addEventListener('click', function () {
        back.remove(); location.hash = '#settings/verification'; });
      back.querySelector('[data-d58-badge-close]').addEventListener('click', function () { back.remove(); });
      e.stopPropagation(); return;
    }
  }, true);
  document.addEventListener('keydown', function (e) {
    var t = e.target, typing = t && (/INPUT|TEXTAREA|SELECT/.test(t.tagName) || t.isContentEditable);
    if (e.key === 'Escape') {
      document.querySelectorAll('.d58-sheet-back').forEach(function (el) { el.remove(); });
      if (document.fullscreenElement) document.exitFullscreen().catch(function () {});
      return;
    }
    if (typing || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === '/') {
      var search = document.querySelector('input[type="search"],input[placeholder*="Buscar"],input[placeholder*="Pesquisar"]');
      if (search) { e.preventDefault(); search.focus(); }
      else location.hash = '#explore';
    } else if (e.key === 'n') {
      var cta = document.querySelector('.x-left-nav .x-post-cta,#fn-fab,.scorp-android-fab,[data-testid="scorp-home-fab"]');
      if (cta) cta.click();
    }
  });


  sync();
})();
