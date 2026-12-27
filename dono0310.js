/* Dono 03:10/03:12: perfil, editar perfil exemplo no meio,
   modal desliza com dedo, fundo nunca preto, DM clicavel,
   botao branco = cinza leve visivel, ativo azul. */
(function () {
  'use strict';
  if (window.__DONO0310__) return;
  window.__DONO0310__ = true;

  var css = document.createElement('style');
  css.textContent =
    /* ===== abas do perfil: ativa visivel nos dois temas ===== */
    'html:not(#_):not(#_):not(#_):not(#_):not(#_) .x-m4a-profile-tabs{' +
    'display:flex!important;flex-wrap:nowrap!important;overflow-x:auto!important;' +
    'overflow-y:hidden!important;scrollbar-width:none!important;gap:2px!important;' +
    'padding:0 8px!important;align-items:stretch!important;' +
    '-webkit-overflow-scrolling:touch!important;scroll-behavior:smooth!important}' +
    'html:not(#_):not(#_):not(#_):not(#_):not(#_) .x-m4a-profile-tabs::-webkit-scrollbar{display:none!important}' +
    'html:not(#_):not(#_):not(#_):not(#_):not(#_) .x-m4a-profile-tabs .x-tab.scorp-profile-tab{' +
    'flex:0 0 auto!important;width:auto!important;min-width:0!important;max-width:none!important;' +
    'padding:15px 14px 13px!important;white-space:nowrap!important;font-size:15.5px!important;' +
    'font-weight:650!important;background:none!important;border:none!important;border-radius:0!important;' +
    'position:relative!important;color:#8b98a5!important;opacity:1!important}' +
    'html[data-theme="light"]:not(#_):not(#_):not(#_):not(#_):not(#_) .x-m4a-profile-tabs .x-tab.scorp-profile-tab{color:#536471!important}' +
    'html:not(#_):not(#_):not(#_):not(#_):not(#_) .x-m4a-profile-tabs .x-tab.scorp-profile-tab.active{' +
    'color:#fff!important;font-weight:800!important}' +
    'html[data-theme="light"]:not(#_):not(#_):not(#_):not(#_):not(#_) .x-m4a-profile-tabs .x-tab.scorp-profile-tab.active{color:#0f1419!important}' +
    'html:not(#_):not(#_):not(#_):not(#_):not(#_) .x-m4a-profile-tabs .x-tab.scorp-profile-tab.active::after{' +
    'content:""!important;position:absolute!important;left:10px!important;right:10px!important;' +
    'bottom:0!important;height:3.5px!important;border-radius:99px!important;background:#1d9bf0!important}' +
    'html:not(#_):not(#_):not(#_):not(#_):not(#_) .x-m4a-profile-tabs .scorp-tab-glider{display:none!important}' +

    /* ===== botao branco = cinza leve de verdade; ativo azul ===== */
    'html:not(#_):not(#_):not(#_):not(#_):not(#_) button.d31-gray,' +
    'html:not(#_):not(#_):not(#_):not(#_):not(#_) a.d31-gray{' +
    'background:#d7dbdc!important;background-color:#d7dbdc!important;' +
    'background-image:none!important;color:#0f1419!important;' +
    'border-color:transparent!important}' +
    'html[data-theme="light"]:not(#_):not(#_):not(#_):not(#_):not(#_) button.d31-gray,' +
    'html[data-theme="light"]:not(#_):not(#_):not(#_):not(#_):not(#_) a.d31-gray{' +
    'background:#cfd6da!important;background-color:#cfd6da!important}' +
    'html:not(#_):not(#_):not(#_):not(#_):not(#_) button.d31-blue,' +
    'html:not(#_):not(#_):not(#_):not(#_):not(#_) a.d31-blue{' +
    'background:#1d9bf0!important;background-color:#1d9bf0!important;' +
    'background-image:none!important;color:#fff!important;border-color:transparent!important}' +

    /* ===== modal: fundo nunca preto, sheet embaixo flutuando ===== */
    'html:not(#_):not(#_):not(#_):not(#_):not(#_) :is(.fn-ctx-backdrop,' +
    '.scorp-options-backdrop,.x-modal-backdrop,.fn-settings-backdrop,' +
    '#fn-settings-backdrop,[class*="-backdrop"]){' +
    'background:rgba(0,0,0,.28)!important;backdrop-filter:none!important;' +
    '-webkit-backdrop-filter:none!important}' +
    'html:not(#_):not(#_):not(#_):not(#_):not(#_) .fn-ctx-backdrop{' +
    'background:rgba(0,0,0,.18)!important}' +
    /* camada fechada/escondida nunca impede toque (DM);
       modal aberto SEMPRE clicavel (causa do nao clica nada) */
    '.fn-ctx-closing,.is-closing,[data-fn-harvest]{pointer-events:none!important}' +
    'html:not(#_):not(#_):not(#_):not(#_):not(#_) :is(.x-modal-backdrop,' +
    '.scorp-options-backdrop,.fn-ctx-backdrop):not(.is-closing)' +
    ':not(.fn-closing):not(.fn-ctx-closing){pointer-events:auto!important}' +
    'html:not(#_):not(#_):not(#_):not(#_):not(#_) :is(.x-modal,' +
    '.scorp-options-sheet,.fn-ctx-menu):not(.is-closing)' +
    '{pointer-events:auto!important}' +
    /* alca de arrastar nos sheets */
    '.d31-drag{position:relative;touch-action:pan-y}' +
    '.d31-drag::before{content:"";position:absolute;top:7px;left:50%;' +
    'transform:translateX(-50%);width:42px;height:5px;border-radius:99px;' +
    'background:rgba(150,150,150,.55);z-index:5;pointer-events:none}' +
    '.d31-dragging{transition:none!important;animation:none!important}' +
    '.scorp-edit-profile-page .lt-edit-preview{display:none!important}' +
    '.d31-example .lt-edit-hide{display:block!important}' +
    '.d31-example img.lt-edit-hide{display:block!important}' +
    '.d31-snap{transition:transform .26s cubic-bezier(.2,.8,.3,1)!important}' +

    /* ===== editar perfil: exemplo no meio, comandos embaixo ===== */
    '.d31-edit{height:calc(100dvh - 57px);display:flex;flex-direction:column;' +
    'padding:0 16px calc(16px + env(safe-area-inset-bottom));box-sizing:border-box;' +
    'overflow:hidden}' +
    '.d31-edit-top{flex:1 1 auto;min-height:0;display:flex;align-items:center;' +
    'justify-content:center;transition:flex .45s cubic-bezier(.2,.8,.3,1)}' +
    '.d31-edit.editing .d31-edit-top{flex:0 0 auto;padding-top:10px}' +
    '.d31-example{width:100%;border:1px solid rgba(127,127,127,.28);' +
    'border-radius:22px;overflow:hidden;transition:transform .45s cubic-bezier(.2,.8,.3,1)}' +
    '.d31-ex-cover{height:92px;background:linear-gradient(120deg,#1d9bf0,#7856ff);' +
    'background-size:cover;background-position:center;cursor:pointer;' +
    'transition:height .45s cubic-bezier(.2,.8,.3,1)}' +
    '.d31-edit.editing .d31-ex-cover{height:46px}' +
    '.d31-ex-body{padding:0 16px 16px}' +
    '.d31-ex-ava{width:74px;height:74px;border-radius:50%;object-fit:cover;' +
    'margin-top:-37px;border:4px solid #000;background:#333;cursor:pointer;' +
    'transition:all .45s cubic-bezier(.2,.8,.3,1)}' +
    'html[data-theme="light"] .d31-ex-ava{border-color:#fff}' +
    '.d31-edit.editing .d31-ex-ava{width:50px;height:50px;margin-top:-25px}' +
    '.d31-ex-name{font-size:20px;font-weight:800;margin-top:8px}' +
    '.d31-ex-handle{opacity:.6}.d31-ex-bio{margin-top:6px;line-height:1.45;white-space:pre-wrap}' +
    '.d31-ex-meta{display:flex;flex-wrap:wrap;gap:6px 14px;margin-top:10px;' +
    'font-size:14px;opacity:.72;line-height:1.4}' +
    '.d31-ex-meta:empty{display:none}' +
    '.d31-ex-meta a{color:#1d9bf0;text-decoration:none;word-break:break-all}' +
    '.d31-cmds{flex:0 0 auto;max-height:34dvh;overflow-y:auto;scrollbar-width:none;' +
    'transition:opacity .3s,transform .45s cubic-bezier(.2,.8,.3,1)}' +
    '.d31-cmds::-webkit-scrollbar{display:none}' +
    '.d31-edit.editing .d31-cmds{opacity:0;transform:translateY(24px);pointer-events:none;height:0;max-height:0;overflow:hidden}' +
    '.d31-cmd{display:flex;align-items:center;gap:12px;width:100%;text-align:left;' +
    'background:none;border:none;border-bottom:1px solid rgba(127,127,127,.16);' +
    'color:inherit;font:inherit;padding:14px 2px;cursor:pointer}' +
    '.d31-cmd b{flex:0 0 118px;font-size:15px}' +
    '.d31-cmd span{flex:1;min-width:0;opacity:.62;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.d31-cmd i{font-style:normal;opacity:.45}' +
    '.d31-write{position:fixed;left:12px;right:12px;z-index:1600;' +
    'bottom:calc(12px + env(safe-area-inset-bottom));display:flex;gap:8px;' +
    'align-items:center;background:#2b2b2e;color:#fff;border-radius:999px;' +
    'padding:8px 8px 8px 18px;box-shadow:0 14px 44px rgba(0,0,0,.5);' +
    'transform:translateY(140%);transition:transform .38s cubic-bezier(.2,.8,.3,1)}' +
    '.d31-write.on{transform:translateY(0)}' +
    '.d31-write label{font-size:13px;opacity:.7;white-space:nowrap}' +
    '.d31-write input,.d31-write textarea{flex:1;min-width:0;background:rgba(255,255,255,.1);' +
    'border:none;color:#fff;font:inherit;border-radius:999px;padding:11px 14px;outline:none;resize:none}' +
    '.d31-write button{flex:0 0 auto;border:none;background:#1d9bf0;color:#fff;' +
    'font:inherit;font-weight:700;border-radius:999px;padding:11px 18px;cursor:pointer}' +
    /* Saiba mais menor, cinza leve, pilula (feed e curto) */
    'html:not(#_):not(#_):not(#_):not(#_):not(#_) .lt-ads-cta{' +
    'display:inline-block!important;width:fit-content!important;align-self:flex-start!important;min-width:0!important;' +
    'padding:7px 18px!important;font-size:13.5px!important;font-weight:700!important;' +
    'background:#d7dbdc!important;background-color:#d7dbdc!important;color:#0f1419!important;' +
    'border:none!important;border-radius:999px!important;margin-top:8px!important}' +
    'html[data-theme="light"]:not(#_):not(#_):not(#_):not(#_):not(#_) .lt-ads-cta{' +
    'background:#cfd6da!important;background-color:#cfd6da!important}' +
    '.lt-short-ads .lt-ads-cta{margin-top:0!important}' +
    /* modal ao redor da mensagem */
    '.d31-msg-back{position:fixed;inset:0;z-index:1700;background:rgba(0,0,0,.28);' +
    'animation:d31fade .18s ease}' +
    '@keyframes d31fade{from{opacity:0}to{opacity:1}}' +
    '.d31-msg-reactions{position:fixed;z-index:1701;display:flex;gap:2px;' +
    'background:#2b2b2e;border-radius:999px;padding:6px 8px;' +
    'box-shadow:0 14px 44px rgba(0,0,0,.5);animation:d31pop .22s cubic-bezier(.2,.8,.3,1)}' +
    '.d31-msg-reactions button{border:none;background:none;font-size:24px;' +
    'padding:4px 6px;cursor:pointer;border-radius:50%}' +
    '.d31-msg-reactions button:active{transform:scale(1.25)}' +
    '.d31-msg-menu{position:fixed;z-index:1701;min-width:230px;background:#2b2b2e;' +
    'color:#fff;border-radius:20px;padding:6px;box-shadow:0 14px 44px rgba(0,0,0,.5);' +
    'animation:d31pop .22s cubic-bezier(.2,.8,.3,1)}' +
    '@keyframes d31pop{from{opacity:0;transform:scale(.92)}to{opacity:1;transform:scale(1)}}' +
    '.d31-msg-menu button{display:flex;align-items:center;gap:12px;width:100%;' +
    'background:none;border:none;color:#fff;font:inherit;font-size:15px;' +
    'padding:12px 14px;border-radius:14px;cursor:pointer;text-align:left}' +
    '.d31-msg-menu button.danger{color:#f4212e}' +
    '.d31-msg-highlight{outline:2px solid rgba(29,155,240,.65);outline-offset:2px}' +
    /* Motion Primitives (ibelick, MIT) adaptado em CSS leve:
       magnetic/press em botoes, animated-group nos cards,
       morphing-popover spring no modal. Sem lib, so
       transform/opacity, Doherty intacto. */
    'button{transition:transform .16s cubic-bezier(.2,.8,.3,1)}' +
    'button:active{transform:scale(.96)}' +
    '.fn-ctx-menu,.d31-msg-menu,.d31-msg-reactions{' +
    'animation:d31spring .34s cubic-bezier(.34,1.4,.4,1)}' +
    '@keyframes d31spring{from{opacity:0;transform:translateY(18px) scale(.97)}' +
    'to{opacity:1;transform:translateY(0) scale(1)}}' +
    '.d31-inview{opacity:0;transform:translateY(14px)}' +
    '.d31-inview.d31-shown{opacity:1;transform:translateY(0);' +
    'transition:opacity .38s ease,transform .38s cubic-bezier(.2,.8,.3,1)}' +
    /* IA opaca sem estrelas + texto revelando (text-effect) */
    '#fn-universe,.fn-universe-nebula,.fn-universe-vignette{display:none!important}' +
    'body:has(.fn-oscix-wrap){background:#000!important}' +
    'html[data-theme="light"] body:has(.fn-oscix-wrap){background:#fff!important}' +
    '.fn-oscix-wrap{background:transparent}' +
    '.fn-oscix-msg.ox{animation:d31text .5s cubic-bezier(.2,.8,.3,1) both}' +
    '.d31-word{display:inline-block;opacity:0;transform:translateY(6px);filter:blur(4px);' +
    'animation:d31word .42s cubic-bezier(.2,.8,.3,1) forwards}' +
    '@keyframes d31word{to{opacity:1;transform:translateY(0);filter:blur(0)}}' +
    '@keyframes d31text{from{opacity:0;transform:translateY(8px);filter:blur(4px)}' +
    'to{opacity:1;transform:translateY(0);filter:blur(0)}}' +
    /* Saiba mais: brilho discreto (border-trail adaptado) */
    '.lt-ads-cta{position:relative;overflow:hidden}' +
    '.lt-ads-cta::after{content:"";position:absolute;inset:0;' +
    'background:linear-gradient(115deg,transparent 35%,rgba(255,255,255,.55) 50%,transparent 65%);' +
    'transform:translateX(-120%);animation:d31shine 2.8s ease-in-out infinite}' +
    '@keyframes d31shine{0%,55%{transform:translateX(-120%)}85%,100%{transform:translateX(120%)}}' +
    '@media (prefers-reduced-motion:reduce){button{transition:none}' +
    '.d31-inview{opacity:1;transform:none}}';
  document.head.appendChild(css);

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g,
      function (c) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;',
          '"': '&quot;', "'": '&#39;' }[c];
      });
  }
  function meUser() {
    try {
      var st = JSON.parse(localStorage.getItem(
        'x_complete_app_state_v1') || 'null');
      if (!st) return {};
      var id = st.currentUserId || st.meId ||
        (st.session && st.session.userId);
      var users = st.users || [];
      return users.find(function (u) {
        return String(u.id) === String(id);
      }) || st.me || st.currentUser || {};
    } catch (e) { return {}; }
  }
  function setNative(input, value) {
    var proto = input.tagName === 'TEXTAREA'
      ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    var desc = Object.getOwnPropertyDescriptor(proto, 'value');
    if (desc && desc.set) desc.set.call(input, value);
    else input.value = value;
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  }

  /* ============ 1. Abas do perfil ============ */
  function fixProfileTabs() {
    document.querySelectorAll('.x-m4a-profile-tabs').forEach(
      function (row) {
        if (!row.dataset.d31) {
          row.dataset.d31 = '1';
          row.scrollLeft = 0;
        }
        var active = row.querySelector('.x-tab.active');
        if (active && !row.dataset.d31Active) {
          row.dataset.d31Active = active.textContent.trim();
        }
      });
  }

  /* ============ 2. Editar perfil: exemplo no meio ============ */
  /* barra de escrever ativa (uma so): hashchange/sync usam p/
     desligar o listener do visualViewport e tirar a barra
     mesmo quando a pagina some sem fechar pelo Pronto */
  var d31WriteActive = null;
  function enhanceEdit() {
    var page = document.querySelector('.scorp-edit-profile-page');
    if (!page || page.dataset.d31Edit) return;
    var body = page.querySelector('.scorp-subpage-body');
    var header = page.querySelector('.x-sticky-header');
    if (!body || !header) return;
    var inputs = [...body.querySelectorAll('input, textarea')]
      .filter(function (i) {
        return i.type !== 'file' && i.type !== 'hidden';
      });
    if (!inputs.length) return;
    page.dataset.d31Edit = '1';
    var me = meUser();
    var files = [...body.querySelectorAll('input[type="file"]')];

    function labelOf(i) {
      var g = i.closest('.x-form-group, .scorp-subpage-field');
      if (g) {
        var first = String(g.innerText || '').split('\n')[0]
          .replace(/\s*\*$/, '').trim();
        if (first) return first;
      }
      return i.placeholder || 'Editar';
    }
    var fields = inputs.map(function (i) {
      return { input: i, label: labelOf(i) };
    });

    var wrap = document.createElement('div');
    wrap.className = 'd31-edit';
    wrap.innerHTML =
      '<div class="d31-edit-top"><div class="d31-example">' +
      '<div class="d31-ex-cover" title="Trocar capa"></div>' +
      '<div class="d31-ex-body">' +
      '<img class="d31-ex-ava" alt="" title="Trocar foto">' +
      '<div class="d31-ex-name"></div>' +
      '<div class="d31-ex-handle"></div>' +
      '<div class="d31-ex-bio"></div>' +
      '<div class="d31-ex-meta"></div></div></div></div>' +
      '<div class="d31-cmds"></div>';
    header.after(wrap);
    /* formulario original some da vista (inputs ficam p/ salvar),
       previa antiga idem: so o exemplo no meio */
    body.style.display = 'none';
    page.querySelectorAll('.lt-edit-preview').forEach(
      function (el) { el.style.display = 'none'; });
    document.querySelectorAll('.lt-write-bar').forEach(
      function (el) { el.remove(); });

    var ava = wrap.querySelector('.d31-ex-ava');
    var cover = wrap.querySelector('.d31-ex-cover');
    if (me.avatar) ava.src = me.avatar;
    else ava.src = './assets/default_avatar.svg';
    if (me.banner) cover.style.backgroundImage =
      'url(' + me.banner + ')';
    cover.addEventListener('click', function () {
      if (files[0]) files[0].click();
    });
    ava.addEventListener('click', function () {
      var f = files[files.length - 1];
      if (f) f.click();
    });
    files.forEach(function (f, idx) {
      f.addEventListener('change', function () {
        var file = f.files && f.files[0];
        if (!file) return;
        var url = URL.createObjectURL(file);
        if (idx === 0 && files.length > 1)
          cover.style.backgroundImage = 'url(' + url + ')';
        else ava.src = url;
      });
    });

    var cmds = wrap.querySelector('.d31-cmds');
    function fieldBy(re) {
      return fields.find(function (f) { return re.test(f.label); });
    }
    /* campo presente manda no exemplo, mesmo apagado: vazio
       reflete vazio, sem ressuscitar o valor antigo de me.*;
       me.* so entra quando o campo nao existe na pagina */
    function fieldVal(f, fallback) {
      return f ? f.input.value : fallback;
    }
    function syncExample() {
      var nameF = fieldBy(/^Nome/i);
      var userF = fieldBy(/Usu[aá]rio/i);
      var bioF = fieldBy(/^Bio/i);
      wrap.querySelector('.d31-ex-name').textContent =
        fieldVal(nameF, me.name || 'Seu nome');
      wrap.querySelector('.d31-ex-handle').textContent =
        '@' + fieldVal(userF, me.username || 'voce');
      wrap.querySelector('.d31-ex-bio').textContent =
        fieldVal(bioF, me.bio || 'Sua bio aparece aqui.');
      /* localizacao/site/nascimento (e pronomes/categoria) tambem
         no exemplo, ao vivo (dono 13:04) */
      var locF = fieldBy(/Localiza/i);
      var siteF = fieldBy(/^Site/i);
      var birthF = fieldBy(/Nascimento|Data de nasc/i);
      var pronF = fieldBy(/Pronome/i);
      var catF = fieldBy(/Categoria/i);
      var loc = fieldVal(locF, me.location || '');
      var site = fieldVal(siteF, me.website || me.site || '');
      var birth = fieldVal(birthF, me.birthDate || '');
      var pron = fieldVal(pronF, me.pronouns || '');
      var cat = fieldVal(catF, me.category || '');
      var birthTxt = '';
      if (birth) {
        var bd = new Date(String(birth).slice(0, 10) + 'T12:00:00');
        birthTxt = isNaN(bd) ? String(birth)
          : 'Nasceu em ' + bd.toLocaleDateString('pt-BR',
              { day: 'numeric', month: 'long', year: 'numeric' });
      }
      var meta = wrap.querySelector('.d31-ex-meta');
      meta.innerHTML =
        (loc ? '<span>📍 ' + esc(loc) + '</span>' : '') +
        (site ? '<a href="' + esc(/^https?:\/\//i.test(site)
          ? site : 'https://' + site) +
          '" target="_blank" rel="noopener">🔗 ' +
          esc(site.replace(/^https?:\/\//i, '')) + '</a>' : '') +
        (birthTxt ? '<span>🎂 ' + esc(birthTxt) + '</span>' : '') +
        (pron ? '<span>' + esc(pron) + '</span>' : '') +
        (cat ? '<span>' + esc(cat) + '</span>' : '');
      cmds.querySelectorAll('.d31-cmd').forEach(function (c) {
        var f = fields[Number(c.dataset.idx)];
        if (f) c.querySelector('span').textContent =
          f.input.value || 'Adicionar';
      });
    }
    fields.forEach(function (f, idx) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'd31-cmd';
      b.dataset.idx = idx;
      b.innerHTML = '<b>' + esc(f.label) + '</b><span></span><i>›</i>';
      b.addEventListener('click', function () { openWrite(f); });
      cmds.appendChild(b);
      f.input.addEventListener('input', syncExample);
    });
    /* tocar no nome/@/bio do exemplo tambem abre o comando */
    [['.d31-ex-name', /^Nome/i], ['.d31-ex-handle', /Usu[aá]rio/i],
     ['.d31-ex-bio', /^Bio/i]].forEach(function (pair) {
      var el = wrap.querySelector(pair[0]);
      el.style.cursor = 'pointer';
      el.addEventListener('click', function () {
        var f = fieldBy(pair[1]);
        if (f) openWrite(f);
      });
    });

    var bar = null;
    /* barra de escrever colada acima do teclado: bottom sai do
       visualViewport (altura visivel + offset), sem scrollTo nem
       pulo da pagina; sem teclado, limpa o inline e volta pro
       bottom do CSS (12px + safe-area) */
    var vv = window.visualViewport || null;
    var vvHandler = null;
    function placeWrite() {
      if (!bar || !document.contains(bar)) {
        detachWriteViewport();
        return;
      }
      if (!vv) return;
      var kb = Math.max(0, window.innerHeight - vv.height -
        (vv.offsetTop || 0));
      bar.style.bottom = kb > 0 ? (Math.round(kb) + 12) + 'px' : '';
    }
    function detachWriteViewport() {
      if (vv && vvHandler) {
        vv.removeEventListener('resize', vvHandler);
        vv.removeEventListener('scroll', vvHandler);
      }
      vvHandler = null;
    }
    function attachWriteViewport() {
      detachWriteViewport();
      if (!vv) return;
      vvHandler = placeWrite;
      vv.addEventListener('resize', vvHandler);
      vv.addEventListener('scroll', vvHandler);
      placeWrite();
    }
    function teardownWrite() {
      /* troca de hash/pagina: listener fora, bottom inline fora,
         barra fora na hora (sem esperar animacao nem teclado) */
      detachWriteViewport();
      if (d31WriteActive && d31WriteActive.page === page)
        d31WriteActive = null;
      wrap.classList.remove('editing');
      if (bar) {
        bar.style.bottom = '';
        bar.remove();
        bar = null;
      }
    }
    function closeWrite() {
      wrap.classList.remove('editing');
      detachWriteViewport();
      if (d31WriteActive && d31WriteActive.page === page)
        d31WriteActive = null;
      if (bar) {
        var old = bar; bar = null;
        /* bottom inline limpa NA HORA: sem isso a barra descia
           flutuando no meio da tela (altura do teclado) durante
           a animacao de fechar */
        old.style.bottom = '';
        old.classList.remove('on');
        setTimeout(function () { old.remove(); }, 400);
      }
      if (document.activeElement) document.activeElement.blur();
      syncExample();
    }
    function openWrite(f) {
      if (bar) { detachWriteViewport(); bar.remove(); bar = null; }
      wrap.classList.add('editing');
      bar = document.createElement('div');
      bar.className = 'd31-write';
      bar.innerHTML = '<label>' + esc(f.label) + '</label>' +
        (f.input.tagName === 'TEXTAREA'
          ? '<textarea rows="1"></textarea>'
          : '<input type="' +
            (f.input.type === 'date' ? 'date' : 'text') + '">') +
        '<button type="button">Pronto</button>';
      var w = bar.querySelector('input, textarea');
      w.value = f.input.value || '';
      if (f.input.maxLength > 0) w.maxLength = f.input.maxLength;
      w.addEventListener('input', function () {
        setNative(f.input, w.value);
        syncExample();
      });
      bar.querySelector('button').addEventListener('click',
        closeWrite);
      w.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' && f.input.tagName !== 'TEXTAREA')
          closeWrite();
      });
      document.body.appendChild(bar);
      d31WriteActive = { page: page, teardown: teardownWrite };
      attachWriteViewport();
      var thisBar = bar;
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          /* fechou/trocou antes do frame: nao foca campo morto */
          if (bar !== thisBar) return;
          bar.classList.add('on');
          try { w.focus({ preventScroll: true }); }
          catch (e) { w.focus(); }
          /* setSelectionRange so em campo de texto: em date (e
             number/email etc.) o Chrome lanca InvalidStateError */
          if (w.tagName === 'TEXTAREA' ||
              /^(text|search|url|tel|password|)$/.test(w.type || '')) {
            try {
              w.setSelectionRange(w.value.length, w.value.length);
            } catch (e) {}
          }
          placeWrite();
        });
      });
    }
    syncExample();
  }

  /* ============ 3/6. Modal desliza com o dedo ============ */
  var SHEET_SEL = '.fn-ctx-menu, .fn-settings-sheet, ' +
    '.scorp-options-backdrop > *, .x-modal-backdrop > *, ' +
    '.ca-sheet, .fn-sheet';
  function sheetOf(el) {
    var s = el.closest(SHEET_SEL);
    if (!s) return null;
    var r = s.getBoundingClientRect();
    if (r.height < 60 || r.width < 120) return null;
    return s;
  }
  function closeSheet(sheet) {
    var back = sheet.closest(
      '.fn-ctx-backdrop, .scorp-options-backdrop, ' +
      '.x-modal-backdrop, #fn-settings-backdrop, ' +
      '.fn-settings-backdrop');
    sheet.style.transition =
      'transform .24s cubic-bezier(.2,.8,.3,1)';
    sheet.style.setProperty('transform','translateY(110%)','important');
    setTimeout(function () {
      if (back) {
        back.dispatchEvent(new MouseEvent('click',
          { bubbles: true }));
        /* se o clique no fundo nao fechou, fecha na mao */
        setTimeout(function () {
          if (document.contains(back)) {
            var x = back.querySelector(
              'button[aria-label*="Fechar" i], ' +
              'button[aria-label*="fechar" i]');
            if (x) x.click();
            else if (back.classList.contains('fn-ctx-backdrop'))
              back.remove();
          }
        }, 120);
      } else {
        var x2 = sheet.querySelector(
          'button[aria-label*="Fechar" i]');
        if (x2) x2.click();
        else document.dispatchEvent(new KeyboardEvent(
          'keydown', { key: 'Escape', bubbles: true }));
      }
    }, 230);
  }
  var drag = null;
  document.addEventListener('pointerdown', function (e) {
    var sheet = sheetOf(e.target);
    if (!sheet) return;
    var r = sheet.getBoundingClientRect();
    /* arrasta pela alca/topo; menu de acoes (sem rolagem
       interna grande) arrasta de qualquer parte nao-botao */
    var fromTop = e.clientY - r.top < 72;
    var onControl = e.target.closest(
      'button, a, input, textarea, select, [role="button"]');
    var scrollable = sheet.scrollHeight > sheet.clientHeight + 8;
    /* Folha de opcoes que rola (dono 01:27 "nao desce"): arrastar
       so pela alca; o resto do topo rola os itens normalmente. */
    if (scrollable && sheet.classList.contains('fn-ctx-menu') &&
        !e.target.closest('.fn-ctx-handle')) return;
    if (!fromTop && (onControl || scrollable)) return;
    drag = { sheet: sheet, y0: e.clientY, dy: 0, t0: Date.now(),
      moved: false, id: e.pointerId };
    sheet.classList.add('d31-drag');
  }, true);
  document.addEventListener('pointermove', function (e) {
    if (!drag || e.pointerId !== drag.id) return;
    var dy = e.clientY - drag.y0;
    if (dy < 0) dy = dy / 4;
    drag.dy = dy;
    if (Math.abs(dy) > 6) drag.moved = true;
    if (drag.moved) {
      drag.sheet.classList.add('d31-dragging');
      drag.sheet.classList.remove('d31-snap');
      drag.sheet.style.setProperty('transform',
        'translateY(' + Math.max(0, dy) + 'px)', 'important');
      e.preventDefault();
    }
  }, { capture: true, passive: false });
  function endDrag(e) {
    if (!drag || e.pointerId !== drag.id) return;
    var d = drag; drag = null;
    d.sheet.classList.remove('d31-dragging');
    if (!d.moved) return;
    var vel = d.dy / Math.max(1, Date.now() - d.t0);
    if (d.dy > 90 || (d.dy > 40 && vel > 0.55)) {
      closeSheet(d.sheet);
    } else {
      d.sheet.classList.add('d31-snap');
      d.sheet.style.removeProperty('transform');
      setTimeout(function () {
        d.sheet.classList.remove('d31-snap');
      }, 300);
    }
    /* clique depois do arrasto nao dispara acao */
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

  /* ============ 5. DM clicavel: camada morta fora ============ */
  function clearBlockers() {
    document.querySelectorAll(
      '.fn-ctx-backdrop, .scorp-options-backdrop, ' +
      '.x-modal-backdrop').forEach(function (b) {
        if (b.classList.contains('fn-ctx-closing') ||
            b.classList.contains('fn-closing') ||
            b.classList.contains('is-closing')) {
          b.style.pointerEvents = 'none';
        } else if (b.style.pointerEvents === 'none') {
          /* restaura modal aberto que ficou sem toque */
          b.style.pointerEvents = '';
        }
      });
  }

  /* ============ 7. Botao branco -> cinza leve ============ */
  function isWhiteBg(cs) {
    var m = /rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/
      .exec(cs.backgroundColor || '');
    if (!m) return false;
    if (m[4] !== undefined && Number(m[4]) < 0.9) return false;
    return Number(m[1]) >= 238 && Number(m[2]) >= 238 &&
      Number(m[3]) >= 238;
  }
  function paintButtons() {
    document.querySelectorAll(
      'button, a[role="button"], [role="button"].x-btn, ' +
      'a.lt-ads-cta').forEach(function (b) {
        var r = b.getBoundingClientRect();
        if (r.width < 24 || r.height < 20) return;
        /* chip de qualidade/velocidade do video tem cor propria
           (onda 2a): pintar de cinza deixava texto branco no claro */
        if (b.classList.contains('scorp-short-more-pill')) {
          b.classList.remove('d31-gray', 'd31-blue');
          return;
        }
        if (b.classList.contains('d31-gray') ||
            b.classList.contains('d31-blue')) return;
        var cs = getComputedStyle(b);
        if (!isWhiteBg(cs)) return;
        /* avatar/logo redondo so com imagem nao e botao branco */
        var text = String(b.textContent || '').trim();
        if (!text && b.querySelector('img')) return;
        var active = b.classList.contains('active') ||
          b.classList.contains('is-active') ||
          b.getAttribute('aria-pressed') === 'true' ||
          b.getAttribute('aria-checked') === 'true' ||
          b.getAttribute('aria-selected') === 'true' ||
          b.dataset.active === 'true';
        b.classList.add(active ? 'd31-blue' : 'd31-gray');
      });
  }


  /* ============ Modal ao redor da mensagem (03:14) ============ */
  var msgPress = null;
  function closeMsgAround() {
    document.querySelectorAll(
      '.d31-msg-back, .d31-msg-reactions, .d31-msg-menu')
      .forEach(function (el) { el.remove(); });
    document.querySelectorAll('.d31-msg-highlight')
      .forEach(function (el) {
        el.classList.remove('d31-msg-highlight');
      });
  }
  function reactTo(row, emoji) {
    /* grupo/canal: botao de reacao real da sala */
    var btn = row.querySelector(
      '[data-fn-react="' + emoji + '"]');
    if (btn) { btn.click(); return; }
    var roomId = (location.hash.match(
      /^#dm-(?:grupo|canal)\/([^/?]+)/) || [])[1];
    var msgId = row.dataset && row.dataset.fnMsg;
    if (roomId && msgId) {
      var tok = '';
      try { tok = localStorage.getItem(
        'scorp_auth_token_v1') || ''; } catch (e) {}
      fetch('https://scorp-teste-api.oneseek2.workers.dev' +
        '/api/rooms/' + encodeURIComponent(roomId) +
        '/messages/' + encodeURIComponent(msgId) + '/react', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json',
          Authorization: 'Bearer ' + tok },
        body: JSON.stringify({ emoji: emoji })
      }).catch(function () {});
      return;
    }
    var bub = row.querySelector('[data-fn-bubble]');
    if (bub) {
      bub.click();
      setTimeout(function () {
        var b2 = row.querySelector(
          '[data-fn-react="' + emoji + '"]');
        if (b2) b2.click();
      }, 250);
      return;
    }
    /* DM 1-1: abre seletor do bundle e toca no emoji */
    var cluster = row.closest('.x-dm-msg-cluster') || row;
    var reactBtn = cluster.querySelector(
      'button[aria-label="Reagir à mensagem"]');
    if (reactBtn) {
      reactBtn.click();
      var tries = 0;
      var t = setInterval(function () {
        tries++;
        var cand = [...document.querySelectorAll('button')]
          .find(function (b) {
            return b.textContent.trim() === emoji &&
              !b.closest('.d31-msg-reactions');
          });
        if (cand) { clearInterval(t); cand.click(); }
        else if (tries > 12) clearInterval(t);
      }, 90);
    }
  }
  function openMsgAround(bubble) {
    closeMsgAround();
    var row = bubble.closest('.fn-room-msg') ||
      bubble.closest('.x-dm-msg-cluster') || bubble;
    var r = bubble.getBoundingClientRect();
    bubble.classList.add('d31-msg-highlight');
    var back = document.createElement('div');
    back.className = 'd31-msg-back';
    back.addEventListener('click', closeMsgAround);
    document.body.appendChild(back);
    var mine = r.left + r.width / 2 > innerWidth / 2;
    /* reacoes rapidas acima da bolha */
    var reactions = document.createElement('div');
    reactions.className = 'd31-msg-reactions';
    reactions.innerHTML = ['❤️', '👍', '😂', '😮', '😢', '🙏']
      .map(function (e) {
        return '<button type="button" aria-label="Reagir com ' +
          e + '">' + e + '</button>';
      }).join('');
    document.body.appendChild(reactions);
    var rw = reactions.offsetWidth;
    reactions.style.left = Math.max(8, Math.min(
      innerWidth - rw - 8,
      mine ? r.right - rw : r.left)) + 'px';
    reactions.style.top = Math.max(8, r.top - 62) + 'px';
    reactions.querySelectorAll('button').forEach(
      function (b, i) {
        b.addEventListener('click', function () {
          var emoji = ['❤️', '👍', '😂', '😮', '😢', '🙏'][i];
          closeMsgAround();
          window.__d31MsgSuppress = 0;
          reactTo(row, emoji);
        });
      });
    /* acoes abaixo da bolha */
    var text = String(bubble.innerText || '').trim();
    var items = [];
    var replyBtn = row.querySelector('[data-fn-msg-reply]');
    items.push({ label: 'Responder', fn: function () {
      if (replyBtn) replyBtn.click();
      else {
        var input = document.querySelector(
          '.fn-room-input, .x-dm-composer input, ' +
          '.x-dm-composer textarea, [class*="composer"] textarea');
        if (input) input.focus();
      }
    } });
    if (text) items.push({ label: 'Copiar texto', fn: function () {
      if (navigator.clipboard)
        navigator.clipboard.writeText(text).catch(function () {});
    } });
    var delBtn = row.querySelector('[data-fn-msg-delete]');
    if (delBtn) items.push({ label: 'Apagar mensagem',
      danger: true, fn: function () { delBtn.click(); } });
    var menu = document.createElement('div');
    menu.className = 'd31-msg-menu';
    menu.innerHTML = items.map(function (it) {
      return '<button type="button"' +
        (it.danger ? ' class="danger"' : '') + '>' +
        esc(it.label) + '</button>';
    }).join('');
    document.body.appendChild(menu);
    var mw = menu.offsetWidth, mh = menu.offsetHeight;
    menu.style.left = Math.max(8, Math.min(
      innerWidth - mw - 8,
      mine ? r.right - mw : r.left)) + 'px';
    var top = r.bottom + 10;
    if (top + mh > innerHeight - 12)
      top = Math.max(70, r.top - mh - 70);
    menu.style.top = top + 'px';
    menu.querySelectorAll('button').forEach(function (b, i) {
      b.addEventListener('click', function () {
        closeMsgAround();
        items[i].fn();
      });
    });
    if (navigator.vibrate) {
      try { navigator.vibrate(12); } catch (e) {}
    }
  }
  document.addEventListener('pointerdown', function (e) {
    if (e.button !== undefined && e.button !== 0) return;
    var bubble = e.target.closest &&
      e.target.closest('.x-dm-bubble, .fn-room-bubble, ' +
        '.fn-room-msg .fn-room-text');
    if (!bubble) {
      var roomMsg = e.target.closest &&
        e.target.closest('.fn-room-msg');
      if (roomMsg && !e.target.closest(
          'button, a, .fn-room-reactions, .fn-room-actions'))
        bubble = roomMsg.querySelector(
          '.fn-room-bubble, .fn-room-msg-col') || roomMsg;
    }
    if (!bubble || e.target.closest(
        'button, a, input, textarea, .d31-msg-menu, ' +
        '.d31-msg-reactions')) return;
    /* dono 03:45: nao parar o toque (DM nao clicava nada) */
    var x = e.clientX, y = e.clientY;
    msgPress = { x: x, y: y, timer: setTimeout(function () {
      msgPress = null;
      window.__d31MsgSuppress = Date.now() + 800;
      openMsgAround(bubble);
    }, 380) };
  }, true);
  document.addEventListener('pointermove', function (e) {
    if (msgPress && (Math.abs(e.clientX - msgPress.x) > 14 ||
        Math.abs(e.clientY - msgPress.y) > 14)) {
      clearTimeout(msgPress.timer); msgPress = null;
    }
  }, { capture: true, passive: true });
  ['pointerup', 'pointercancel'].forEach(function (ev) {
    document.addEventListener(ev, function () {
      if (msgPress) {
        clearTimeout(msgPress.timer); msgPress = null;
      }
    }, { capture: true, passive: true });
  });
  document.addEventListener('click', function (e) {
    if (window.__d31MsgSuppress &&
        Date.now() < window.__d31MsgSuppress &&
        !e.target.closest('.d31-msg-menu, .d31-msg-reactions')) {
      e.preventDefault(); e.stopPropagation();
      window.__d31MsgSuppress = 0;
    }
  }, true);

  var scheduled = false;
  function sync() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(function () {
      scheduled = false;
      /* pagina de editar saiu do DOM com a barra aberta:
         desliga visualViewport e tira a barra (sem vazar) */
      if (d31WriteActive &&
          !document.contains(d31WriteActive.page))
        d31WriteActive.teardown();
      fixProfileTabs();
      enhanceEdit();
      clearBlockers();
      paintButtons();
      /* Text Effect: palavras progressivas na resposta da IA,
         uma vez so (nao reanima ao rolar/atualizar) */
      document.querySelectorAll(
        '.fn-oscix-msg.ox:not([data-d31-text])').forEach(
        function (msg) {
          msg.dataset.d31Text = '1';
          var walker = document.createTreeWalker(
            msg, NodeFilter.SHOW_TEXT);
          var nodes = [];
          while (walker.nextNode()) {
            var n = walker.currentNode;
            if (n.parentElement.closest(
                '.fn-oscix-meta, .fn-oscix-src, a, button'))
              continue;
            if (n.textContent.trim()) nodes.push(n);
          }
          var idx = 0;
          nodes.forEach(function (n) {
            var frag = document.createDocumentFragment();
            n.textContent.split(/(\s+)/).forEach(
              function (part) {
                if (!part) return;
                if (/^\s+$/.test(part)) {
                  frag.appendChild(
                    document.createTextNode(part));
                  return;
                }
                var s = document.createElement('span');
                s.className = 'd31-word';
                s.textContent = part;
                s.style.animationDelay =
                  Math.min(idx * 28, 850) + 'ms';
                idx++;
                frag.appendChild(s);
              });
            n.parentNode.replaceChild(frag, n);
          });
        });
      document.querySelectorAll(
        '.lt-who-card, .fn-wallet-quick > *').forEach(
        function (el, i) {
          if (el.dataset.d31Inview) return;
          el.dataset.d31Inview = '1';
          el.classList.add('d31-inview');
          el.style.transitionDelay = (i % 6) * 45 + 'ms';
          requestAnimationFrame(function () {
            requestAnimationFrame(function () {
              el.classList.add('d31-shown');
            });
          });
        });
      /* alca visivel nos sheets abertos */
      document.querySelectorAll(SHEET_SEL).forEach(
        function (s) {
          var r = s.getBoundingClientRect();
          if (r.height >= 60 && r.width >= 120 &&
              r.bottom > innerHeight - 140)
            s.classList.add('d31-drag');
        });
    });
  }
  new MutationObserver(sync).observe(document.documentElement,
    { childList: true, subtree: true });
  window.addEventListener('hashchange', function () {
    /* trocar de pagina fecha a barra E remove o listener do
       visualViewport (antes so tirava o elemento e o listener
       ficava vivo ate o proximo resize do teclado) */
    if (d31WriteActive) d31WriteActive.teardown();
    document.querySelectorAll('.d31-write').forEach(
      function (el) { el.style.bottom = ''; el.remove(); });
    setTimeout(sync, 80);
  });
  setInterval(sync, 1200);
  sync();
})();
