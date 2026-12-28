/* Scorp chat unificado + anexos (dono 25/12 23:52, prints Telegram).
   DM normal, grupo e canal no mesmo lugar, mesmo composer e
   mesmos anexos. Modulo separado carregado depois do funcoes.js:
   so melhora DOM e usa a API de salas; nao quebra o bundle. */
(function () {
  'use strict';
  var API = 'https://scorp-teste-api.oneseek2.workers.dev';
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function token() {
    try { return localStorage.getItem('scorp_auth_token_v1') || ''; }
    catch (e) { return ''; }
  }
  function headers(extra) {
    var h = { 'Content-Type': 'application/json' };
    if (token()) h.Authorization = 'Bearer ' + token();
    return Object.assign(h, extra || {});
  }
  async function api(path, method, body) {
    var r = await fetch(API + path, {
      method: method || 'GET', headers: headers(),
      body: body ? JSON.stringify(body) : undefined, cache: 'no-store'
    });
    var d = await r.json().catch(function () { return null; });
    if (!r.ok) {
      var e = new Error((d && d.error) ||
        'Não deu para concluir agora. Tente de novo.');
      e.status = r.status; throw e;
    }
    return d || {};
  }
  async function uploadRaw(file, type) {
    var r = await fetch(API + '/api/upload', {
      method: 'POST',
      headers: headers({ 'Content-Type': type || file.type ||
        'application/octet-stream' }),
      body: file
    });
    var d = await r.json().catch(function () { return null; });
    if (!r.ok || !d || !d.url)
      throw new Error((d && d.error) || 'Upload falhou. Tente de novo.');
    return d.url;
  }
  function toast(msg) {
    var old = document.querySelector('.ca-toast');
    if (old) old.remove();
    var el = document.createElement('div');
    el.className = 'ca-toast'; el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(function () { el.remove(); }, 3400);
  }
  function fmtSize(n) {
    n = Number(n) || 0;
    if (n < 1024) return n + ' B';
    if (n < 1048576) return (n / 1024).toFixed(0) + ' KB';
    return (n / 1048576).toFixed(1).replace('.', ',') + ' MB';
  }
  function fmtDur(s) {
    s = Math.max(0, Math.round(Number(s) || 0));
    return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  }
  var ICON = {
    clip: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>',
    mic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/></svg>',
    send: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3.4 20.4 21.85 12 3.4 3.6l-.01 6.53L14 12 3.39 13.87z"/></svg>',
    sticker: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 3H6a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V6a3 3 0 0 0-3-3Z"/><path d="M8.5 10h.01M15.5 10h.01"/><path d="M9 15c.8 1 1.8 1.5 3 1.5s2.2-.5 3-1.5"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
    pencil: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>',
    img: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>',
    file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
    poll: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
    list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/><path d="M13 6h8M13 12h8M13 18h8"/></svg>',
    audio: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16" fill="currentColor" stroke="none"/></svg>',
    cam: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="6 3 20 12 6 21"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    video: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 8-6 4 6 4V8Z"/><rect width="14" height="12" x="2" y="6" rx="2"/></svg>',
    upload: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5M12 3v12"/></svg>',
    chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
    msgPlus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z"/><path d="M12 8v6M9 11h6"/></svg>',
    balloon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>'
  };

  /* ---------- CSS ---------- */
  var css = document.createElement('style');
  css.textContent = [
    '.ca-toast{position:fixed;left:50%;bottom:96px;transform:translateX(-50%);z-index:400;background:rgba(30,30,34,.96);color:#fff;padding:11px 18px;border-radius:999px;font-size:14px;max-width:88vw;text-align:center;box-shadow:0 8px 30px rgba(0,0,0,.35)}',
    /* lista unica: sem cabecalho de secao separando salas da DM */
    '.fn-rooms.ca-unified{border:none!important;background:transparent!important}',
    /* filtro da lista: ocultamento proprio, compoe com o
       display das prefs (arquivada/excluida) sem desfaze-lo */
    '[data-ca-filter-hide="1"]{display:none!important}',
    '.ca-dm-request-row{display:flex;align-items:center;gap:12px;width:100%;border:none!important;background:transparent;color:inherit;font-family:inherit;text-align:left;padding:12px 16px;cursor:pointer;box-sizing:border-box}',
    '.ca-dm-request-row:active{background:rgba(127,127,127,.12)}',
    '.ca-dm-request-ava{flex:0 0 48px;width:48px;height:48px;border-radius:50%;object-fit:cover;background:rgba(127,127,127,.25)}',
    '.ca-dm-request-main{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}',
    '.ca-dm-request-name{font-weight:700;font-size:15.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:flex;align-items:center;gap:5px}',
    '.ca-dm-request-sub{font-size:14px;opacity:.65;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.ca-dm-request-tag{flex:0 0 auto;font-size:12px;font-weight:700;color:#1d9bf0;border:1px solid rgba(29,155,240,.55);border-radius:999px;padding:3px 9px}',
    '.fn-rooms.ca-unified .fn-rooms-head{display:none!important}',
    /* composer igual print: clipe redondo, pilula, mic/enviar redondo */
    '.ca-round{flex:0 0 46px;width:46px;height:46px;border-radius:50%;border:none!important;cursor:pointer;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--bg,#000) 78%,#808080 22%);color:var(--text-primary,#fff);transition:transform .15s}',
    '.ca-round:active{transform:scale(.92)}',
    '.ca-round svg{width:23px;height:23px}',
    '.ca-send-round{background:#1d9bf0!important;color:#fff!important}',
    '.ca-send-round svg{width:21px;height:21px;margin-left:2px}',
    '.ca-sticker-btn{flex:0 0 34px;width:34px;height:34px;border-radius:50%;border:none!important;background:transparent;cursor:pointer;display:flex;align-items:center;justify-content:center;color:var(--text-secondary,#71767b);align-self:center}',
    '.ca-sticker-btn svg{width:24px;height:24px}',
    /* menu do + igual print X (dono 26/12 01:08): cinza escuro, sobe do botao */
    '.ca-plus-menu{position:fixed;z-index:390;width:196px;background:#2b2b2e;color:#fff;border-radius:20px;padding:8px;box-shadow:0 14px 44px rgba(0,0,0,.5);transform-origin:bottom left;animation:caPlusIn .22s cubic-bezier(.2,.9,.3,1.2)}',
    '@keyframes caPlusIn{from{opacity:0;transform:translateY(14px) scale(.82)}to{opacity:1;transform:none}}',
    '.ca-plus-menu button{display:flex;align-items:center;gap:14px;width:100%;border:none!important;background:transparent;color:#fff;font-family:inherit;font-size:16.5px;font-weight:500;padding:13px 12px;border-radius:14px;cursor:pointer;text-align:left}',
    '.ca-plus-menu button:active{background:rgba(255,255,255,.12)}',
    '.ca-plus-menu button svg{width:24px;height:24px;flex:0 0 24px}',
    '.ca-plus-gif{font-weight:800!important;font-size:13px;border:2px solid currentColor;border-radius:6px;padding:1px 3px;line-height:1.15}',
    /* GIFs igual print: busca pilula + grade masonry */
    '.ca-gif-search{display:flex;align-items:center;gap:10px;background:rgba(127,127,127,.22);border-radius:999px;padding:0 18px;height:52px;margin-bottom:14px}',
    '.ca-gif-search svg{width:20px;height:20px;opacity:.65;flex:0 0 20px}',
    '.ca-gif-search input{flex:1;min-width:0;border:none!important;background:transparent!important;outline:none!important;color:inherit;font-family:inherit;font-size:16px}',
    '.ca-gif-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}',
    '.ca-gif-item{display:block;width:100%;aspect-ratio:4/3;border:none!important;background:rgba(127,127,127,.16);border-radius:14px;padding:0;margin:0;cursor:pointer;overflow:hidden}',
    '.ca-gif-item img{width:100%;height:100%;object-fit:cover;display:block;border-radius:14px}',
    /* lista Bate-papo simples igual print (dono 26/12 01:09) */
    '.ca-dm-empty{display:flex;flex-direction:column;align-items:center;text-align:center;padding:110px 32px 40px;gap:10px}',
    '.ca-dm-empty svg{width:104px;height:104px;color:var(--text-primary,#fff);margin-bottom:22px}',
    '.ca-dm-empty b{font-size:25px;font-weight:800;color:var(--text-primary,#fff)}',
    '.ca-dm-empty span{font-size:16px;color:var(--text-secondary,#71767b)}',
    /* DM nova oficial (dono 02:36): header antigo apagado do
       bundle; este vale em qualquer largura, botoes na frente */
    '.x-dm-list-pane.ca-dm-simple .x-dm-list-header{position:relative;z-index:5;display:flex!important;align-items:center!important;justify-content:space-between!important;padding:10px 16px 6px!important;min-height:60px!important;border:none!important;background:transparent!important}',
    '.x-dm-list-pane.ca-dm-simple .ca-dm-new{position:relative;z-index:6;width:48px;height:48px;flex:0 0 48px;border-radius:50%;border:none!important;cursor:pointer;display:flex;align-items:center;justify-content:center;background:rgba(127,127,127,.22);color:var(--text-primary,#fff)}',
    '.x-dm-list-pane.ca-dm-simple .ca-dm-new svg{width:25px;height:25px}',
    '.x-dm-list-pane.ca-dm-simple .ca-dm-title{position:absolute;left:50%;transform:translateX(-50%);font-size:21px;font-weight:800;color:var(--text-primary,#fff);pointer-events:none}',
    '.x-dm-list-pane.ca-dm-simple .ca-dm-filter{position:relative;z-index:6;display:flex;align-items:center;gap:5px;border:none!important;background:transparent!important;cursor:pointer;font-family:inherit;font-size:17px;font-weight:600;color:var(--text-primary,#fff);padding:10px 2px 10px 10px}',
    '.x-dm-list-pane.ca-dm-simple .ca-dm-filter svg{width:20px;height:20px}',
    '.x-dm-list-pane.ca-dm-simple .ca-dm-search{display:flex!important;align-items:center!important;margin:8px 16px 10px!important;height:54px!important;width:auto!important;max-width:none!important;border-radius:999px!important;border:none!important;background:rgba(127,127,127,.22)!important;padding:0 18px!important}',
    '.x-dm-list-pane.ca-dm-simple .ca-dm-search input{background:transparent!important;border:none!important;outline:none!important;font-size:16.5px!important;color:var(--text-primary,#fff)!important;width:100%!important}',
    '.fn-room-composer{gap:8px!important;align-items:flex-end!important}',
    '.fn-room-pill{display:flex!important;align-items:flex-end;flex:1;min-width:0}',
    '.fn-room-pill .fn-room-input{flex:1;min-width:0}',
    /* apelido verde/azul no card da mensagem */
    '.ca-nick{display:block;font-size:12px;font-weight:700;margin:-1px 0 3px}',
    '.ca-nick.verde{color:#00a86b}.ca-nick.azul{color:#1d9bf0}',
    '.fn-room-msg.mine .ca-nick{color:#0b7a4b}',
    /* mensagens ricas */
    '.ca-rich{display:block;min-width:230px;max-width:320px}',
    '.ca-file{display:flex;gap:10px;align-items:center;width:100%;text-align:left;background:rgba(127,127,127,.16);border:none!important;border-radius:12px;padding:10px;cursor:pointer;font-family:inherit;color:inherit}',
    '.ca-file-ic{flex:0 0 42px;width:42px;height:42px;border-radius:50%;background:#1d9bf0;color:#fff;display:flex;align-items:center;justify-content:center}',
    '.ca-file-ic svg{width:21px;height:21px}',
    '.ca-file b{display:block;font-size:14px;word-break:break-all}',
    '.ca-file small{opacity:.65;font-size:12px}',
    '.ca-audio{display:flex;gap:10px;align-items:center;min-width:220px}',
    '.ca-audio-btn{flex:0 0 42px;width:42px;height:42px;border-radius:50%;border:none!important;background:#1d9bf0;color:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center}',
    '.ca-audio-btn svg{width:18px;height:18px}',
    '.ca-audio-bar{flex:1;height:5px;border-radius:99px;background:rgba(127,127,127,.35);overflow:hidden}',
    '.ca-audio-fill{height:100%;width:0;background:#1d9bf0;border-radius:99px}',
    '.ca-video{width:100%;max-width:320px;border-radius:12px;display:block;background:#000}',
    '.ca-loc{display:block;width:100%;text-align:left;border:none!important;cursor:pointer;font-family:inherit;color:inherit;padding:0;background:transparent}',
    '.ca-loc-map{height:130px;border-radius:12px;position:relative;overflow:hidden;background:linear-gradient(135deg,#22384a,#16242f)}',
    'html[data-theme="light"] .ca-loc-map{background:linear-gradient(135deg,#cfe3d2,#bcd4e8)}',
    '.ca-loc-map:before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(0deg,transparent 0 26px,rgba(255,255,255,.14) 26px 28px),repeating-linear-gradient(90deg,transparent 0 26px,rgba(255,255,255,.14) 26px 28px)}',
    '.ca-loc-pin{position:absolute;left:50%;top:50%;transform:translate(-50%,-90%);color:#f4212e}.ca-loc-pin svg{width:34px;height:34px}',
    '.ca-poll-q{font-weight:700;font-size:15px;display:block}',
    '.ca-poll-desc{opacity:.7;font-size:13px;display:block;margin:2px 0 8px}',
    '.ca-poll-opt{display:block;width:100%;text-align:left;border:none!important;background:transparent;cursor:pointer;font-family:inherit;color:inherit;padding:7px 0;position:relative}',
    '.ca-poll-row{display:flex;justify-content:space-between;gap:8px;font-size:14px}',
    '.ca-poll-track{height:5px;border-radius:99px;background:rgba(127,127,127,.3);margin-top:5px;overflow:hidden}',
    '.ca-poll-fill{height:100%;background:#1d9bf0;border-radius:99px;transition:width .4s}',
    '.ca-poll-opt.mine .ca-poll-fill{background:#00ba7c}',
    '.ca-poll-meta{font-size:12px;opacity:.65;display:block;margin-top:7px}',
    '.ca-check-item{display:flex;gap:9px;align-items:flex-start;width:100%;text-align:left;border:none!important;background:transparent;cursor:pointer;font-family:inherit;color:inherit;padding:6px 0;font-size:14.5px}',
    '.ca-check-box{flex:0 0 21px;width:21px;height:21px;border-radius:6px;border:2px solid rgba(127,127,127,.7);display:flex;align-items:center;justify-content:center;color:#fff;margin-top:1px}',
    '.ca-check-item.done .ca-check-box{background:#00ba7c;border-color:#00ba7c}',
    '.ca-check-box svg{width:13px;height:13px}',
    '.ca-check-item.done .ca-check-text{text-decoration:line-through;opacity:.6}',
    '.ca-check-by{font-size:11.5px;opacity:.6;display:block}',
    /* sheet de anexos igual prints */
    '.ca-sheet-wrap{position:fixed;inset:0;z-index:300;background:rgba(0,0,0,.28);backdrop-filter:blur(2px);display:flex;align-items:flex-end;justify-content:center}',
    '.ca-sheet{width:min(560px,100%);max-height:92dvh;display:flex;flex-direction:column;background:var(--bg,#1c1c1e);color:var(--text-primary,#fff);border-radius:16px 16px 0 0;padding:8px 14px calc(12px + env(safe-area-inset-bottom));box-sizing:border-box;animation:caUp .32s cubic-bezier(.32,.72,.24,1)}',
    'html[data-theme="light"] .ca-sheet{background:#f4f4f6;color:#0f1419}',
    '@keyframes caUp{from{transform:translateY(46px);opacity:.4}to{transform:none;opacity:1}}',
    '.ca-sheet-grab{width:40px;height:5px;border-radius:99px;background:rgba(127,127,127,.55);margin:4px auto 8px}',
    '.ca-sheet-head{display:flex;align-items:center;gap:10px;min-height:44px}',
    '.ca-sheet-title{flex:1;text-align:center;font-weight:700;font-size:16.5px}',
    '.ca-sheet-x{flex:0 0 36px;width:36px;height:36px;border-radius:50%;border:none!important;background:rgba(127,127,127,.22);color:inherit;cursor:pointer;display:flex;align-items:center;justify-content:center}',
    '.ca-sheet-x svg{width:19px;height:19px}',
    '.ca-sheet-send{border:none!important;background:rgba(127,127,127,.28);color:inherit;font-family:inherit;font-weight:700;font-size:14.5px;padding:9px 18px;border-radius:999px;cursor:pointer}',
    '.ca-sheet-send.on{background:#1d9bf0;color:#fff}',
    '.ca-sheet-body{overflow-y:auto;min-height:220px;padding:6px 2px 12px}',
    '.ca-tabs{display:flex;gap:2px;background:rgba(127,127,127,.18);border-radius:999px;padding:5px;margin-top:8px}',
    '.ca-tab{flex:1;border:none!important;background:transparent;color:inherit;font-family:inherit;font-size:11px;font-weight:600;cursor:pointer;border-radius:999px;padding:7px 0 6px;display:flex;flex-direction:column;align-items:center;gap:3px;opacity:.75}',
    '.ca-tab svg{width:21px;height:21px}',
    '.ca-tab.on{background:rgba(127,127,127,.34);opacity:1}',
    '.ca-gal-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:3px}',
    '.ca-gal-item{position:relative;aspect-ratio:1;border:none!important;padding:0;cursor:pointer;background:rgba(127,127,127,.2);overflow:hidden;border-radius:4px}',
    '.ca-gal-item img{width:100%;height:100%;object-fit:cover;display:block}',
    '.ca-gal-sel{position:absolute;top:7px;right:7px;width:24px;height:24px;border-radius:50%;border:2px solid #fff;background:rgba(0,0,0,.35);color:#fff;display:flex;align-items:center;justify-content:center;font-size:12.5px;font-weight:700}',
    '.ca-gal-item.sel .ca-gal-sel{background:#1d9bf0}',
    '.ca-gal-item.sel img{transform:scale(.94);border-radius:10px}',
    '.ca-big-btn{display:flex;gap:12px;align-items:center;width:100%;text-align:left;border:none!important;background:rgba(127,127,127,.16);color:inherit;font-family:inherit;border-radius:16px;padding:15px;cursor:pointer;font-size:15.5px;font-weight:600;margin-bottom:9px}',
    '.ca-big-btn small{display:block;font-weight:400;opacity:.65;font-size:13px;margin-top:2px}',
    '.ca-big-btn .ca-file-ic{flex-basis:40px;width:40px;height:40px}',
    '.ca-field{width:100%;box-sizing:border-box;border:none!important;background:rgba(127,127,127,.16);color:inherit;font-family:inherit;font-size:15.5px;border-radius:14px;padding:14px;margin-bottom:9px;outline:none}',
    '.ca-label{font-size:12px;font-weight:700;letter-spacing:.06em;opacity:.6;margin:14px 2px 8px;text-transform:uppercase}',
    '.ca-toggle-row{display:flex;gap:12px;align-items:center;padding:12px 2px}',
    '.ca-toggle-row div{flex:1}.ca-toggle-row b{font-size:15px;display:block}',
    '.ca-toggle-row small{opacity:.65;font-size:13px}',
    '.ca-switch{flex:0 0 51px;width:51px;height:31px;border-radius:999px;border:none!important;background:rgba(127,127,127,.45);cursor:pointer;position:relative;transition:background .2s}',
    '.ca-switch:after{content:"";position:absolute;top:2px;left:2px;width:27px;height:27px;border-radius:50%;background:#fff;transition:left .2s}',
    '.ca-switch.on{background:#30d158}.ca-switch.on:after{left:22px}',
    '.ca-note{font-size:13px;opacity:.65;line-height:1.5;text-align:center;padding:10px 18px}',
    '.ca-err{color:#f4212e;font-size:13.5px;text-align:center;padding:6px}',
    '.ca-rec-dot{width:14px;height:14px;border-radius:50%;background:#f4212e;animation:caPulse 1s infinite;display:inline-block}',
    '@keyframes caPulse{50%{opacity:.3}}',
    /* camera fullscreen + editor */
    '.ca-cam{position:fixed;inset:0;z-index:320;background:#000;color:#fff;display:flex;flex-direction:column}',
    '.ca-cam video{flex:1;min-height:0;width:100%;object-fit:cover;background:#000}',
    '.ca-cam-top{display:flex;justify-content:space-between;align-items:center;padding:calc(12px + env(safe-area-inset-top)) 16px 8px}',
    '.ca-cam-btn{width:42px;height:42px;border-radius:50%;border:none!important;background:rgba(40,40,44,.75);color:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center}',
    '.ca-cam-btn svg{width:21px;height:21px}',
    '.ca-cam-bottom{padding:14px 20px calc(20px + env(safe-area-inset-bottom));display:flex;flex-direction:column;align-items:center;gap:16px}',
    '.ca-cam-zoom{display:flex;gap:4px;background:rgba(40,40,44,.75);border-radius:999px;padding:4px}',
    '.ca-cam-zoom button{border:none!important;background:transparent;color:#fff;font-family:inherit;font-size:12.5px;font-weight:700;width:38px;height:30px;border-radius:999px;cursor:pointer}',
    '.ca-cam-zoom button.on{background:rgba(255,255,255,.22);color:#ffd60a}',
    '.ca-cam-row{display:flex;align-items:center;justify-content:space-between;width:100%;max-width:420px}',
    '.ca-cam-modes{display:flex;background:rgba(40,40,44,.85);border-radius:999px;padding:4px}',
    '.ca-cam-modes button{border:none!important;background:transparent;color:#fff;font-family:inherit;font-weight:700;font-size:13.5px;letter-spacing:.04em;padding:9px 20px;border-radius:999px;cursor:pointer}',
    '.ca-cam-modes button.on{background:rgba(255,255,255,.2);color:#ffd60a}',
    '.ca-shutter{width:74px;height:74px;border-radius:50%;border:5px solid #fff!important;background:#fff;cursor:pointer;padding:0}',
    '.ca-shutter.rec{background:#f4212e;border-radius:22px}',
    '.ca-editor-img{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;padding:10px}',
    '.ca-editor-img img,.ca-editor-img canvas{max-width:100%;max-height:100%;border-radius:14px}',
    '.ca-editor-tools{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;padding:8px 14px}',
    '.ca-editor-tools button{border:none!important;background:rgba(60,60,66,.9);color:#fff;font-family:inherit;font-weight:600;font-size:13.5px;padding:9px 15px;border-radius:999px;cursor:pointer}',
    '.ca-editor-tools button.on{background:#1d9bf0}',
    '.ca-inline-rec{flex:1;display:flex;align-items:center;gap:10px;min-height:52px;padding:4px 6px;border-radius:999px;background:color-mix(in srgb,var(--bg,#000) 72%,#808080 28%);backdrop-filter:blur(14px);animation:caRecIn .26s cubic-bezier(.2,.8,.3,1)}' +
    '@keyframes caRecIn{from{transform:scaleX(.72);opacity:.4}to{transform:none;opacity:1}}' +
    '.ca-inline-rec button{flex:0 0 42px;width:42px;height:42px;border-radius:50%;border:none!important;cursor:pointer;display:flex;align-items:center;justify-content:center;background:rgba(127,127,127,.28);color:inherit}' +
    '.ca-inline-rec .ca-rec-send{background:#1d9bf0;color:#fff}' +
    '.ca-inline-rec .ca-rec-cancel{color:#f4212e}' +
    '.ca-rec-time{font-weight:700;font-variant-numeric:tabular-nums;min-width:42px}' +
    '.ca-rec-wave{flex:1;display:flex;align-items:center;gap:3px;height:30px;overflow:hidden}' +
    '.ca-rec-wave i{flex:1;min-width:3px;border-radius:99px;background:#1d9bf0;height:8px}' +
    '.ca-inline-rec.paused .ca-rec-wave i{background:rgba(127,127,127,.6)}' +

    '.ca-call-page{position:fixed;inset:0;z-index:420;background:#000;color:#fff;display:flex;flex-direction:column}',
    '.ca-call-head{display:flex;align-items:center;gap:12px;padding:calc(14px + env(safe-area-inset-top)) 18px 10px}',
    '.ca-call-head b{font-size:19px}.ca-call-status{opacity:.65;font-size:14px}',
    '.ca-call-shared{margin:0 14px 10px;background:#2b2b2e;border-radius:14px;padding:12px 14px;display:flex;flex-direction:column;gap:4px}',
    '.ca-call-shared a{color:#1d9bf0;word-break:break-all}',
    '.ca-call-grid{flex:1;min-height:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;padding:0 14px;align-content:center}',
    '.ca-call-tile{position:relative;background:#1c1e21;border-radius:18px;overflow:hidden;aspect-ratio:3/4;max-height:62dvh}',
    '.ca-call-tile video{width:100%;height:100%;object-fit:cover;display:block}',
    '.ca-call-tile span{position:absolute;left:10px;bottom:10px;background:rgba(0,0,0,.55);padding:4px 10px;border-radius:999px;font-size:13px}',
    '.ca-call-bar{display:flex;justify-content:center;gap:14px;padding:16px 14px calc(18px + env(safe-area-inset-bottom))}',
    '.ca-call-bar button{width:54px;height:54px;border-radius:50%;border:none!important;background:#2b2b2e;color:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center}',
    '.ca-call-bar button svg{width:24px;height:24px}',
    '.ca-call-bar button.off{opacity:.45}',
    '.ca-call-bar .ca-call-end{background:#e0245e!important}',
    '@media (prefers-reduced-motion:reduce){.ca-sheet{animation:none}.ca-rec-dot{animation:none}.ca-inline-rec{animation:none}}'
  ].join('\n');
  document.head.appendChild(css);

  /* ---------- contexto da conversa aberta ---------- */
  function roomIdFromHash() {
    var m = /^#dm-(?:grupo|canal)\/([^/?]+)/.exec(location.hash || '');
    return m ? decodeURIComponent(m[1]) : null;
  }
  function inRoom() { return !!document.querySelector('.fn-room-page'); }
  function inDmChat() {
    return !!document.querySelector('.x-dm-chat-pane .x-dm-messages, ' +
      '.x-dm-layout .x-dm-messages');
  }
  /* Envia mensagem rica na sala; na DM 1-1 manda texto/link pela
     caixa existente (mesmo composer), sem fingir interacao. */
  async function sendRich(body, dmText) {
    var rid = roomIdFromHash();
    if (rid && inRoom()) {
      await api('/api/rooms/' + encodeURIComponent(rid) + '/messages',
        'POST', body);
      refreshRich(true);
      return;
    }
    if (dmText) { sendDmText(dmText); return; }
    throw new Error('Abra uma conversa para enviar.');
  }
  function sendDmText(text) {
    var input = document.querySelector(
      '.x-dm-composer-wrap textarea, .x-dm-input-bar textarea, ' +
      '.x-dm-composer-wrap input[type="text"]');
    if (!input) { toast('Abra a conversa para enviar.'); return; }
    var setter = Object.getOwnPropertyDescriptor(
      input.tagName === 'TEXTAREA'
        ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype,
      'value').set;
    /* rascunho do usuario nao se perde ao enviar anexo/link */
    var draft = input.value;
    function setValue(v) {
      setter.call(input, v);
      input.dispatchEvent(new Event('input', { bubbles: true }));
    }
    setValue(text);
    setTimeout(function () {
      /* enviar original, pela classe — nunca "ultimo botao" */
      var wrap = input.closest('.x-dm-composer-wrap') || document;
      var btn = wrap.querySelector('.x-dm-send-btn');
      if (!btn || btn.disabled) {
        if (input.value === text) setValue(draft);
        toast('Não deu para enviar agora. Tente de novo.');
        return;
      }
      btn.click();
      if (draft) setTimeout(function () {
        /* restaura so se o envio limpou o campo (ou nao mexeu);
           texto novo digitado nesse meio-tempo fica intacto */
        if (input.isConnected &&
            (input.value === '' || input.value === text))
          setValue(draft);
      }, 180);
    }, 60);
  }

  /* ---------- 1. tudo no mesmo lugar ---------- */
  function unifyList() {
    var section = document.querySelector('.fn-rooms');
    var scroll = document.querySelector('.x-dm-list-scroll');
    if (!section || !scroll) return;
    section.classList.add('ca-unified');
    if (section.parentNode !== scroll)
      scroll.insertBefore(section, scroll.firstChild);
  }

  /* ---------- fundo rabiscos mais claro ---------- */
  function lightenWall() {
    var rid = roomIdFromHash();
    var box = document.querySelector('.fn-room-page');
    if (box && rid) {
      var prefs = {};
      try {
        prefs = JSON.parse(localStorage.getItem(
          'fn_room_wall_' + rid) || '{}');
      } catch (e) {}
      var isDefault = !prefs.wall || prefs.wall === 'doodles';
      if (isDefault) {
        /* doodles sutis na parede continua da pagina (fatia 5;
           ca-wall-light pintava so a caixa e fazia faixa) */
        var cur = box.style.backgroundImage || '';
        if (cur.indexOf('data:image/svg') >= 0 &&
            box.dataset.caWall !== cur) {
          box.dataset.caWall = cur;
          box.style.backgroundImage =
            cur.replace(/rgba\(150,150,175,\.34\)/g,
              'rgba(190,210,230,.16)');
        }
      }
    }
  }

  /* ---------- apelidos + moderador personaliza (detalhes) ---------- */
  var detCache = { rid: null, at: 0, data: null };
  async function roomData(rid) {
    if (detCache.rid === rid && Date.now() - detCache.at < 8000)
      return detCache.data;
    var d = await api('/api/rooms/' + encodeURIComponent(rid));
    detCache = { rid: rid, at: Date.now(), data: d };
    return d;
  }
  function nickColor(id) {
    var s = String(id || ''), h = 0;
    for (var i = 0; i < s.length; i++)
      h = (h * 31 + s.charCodeAt(i)) >>> 0;
    return h % 2 ? 'verde' : 'azul';
  }
  async function enhanceDetails() {
    var page = document.querySelector('.fn-room-details');
    var rid = roomIdFromHash();
    if (!page || !rid || page.dataset.caBusy) return;
    page.dataset.caBusy = '1';
    try {
      var d = await roomData(rid);
      var room = d.room || {};
      var role = room.role || '';
      var canNick = ['owner', 'admin', 'moderator'].indexOf(role) >= 0;
      var byHandle = {};
      (d.members || []).forEach(function (m) {
        if (m.handle) byHandle[String(m.handle).toLowerCase()] = m;
      });
      page.querySelectorAll('.fn-room-member').forEach(function (row) {
        if (row.dataset.caNick) return;
        var txt = row.textContent || '';
        var hm = /@([a-z0-9_]+)/i.exec(txt);
        var member = hm && byHandle[hm[1].toLowerCase()];
        if (!member) return;
        row.dataset.caNick = '1';
        if (member.nickname) {
          var tag = document.createElement('span');
          tag.className = 'ca-nick ' + nickColor(member.id);
          tag.textContent = '“' + member.nickname + '”';
          var nameSpan = row.querySelector('span span');
          if (nameSpan && nameSpan.parentNode)
            nameSpan.parentNode.appendChild(tag);
        }
        if (canNick && member.role !== 'owner') {
          var b = document.createElement('button');
          b.type = 'button';
          b.textContent = member.nickname ? 'Editar apelido' : 'Apelido';
          b.style.cssText = 'border:none;background:rgba(127,127,127,.18);' +
            'color:inherit;font-family:inherit;font-size:12.5px;' +
            'font-weight:600;padding:7px 11px;border-radius:999px;cursor:pointer';
          b.addEventListener('click', async function () {
            var nick = window.prompt(
              'Apelido de ' + member.name +
              ' (vazio remove). Aparece verde/azul nas mensagens.',
              member.nickname || '');
            if (nick === null) return;
            try {
              await api('/api/rooms/' + encodeURIComponent(rid) +
                '/members/' + encodeURIComponent(member.id) +
                '/nickname', 'PATCH', { nickname: nick.trim() });
              detCache.at = 0;
              toast(nick.trim() ? 'Apelido salvo' : 'Apelido removido');
              var back = page.querySelector('[data-det-back]');
              if (back) back.click();
              setTimeout(function () {
                var main = document.querySelector(
                  '[data-fn-room-info]');
                if (main) main.click();
              }, 250);
            } catch (e) { toast(e.message); }
          });
          row.appendChild(b);
        }
      });
      /* Moderador tambem personaliza nome/foto: se a pagina nao
         trouxe o formulario de editar, injeta o dele. */
      if (role === 'moderator' && !page.querySelector('#fn-det-name') &&
          !page.querySelector('.ca-mod-edit')) {
        var scroll = page.querySelector('.fn-room-details-scroll') || page;
        var box = document.createElement('div');
        box.className = 'ca-mod-edit';
        box.innerHTML = '<h3>Personalizar</h3>' +
          '<div class="fn-room-field"><label>Nome</label>' +
          '<input class="x-input ca-mod-name" maxlength="80" value="' +
          esc(room.name || '') + '"></div>' +
          '<div class="fn-room-field"><label>Descrição</label>' +
          '<textarea class="x-input ca-mod-desc" rows="2" ' +
          'maxlength="280">' + esc(room.description || '') +
          '</textarea></div>' +
          '<div class="fn-room-details-actions">' +
          '<button type="button" class="alt ca-mod-photo">Trocar foto</button>' +
          '<button type="button" class="ca-mod-save">Salvar</button></div>' +
          '<input type="file" accept="image/*" class="ca-mod-file" hidden>';
        scroll.appendChild(box);
        var photoUrl = room.photoUrl || null;
        var file = box.querySelector('.ca-mod-file');
        box.querySelector('.ca-mod-photo').addEventListener('click',
          function () { file.click(); });
        file.addEventListener('change', async function () {
          var f = file.files && file.files[0];
          if (!f) return;
          try {
            var small = await compressImage(f, 512, 0.85);
            photoUrl = await uploadRaw(small.blob, 'image/jpeg');
            toast('Foto pronta — toque em Salvar');
          } catch (e) { toast(e.message); }
        });
        box.querySelector('.ca-mod-save').addEventListener('click',
          async function () {
            try {
              await api('/api/rooms/' + encodeURIComponent(rid),
                'PATCH', {
                  name: box.querySelector('.ca-mod-name').value.trim(),
                  description:
                    box.querySelector('.ca-mod-desc').value.trim(),
                  photoUrl: photoUrl
                });
              detCache.at = 0;
              toast('Salvo');
            } catch (e) { toast(e.message); }
          });
      }
    } catch (e) { /* detalhes seguem sem o extra */ }
    finally { delete page.dataset.caBusy; }
  }
  function compressImage(file, maxSide, quality) {
    return new Promise(function (resolve, reject) {
      var img = new Image();
      var url = URL.createObjectURL(file);
      img.onload = function () {
        var scale = Math.min(1, maxSide /
          Math.max(img.width, img.height));
        var c = document.createElement('canvas');
        c.width = Math.round(img.width * scale);
        c.height = Math.round(img.height * scale);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        c.toBlob(function (blob) {
          if (!blob) return reject(new Error('Não deu para abrir a imagem.'));
          resolve({ blob: blob, width: c.width, height: c.height,
            dataUrl: c.toDataURL('image/jpeg', quality || 0.82) });
        }, 'image/jpeg', quality || 0.82);
      };
      img.onerror = function () {
        URL.revokeObjectURL(url);
        reject(new Error('Não deu para abrir essa imagem.'));
      };
      img.src = url;
    });
  }

  /* ---------- mensagens ricas + apelido na bolha ---------- */
  var richCache = { rid: null, at: 0, byId: {} };
  async function refreshRich(force) {
    var rid = roomIdFromHash();
    if (!rid || !inRoom()) return;
    if (!force && richCache.rid === rid &&
        Date.now() - richCache.at < 3500) { paintRich(); return; }
    try {
      var d = await api('/api/rooms/' + encodeURIComponent(rid) +
        '/messages?limit=100');
      richCache = { rid: rid, at: Date.now(), byId: {} };
      (d.messages || []).forEach(function (m) {
        richCache.byId[m.id] = m;
      });
      paintRich();
    } catch (e) { /* previa sem membro: sem extra */ }
  }
  function attachmentBlobUrl(url) {
    return fetch(API + url, { headers: headers() })
      .then(function (r) {
        if (!r.ok) throw new Error('arquivo ' + r.status);
        return r.blob();
      }).then(function (b) { return URL.createObjectURL(b); });
  }
  function richHtml(m) {
    var h = '';
    if (m.kind === 'file' && m.attachment) {
      h += '<button type="button" class="ca-file" data-ca-file="' +
        esc(m.attachment.url) + '" data-ca-name="' +
        esc(m.attachment.name || 'arquivo') + '">' +
        '<span class="ca-file-ic">' + ICON.file + '</span><span>' +
        '<b>' + esc(m.attachment.name || 'Arquivo') + '</b><small>' +
        esc(fmtSize(m.attachment.size)) + ' · tocar para baixar</small>' +
        '</span></button>';
    } else if (m.kind === 'audio' && m.attachment) {
      h += '<span class="ca-audio"><button type="button" ' +
        'class="ca-audio-btn" data-ca-audio="' +
        esc(m.attachment.url) + '" aria-label="Ouvir áudio">' +
        ICON.play + '</button><span class="ca-audio-bar">' +
        '<span class="ca-audio-fill"></span></span><small>' +
        esc(fmtDur(m.attachment.durationSec)) + '</small></span>';
    } else if (m.kind === 'video' && m.attachment) {
      h += '<video class="ca-video" controls playsinline ' +
        'preload="metadata" data-ca-video="' +
        esc(m.attachment.url) + '"></video>';
    } else if (m.kind === 'location' && m.location) {
      var lat = Number(m.location.lat), lng = Number(m.location.lng);
      h += '<button type="button" class="ca-loc" data-ca-loc="' +
        lat + ',' + lng + '"><span class="ca-loc-map">' +
        '<span class="ca-loc-pin">' + ICON.pin + '</span></span>' +
        '<b style="display:block;margin-top:7px">Localização</b>' +
        '<small style="opacity:.65">' + lat.toFixed(5) + ', ' +
        lng.toFixed(5) +
        (m.location.accuracy
          ? ' · precisão de ' + Math.round(m.location.accuracy) + ' m'
          : '') + ' · abrir no mapa</small></button>';
    } else if (m.kind === 'poll' && m.poll) {
      var p = m.poll;
      var total = Number(p.totalVotes) || 0;
      var opts = (p.options || []).slice();
      if (p.shuffle) {
        var seed = String(m.id);
        opts.sort(function (a, b) {
          return (seed + a.id) < (seed + b.id) ? -1 : 1;
        });
      }
      h += '<span class="ca-poll-q">' + esc(p.question) + '</span>' +
        (p.description
          ? '<span class="ca-poll-desc">' + esc(p.description) + '</span>'
          : '');
      opts.forEach(function (o) {
        var votes = Number(o.votes) || 0;
        var pct = total ? Math.round(votes * 100 / total) : 0;
        var mine = (p.myVotes || []).indexOf(o.id) >= 0;
        var correctIds = p.correctIndexes || p.correctIds || [];
        var correct = correctIds.indexOf(o.id) >= 0;
        h += '<button type="button" class="ca-poll-opt' +
          (mine ? ' mine' : '') + '" data-ca-vote="' + esc(o.id) +
          '" data-ca-msg="' + esc(m.id) + '">' +
          '<span class="ca-poll-row"><span>' + esc(o.text) +
          (mine ? ' ✓' : '') + (correct ? ' · correta' : '') +
          '</span><b>' + pct + '%</b></span>' +
          '<span class="ca-poll-track"><span class="ca-poll-fill" ' +
          'style="display:block;width:' + pct + '%"></span></span>' +
          (p.showVoters && o.voters && o.voters.length
            ? '<small style="opacity:.6">' +
              esc(o.voters.map(function (v) {
                return v.name || ('@' + v.handle);
              }).join(', ')) + '</small>' : '') +
          '</button>';
      });
      h += '<span class="ca-poll-meta">' + total +
        (total === 1 ? ' voto' : ' votos') +
        (p.multiple ? ' · várias respostas' : '') +
        (p.closesAt && Date.parse(p.closesAt) < Date.now()
          ? ' · encerrada' : '') + '</span>' +
        (p.allowAdd
          ? '<button type="button" class="ca-poll-opt" ' +
            'data-ca-addopt="' + esc(m.id) +
            '" style="color:#1d9bf0;font-weight:600">+ Adicionar opção</button>'
          : '');
    } else if (m.kind === 'checklist' && m.checklist) {
      var c = m.checklist;
      h += '<span class="ca-poll-q">' + esc(c.title) + '</span>';
      (c.items || []).forEach(function (it) {
        h += '<button type="button" class="ca-check-item' +
          (it.doneBy ? ' done' : '') + '" data-ca-check="' +
          esc(it.id) + '" data-ca-msg="' + esc(m.id) + '">' +
          '<span class="ca-check-box">' +
          (it.doneBy ? ICON.check : '') + '</span><span>' +
          '<span class="ca-check-text">' + esc(it.text) + '</span>' +
          (it.doneByName
            ? '<span class="ca-check-by">feito por ' +
              esc(it.doneByName) + '</span>' : '') +
          '</span></button>';
      });
    }
    return h ? '<span class="ca-rich">' + h + '</span>' : '';
  }
  function paintRich() {
    document.querySelectorAll('[data-fn-msg]').forEach(function (row) {
      var m = richCache.byId[row.dataset.fnMsg];
      if (!m) return;
      var bubble = row.querySelector('.fn-room-bubble');
      if (!bubble) return;
      if (m.authorNickname &&
          !bubble.querySelector('.ca-nick')) {
        var nick = document.createElement('span');
        nick.className = 'ca-nick ' + nickColor(m.authorId);
        nick.textContent = '“' + m.authorNickname + '”';
        var author = bubble.querySelector('.fn-room-author');
        if (author && author.nextSibling)
          bubble.insertBefore(nick, author.nextSibling);
        else bubble.insertBefore(nick, bubble.firstChild);
      }
      var sig = JSON.stringify([m.kind, m.poll && m.poll.totalVotes,
        m.poll && m.poll.myVotes,
        m.checklist && m.checklist.items.map(function (i) {
          return i.doneBy;
        })]);
      if (bubble.dataset.caSig === sig) return;
      bubble.dataset.caSig = sig;
      var old = bubble.querySelector('.ca-rich');
      if (old) old.remove();
      var html = richHtml(m);
      if (!html) return;
      var time = bubble.querySelector('.fn-room-time');
      var wrap = document.createElement('span');
      wrap.innerHTML = html;
      var node = wrap.firstChild;
      if (time) bubble.insertBefore(node, time);
      else bubble.appendChild(node);
      node.querySelectorAll('[data-ca-video]').forEach(function (v) {
        attachmentBlobUrl(v.dataset.caVideo).then(function (u) {
          v.src = u;
        }).catch(function () {});
      });
    });
  }
  document.addEventListener('click', async function (e) {
    var rid = roomIdFromHash();
    var vote = e.target.closest && e.target.closest('[data-ca-vote]');
    var check = e.target.closest && e.target.closest('[data-ca-check]');
    var addOpt = e.target.closest && e.target.closest('[data-ca-addopt]');
    var fileBtn = e.target.closest && e.target.closest('[data-ca-file]');
    var audioBtn = e.target.closest && e.target.closest('[data-ca-audio]');
    var locBtn = e.target.closest && e.target.closest('[data-ca-loc]');
    try {
      if (vote && rid) {
        var msg = richCache.byId[vote.dataset.caMsg];
        var mine = (msg && msg.poll && msg.poll.myVotes) || [];
        var next;
        if (msg && msg.poll && msg.poll.multiple) {
          next = mine.indexOf(vote.dataset.caVote) >= 0
            ? mine.filter(function (x) { return x !== vote.dataset.caVote; })
            : mine.concat([vote.dataset.caVote]);
        } else next = [vote.dataset.caVote];
        await api('/api/rooms/' + encodeURIComponent(rid) +
          '/messages/' + encodeURIComponent(vote.dataset.caMsg) +
          '/vote', 'POST', { optionIds: next });
        refreshRich(true);
      } else if (check && rid) {
        await api('/api/rooms/' + encodeURIComponent(rid) +
          '/messages/' + encodeURIComponent(check.dataset.caMsg) +
          '/check', 'POST', { itemId: check.dataset.caCheck });
        refreshRich(true);
      } else if (addOpt && rid) {
        var text = window.prompt('Nova opção da enquete:');
        if (!text || !text.trim()) return;
        await api('/api/rooms/' + encodeURIComponent(rid) +
          '/messages/' + encodeURIComponent(addOpt.dataset.caAddopt) +
          '/options', 'POST', { text: text.trim() });
        refreshRich(true);
      } else if (fileBtn) {
        var u = await attachmentBlobUrl(fileBtn.dataset.caFile);
        var a = document.createElement('a');
        a.href = u; a.download = fileBtn.dataset.caName || 'arquivo';
        document.body.appendChild(a); a.click(); a.remove();
      } else if (audioBtn) {
        playAudio(audioBtn);
      } else if (locBtn) {
        window.open('https://www.google.com/maps?q=' +
          encodeURIComponent(locBtn.dataset.caLoc),
          '_blank', 'noopener');
      }
    } catch (err) { toast(err.message); }
  });
  var currentAudio = null;
  async function playAudio(btn) {
    if (currentAudio && currentAudio.btn === btn) {
      currentAudio.el.pause(); currentAudio = null;
      btn.innerHTML = ICON.play; return;
    }
    try {
      var u = await attachmentBlobUrl(btn.dataset.caAudio);
      var el = new Audio(u);
      var fill = btn.parentNode.querySelector('.ca-audio-fill');
      el.addEventListener('timeupdate', function () {
        if (fill && el.duration)
          fill.style.width = (el.currentTime * 100 / el.duration) + '%';
      });
      el.addEventListener('ended', function () {
        btn.innerHTML = ICON.play;
        if (fill) fill.style.width = '0';
        currentAudio = null;
      });
      currentAudio = { el: el, btn: btn };
      btn.innerHTML = '<b style="font-size:15px">❚❚</b>';
      el.play();
    } catch (e) { toast('Não deu para ouvir esse áudio.'); }
  }


  /* Gravador na propria barra (dono 01:51): mic expande o
     composer virando gravador no lugar, sem modal subindo.
     Tocar comeca; segurar e soltar pausa; cancelar/enviar reais. */
  var inlineRec = null;
  async function startInlineRec(bar) {
    if (inlineRec || !bar) return;
    if (!navigator.mediaDevices ||
        !navigator.mediaDevices.getUserMedia ||
        typeof MediaRecorder === 'undefined') {
      toast('Este aparelho não permite gravar áudio no navegador.');
      return;
    }
    var stream;
    try {
      stream = await navigator.mediaDevices
        .getUserMedia({ audio: true });
    } catch (e) {
      toast('Sem permissão de microfone não dá para gravar. ' +
        'Libere nas configurações do navegador.');
      return;
    }
    var hidden = [...bar.children].map(function (el) {
      var d = el.style.display;
      el.style.display = 'none';
      return [el, d];
    });
    var rec = document.createElement('div');
    rec.className = 'ca-inline-rec';
    rec.innerHTML =
      '<button type="button" class="ca-rec-cancel" ' +
      'aria-label="Cancelar áudio">' + ICON.x + '</button>' +
      '<span class="ca-rec-dot"></span>' +
      '<span class="ca-rec-time">0:00</span>' +
      '<span class="ca-rec-wave">' +
      '<i></i>'.repeat(18) + '</span>' +
      '<button type="button" class="ca-rec-pause" ' +
      'aria-label="Pausar">❚❚</button>' +
      '<button type="button" class="ca-rec-send" ' +
      'aria-label="Enviar áudio">' + ICON.send + '</button>';
    bar.appendChild(rec);
    var chunks = [], startedAt = Date.now(), pausedMs = 0,
      pauseAt = 0, timer = null, waveTimer = null;
    var recorder = new MediaRecorder(stream);
    var bars = rec.querySelectorAll('.ca-rec-wave i');
    function elapsed() {
      return (Date.now() - startedAt - pausedMs -
        (pauseAt ? Date.now() - pauseAt : 0)) / 1000;
    }
    function tick() {
      rec.querySelector('.ca-rec-time').textContent =
        fmtDur(elapsed());
    }
    function wave() {
      bars.forEach(function (b) {
        b.style.height = (6 + Math.random() * 22) + 'px';
      });
    }
    function cleanup() {
      clearInterval(timer); clearInterval(waveTimer);
      stream.getTracks().forEach(function (t) { t.stop(); });
      rec.remove();
      hidden.forEach(function (h) { h[0].style.display = h[1]; });
      inlineRec = null;
    }
    recorder.ondataavailable = function (e) {
      if (e.data.size) chunks.push(e.data);
    };
    var sendAfterStop = false;
    recorder.onstop = async function () {
      var dur = elapsed();
      var blob = new Blob(chunks,
        { type: recorder.mimeType || 'audio/webm' });
      cleanup();
      if (!sendAfterStop || dur < 0.4) return;
      try {
        var ext = /mp4|m4a/.test(blob.type) ? 'm4a' : 'webm';
        var url = await uploadRaw(blob, blob.type);
        await sendRich({ kind: 'audio', attachmentUrl: url,
          attachmentName: 'audio.' + ext,
          durationSec: Math.round(dur) },
          'Áudio: ' + API + url);
        refreshRich(true);
      } catch (e) { toast(e.message); }
    };
    inlineRec = { recorder: recorder, rec: rec,
      pause: function () {
        if (recorder.state === 'recording') {
          recorder.pause(); pauseAt = Date.now();
          rec.classList.add('paused');
          rec.querySelector('.ca-rec-pause').textContent = '▶';
          rec.querySelector('.ca-rec-pause')
            .setAttribute('aria-label', 'Continuar');
        }
      } };
    rec.querySelector('.ca-rec-cancel')
      .addEventListener('click', function () {
        sendAfterStop = false;
        if (recorder.state !== 'inactive') recorder.stop();
        else cleanup();
      });
    rec.querySelector('.ca-rec-pause')
      .addEventListener('click', function () {
        if (recorder.state === 'recording') inlineRec.pause();
        else if (recorder.state === 'paused') {
          recorder.resume();
          pausedMs += Date.now() - pauseAt; pauseAt = 0;
          rec.classList.remove('paused');
          this.textContent = '❚❚';
          this.setAttribute('aria-label', 'Pausar');
        }
      });
    rec.querySelector('.ca-rec-send')
      .addEventListener('click', function () {
        sendAfterStop = true;
        if (recorder.state !== 'inactive') recorder.stop();
      });
    recorder.start();
    timer = setInterval(tick, 250);
    waveTimer = setInterval(wave, 140);
    wave(); tick();
  }
  function wireMicHold(btn, bar) {
    if (!btn || btn.dataset.caHold) return;
    btn.dataset.caHold = '1';
    var downAt = 0;
    btn.addEventListener('pointerdown', function () {
      downAt = Date.now();
    });
    btn.addEventListener('pointerup', function () {
      /* Segurar e soltar: pausa o gravador expandido. */
      if (inlineRec && Date.now() - downAt > 450)
        inlineRec.pause();
    });
  }

  /* ---------- composer igual print ---------- */
  function enhanceRoomComposer() {
    var comp = document.querySelector('.fn-room-composer');
    if (!comp) return;
    /* ja montado: re-sincroniza mic/enviar a cada tick. Enviar
       texto limpa o campo sem evento input e o codigo da sala
       desabilita o botao — sem isto o mic morria ate digitar. */
    if (comp.dataset.caDone) {
      if (comp.__caSyncMic) comp.__caSyncMic();
      return;
    }
    var imgBtn = comp.querySelector('[data-fn-room-img]');
    var pill = comp.querySelector('.fn-room-pill');
    var send = comp.querySelector('[data-fn-room-send]');
    var input = comp.querySelector('.fn-room-input');
    if (!imgBtn || !pill || !send || !input) return;
    comp.dataset.caDone = '1';
    imgBtn.className = 'ca-round ca-clip';
    imgBtn.innerHTML = ICON.plus;
    imgBtn.setAttribute('aria-label', 'Anexos e reunião');
    imgBtn.addEventListener('click', function (e) {
      e.preventDefault(); e.stopImmediatePropagation();
      openPlusMenu(imgBtn);
    }, true);
    /* figurinhazinha do canto fora (dono 14:12): no menu do + */
    send.classList.add('ca-round');
    /* Envio em andamento nao reabilita o botao: a sala
       desabilita no envio (syncSend: vazio ou enviando) e
       limpa o campo, e o tick transformava em mic clicavel no
       meio do POST. Trava pelo clique/Enter e pela bolha
       otimista (data-fn-msg tmp_..., que cobre tambem envio
       de imagem); sucesso/erro removem a bolha e o finally da
       sala acerta o disabled, ai o mic volta. Texto digitado
       durante o envio tambem nao reabilita: campo cheio com
       botao desabilitado so acontece enviando. */
    var roomSending = false;
    function syncMic() {
      var has = !!input.value.trim();
      var tmp = document.querySelector('[data-fn-msg^="tmp_"]');
      if (roomSending && !tmp) roomSending = false;
      if (roomSending || tmp || (has && send.disabled)) {
        send.disabled = true;
        return;
      }
      var mode = has ? 'send' : 'mic';
      /* idempotente no tick: so mexe no DOM se o modo mudou
         ou se o botao foi desabilitado por fora (campo vazio
         = mic habilitado) */
      if (send.dataset.caMicMode === mode && !send.disabled) return;
      send.dataset.caMicMode = mode;
      send.classList.toggle('ca-send-round', has);
      send.innerHTML = has ? ICON.send : ICON.mic;
      send.disabled = false;
      send.setAttribute('aria-label', has ? 'Enviar' : 'Gravar áudio');
      send.dataset.caMic = has ? '' : '1';
    }
    comp.__caSyncMic = syncMic;
    input.addEventListener('input', function () {
      setTimeout(syncMic, 0);
    });
    send.addEventListener('click', function (e) {
      if (send.dataset.caMic) {
        e.preventDefault(); e.stopImmediatePropagation();
        startInlineRec(comp);
      } else if (input.value.trim() ||
          document.querySelector('[data-fn-msg^="tmp_"]')) {
        /* envio comecou (o handler da sala ja limpou o campo
           e pintou a bolha otimista): trava ate ela sair */
        roomSending = true;
        syncMic();
      }
    }, true);
    input.addEventListener('keydown', function (e) {
      /* Enter envia so fora do toque (mesma regra da sala) */
      if (e.key === 'Enter' && !e.shiftKey &&
          (input.value.trim() ||
            document.querySelector('[data-fn-msg^="tmp_"]')) &&
          !(window.matchMedia &&
            window.matchMedia('(pointer: coarse)').matches)) {
        roomSending = true;
        syncMic();
      }
    });
    wireMicHold(send, comp);
    syncMic();
  }
  /* DM 1-1 com EXATAMENTE o composer do grupo/canal (dono
     26/12 01:03, print Android): clipe redondo, pilula Mensagem
     com figurinha dentro, mic que vira enviar. Fora o botao +
     duplicado e emoji/mic/enviar espremidos dentro da pilula.
     Idempotente a cada tick: o React recria botoes ao digitar. */
  function enhanceDmComposer() {
    var wrap = document.querySelector('.x-dm-composer-wrap');
    if (!wrap) return;
    var input = wrap.querySelector('textarea, input[type="text"]');
    var bar = wrap.querySelector('.x-dm-input-bar');
    var pill = wrap.querySelector('.x-dm-input-pill');
    if (!input || !bar || !pill) return;
    if (input.placeholder !== 'Mensagem') input.placeholder = 'Mensagem';
    /* NUNCA mover nos do React (enviar/figurinha dentro da pilula
       quebrava a reconciliacao ao apagar texto: tela preta).
       Originais escondidos; controles nossos sao clones na barra. */
    var attach = bar.querySelector('.scorp-dm-media-btn');
    if (attach) attach.style.display = 'none';
    var actions = pill.querySelector('.scorp-dm-pill-actions');
    if (actions) actions.style.display = 'none';
    var origSend = wrap.querySelector('.x-dm-send-btn');
    if (origSend) origSend.style.display = 'none';
    var oldSticker = pill.querySelector('.ca-sticker-btn');
    if (oldSticker) oldSticker.remove();
    if (!bar.querySelector('.ca-clip')) {
      var clip = document.createElement('button');
      clip.type = 'button';
      clip.className = 'ca-round ca-clip';
      clip.setAttribute('aria-label', 'Anexos e reunião');
      clip.innerHTML = ICON.plus;
      clip.addEventListener('click', function () {
        openPlusMenu(clip);
      });
      bar.insertBefore(clip, bar.firstChild);
    }
    /* figurinhazinha do canto fora (dono 13:08): figurinhas
       ficam no menu do +; composer so + / campo / enviar-mic */
    var cornerSticker = bar.querySelector('.ca-dm-sticker');
    if (cornerSticker) cornerSticker.remove();
    var send = bar.querySelector('.ca-dm-send-clone');
    if (!send) {
      send = document.createElement('button');
      send.type = 'button';
      send.className = 'ca-round ca-dm-send-clone';
      send.addEventListener('click', function () {
        if (send.dataset.caMode === 'mic') startInlineRec(bar);
        else {
          var o = wrap.querySelector('.x-dm-send-btn');
          if (o) o.click();
        }
      });
      bar.appendChild(send);
      wireMicHold(send, bar);
    }
    var has = !!input.value.trim() ||
      !!wrap.querySelector('.x-dm-attach-preview,' +
        '.scorp-dm-pending-post');
    var mode = has ? 'send' : 'mic';
    if (send.dataset.caMode !== mode) {
      send.dataset.caMode = mode;
      send.innerHTML = has ? ICON.send : ICON.mic;
      send.classList.toggle('ca-send-round', has);
      send.setAttribute('aria-label',
        has ? 'Enviar mensagem' : 'Gravar áudio');
    }
    if (send.disabled) send.disabled = false;
    if (!input.dataset.caWired) {
      input.dataset.caWired = '1';
      input.addEventListener('input', function () {
        setTimeout(enhanceDmComposer, 0);
      });
    }
  }
  function openStickers() {
    openSheet('Figurinhas', null, function (body) {
      body.innerHTML = '<p class="ca-note" style="font-size:15px;' +
        'padding-top:44px">Figurinhas em breve.<br>' +
        'O pack está sendo preparado.</p>';
    });
  }

  /* ---------- sheet de anexos (prints) ---------- */
  var TABS = [
    ['galeria', 'Galeria', ICON.img],
    ['arquivo', 'Arquivo', ICON.file],
    ['enquete', 'Enquete', ICON.poll],
    ['lista', 'Lista', ICON.list],
    ['audio', 'Áudio', ICON.audio]
  ];
  var sheetState = null;
  function closeSheet(instant) {
    var w = document.querySelector('.ca-sheet-wrap');
    if (sheetState && sheetState.cleanup) sheetState.cleanup();
    sheetState = null;
    if (!w) return;
    if (instant || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      w.remove(); return;
    }
    w.classList.add('ca-closing');
    setTimeout(function () { w.remove(); }, 200);
  }
  function openSheet(title, activeTab, renderBody, onSend) {
    closeSheet(true);
    var wrap = document.createElement('div');
    wrap.className = 'ca-sheet-wrap';
    wrap.dataset.caTitle = title;
    var noX = title === 'GIFs';
    wrap.innerHTML = '<div class="ca-sheet" role="dialog" aria-label="' +
      esc(title) + '"><div class="ca-sheet-grab"></div>' +
      '<div class="ca-sheet-head">' +
      (noX ? '<span style="flex:0 0 36px"></span>'
        : '<button type="button" class="ca-sheet-x" ' +
          'aria-label="Fechar">' + ICON.x + '</button>') +
      '<span class="ca-sheet-title">' + esc(title) + '</span>' +
      (onSend
        ? '<button type="button" class="ca-sheet-send">Enviar</button>'
        : '<span style="flex:0 0 36px"></span>') +
      '</div><div class="ca-sheet-body"></div>' +
      (activeTab
        ? '<div class="ca-tabs">' + TABS.map(function (t) {
            return '<button type="button" class="ca-tab' +
              (t[0] === activeTab ? ' on' : '') + '" data-ca-tab="' +
              t[0] + '">' + t[2] + esc(t[1]) + '</button>';
          }).join('') + '</div>'
        : '') +
      '</div>';
    document.body.appendChild(wrap);
    sheetState = { cleanup: null };
    wrap.addEventListener('click', function (e) {
      if (e.target === wrap) closeSheet();
    });
    var sheetX = wrap.querySelector('.ca-sheet-x');
    if (sheetX) sheetX.addEventListener('click', closeSheet);
    /* GIF sem X (dono 01:48): so alca; deslizar p/ baixo ou
       clicar fora fecha. */
    var grab = wrap.querySelector('.ca-sheet-grab');
    var sheetEl = wrap.querySelector('.ca-sheet');
    var dragY = null;
    [grab, wrap.querySelector('.ca-sheet-head')].forEach(
      function (el) {
        if (!el) return;
        el.style.touchAction = 'none';
        el.addEventListener('pointerdown', function (e) {
          dragY = e.clientY;
        });
        el.addEventListener('pointermove', function (e) {
          if (dragY === null) return;
          var dy = Math.max(0, e.clientY - dragY);
          sheetEl.style.transform = 'translateY(' + dy + 'px)';
        });
        el.addEventListener('pointerup', function (e) {
          if (dragY === null) return;
          var dy = e.clientY - dragY;
          dragY = null;
          sheetEl.style.transform = '';
          if (dy > 70) closeSheet();
        });
      });
    wrap.querySelectorAll('[data-ca-tab]').forEach(function (b) {
      b.addEventListener('click', function () {
        openAttach(b.dataset.caTab);
      });
    });
    var sendBtn = wrap.querySelector('.ca-sheet-send');
    if (sendBtn && onSend)
      sendBtn.addEventListener('click', function () {
        onSend(sendBtn);
      });
    renderBody(wrap.querySelector('.ca-sheet-body'), sendBtn);
    return wrap;
  }
  function caErrText(msg) {
    return /failed to fetch|networkerror|load failed/i
      .test(String(msg || ''))
      ? 'A fonte não respondeu agora. Tenta de novo em instantes.'
      : String(msg || 'Não deu agora. Tenta de novo.');
  }
  function sheetErr(body, msg) {
    msg = caErrText(msg);
    var e = body.querySelector('.ca-err');
    if (!e) {
      e = document.createElement('p');
      e.className = 'ca-err';
      body.appendChild(e);
    }
    e.textContent = msg;
  }
  function openAttach(tab) {
    if (tab === 'galeria') return tabGaleria();
    if (tab === 'arquivo') return tabArquivo();
    if (tab === 'enquete') return tabEnquete();
    if (tab === 'lista') return tabLista();
    if (tab === 'audio') return tabAudio();
  }

  function tabGaleria() {
    var chosen = [];
    openSheet('Recentes', 'galeria', function (body, sendBtn) {
      body.innerHTML =
        '<button type="button" class="ca-big-btn" data-ca-camera>' +
        '<span class="ca-file-ic">' + ICON.cam + '</span><span>' +
        'Câmera<small>Tirar foto ou gravar vídeo aqui na Scorp</small>' +
        '</span></button>' +
        '<button type="button" class="ca-big-btn" data-ca-pick>' +
        '<span class="ca-file-ic">' + ICON.img + '</span><span>' +
        'Escolher da galeria<small>Selecione uma ou várias imagens' +
        '</small></span></button>' +
        '<div class="ca-gal-grid"></div>' +
        '<input class="ca-field" data-ca-caption maxlength="2000" ' +
        'placeholder="Legenda (opcional)" style="margin-top:10px" hidden>' +
        '<input type="file" accept="image/*" multiple hidden data-ca-files>';
      var grid = body.querySelector('.ca-gal-grid');
      var files = body.querySelector('[data-ca-files]');
      var caption = body.querySelector('[data-ca-caption]');
      body.querySelector('[data-ca-camera]').addEventListener('click',
        function () { closeSheet(); openCamera(); });
      body.querySelector('[data-ca-pick]').addEventListener('click',
        function () { files.click(); });
      files.addEventListener('change', function () {
        chosen = Array.prototype.slice.call(files.files || [])
          .filter(function (f) { return /^image\//.test(f.type); })
          .slice(0, 10);
        grid.innerHTML = chosen.map(function (f, i) {
          return '<button type="button" class="ca-gal-item sel" ' +
            'data-i="' + i + '"><img src="' +
            URL.createObjectURL(f) + '" alt="">' +
            '<span class="ca-gal-sel">' + (i + 1) + '</span></button>';
        }).join('');
        grid.querySelectorAll('.ca-gal-item').forEach(function (el) {
          el.addEventListener('click', function () {
            el.classList.toggle('sel');
            syncSend();
          });
        });
        caption.hidden = !chosen.length;
        syncSend();
      });
      function syncSend() {
        var n = grid.querySelectorAll('.ca-gal-item.sel').length;
        sendBtn.classList.toggle('on', n > 0);
        sendBtn.textContent = n > 1 ? 'Enviar ' + n : 'Enviar';
      }
      body.dataset.caption = '';
      caption.addEventListener('input', function () {
        body.dataset.caption = caption.value;
      });
      body._chosen = function () {
        return Array.prototype.map.call(
          grid.querySelectorAll('.ca-gal-item.sel'),
          function (el) { return chosen[Number(el.dataset.i)]; });
      };
      body._caption = function () { return caption.value.trim(); };
    }, async function (sendBtn) {
      var body = document.querySelector('.ca-sheet-body');
      var list = body._chosen ? body._chosen() : [];
      if (!list.length) { toast('Escolha uma imagem primeiro.'); return; }
      sendBtn.disabled = true;
      sendBtn.textContent = 'Enviando…';
      try {
        for (var i = 0; i < list.length; i++) {
          var small = await compressImage(list[i], 1600, 0.82);
          var url = await uploadRaw(small.blob, 'image/jpeg');
          await sendRich({
            text: i === 0 ? body._caption() : '',
            imageUrl: url, imageW: small.width, imageH: small.height
          }, API + url);
        }
        closeSheet();
      } catch (e) {
        sendBtn.disabled = false;
        sendBtn.textContent = 'Enviar';
        sheetErr(body, e.message);
      }
    });
  }

  function tabArquivo() {
    openSheet('Arquivo', 'arquivo', function (body) {
      body.innerHTML =
        '<button type="button" class="ca-big-btn" data-ca-gal>' +
        '<span class="ca-file-ic">' + ICON.img + '</span><span>' +
        'Selecionar da Galeria</span></button>' +
        '<button type="button" class="ca-big-btn" data-ca-files-btn>' +
        '<span class="ca-file-ic">' + ICON.file + '</span><span>' +
        'Selecionar dos Arquivos</span></button>' +
        '<p class="ca-note">Envie arquivos de até 10 MB nesta conversa. ' +
        'Só quem está na conversa consegue baixar.</p>' +
        '<input type="file" hidden data-ca-file>' +
        '<input type="file" accept="image/*,video/*" hidden data-ca-galfile>';
      var file = body.querySelector('[data-ca-file]');
      var gal = body.querySelector('[data-ca-galfile]');
      body.querySelector('[data-ca-files-btn]').addEventListener(
        'click', function () { file.click(); });
      body.querySelector('[data-ca-gal]').addEventListener(
        'click', function () { gal.click(); });
      async function sendFile(f) {
        if (!f) return;
        if (f.size > 10 * 1048576) {
          sheetErr(body, 'Arquivo maior que 10 MB. Envie um menor.');
          return;
        }
        body.innerHTML = '<p class="ca-note">Enviando ' +
          esc(f.name) + ' (' + fmtSize(f.size) + ')…</p>';
        try {
          var url = await uploadRaw(f);
          var kind = /^video\//.test(f.type) ? 'video'
            : /^audio\//.test(f.type) ? 'audio' : 'file';
          await sendRich({ kind: kind, attachmentUrl: url,
            attachmentName: f.name }, f.name + ' ' + API + url);
          closeSheet();
        } catch (e) { sheetErr(body, e.message); }
      }
      file.addEventListener('change', function () {
        sendFile(file.files && file.files[0]);
      });
      gal.addEventListener('change', function () {
        sendFile(gal.files && gal.files[0]);
      });
    });
  }

  var TOGGLE_ICON = {
    showVoters: ['#0a84ff', '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>'],
    multiple: ['#ff9f0a', '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><path d="m14.5 17.5 2 2 4-4"/>'],
    allowAdd: ['#64d2ff', '<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>'],
    allowChange: ['#5e5ce6', '<path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 3v6h-6"/>'],
    shuffle: ['#bf5af2', '<circle cx="8" cy="8" r="3"/><circle cx="16" cy="16" r="3"/><circle cx="16" cy="8" r="3"/><circle cx="8" cy="16" r="3"/>'],
    quiz: ['#30d158', '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="m8.5 12.5 2.5 2.5 5-5.5"/>']
  };
  function toggleRow(id, title, desc, on) {
    var ic = TOGGLE_ICON[id] || ['#8e8e93', '<circle cx="12" cy="12" r="9"/>'];
    return '<div class="ca-toggle-row">' +
      '<span class="ca-toggle-ic" style="background:' + ic[0] + '">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" ' +
      'stroke-width="2" stroke-linecap="round" ' +
      'stroke-linejoin="round">' + ic[1] + '</svg></span>' +
      '<div><b>' + esc(title) +
      '</b><small>' + esc(desc) + '</small></div>' +
      '<button type="button" class="ca-switch' + (on ? ' on' : '') +
      '" data-ca-toggle="' + id + '" aria-label="' + esc(title) +
      '"></button></div>';
  }
  function wireToggles(body) {
    var state = {};
    body.querySelectorAll('[data-ca-toggle]').forEach(function (b) {
      state[b.dataset.caToggle] = b.classList.contains('on');
      b.addEventListener('click', function () {
        b.classList.toggle('on');
        state[b.dataset.caToggle] = b.classList.contains('on');
      });
    });
    return state;
  }

  function tabEnquete() {
    var toggles;
    openSheet('Nova Enquete', 'enquete', function (body) {
      body.innerHTML =
        '<p class="ca-label">Pergunta</p>' +
        '<input class="ca-field" data-ca-q maxlength="200" ' +
        'placeholder="Faça uma Pergunta">' +
        '<input class="ca-field" data-ca-desc maxlength="280" ' +
        'placeholder="Adicionar Descrição (opcional)">' +
        '<p class="ca-label">Opções</p>' +
        '<div data-ca-opts>' +
        '<input class="ca-field" data-ca-opt maxlength="100" ' +
        'placeholder="Opção">' +
        '<input class="ca-field" data-ca-opt maxlength="100" ' +
        'placeholder="Opção"></div>' +
        '<button type="button" class="ca-big-btn" data-ca-add-opt>' +
        '<span style="font-size:20px;padding:0 8px">+</span><span>' +
        'Adicionar uma Opção<small>Adicione até 12 opções</small>' +
        '</span></button>' +
        '<p class="ca-label">Configurações</p>' +
        toggleRow('showVoters', 'Mostrar Quem Votou',
          'Mostrar nomes de quem votou em cada opção', true) +
        toggleRow('multiple', 'Permitir Várias Respostas',
          'É possível selecionar várias opções', false) +
        toggleRow('allowAdd', 'Permitir Adição de Opções',
          'Participantes podem sugerir novas opções', false) +
        toggleRow('allowChange', 'Alteração de Votos',
          'Permitir alterações de votos', true) +
        toggleRow('shuffle', 'Embaralhar Opções',
          'As respostas têm ordem aleatória para cada usuário', false) +
        toggleRow('quiz', 'Definir Resposta Correta',
          'A primeira opção é a correta (quiz)', false) +
        '<p class="ca-label">Duração (opcional)</p>' +
        '<input class="ca-field" data-ca-duration type="number" ' +
        'min="1" max="10080" placeholder="Minutos até encerrar">';
      toggles = wireToggles(body);
      body.querySelector('[data-ca-add-opt]').addEventListener(
        'click', function () {
          var opts = body.querySelectorAll('[data-ca-opt]');
          if (opts.length >= 12) {
            toast('Máximo de 12 opções.'); return;
          }
          var input = document.createElement('input');
          input.className = 'ca-field';
          input.dataset.caOpt = '';
          input.maxLength = 100;
          input.placeholder = 'Opção';
          body.querySelector('[data-ca-opts]').appendChild(input);
          input.focus();
        });
    }, async function (sendBtn) {
      var body = document.querySelector('.ca-sheet-body');
      var q = body.querySelector('[data-ca-q]').value.trim();
      var desc = body.querySelector('[data-ca-desc]').value.trim();
      var opts = Array.prototype.map.call(
        body.querySelectorAll('[data-ca-opt]'),
        function (i) { return i.value.trim(); }).filter(Boolean);
      if (!q) { sheetErr(body, 'Escreva a pergunta.'); return; }
      if (opts.length < 2) {
        sheetErr(body, 'Coloque pelo menos 2 opções.'); return;
      }
      var dur = Number(body.querySelector('[data-ca-duration]').value);
      sendBtn.disabled = true;
      try {
        await sendRich({ kind: 'poll', poll: {
          question: q, description: desc, options: opts,
          showVoters: !!toggles.showVoters,
          multiple: !!toggles.multiple,
          allowAdd: !!toggles.allowAdd,
          allowChange: !!toggles.allowChange,
          shuffle: !!toggles.shuffle,
          correctIndexes: toggles.quiz ? [0] : [],
          durationMin: dur > 0 ? dur : null
        } }, 'Enquete: ' + q + '\n' + opts.map(function (o, i) {
          return (i + 1) + '. ' + o;
        }).join('\n'));
        closeSheet();
      } catch (e) {
        sendBtn.disabled = false;
        sheetErr(body, e.message);
      }
    });
  }

  function tabLista() {
    openSheet('Nova Lista', 'lista', function (body) {
      body.innerHTML =
        '<input class="ca-field" data-ca-title maxlength="120" ' +
        'placeholder="Título da lista">' +
        '<p class="ca-label">Itens</p>' +
        '<div data-ca-items>' +
        '<input class="ca-field" data-ca-item maxlength="120" ' +
        'placeholder="Item">' +
        '<input class="ca-field" data-ca-item maxlength="120" ' +
        'placeholder="Item"></div>' +
        '<button type="button" class="ca-big-btn" data-ca-add-item>' +
        '<span style="font-size:20px;padding:0 8px">+</span><span>' +
        'Adicionar item<small>Até 30 itens; todo mundo pode marcar' +
        '</small></span></button>';
      body.querySelector('[data-ca-add-item]').addEventListener(
        'click', function () {
          if (body.querySelectorAll('[data-ca-item]').length >= 30) {
            toast('Máximo de 30 itens.'); return;
          }
          var input = document.createElement('input');
          input.className = 'ca-field';
          input.dataset.caItem = '';
          input.maxLength = 120;
          input.placeholder = 'Item';
          body.querySelector('[data-ca-items]').appendChild(input);
          input.focus();
        });
    }, async function (sendBtn) {
      var body = document.querySelector('.ca-sheet-body');
      var title = body.querySelector('[data-ca-title]').value.trim();
      var items = Array.prototype.map.call(
        body.querySelectorAll('[data-ca-item]'),
        function (i) { return i.value.trim(); }).filter(Boolean);
      if (!title) { sheetErr(body, 'Dá um título para a lista.'); return; }
      if (!items.length) {
        sheetErr(body, 'Coloque pelo menos 1 item.'); return;
      }
      sendBtn.disabled = true;
      try {
        await sendRich({ kind: 'checklist',
          checklist: { title: title, items: items } },
          'Lista: ' + title + '\n' + items.map(function (i) {
            return '☐ ' + i;
          }).join('\n'));
        closeSheet();
      } catch (e) {
        sendBtn.disabled = false;
        sheetErr(body, e.message);
      }
    });
  }

  function tabAudio() {
    openSheet('Áudio', 'audio', function (body) {
      body.innerHTML =
        '<p class="ca-note" style="padding-top:26px">Grave um áudio ' +
        'nesta conversa, igual mensagem de voz.</p>' +
        '<div style="text-align:center;padding:14px">' +
        '<button type="button" class="ca-shutter" data-ca-rec ' +
        'style="background:#1d9bf0;border-color:rgba(127,127,127,.4)!important" ' +
        'aria-label="Gravar"></button>' +
        '<p data-ca-rec-status style="font-weight:600;margin:14px 0 0">' +
        'Toque para gravar</p></div>' +
        '<div data-ca-rec-preview></div>';
      var btn = body.querySelector('[data-ca-rec]');
      var status = body.querySelector('[data-ca-rec-status]');
      var recorder = null, chunks = [], startedAt = 0, timer = null;
      btn.addEventListener('click', async function () {
        if (recorder && recorder.state === 'recording') {
          recorder.stop(); return;
        }
        if (!navigator.mediaDevices ||
            !navigator.mediaDevices.getUserMedia ||
            typeof MediaRecorder === 'undefined') {
          sheetErr(body, 'Este aparelho não permite gravar áudio ' +
            'no navegador.');
          return;
        }
        try {
          var stream = await navigator.mediaDevices
            .getUserMedia({ audio: true });
          chunks = [];
          recorder = new MediaRecorder(stream);
          recorder.ondataavailable = function (e) {
            if (e.data.size) chunks.push(e.data);
          };
          recorder.onstop = function () {
            clearInterval(timer);
            stream.getTracks().forEach(function (t) { t.stop(); });
            btn.classList.remove('rec');
            var dur = (Date.now() - startedAt) / 1000;
            var blob = new Blob(chunks,
              { type: recorder.mimeType || 'audio/webm' });
            status.textContent = 'Gravado · ' + fmtDur(dur);
            var prev = body.querySelector('[data-ca-rec-preview]');
            prev.innerHTML =
              '<audio controls src="' + URL.createObjectURL(blob) +
              '" style="width:100%"></audio>' +
              '<button type="button" class="ca-big-btn" ' +
              'data-ca-rec-send style="justify-content:center;' +
              'background:#1d9bf0;color:#fff;margin-top:10px">' +
              'Enviar áudio</button>';
            prev.querySelector('[data-ca-rec-send]')
              .addEventListener('click', async function () {
                this.disabled = true;
                this.textContent = 'Enviando…';
                try {
                  var ext = (blob.type.indexOf('mp4') >= 0 ||
                    blob.type.indexOf('m4a') >= 0) ? 'm4a' : 'webm';
                  var url = await uploadRaw(blob, blob.type);
                  await sendRich({ kind: 'audio', attachmentUrl: url,
                    attachmentName: 'audio.' + ext,
                    durationSec: Math.round(dur) },
                    'Áudio: ' + API + url);
                  closeSheet();
                } catch (e) { sheetErr(body, e.message); }
              });
          };
          startedAt = Date.now();
          recorder.start();
          btn.classList.add('rec');
          status.innerHTML = '<span class="ca-rec-dot"></span> ' +
            'Gravando 0:00 — toque para parar';
          timer = setInterval(function () {
            status.innerHTML = '<span class="ca-rec-dot"></span> ' +
              'Gravando ' + fmtDur((Date.now() - startedAt) / 1000) +
              ' — toque para parar';
          }, 500);
        } catch (e) {
          sheetErr(body, 'Sem permissão de microfone não dá para ' +
            'gravar. Libere nas configurações do navegador.');
        }
      });
    });
  }

  /* ---------- camera propria fullscreen + editor ---------- */
  async function openCamera() {
    if (!navigator.mediaDevices ||
        !navigator.mediaDevices.getUserMedia) {
      toast('Sem câmera neste aparelho — use a galeria.');
      openAttach('galeria');
      return;
    }
    var mode = 'foto', facing = 'environment', stream = null;
    var recorder = null, chunks = [], recStarted = 0;
    var el = document.createElement('div');
    el.className = 'ca-cam';
    el.innerHTML =
      '<div class="ca-cam-top">' +
      '<button type="button" class="ca-cam-btn" data-ca-cam-x ' +
      'aria-label="Fechar câmera">' + ICON.x + '</button>' +
      '<span data-ca-cam-status style="font-weight:600"></span>' +
      '<button type="button" class="ca-cam-btn" data-ca-flip ' +
      'aria-label="Virar câmera"><svg viewBox="0 0 24 24" fill="none" ' +
      'stroke="currentColor" stroke-width="2" stroke-linecap="round" ' +
      'stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 15.36-6.36L21 8"/>' +
      '<path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15.36 6.36L3 16"/>' +
      '<path d="M3 21v-5h5"/></svg></button></div>' +
      '<video autoplay playsinline muted></video>' +
      '<div class="ca-cam-bottom">' +
      '<div class="ca-cam-zoom">' +
      '<button type="button" data-ca-zoom="0.5">0.5</button>' +
      '<button type="button" class="on" data-ca-zoom="1">1×</button>' +
      '<button type="button" data-ca-zoom="2">2</button></div>' +
      '<div class="ca-cam-row">' +
      '<span style="width:74px"></span>' +
      '<button type="button" class="ca-shutter" data-ca-shutter ' +
      'aria-label="Capturar"></button>' +
      '<span style="width:74px"></span></div>' +
      '<div class="ca-cam-modes">' +
      '<button type="button" data-ca-mode="video">VÍDEO</button>' +
      '<button type="button" class="on" data-ca-mode="foto">FOTO</button>' +
      '</div></div>';
    document.body.appendChild(el);
    var video = el.querySelector('video');
    var status = el.querySelector('[data-ca-cam-status]');
    function stopStream() {
      if (stream) stream.getTracks().forEach(function (t) { t.stop(); });
      stream = null;
    }
    function close() { stopStream(); el.remove(); }
    async function start() {
      stopStream();
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: facing }, audio: mode === 'video'
        });
        video.srcObject = stream;
        status.textContent = '';
      } catch (e) {
        status.textContent = '';
        close();
        toast('Sem permissão de câmera. Libere nas configurações ' +
          'do navegador ou use a galeria.');
        openAttach('galeria');
      }
    }
    el.querySelector('[data-ca-cam-x]').addEventListener('click', close);
    el.querySelector('[data-ca-flip]').addEventListener('click',
      function () {
        facing = facing === 'environment' ? 'user' : 'environment';
        start();
      });
    el.querySelectorAll('[data-ca-mode]').forEach(function (b) {
      b.addEventListener('click', function () {
        mode = b.dataset.caMode;
        el.querySelectorAll('[data-ca-mode]').forEach(function (x) {
          x.classList.toggle('on', x === b);
        });
        start();
      });
    });
    el.querySelectorAll('[data-ca-zoom]').forEach(function (b) {
      b.addEventListener('click', async function () {
        el.querySelectorAll('[data-ca-zoom]').forEach(function (x) {
          x.classList.toggle('on', x === b);
        });
        var z = Number(b.dataset.caZoom);
        var track = stream && stream.getVideoTracks()[0];
        var caps = track && track.getCapabilities
          ? track.getCapabilities() : {};
        if (track && caps.zoom) {
          try {
            await track.applyConstraints({
              advanced: [{ zoom: Math.min(caps.zoom.max,
                Math.max(caps.zoom.min, z)) }]
            });
            video.style.transform = '';
            return;
          } catch (e) { /* cai no zoom visual */ }
        }
        video.style.transform = z === 1 ? '' : 'scale(' + z + ')';
      });
    });
    var shutter = el.querySelector('[data-ca-shutter]');
    shutter.addEventListener('click', function () {
      if (mode === 'foto') {
        var c = document.createElement('canvas');
        c.width = video.videoWidth || 1280;
        c.height = video.videoHeight || 720;
        c.getContext('2d').drawImage(video, 0, 0, c.width, c.height);
        close();
        openEditor(c);
        return;
      }
      if (recorder && recorder.state === 'recording') {
        recorder.stop(); return;
      }
      if (typeof MediaRecorder === 'undefined') {
        toast('Este aparelho não grava vídeo no navegador.');
        return;
      }
      chunks = [];
      recorder = new MediaRecorder(stream);
      recorder.ondataavailable = function (e) {
        if (e.data.size) chunks.push(e.data);
      };
      recorder.onstop = async function () {
        shutter.classList.remove('rec');
        var dur = (Date.now() - recStarted) / 1000;
        var blob = new Blob(chunks,
          { type: recorder.mimeType || 'video/webm' });
        close();
        if (blob.size > 15 * 1048576) {
          toast('Vídeo maior que 15 MB. Grave um mais curto.');
          return;
        }
        toast('Enviando vídeo…');
        try {
          var url = await uploadRaw(blob, blob.type);
          await sendRich({ kind: 'video', attachmentUrl: url,
            attachmentName: 'video.' +
              (blob.type.indexOf('mp4') >= 0 ? 'mp4' : 'webm'),
            durationSec: Math.round(dur) }, 'Vídeo: ' + API + url);
          toast('Vídeo enviado');
        } catch (e) { toast(e.message); }
      };
      recStarted = Date.now();
      recorder.start();
      shutter.classList.add('rec');
      status.textContent = 'Gravando… toque para parar';
    });
    start();
  }

  /* Personalizar imagem fullscreen: girar, filtros, legenda */
  function openEditor(sourceCanvas) {
    var rotation = 0, filter = 'none';
    var el = document.createElement('div');
    el.className = 'ca-cam';
    el.innerHTML =
      '<div class="ca-cam-top">' +
      '<button type="button" class="ca-cam-btn" data-ca-ed-x ' +
      'aria-label="Fechar">' + ICON.x + '</button>' +
      '<span style="font-weight:700">Personalizar imagem</span>' +
      '<button type="button" class="ca-sheet-send on" data-ca-ed-send>' +
      'Enviar</button></div>' +
      '<div class="ca-editor-img"></div>' +
      '<div class="ca-editor-tools">' +
      '<button type="button" data-ca-ed-rotate>Girar</button>' +
      '<button type="button" class="on" data-ca-ed-filter="none">Normal</button>' +
      '<button type="button" data-ca-ed-filter="grayscale(1)">Preto e branco</button>' +
      '<button type="button" data-ca-ed-filter="sepia(.7)">Sépia</button>' +
      '<button type="button" data-ca-ed-filter="saturate(1.7)">Vivo</button>' +
      '<button type="button" data-ca-ed-filter="contrast(1.25) brightness(1.05)">Contraste</button>' +
      '</div>' +
      '<div style="padding:4px 16px calc(16px + env(safe-area-inset-bottom))">' +
      '<input class="ca-field" data-ca-ed-caption maxlength="2000" ' +
      'placeholder="Legenda (opcional)" ' +
      'style="background:rgba(60,60,66,.9);color:#fff;margin:0"></div>';
    document.body.appendChild(el);
    var holder = el.querySelector('.ca-editor-img');
    function render() {
      var c = document.createElement('canvas');
      var swap = rotation % 180 !== 0;
      c.width = swap ? sourceCanvas.height : sourceCanvas.width;
      c.height = swap ? sourceCanvas.width : sourceCanvas.height;
      var ctx = c.getContext('2d');
      ctx.filter = filter;
      ctx.translate(c.width / 2, c.height / 2);
      ctx.rotate(rotation * Math.PI / 180);
      ctx.drawImage(sourceCanvas, -sourceCanvas.width / 2,
        -sourceCanvas.height / 2);
      holder.innerHTML = '';
      holder.appendChild(c);
      return c;
    }
    var current = render();
    el.querySelector('[data-ca-ed-x]').addEventListener('click',
      function () { el.remove(); });
    el.querySelector('[data-ca-ed-rotate]').addEventListener('click',
      function () {
        rotation = (rotation + 90) % 360;
        current = render();
      });
    el.querySelectorAll('[data-ca-ed-filter]').forEach(function (b) {
      b.addEventListener('click', function () {
        filter = b.dataset.caEdFilter;
        el.querySelectorAll('[data-ca-ed-filter]').forEach(
          function (x) { x.classList.toggle('on', x === b); });
        current = render();
      });
    });
    el.querySelector('[data-ca-ed-send]').addEventListener('click',
      async function () {
        var btn = this;
        btn.disabled = true;
        btn.textContent = 'Enviando…';
        try {
          var blob = await new Promise(function (resolve) {
            var scale = Math.min(1, 1600 /
              Math.max(current.width, current.height));
            if (scale >= 1) {
              current.toBlob(resolve, 'image/jpeg', 0.85);
              return;
            }
            var c2 = document.createElement('canvas');
            c2.width = Math.round(current.width * scale);
            c2.height = Math.round(current.height * scale);
            c2.getContext('2d').drawImage(current, 0, 0,
              c2.width, c2.height);
            c2.toBlob(resolve, 'image/jpeg', 0.85);
          });
          var url = await uploadRaw(blob, 'image/jpeg');
          await sendRich({
            text: el.querySelector('[data-ca-ed-caption]')
              .value.trim(),
            imageUrl: url, imageW: current.width,
            imageH: current.height
          }, API + url);
          el.remove();
        } catch (e) {
          btn.disabled = false;
          btn.textContent = 'Enviar';
          toast(e.message);
        }
      });
  }


  /* ---------- menu do + igual print X (dono 26/12 01:08) ----------
     Barra continua a mesma aprovada; so a abertura muda:
     Reuniao / Emoji / GIF / Carregar, subindo do botao. */
  function closePlusMenu() {
    /* Fecha de vez: remove TODOS os menus + do DOM (duplicado
       atras de folha ressuscitava). Nenhum observer reanexa. */
    document.querySelectorAll('.ca-plus-menu').forEach(function (m) {
      m.dataset.caClosedIntentional = '1';
      m.remove();
    });
    document.removeEventListener('pointerdown', plusOutside, true);
  }
  function plusOutside(e) {
    if (!e.target.closest || !e.target.closest('.ca-plus-menu'))
      closePlusMenu();
  }
  /* ---------- Reuniao: videochamada dentro da mensagem ----------
     Audio e video (WebRTC), compartilhar tela e post, tudo na
     pagina da reuniao dentro da conversa. Nao e Space. */
  var callState = null;
  function callRoomId() {
    var rid = roomIdFromHash();
    if (rid) return 'room:' + rid;
    var m = /^#messages\/([^/?]+)/.exec(location.hash || '');
    if (m) return 'dm:' + decodeURIComponent(m[1]);
    return 'dm:' + (location.hash || 'chat');
  }
  /* link compartilhado na Reuniao: so https (javascript: e
     afins nunca viram href clicavel, nem vindos de outro peer) */
  function httpsUrl(raw) {
    try {
      var u = new URL(String(raw || '').trim());
      return u.protocol === 'https:' ? u.href : null;
    } catch (e) { return null; }
  }
  function callSignal(type, to, payload) {
    if (!callState) return Promise.resolve();
    return api('/api/call/signal', 'POST', {
      room: callState.room, type: type, to: to || '',
      payload: payload || {}
    }).catch(function () {});
  }
  function callTile(id, label, stream, muted) {
    var grid = document.querySelector('.ca-call-grid');
    if (!grid) return null;
    var tile = grid.querySelector('[data-call-peer="' + id + '"]');
    if (!tile) {
      tile = document.createElement('div');
      tile.className = 'ca-call-tile';
      tile.dataset.callPeer = id;
      tile.innerHTML = '<video autoplay playsinline></video>' +
        '<span></span>';
      grid.appendChild(tile);
    }
    tile.querySelector('span').textContent = label || 'Participante';
    var v = tile.querySelector('video');
    v.muted = !!muted;
    if (stream && v.srcObject !== stream) v.srcObject = stream;
    return tile;
  }
  function callPeer(peerId, label, initiator) {
    if (!callState || callState.peers[peerId])
      return callState && callState.peers[peerId];
    var pc = new RTCPeerConnection({
      iceServers: [{ urls: 'stun:stun.l.google.com:19302' }]
    });
    var peer = { pc: pc, label: label || 'Participante' };
    callState.peers[peerId] = peer;
    callState.stream.getTracks().forEach(function (t) {
      pc.addTrack(t, callState.stream);
    });
    pc.ontrack = function (e) {
      callTile(peerId, peer.label, e.streams[0], false);
      var st = document.querySelector('.ca-call-status');
      if (st) st.textContent = 'Na reunião';
    };
    pc.onicecandidate = function (e) {
      if (e.candidate)
        callSignal('ice', peerId, { candidate: e.candidate.toJSON() });
    };
    pc.onconnectionstatechange = function () {
      if (/disconnected|failed|closed/.test(pc.connectionState)) {
        var tile = document.querySelector(
          '[data-call-peer="' + peerId + '"]');
        if (tile) tile.remove();
        delete callState.peers[peerId];
      }
    };
    if (initiator) {
      pc.createOffer().then(function (offer) {
        return pc.setLocalDescription(offer).then(function () {
          callSignal('offer', peerId, { sdp: pc.localDescription });
        });
      }).catch(function () {});
    }
    return peer;
  }
  async function callHandle(item) {
    if (!callState) return;
    var from = item.from;
    if (item.type === 'join') {
      /* quem ja estava chama quem entrou */
      callPeer(from, item.fromName, true);
    } else if (item.type === 'offer') {
      var peer = callPeer(from, item.fromName, false);
      await peer.pc.setRemoteDescription(item.payload.sdp);
      var answer = await peer.pc.createAnswer();
      await peer.pc.setLocalDescription(answer);
      callSignal('answer', from, { sdp: peer.pc.localDescription });
    } else if (item.type === 'answer') {
      var p2 = callState.peers[from];
      if (p2) await p2.pc.setRemoteDescription(item.payload.sdp);
    } else if (item.type === 'ice') {
      var p3 = callState.peers[from];
      if (p3 && item.payload.candidate)
        p3.pc.addIceCandidate(item.payload.candidate).catch(function () {});
    } else if (item.type === 'share-post') {
      var box = document.querySelector('.ca-call-shared');
      var sharedUrl = httpsUrl(item.payload && item.payload.url);
      if (box && sharedUrl) {
        box.hidden = false;
        box.innerHTML = '<b>Post compartilhado</b>' +
          '<a href="' + esc(sharedUrl) +
          '" rel="noopener noreferrer">' + esc(sharedUrl) + '</a>';
      }
    } else if (item.type === 'leave') {
      var p4 = callState.peers[from];
      if (p4) { p4.pc.close(); delete callState.peers[from]; }
      var tile = document.querySelector('[data-call-peer="' + from + '"]');
      if (tile) tile.remove();
    }
  }
  function endCall() {
    if (!callState) return;
    var st = callState;
    callState = null;
    clearInterval(st.poll);
    api('/api/call/signal', 'POST', {
      room: st.room, type: 'leave', to: '', payload: {}
    }).catch(function () {});
    Object.values(st.peers).forEach(function (p) { p.pc.close(); });
    st.stream.getTracks().forEach(function (t) { t.stop(); });
    if (st.screen) st.screen.getTracks().forEach(function (t) { t.stop(); });
    var el = document.querySelector('.ca-call-page');
    if (el) el.remove();
  }
  async function openReuniao() {
    if (callState) return;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      toast('Este aparelho não liberou câmera/microfone aqui.');
      return;
    }
    var stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user' }, audio: true
      });
    } catch (e) {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      } catch (e2) {
        toast('Permita câmera e microfone para entrar na reunião.');
        return;
      }
    }
    var page = document.createElement('div');
    page.className = 'ca-call-page';
    page.setAttribute('role', 'dialog');
    page.setAttribute('aria-label', 'Reunião na conversa');
    page.innerHTML =
      '<div class="ca-call-head"><b>Reunião</b>' +
      '<span class="ca-call-status">Esperando a outra pessoa entrar…</span></div>' +
      '<div class="ca-call-shared" hidden></div>' +
      '<div class="ca-call-grid"></div>' +
      '<div class="ca-call-bar">' +
      '<button type="button" data-call="mic" aria-label="Microfone">' + ICON.mic + '</button>' +
      '<button type="button" data-call="cam" aria-label="Câmera">' + ICON.video + '</button>' +
      '<button type="button" data-call="screen" aria-label="Compartilhar tela">' + ICON.upload + '</button>' +
      '<button type="button" data-call="post" aria-label="Compartilhar post">' + ICON.img + '</button>' +
      '<button type="button" data-call="end" class="ca-call-end" aria-label="Sair da reunião">' + ICON.x + '</button>' +
      '</div>';
    document.body.appendChild(page);
    callState = {
      room: callRoomId(), stream: stream, peers: {}, seq: 0,
      poll: null, screen: null
    };
    callTile('me', 'Você', stream, true);
    page.addEventListener('click', async function (e) {
      var b = e.target.closest('[data-call]');
      if (!b || !callState) return;
      var act = b.dataset.call;
      if (act === 'end') { endCall(); return; }
      if (act === 'mic') {
        stream.getAudioTracks().forEach(function (t) { t.enabled = !t.enabled; });
        b.classList.toggle('off', !stream.getAudioTracks()[0]?.enabled);
      } else if (act === 'cam') {
        var vt = stream.getVideoTracks()[0];
        if (vt) { vt.enabled = !vt.enabled; b.classList.toggle('off', !vt.enabled); }
        else toast('Reunião só com áudio neste aparelho.');
      } else if (act === 'screen') {
        if (!navigator.mediaDevices.getDisplayMedia) {
          toast('Compartilhar tela não é suportado neste aparelho.');
          return;
        }
        try {
          var screen = await navigator.mediaDevices.getDisplayMedia({ video: true });
          callState.screen = screen;
          var track = screen.getVideoTracks()[0];
          Object.values(callState.peers).forEach(function (p) {
            var sender = p.pc.getSenders().find(function (s) {
              return s.track && s.track.kind === 'video';
            });
            if (sender) sender.replaceTrack(track);
          });
          callTile('me', 'Sua tela', screen, true);
          track.onended = function () {
            var cam = stream.getVideoTracks()[0];
            Object.values(callState.peers).forEach(function (p) {
              var sender = p.pc.getSenders().find(function (s) {
                return s.track && s.track.kind === 'video';
              });
              if (sender && cam) sender.replaceTrack(cam);
            });
            callTile('me', 'Você', stream, true);
          };
        } catch (err) {}
      } else if (act === 'post') {
        var rawUrl = prompt('Cole o link do post para compartilhar na reunião:');
        if (!rawUrl) return;
        var url = httpsUrl(rawUrl);
        if (!url) {
          toast('Cole um link https:// válido para compartilhar.');
          return;
        }
        var box = page.querySelector('.ca-call-shared');
        box.hidden = false;
        box.innerHTML = '<b>Post compartilhado</b>' +
          '<a href="' + esc(url) +
          '" rel="noopener noreferrer">' + esc(url) + '</a>';
        callSignal('share-post', '', { url: url });
      }
    });
    await callSignal('join', '', {});
    /* convite na propria conversa para a outra pessoa participar ali */
    try {
      await sendRich({ kind: 'text',
        text: '📹 Reunião aberta nesta conversa. Toque em + → Reunião para participar.' },
        '📹 Reunião aberta nesta conversa. Toque em + → Reunião para participar.');
    } catch (e) {}
    callState.poll = setInterval(async function () {
      if (!callState) return;
      try {
        var d = await api('/api/call/signal?room=' +
          encodeURIComponent(callState.room) +
          '&after=' + callState.seq);
        (d.items || []).forEach(function (item) {
          callState.seq = Math.max(callState.seq, item.seq);
          callHandle(item).catch(function () {});
        });
        if (d.latestSeq) callState.seq = Math.max(callState.seq, d.latestSeq);
      } catch (e) {}
    }, 1200);
  }

  function openPlusMenu(anchor) {
    if (document.querySelector('.ca-plus-menu')) {
      closePlusMenu(); return;
    }
    var r = anchor.getBoundingClientRect();
    var m = document.createElement('div');
    m.className = 'ca-plus-menu';
    m.setAttribute('role', 'menu');
    m.innerHTML =
      '<button type="button" data-ca-plus="reuniao">' + ICON.video +
        'Reunião</button>' +
      '<button type="button" data-ca-plus="gif">' +
        '<span class="ca-plus-gif">GIF</span>GIF</button>' +
      '<button type="button" data-ca-plus="figurinhas">' +
        ICON.sticker + 'Figurinhas</button>' +
      '<button type="button" data-ca-plus="carregar">' + ICON.upload +
        'Carregar</button>';
    m.style.left = Math.max(10, r.left) + 'px';
    m.style.bottom = (window.innerHeight - r.top + 12) + 'px';
    document.body.appendChild(m);
    setTimeout(function () {
      document.addEventListener('pointerdown', plusOutside, true);
    }, 0);
    m.addEventListener('click', function (e) {
      var b = e.target.closest('[data-ca-plus]');
      if (!b) return;
      var act = b.dataset.caPlus;
      closePlusMenu();
      if (act === 'carregar') openAttach('galeria');
      else if (act === 'gif') openGifs();
      else if (act === 'figurinhas') openStickers();
      else if (act === 'reuniao') {
        /* Reuniao = videochamada aberta na propria mensagem,
           participante entra ali. Nao e Space (dono 13:09). */
        openReuniao();
      }
    });
  }

  /* GIFs igual print: busca em pilula + grade masonry, tocar envia.
     GIPHY so com chave do usuario no aparelho; sem chave, Imgflip
     e MemeStack (fontes ja ligadas, sem chave). */
  function openGifs() {
    openSheet('GIFs', null, function (body) { /* sem X: so alca */
      body.innerHTML =
        '<div class="ca-gif-search">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
        'stroke-width="2" stroke-linecap="round"><circle cx="11" ' +
        'cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>' +
        '<input data-ca-gif-q placeholder="Buscar GIFs..." ' +
        'aria-label="Buscar GIFs"></div>' +
        '<div data-ca-gif-area></div>' +
        '<p class="ca-note" data-ca-gif-note></p>';
      var area = body.querySelector('[data-ca-gif-area]');
      var input = body.querySelector('[data-ca-gif-q]');
      var note = body.querySelector('[data-ca-gif-note]');
      var timer = null;
      async function load() {
        var q = input.value.trim().toLowerCase();
        area.innerHTML = '<p class="ca-note">Carregando…</p>';
        var items = [];
        var hasGiphy = false;
        try {
          hasGiphy = !!localStorage.getItem('scorp_giphy_key');
        } catch (e) {}
        try {
          if (hasGiphy) {
            items = await stickerFetch('giphy', q);
            note.textContent = 'Fonte: GIPHY (sua chave, neste ' +
              'aparelho).';
          } else {
            var a = await stickerFetch('imgflip', q)
              .catch(function () { return []; });
            var b = await stickerFetch('memestack', q)
              .catch(function () { return []; });
            items = a.concat(b);
            note.textContent = 'Sem chave GIPHY neste aparelho: ' +
              'mostrando Imgflip e MemeStack. Cole sua chave na ' +
              'aba GIFs das figurinhas para GIF animado do GIPHY.';
          }
        } catch (e) {
          area.innerHTML = '<p class="ca-note">' + esc(caErrText(e.message)) +
            '</p>';
          return;
        }
        if (!items.length) {
          area.innerHTML = '<p class="ca-note">Nada encontrado. ' +
            'Tenta outro termo.</p>';
          return;
        }
        area.innerHTML = '<div class="ca-gif-grid">' +
          items.map(function (it, i) {
            return '<button type="button" class="ca-gif-item" ' +
              'data-i="' + i + '" title="' + esc(it.name) + '">' +
              '<img loading="eager" decoding="async" src="' + esc(it.thumb || it.url) +
              '" alt="' + esc(it.name) +
              '" onerror="this.parentNode.remove()"></button>';
          }).join('') + '</div>';
        area.querySelectorAll('.ca-gif-item').forEach(function (el) {
          el.addEventListener('click', async function () {
            var it = items[Number(el.dataset.i)];
            try {
              await sendRich({ kind: 'sticker',
                stickerUrl: it.url, stickerSource: it.source },
                it.url);
              closeSheet();
              refreshRich(true);
            } catch (e) { sheetErr(body, e.message); }
          });
        });
      }
      input.addEventListener('input', function () {
        clearTimeout(timer);
        timer = setTimeout(load, 450);
      });
      load();
    });
  }

  /* ---------- lista Bate-papo simples (dono 26/12 01:09) ----------
     Topo: nova conversa redondo | Bate-papo | Tudo v (filtro real
     da lista unica). Busca em pilula cinza abaixo. Sem abas.
     Vazio igual print so quando nao ha conversa nenhuma. */
  var caDmFilter = 'tudo';
  var CA_FILTERS = [
    ['tudo', 'Tudo'], ['conversas', 'Conversas'],
    ['grupos', 'Grupos'], ['canais', 'Canais'],
    ['solicitacoes', 'Solicitações']
  ];
  var caFollowingHandles = null, caFollowingAt = 0;
  function loadFollowingHandles() {
    if (Date.now() - caFollowingAt < 30000) return;
    caFollowingAt = Date.now();
    api('/api/state').then(function (st) {
      var ids = {};
      (st.followingIds || []).forEach(function (id) { ids[id] = 1; });
      var set = {};
      (st.users || []).forEach(function (u) {
        if (ids[u.id]) set[String(u.username || '').toLowerCase()] = 1;
      });
      caFollowingHandles = set;
      var pane = document.querySelector('.x-dm-list-pane');
      if (pane) applyDmFilter(pane);
    }).catch(function () {});
  }
  function applyDmFilter(pane) {
    window.__caDmFilter = caDmFilter;
    if (caDmFilter === 'solicitacoes') loadFollowingHandles();
    pane.querySelectorAll('.x-dm-conv-item').forEach(function (el) {
      var show = caDmFilter === 'tudo' ||
        caDmFilter === 'conversas';
      if (caDmFilter === 'solicitacoes') {
        var h = el.querySelector('.x-dm-conv-handle');
        var handle = h ? h.textContent.replace('@', '').trim()
          .toLowerCase() : '';
        show = !caFollowingHandles ||
          !caFollowingHandles[handle];
      }
      /* nunca style.display='': isso desfazia o ocultamento das
         prefs (arquivada/excluida voltava a lista). Filtro usa
         atributo proprio; mostrar = so tirar o atributo. */
      if (show) el.removeAttribute('data-ca-filter-hide');
      else el.setAttribute('data-ca-filter-hide', '1');
    });
    pane.querySelectorAll('.ca-dm-request-row').forEach(function (el) {
      var showReq = caDmFilter === 'tudo' ||
        caDmFilter === 'conversas' ||
        caDmFilter === 'solicitacoes';
      if (showReq) el.removeAttribute('data-ca-filter-hide');
      else el.setAttribute('data-ca-filter-hide', '1');
    });
    pane.querySelectorAll('.fn-room-row').forEach(function (el) {
      var kind = el.dataset.fnRoomKind;
      var showRoom = caDmFilter === 'tudo' ||
        (caDmFilter === 'grupos' && kind === 'group') ||
        (caDmFilter === 'canais' && kind === 'channel');
      if (showRoom) el.removeAttribute('data-ca-filter-hide');
      else el.setAttribute('data-ca-filter-hide', '1');
    });
    var lbl = pane.querySelector('.ca-dm-filter-label');
    if (lbl) {
      var f = CA_FILTERS.filter(function (x) {
        return x[0] === caDmFilter;
      })[0];
      lbl.textContent = f ? f[1] : 'Tudo';
    }
  }
  function openDmFilterMenu(anchor, pane) {
    var old = document.querySelector('.ca-plus-menu');
    if (old) { closePlusMenu(); return; }
    var r = anchor.getBoundingClientRect();
    var m = document.createElement('div');
    m.className = 'ca-plus-menu';
    m.style.width = '190px';
    m.innerHTML = CA_FILTERS.map(function (f) {
      return '<button type="button" data-ca-filter="' + f[0] + '">' +
        (caDmFilter === f[0] ? ICON.check : '<span style="width:24px"></span>') +
        f[1] + '</button>';
    }).join('');
    m.style.right = Math.max(10, window.innerWidth - r.right) + 'px';
    m.style.top = (r.bottom + 8) + 'px';
    m.style.transformOrigin = 'top right';
    document.body.appendChild(m);
    setTimeout(function () {
      document.addEventListener('pointerdown', plusOutside, true);
    }, 0);
    m.addEventListener('click', function (e) {
      var b = e.target.closest('[data-ca-filter]');
      if (!b) return;
      caDmFilter = b.dataset.caFilter;
      closePlusMenu();
      /* Abas antigas apagadas do bundle: filtro e so da lista nova */
      applyDmFilter(pane);
      enhanceDmListSimple();
    });
  }
  /* Solicitacao de DM (onda 2b): o bundle nao renderiza conversa
     isRequest na lista de quem recebe — linha nossa, clique abre
     a conversa (Aceitar/Recusar ja existem la dentro). */
  var caReqAt = 0, caReqSig = '';
  function loadDmRequests(pane) {
    if (!token() || Date.now() - caReqAt < 8000) return;
    caReqAt = Date.now();
    api('/api/state').then(function (st) {
      var meId = st.currentUserId || '';
      var users = {};
      (st.users || []).forEach(function (u) { users[u.id] = u; });
      var reqs = (st.conversations || []).filter(function (c) {
        return c && c.isRequest && c.requestForUserId === meId &&
          (c.messages || []).length;
      });
      var sig = reqs.map(function (c) {
        var last = c.messages[c.messages.length - 1] || {};
        return c.id + ':' + (last.id || last.createdAt || '');
      }).join('|');
      var scroll = pane.querySelector('.x-dm-list-scroll');
      if (!scroll) return;
      var box = scroll.querySelector('.ca-dm-requests');
      if (sig === caReqSig && box) { applyDmFilter(pane); return; }
      caReqSig = sig;
      if (!box) {
        box = document.createElement('div');
        box.className = 'ca-dm-requests';
        scroll.insertBefore(box, scroll.firstChild);
        box.addEventListener('click', function (e) {
          var row = e.target.closest &&
            e.target.closest('[data-ca-request]');
          if (row) location.hash = '#messages/' +
            encodeURIComponent(row.dataset.caRequest);
        });
      }
      var GOLD = { scorp: 1, scorpe: 1, scorpsteps: 1, oscix: 1,
        muforce: 1, italo: 1, italoyy: 1 };
      box.innerHTML = reqs.map(function (c) {
        var otherId = (c.participantIds || []).filter(function (id) {
          return id !== meId;
        })[0];
        var u = users[otherId] || {};
        var last = c.messages[c.messages.length - 1] || {};
        var seal = GOLD[String(u.username || '').toLowerCase()]
          ? '#e2b719'
          : (String(u.username || '').toLowerCase() === 'italoo' ||
             u.verified === 'gray' ? '#829aab'
             : (u.verified === 'blue' ? '#1d9bf0' : ''));
        var sealHtml = seal
          ? '<svg width="16" height="16" viewBox="0 0 22 22" fill="' +
            seal + '" aria-label="Verificado"><path d="M20.396 11c-.018-.646-.215-1.275-.57-1.816-.354-.54-.852-.972-1.438-1.246.223-.607.27-1.264.14-1.897-.131-.634-.437-1.218-.882-1.687-.47-.445-1.053-.75-1.687-.882-.633-.13-1.29-.083-1.897.14-.273-.587-.704-1.086-1.245-1.44S11.647 1.62 11 1.604c-.646.017-1.273.213-1.813.568s-.969.854-1.24 1.44c-.608-.223-1.267-.272-1.902-.14-.635.13-1.22.436-1.69.882-.445.47-.749 1.055-.878 1.688-.13.633-.08 1.29.144 1.896-.587.274-1.087.705-1.443 1.245-.356.54-.555 1.17-.574 1.817.02.647.218 1.276.574 1.817.356.54.856.972 1.443 1.245-.224.606-.274 1.263-.144 1.896.13.634.433 1.218.877 1.688.47.443 1.054.747 1.687.878.633.132 1.29.084 1.897-.136.274.586.705 1.084 1.246 1.439.54.354 1.17.551 1.816.569.647-.016 1.276-.213 1.817-.567s.972-.854 1.245-1.44c.604.239 1.266.296 1.903.164.636-.132 1.22-.447 1.68-.907.46-.46.776-1.044.908-1.681s.075-1.299-.165-1.903c.586-.274 1.084-.705 1.439-1.246.354-.54.551-1.17.569-1.816zM9.662 14.85l-3.429-3.428 1.293-1.302 2.072 2.072 4.4-4.794 1.347 1.246z"/></svg>'
          : '';
        return '<button type="button" class="ca-dm-request-row" ' +
          'data-ca-request="' + esc(c.id) + '">' +
          '<img class="ca-dm-request-ava" alt="" src="' +
            esc(u.avatar || './assets/default_avatar.svg') + '">' +
          '<span class="ca-dm-request-main">' +
            '<span class="ca-dm-request-name"><span>' +
              esc(u.name || u.username || 'Pessoa') + '</span>' +
              sealHtml + '</span>' +
            '<span class="ca-dm-request-sub">@' +
              esc(u.username || '') + ' · ' +
              esc(String(last.text || 'Quer enviar uma mensagem')
                .slice(0, 80)) + '</span></span>' +
          '<span class="ca-dm-request-tag">Solicitação</span>' +
          '</button>';
      }).join('');
      applyDmFilter(pane);
      enhanceDmListSimple();
    }).catch(function () {});
  }
  function enhanceDmListSimple() {
    var pane = document.querySelector('.x-dm-list-pane');
    if (!pane) return;
    pane.classList.add('ca-dm-simple');
    var header = pane.querySelector('.x-dm-list-header');
    if (header && !header.querySelector('.ca-dm-title')) {
      var title = document.createElement('span');
      title.className = 'ca-dm-title';
      title.textContent = 'Bate-papo';
      header.appendChild(title);
      var left = header.querySelector('.x-dm-list-header-left');
      if (left) left.classList.add('ca-dm-head-left');
      var nb = document.createElement('button');
      nb.type = 'button';
      nb.className = 'ca-dm-new';
      nb.setAttribute('aria-label', 'Nova conversa');
      nb.innerHTML = ICON.msgPlus;
      nb.addEventListener('click', function () {
        var fab = document.querySelector('#fn-fab');
        if (fab) fab.click();
      });
      header.insertBefore(nb, header.firstChild);
      var fb = document.createElement('button');
      fb.type = 'button';
      fb.className = 'ca-dm-filter';
      fb.setAttribute('aria-label', 'Filtrar conversas');
      fb.innerHTML = '<span class="ca-dm-filter-label">Tudo</span>' +
        ICON.chev;
      fb.addEventListener('click', function () {
        openDmFilterMenu(fb, pane);
      });
      header.appendChild(fb);
    }
    /* busca em pilula cinza logo abaixo do topo, sempre aberta:
       o input real mora nas acoes do cabecalho (minimizado) */
    var search = pane.querySelector('.fn-dm-search') ||
      pane.querySelector('.x-dm-search-wrap .x-search-input-wrap');
    if (search) {
      search.classList.add('ca-dm-search');
      search.classList.remove('fn-search-min');
      search.classList.add('fn-search-open');
      search.style.display = '';
      var inp = search.querySelector('input');
      if (inp && inp.placeholder !== 'Buscar')
        inp.placeholder = 'Buscar';
      if (header && search.parentNode !== pane)
        pane.insertBefore(search, header.nextSibling);
      else if (header && search.previousSibling !== header)
        pane.insertBefore(search, header.nextSibling);
    }
    var host = pane.querySelector('.x-dm-search-wrap');
    if (host && !host.querySelector('input'))
      host.style.display = 'none';
    applyDmFilter(pane);
    loadDmRequests(pane);
    /* vazio igual print: so sem conversa nenhuma na lista */
    var scroll = pane.querySelector('.x-dm-list-scroll');
    var visible = 0;
    pane.querySelectorAll('.x-dm-conv-item, .fn-room-row, .ca-dm-request-row')
      .forEach(function (el) {
        if (el.style.display !== 'none' &&
            !el.hasAttribute('data-ca-filter-hide')) visible++;
      });
    var empty = pane.querySelector('.ca-dm-empty');
    var EMPTY_TXT = {
      tudo: ['Caixa de entrada vazia',
        'Enviar mensagem para alguém'],
      conversas: ['Nenhuma conversa',
        'Enviar mensagem para alguém'],
      grupos: ['Nenhum grupo', 'Crie ou entre em um grupo'],
      canais: ['Nenhum canal', 'Crie ou siga um canal'],
      solicitacoes: ['Sem solicitações de mensagem',
        'Solicitações de pessoas que você ainda não segue ' +
        'aparecerão aqui.']
    };
    if (scroll && visible === 0) {
      var txt = EMPTY_TXT[caDmFilter] || EMPTY_TXT.tudo;
      if (!empty) {
        empty = document.createElement('div');
        empty.className = 'ca-dm-empty';
        scroll.appendChild(empty);
      }
      var html = ICON.balloon + '<b>' + txt[0] + '</b>' +
        '<span>' + txt[1] + '</span>';
      if (empty.innerHTML !== html) empty.innerHTML = html;
    } else if (empty) empty.remove();
    pane.classList.toggle('ca-has-empty',
      !!pane.querySelector('.ca-dm-empty'));
    /* um so caminho p/ nova conversa: sem FAB duplicado na lista */
    var fab = document.querySelector('#fn-fab');
    var layout = document.querySelector('.x-dm-layout');
    var inChat = layout && layout.classList.contains('has-active');
    if (fab && /^#messages/.test(location.hash))
      fab.style.display = inChat ? '' : 'none';
  }

  /* ---------- loop de melhoria (leve) ---------- */
  function tick() {
    try {
      unifyList();
      lightenWall();
      enhanceDetails();
      enhanceRoomComposer();
      enhanceDmComposer();
      enhanceDmListSimple();
      if (inRoom()) refreshRich(false);
    } catch (e) { /* nunca quebrar a pagina */ }
  }
  setInterval(tick, 900);
  var tickTimer = null, tickObs = null;
  tickObs = new MutationObserver(function () {
    clearTimeout(tickTimer);
    tickTimer = setTimeout(function () {
      tickObs.disconnect();
      tick();
      tickObs.observe(document.body,
        { childList: true, subtree: true });
    }, 50);
  });
  tickObs.observe(document.body, { childList: true, subtree: true });
  tick();

  /* ---------- figurinhas: Flye / Imgflip / GIPHY / MemeStack ----------
     Imgflip get_memes e MemeStack /v1 sao publicos sem chave.
     Flye.win e GIPHY exigem chave: usa a chave do proprio usuario,
     guardada so neste aparelho; nenhuma chave de terceiro embutida. */
  var stickerCss = document.createElement('style');
  stickerCss.textContent = [
    '.ca-stk-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}',
    '.ca-stk-item{border:none!important;background:rgba(127,127,127,.14);border-radius:14px;padding:6px;cursor:pointer;aspect-ratio:1;display:flex;align-items:center;justify-content:center;overflow:hidden}',
    '.ca-stk-item img{max-width:100%;max-height:100%;border-radius:8px}',
    '.ca-stk-search{display:flex;gap:8px;margin-bottom:12px}',
    '.ca-stk-search .ca-field{margin:0;flex:1}',
    '.ca-stk-search button{border:none!important;background:#1d9bf0;color:#fff;font-family:inherit;font-weight:700;border-radius:14px;padding:0 18px;cursor:pointer}',
    '.ca-sticker-msg{width:150px;max-width:60vw;border-radius:12px;display:block}',
    '.ca-name-sticker{width:22px;height:22px;object-fit:contain;vertical-align:-5px;margin-left:4px}',
    '.ca-src-tabs{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px}',
    '.ca-src-tabs button{border:none!important;background:rgba(127,127,127,.18);color:inherit;font-family:inherit;font-weight:600;font-size:13.5px;padding:8px 14px;border-radius:999px;cursor:pointer}',
    '.ca-src-tabs button.on{background:#1d9bf0;color:#fff}'
  ].join('\n');
  document.head.appendChild(stickerCss);

  var stickerCache = {};
  async function stickerFetch(source, q) {
    var key = source + ':' + q;
    if (stickerCache[key]) return stickerCache[key];
    var items = [];
    if (source === 'imgflip') {
      var r = await fetch('https://api.imgflip.com/get_memes');
      var d = await r.json();
      items = ((d.data && d.data.memes) || [])
        .filter(function (m) {
          return !q || m.name.toLowerCase().indexOf(q) >= 0;
        }).slice(0, 30)
        .map(function (m) {
          return { url: m.url, name: m.name, source: 'imgflip' };
        });
    } else if (source === 'memestack') {
      var u = 'https://api.memestack.ai/v1/images/search?limit=24' +
        '&kind=meme' + (q ? '&q=' + encodeURIComponent(q) : '');
      var r2 = await fetch(u);
      if (!r2.ok) throw new Error('MemeStack não respondeu agora.');
      var d2 = await r2.json();
      items = (d2.images || []).map(function (i) {
        return { url: i.image_url, thumb: i.thumbnail_url || i.image_url,
          name: i.caption || 'Meme', source: 'memestack' };
      }).filter(function (i) { return i.url; });
    } else if (source === 'flye') {
      var fk = '';
      try { fk = localStorage.getItem('scorp_flye_key') || ''; } catch (e) {}
      if (!fk) throw new Error('__needkey_flye');
      var r3 = await fetch('https://flye.win/v1/stickers/search?q=' +
        encodeURIComponent(q || 'feliz') + '&limit=24',
        { headers: { Authorization: 'Bearer ' + fk } });
      if (!r3.ok) throw new Error('Flye não aceitou a chave ou não respondeu.');
      var d3 = await r3.json();
      var list = d3.stickers || d3.results || d3.data || [];
      items = list.map(function (s) {
        return { url: s.url || s.link || s.image_url || s.media_url,
          name: s.name || s.title || 'Figurinha', source: 'flye' };
      }).filter(function (i) { return i.url; });
    } else if (source === 'giphy') {
      var gk = '';
      try { gk = localStorage.getItem('scorp_giphy_key') || ''; } catch (e) {}
      if (!gk) throw new Error('__needkey_giphy');
      var gu = 'https://api.giphy.com/v1/gifs/' +
        (q ? 'search' : 'trending') + '?api_key=' +
        encodeURIComponent(gk) + '&limit=24&rating=pg-13' +
        (q ? '&q=' + encodeURIComponent(q) : '');
      var r4 = await fetch(gu);
      if (!r4.ok) throw new Error('GIPHY não aceitou a chave ou não respondeu.');
      var d4 = await r4.json();
      items = (d4.data || []).map(function (g) {
        var img = g.images && (g.images.fixed_width || g.images.original);
        return { url: img && img.url, name: g.title || 'GIF',
          source: 'giphy' };
      }).filter(function (i) { return i.url; });
    }
    stickerCache[key] = items;
    return items;
  }

  /* mode: 'send' envia na conversa; 'name' escolhe figurinha do nome */
  function openStickers() { openStickerPanel('send'); }
  function openStickerPanel(mode) {
    var sources = [
      ['flye', 'Figurinhas'], ['imgflip', 'Memes'],
      ['giphy', 'GIFs'], ['memestack', 'Memes estáticos']
    ];
    var current = 'imgflip';
    openSheet(mode === 'name'
      ? 'Figurinha ao lado do nome' : 'Figurinhas', null,
      function (body) {
        body.innerHTML =
          '<div class="ca-src-tabs">' + sources.map(function (s) {
            return '<button type="button" data-ca-src="' + s[0] + '"' +
              (s[0] === current ? ' class="on"' : '') + '>' + s[1] +
              '</button>';
          }).join('') + '</div>' +
          '<div class="ca-stk-search">' +
          '<input class="ca-field" data-ca-stk-q ' +
          'placeholder="Buscar…"><button type="button" ' +
          'data-ca-stk-go>Buscar</button></div>' +
          '<div data-ca-stk-area></div>' +
          '<p class="ca-note">Fontes: Flye.win, Imgflip, GIPHY e ' +
          'MemeStack. A imagem vem da fonte, sem ocupar o servidor ' +
          'da Scorp.</p>';
        var area = body.querySelector('[data-ca-stk-area]');
        var input = body.querySelector('[data-ca-stk-q]');
        async function load() {
          var q = input.value.trim().toLowerCase();
          area.innerHTML = '<p class="ca-note">Carregando…</p>';
          try {
            var items = await stickerFetch(current, q);
            if (!items.length) {
              area.innerHTML = '<p class="ca-note">Nada encontrado ' +
                'aqui. Tenta outro termo.</p>';
              return;
            }
            var srcLabel = { flye: 'Stickers', imgflip: 'Memes',
              giphy: 'GIFs animados',
              memestack: 'Memes estáticos' }[current] || 'Figurinhas';
            area.innerHTML = '<p class="ca-stk-section">' +
              esc(srcLabel) + '</p><div class="ca-stk-grid">' +
              items.map(function (it, i) {
                return '<button type="button" class="ca-stk-item" ' +
                  'data-i="' + i + '" title="' + esc(it.name) + '">' +
                  '<img loading="lazy" src="' +
                  esc(it.thumb || it.url) + '" alt="' +
                  esc(it.name) + '" onerror="this.parentNode.remove()">' +
                  '</button>';
              }).join('') + '</div>';
            area.querySelectorAll('.ca-stk-item').forEach(
              function (el) {
                el.addEventListener('click', async function () {
                  var it = items[Number(el.dataset.i)];
                  try {
                    if (mode === 'name') {
                      await api('/api/me/name-sticker', 'PATCH',
                        { url: it.url, source: it.source });
                      toast('Figurinha do nome atualizada');
                    } else {
                      await sendRich({ kind: 'sticker',
                        stickerUrl: it.url, stickerSource: it.source },
                        it.url);
                    }
                    closeSheet();
                    refreshRich(true);
                  } catch (e) {
                    if (e.status === 403)
                      sheetErr(body, 'Figurinha ao lado do nome é ' +
                        'só Premium. Ative o Premium ou use um ' +
                        'código de acesso.');
                    else sheetErr(body, e.message);
                  }
                });
              });
          } catch (e) {
            if (String(e.message).indexOf('__needkey_') === 0) {
              var src = e.message.replace('__needkey_', '');
              var label = src === 'flye' ? 'Flye.win' : 'GIPHY';
              area.innerHTML = '<p class="ca-note">A fonte ' + label +
                ' exige chave própria. Cole a sua chave — fica só ' +
                'neste aparelho, nunca vai para o servidor.</p>' +
                '<div class="ca-stk-search">' +
                '<input class="ca-field" data-ca-key ' +
                'placeholder="Sua chave ' + label + '">' +
                '<button type="button" data-ca-key-save>Salvar</button>' +
                '</div>';
              area.querySelector('[data-ca-key-save]')
                .addEventListener('click', function () {
                  var v = area.querySelector('[data-ca-key]')
                    .value.trim();
                  if (!v) return;
                  try {
                    localStorage.setItem('scorp_' + src + '_key', v);
                  } catch (err) {}
                  load();
                });
            } else {
              area.innerHTML = '<p class="ca-note">' +
                esc(caErrText(e.message)) + '</p>';
            }
          }
        }
        body.querySelectorAll('[data-ca-src]').forEach(function (b) {
          b.addEventListener('click', function () {
            current = b.dataset.caSrc;
            body.querySelectorAll('[data-ca-src]').forEach(
              function (x) {
                x.classList.toggle('on', x === b);
              });
            load();
          });
        });
        body.querySelector('[data-ca-stk-go]').addEventListener(
          'click', load);
        input.addEventListener('keydown', function (e) {
          if (e.key === 'Enter') load();
        });
        load();
      });
  }

  /* figurinha na bolha + ao lado do nome no chat */
  var paintRichBase = paintRich;
  paintRich = function () {
    paintRichBase();
    document.querySelectorAll('[data-fn-msg]').forEach(function (row) {
      var m = richCache.byId[row.dataset.fnMsg];
      if (!m) return;
      var bubble = row.querySelector('.fn-room-bubble');
      if (!bubble) return;
      if (m.authorNameSticker && m.authorNameSticker.url &&
          !bubble.querySelector('.ca-name-sticker')) {
        var img = document.createElement('img');
        img.className = 'ca-name-sticker';
        img.src = m.authorNameSticker.url;
        img.alt = '';
        img.title = 'Figurinha Premium';
        var author = bubble.querySelector('.fn-room-author');
        if (author) author.appendChild(img);
      }
      if (m.kind === 'sticker' && m.stickerUrl &&
          !bubble.querySelector('.ca-sticker-msg')) {
        var simg = document.createElement('img');
        simg.className = 'ca-sticker-msg';
        simg.src = m.stickerUrl;
        simg.alt = 'Figurinha';
        simg.loading = 'lazy';
        var time = bubble.querySelector('.fn-room-time');
        if (time) bubble.insertBefore(simg, time);
        else bubble.appendChild(simg);
      }
    });
  };

  /* escolher em Personalizar (Configurações) */
  function enhancePersonalize() {
    var sec = document.getElementById('fn-pers');
    if (!sec || sec.querySelector('.ca-name-sticker-sec')) return;
    var snap = null;
    try {
      snap = JSON.parse(localStorage.getItem(
        'scorp_session_snapshot_v1') || 'null');
    } catch (e) {}
    var user = snap && snap.user ? snap.user : {};
    var prem = user.premiumTier === 'premium' &&
      user.premiumExpiresAt &&
      Date.parse(user.premiumExpiresAt) > Date.now();
    var box = document.createElement('div');
    box.className = 'ca-name-sticker-sec';
    box.innerHTML = '<h3>Figurinha ao lado do nome</h3><p>' +
      (prem
        ? 'Aparece ao lado do seu nome no perfil e no chat. ' +
          'Benefício Premium ativo. Se o Premium expirar, ela ' +
          'some e volta ao renovar.'
        : 'Só no Premium: uma figurinha ao lado do seu nome no ' +
          'perfil e no chat.') + '</p>' +
      '<div class="fn-pers-row">' +
      (user.nameSticker && user.nameSticker.url
        ? '<img class="ca-name-sticker" style="width:34px;height:34px" src="' +
          esc(user.nameSticker.url) + '" alt="">' : '') +
      '<button type="button" class="fn-pers-opt" data-ca-pick-name>' +
      (prem ? 'Escolher figurinha' : 'Ver Premium e código de acesso') +
      '</button>' +
      (prem && user.nameSticker
        ? '<button type="button" class="fn-pers-opt" ' +
          'data-ca-remove-name>Remover</button>' : '') +
      '</div>';
    sec.appendChild(box);
    box.querySelector('[data-ca-pick-name]').addEventListener(
      'click', function () {
        if (!prem) { location.hash = '#premium'; return; }
        openStickerPanel('name');
      });
    var rm = box.querySelector('[data-ca-remove-name]');
    if (rm) rm.addEventListener('click', async function () {
      try {
        await api('/api/me/name-sticker', 'PATCH', { url: null });
        toast('Figurinha removida');
        box.remove();
      } catch (e) { toast(e.message); }
    });
  }
  setInterval(function () {
    try { enhancePersonalize(); } catch (e) {}
  }, 1200);

})();