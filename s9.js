/* S9 — Gorjetas para criadores (site de teste, pedido do Italo 2026-12-21).
   Página nova em #s9 (e #s9/@usuario para pré-selecionar o criador):
   escolher criador, valor, mensagem, enviar e ver histórico/saldo.
   Ambiente de teste: nenhum dinheiro real se move — a gorjeta fica
   registrada no servidor de teste (coleção creatorTips do estado).
   Envio tenta POST /api/tips e cai para POST /api/sync enquanto o
   servidor ao vivo não tiver o endpoint (Manual Deploy no Render). */
(function () {
  var API = 'https://scorp-teste-api.onrender.com';
  var TOKEN_KEY = 'scorp_auth_token_v1';
  var VALUES = [2, 5, 10, 20, 50, 100];

  var css = [
    '#s9-page{position:fixed;inset:0;z-index:9990;background:var(--bg,#0B0C0E);color:var(--text-primary,#e7e9ea);overflow-y:auto;display:none;font-family:inherit}',
    '#s9-page.open{display:block}',
    '.s9-wrap{max-width:600px;margin:0 auto;padding:0 16px 48px}',
    '.s9-head{position:sticky;top:0;background:var(--bg,#0B0C0E);display:flex;align-items:center;gap:12px;padding:12px 0;z-index:2}',
    '.s9-back{width:40px;height:40px;border:none;border-radius:999px;background:transparent;color:inherit;font-size:20px;cursor:pointer;flex:none}',
    '.s9-back:hover{background:rgba(127,127,127,.14)}',
    '.s9-title{font-size:20px;font-weight:800;line-height:1.2}',
    '.s9-sub{font-size:13px;color:var(--text-secondary,#8b98a5)}',
    '.s9-hero{padding:24px 0 8px}',
    '.s9-hero h1{font-size:28px;font-weight:800;margin:0 0 8px;letter-spacing:-.02em}',
    '.s9-hero p{margin:0;font-size:15px;line-height:1.5;color:var(--text-secondary,#8b98a5)}',
    '.s9-note{margin-top:16px;padding:12px 16px;border-radius:16px;background:rgba(127,127,127,.12);font-size:13px;line-height:1.5;color:var(--text-secondary,#8b98a5)}',
    '.s9-label{font-size:13px;font-weight:700;margin:24px 0 8px;text-transform:uppercase;letter-spacing:.06em;color:var(--text-secondary,#8b98a5)}',
    '.s9-search{width:100%;box-sizing:border-box;padding:12px 16px;border-radius:999px;border:none;background:rgba(127,127,127,.10);color:inherit;font-size:15px;outline:none}',
    '.s9-creators{margin-top:8px;display:flex;flex-direction:column}',
    '.s9-creator{display:flex;align-items:center;gap:12px;padding:12px 8px;border:none;background:transparent;color:inherit;text-align:left;cursor:pointer;border-radius:16px;width:100%}',
    '.s9-creator:hover{background:rgba(127,127,127,.10)}',
    '.s9-creator.sel{background:rgba(127,127,127,.16)}',
    '.s9-ava{width:44px;height:44px;border-radius:999px;object-fit:cover;background:rgba(127,127,127,.25);flex:none}',
    '.s9-cname{font-weight:700;font-size:15px;line-height:1.3}',
    '.s9-chandle{font-size:13px;color:var(--text-secondary,#8b98a5)}',
    '.s9-check{margin-left:auto;font-weight:800;font-size:15px}',
    '.s9-values{display:flex;flex-wrap:wrap;gap:8px}',
    '.s9-chip{padding:10px 18px;border-radius:999px;border:none;background:rgba(127,127,127,.10);color:inherit;font-size:15px;font-weight:700;cursor:pointer}',
    '.s9-chip.sel{background:var(--text-primary,#e7e9ea);color:var(--bg,#0B0C0E);border-color:transparent}',
    '.s9-amount{margin-top:12px;display:flex;align-items:center;gap:8px;padding:12px 16px;border-radius:16px;border:none;background:rgba(127,127,127,.08)}',
    '.s9-amount span{font-weight:700;color:var(--text-secondary,#8b98a5)}',
    '.s9-amount input{flex:1;border:none;background:transparent;color:inherit;font-size:17px;font-weight:700;outline:none;min-width:0}',
    '.s9-msg{width:100%;box-sizing:border-box;padding:12px 16px;border-radius:16px;border:none;background:rgba(127,127,127,.08);color:inherit;font-size:15px;outline:none;resize:none;font-family:inherit}',
    '.s9-send{width:100%;margin-top:24px;padding:14px;border:none;border-radius:999px;background:var(--text-primary,#e7e9ea);color:var(--bg,#0B0C0E);font-size:16px;font-weight:800;cursor:pointer}',
    '.s9-send:disabled{opacity:.38;cursor:default}',
    '.s9-feedback{margin-top:12px;font-size:14px;line-height:1.5;text-align:center;min-height:20px}',
    '.s9-balance{display:flex;gap:12px;margin-top:8px}',
    '.s9-bal{flex:1;padding:16px;border-radius:16px;background:rgba(127,127,127,.10)}',
    '.s9-bal b{display:block;font-size:20px;margin-top:4px}',
    '.s9-bal span{font-size:12px;color:var(--text-secondary,#8b98a5);text-transform:uppercase;letter-spacing:.06em;font-weight:700}',
    '.s9-hist{display:flex;flex-direction:column}',
    '.s9-item{display:flex;gap:12px;padding:12px 8px;align-items:flex-start;box-shadow:inset 0 -1px 0 var(--border-subtle,rgba(255,255,255,.05))}',
    '.s9-item-main{flex:1;min-width:0}',
    '.s9-item-note{font-size:14px;line-height:1.45;margin-top:2px;word-wrap:break-word}',
    '.s9-item-meta{font-size:12px;color:var(--text-secondary,#8b98a5);margin-top:2px}',
    '.s9-item-amt{font-weight:800;font-size:15px;white-space:nowrap}',
    '.s9-empty{padding:24px 8px;text-align:center;color:var(--text-secondary,#8b98a5);font-size:14px;line-height:1.5}'
  ].join('\n');
  var style = document.createElement('style');
  style.id = 's9-style';
  style.textContent = css;
  document.head.appendChild(style);

  var page = document.createElement('div');
  page.id = 's9-page';
  page.innerHTML =
    '<div class="s9-wrap">' +
    '<div class="s9-head"><button class="s9-back" aria-label="Voltar">←</button>' +
    '<div style="display:flex;align-items:center;gap:10px">' +
    '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="6" width="19" height="12" rx="2.5"/><circle cx="12" cy="12" r="2.6"/><path d="M6 9.5h.01M18 14.5h.01"/></svg>' +
    '<div><div class="s9-title">S9</div><div class="s9-sub">Gorjetas para criadores</div></div></div></div>' +
    '<div class="s9-hero"><h1>Apoie quem cria</h1>' +
    '<p>Envie uma gorjeta pela plataforma para o criador que você acompanha, com uma mensagem junto.</p>' +
    '<div class="s9-note">Ambiente de teste: nenhum dinheiro real é cobrado ou transferido. A gorjeta fica registrada aqui para validar o fluxo.</div></div>' +
    '<div id="s9-body"></div></div>';
  document.body.appendChild(page);
  var body = page.querySelector('#s9-body');
  page.querySelector('.s9-back').addEventListener('click', function () {
    if (history.length > 1) history.back(); else location.hash = '#home';
  });

  var state = { me: null, creators: [], tips: [], selectedId: null, amount: 10, loaded: false, sending: false, feedback: '' };

  function token() { try { return localStorage.getItem(TOKEN_KEY) || ''; } catch (e) { return ''; } }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function brl(v) { return 'R$ ' + Number(v || 0).toFixed(2).replace('.', ','); }
  function avatar(u) {
    var a = (u && u.avatar) || '';
    if (a && a.charAt(0) === '/') a = API + a;
    return a || './assets/default_avatar.svg';
  }
  function api(path, opts) {
    opts = opts || {};
    opts.headers = Object.assign({ 'Content-Type': 'application/json' },
      token() ? { Authorization: 'Bearer ' + token() } : {}, opts.headers || {});
    return fetch(path, opts);
  }

  async function load(preselect) {
    body.innerHTML = '<div class="s9-empty">Carregando…</div>';
    try {
      var meRes = await api('/api/auth/me');
      var meData = await meRes.json().catch(function () { return {}; });
      state.me = meData && meData.authenticated ? meData.user : null;
      var stRes = await api('/api/state');
      var st = await stRes.json().catch(function () { return {}; });
      var users = Array.isArray(st.users) ? st.users : [];
      state.tips = Array.isArray(st.creatorTips) ? st.creatorTips : [];
      state.creators = users.filter(function (u) { return u && u.id && (!state.me || u.id !== state.me.id); });
      if (preselect) {
        var found = state.creators.find(function (u) {
          return String(u.username || '').toLowerCase() === preselect.toLowerCase(); });
        if (found) state.selectedId = found.id;
      }
      state.loaded = true;
      render();
    } catch (e) {
      body.innerHTML = '<div class="s9-empty">Não consegui falar com o servidor de teste agora. ' +
        'Ele pode estar acordando — tenta de novo em instantes.<br><br>' +
        '<button class="s9-chip" id="s9-retry">Tentar de novo</button></div>';
      var r = body.querySelector('#s9-retry');
      if (r) r.addEventListener('click', function () { load(preselect); });
    }
  }

  function userById(id) {
    if (state.me && state.me.id === id) return state.me;
    return state.creators.find(function (u) { return u.id === id; }) ||
      { name: 'Criador', username: 'criador', avatar: '' };
  }

  function render() {
    if (!state.me) {
      body.innerHTML = '<div class="s9-empty">Entre na sua conta para enviar gorjetas pelo S9.</div>';
      return;
    }
    var received = state.tips.filter(function (t) { return t.creatorId === state.me.id; });
    var sent = state.tips.filter(function (t) { return t.senderId === state.me.id; });
    var sum = function (arr) { return arr.reduce(function (a, t) { return a + Number(t.amountBrl || 0); }, 0); };
    var mine = state.tips.filter(function (t) {
      return t.creatorId === state.me.id || t.senderId === state.me.id; })
      .slice().sort(function (a, b) { return String(b.createdAt || '').localeCompare(String(a.createdAt || '')); });

    var html = '';
    html += '<div class="s9-label">Seu saldo no S9</div><div class="s9-balance">' +
      '<div class="s9-bal"><span>Recebido</span><b>' + brl(sum(received)) + '</b></div>' +
      '<div class="s9-bal"><span>Enviado</span><b>' + brl(sum(sent)) + '</b></div></div>';

    html += '<div class="s9-label">Escolher criador</div>' +
      '<input class="s9-search" id="s9-search" type="search" placeholder="Buscar por nome ou @usuário" autocomplete="off">' +
      '<div class="s9-creators" id="s9-creators"></div>';

    html += '<div class="s9-label">Valor da gorjeta</div><div class="s9-values">' +
      VALUES.map(function (v) {
        return '<button class="s9-chip' + (state.amount === v ? ' sel' : '') + '" data-value="' + v + '">' + brl(v) + '</button>';
      }).join('') + '</div>' +
      '<div class="s9-amount"><span>R$</span><input id="s9-amount" inputmode="decimal" ' +
      'value="' + String(state.amount).replace('.', ',') + '" aria-label="Outro valor"></div>';

    html += '<div class="s9-label">Mensagem (opcional)</div>' +
      '<textarea class="s9-msg" id="s9-msg" rows="2" maxlength="140" placeholder="Escreva um recado para o criador"></textarea>';

    var sel = state.selectedId ? userById(state.selectedId) : null;
    html += '<button class="s9-send" id="s9-send"' + (sel && !state.sending ? '' : ' disabled') + '>' +
      (state.sending ? 'Enviando…' : sel ? 'Enviar ' + brl(state.amount) + ' para @' + esc(sel.username) : 'Escolha um criador') +
      '</button><div class="s9-feedback" id="s9-feedback">' + esc(state.feedback) + '</div>';

    html += '<div class="s9-label">Histórico</div><div class="s9-hist">';
    if (!mine.length) html += '<div class="s9-empty">Nenhuma gorjeta ainda. A primeira pode ser a sua.</div>';
    html += mine.map(function (t) {
      var isReceived = t.creatorId === state.me.id;
      var other = userById(isReceived ? t.senderId : t.creatorId);
      var when = t.createdAt ? new Date(t.createdAt).toLocaleString('pt-BR',
        { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) : '';
      return '<div class="s9-item"><img class="s9-ava" src="' + esc(avatar(other)) + '" alt="">' +
        '<div class="s9-item-main"><div class="s9-cname">' +
        (isReceived ? 'Recebido de @' : 'Enviado para @') + esc(other.username) + '</div>' +
        (t.note ? '<div class="s9-item-note">' + esc(t.note) + '</div>' : '') +
        '<div class="s9-item-meta">' + esc(when) + (t.receiptCode ? ' · ' + esc(t.receiptCode) : '') + '</div></div>' +
        '<div class="s9-item-amt">' + (isReceived ? '+' : '−') + ' ' + brl(t.amountBrl) + '</div></div>';
    }).join('') + '</div>';

    body.innerHTML = html;
    renderCreators('');
    body.querySelector('#s9-search').addEventListener('input', function (e) { renderCreators(e.target.value); });
    body.querySelectorAll('.s9-chip[data-value]').forEach(function (chip) {
      chip.addEventListener('click', function () {
        state.amount = Number(chip.getAttribute('data-value'));
        state.feedback = '';
        render();
      });
    });
    body.querySelector('#s9-amount').addEventListener('input', function (e) {
      var v = parseFloat(String(e.target.value).replace(/\./g, '').replace(',', '.'));
      if (Number.isFinite(v)) {
        state.amount = Math.round(v * 100) / 100;
        var btn = body.querySelector('#s9-send');
        var s = state.selectedId ? userById(state.selectedId) : null;
        if (btn && s) btn.textContent = 'Enviar ' + brl(state.amount) + ' para @' + s.username;
        body.querySelectorAll('.s9-chip[data-value]').forEach(function (c) {
          c.classList.toggle('sel', Number(c.getAttribute('data-value')) === state.amount);
        });
      }
    });
    body.querySelector('#s9-send').addEventListener('click', send);
  }

  function renderCreators(filter) {
    var box = body.querySelector('#s9-creators');
    if (!box) return;
    var f = String(filter || '').trim().toLowerCase().replace(/^@/, '');
    var list = state.creators.filter(function (u) {
      return !f || String(u.name || '').toLowerCase().indexOf(f) >= 0 ||
        String(u.username || '').toLowerCase().indexOf(f) >= 0;
    }).slice(0, 30);
    if (!list.length) {
      box.innerHTML = '<div class="s9-empty">' +
        (state.creators.length ? 'Nenhum criador encontrado nessa busca.'
          : 'Ainda não há outros criadores no ambiente de teste.') + '</div>';
      return;
    }
    box.innerHTML = list.map(function (u) {
      return '<button class="s9-creator' + (state.selectedId === u.id ? ' sel' : '') + '" data-id="' + esc(u.id) + '">' +
        '<img class="s9-ava" src="' + esc(avatar(u)) + '" alt="">' +
        '<span><span class="s9-cname">' + esc(u.name || u.username) + '</span><br>' +
        '<span class="s9-chandle">@' + esc(u.username) + '</span></span>' +
        (state.selectedId === u.id ? '<span class="s9-check">✓</span>' : '') + '</button>';
    }).join('');
    box.querySelectorAll('.s9-creator').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.selectedId = btn.getAttribute('data-id');
        state.feedback = '';
        var msg = body.querySelector('#s9-msg');
        var keep = msg ? msg.value : '';
        render();
        var msg2 = body.querySelector('#s9-msg');
        if (msg2) msg2.value = keep;
      });
    });
  }

  async function send() {
    if (state.sending || !state.selectedId || !state.me) return;
    var amount = Math.round(Number(state.amount) * 100) / 100;
    if (!Number.isFinite(amount) || amount < 1 || amount > 5000) {
      state.feedback = 'Informe um valor entre R$ 1,00 e R$ 5.000,00.';
      render();
      return;
    }
    var note = (body.querySelector('#s9-msg') || {}).value || '';
    state.sending = true;
    state.feedback = '';
    render();
    var msgEl = body.querySelector('#s9-msg');
    if (msgEl) msgEl.value = note;
    try {
      var tip = null;
      var res = await api('/api/tips', { method: 'POST', body: JSON.stringify({
        creatorId: state.selectedId, amountBrl: amount, note: note.trim().slice(0, 140) }) });
      if (res.ok) {
        var data = await res.json().catch(function () { return {}; });
        tip = data.tip || null;
      } else if (res.status !== 404) {
        var err = await res.json().catch(function () { return {}; });
        throw new Error(err.error || 'Não consegui enviar a gorjeta.');
      }
      if (!tip) {
        // Servidor ao vivo ainda sem /api/tips: registra na coleção
        // creatorTips do estado compartilhado (mesmo formato do app).
        tip = {
          id: 'tip_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
          creatorId: state.selectedId, senderId: state.me.id, amountBrl: amount,
          note: note.trim().slice(0, 140) || undefined,
          receiptCode: 'S9-' + Date.now().toString(36).toUpperCase().slice(-4) +
            Math.random().toString(36).toUpperCase().slice(2, 6),
          status: 'recorded', createdAt: new Date().toISOString()
        };
        var syncRes = await api('/api/sync', { method: 'POST',
          body: JSON.stringify({ creatorTips: [tip] }) });
        if (!syncRes.ok) throw new Error('Não consegui registrar a gorjeta no servidor de teste.');
      }
      state.tips = [tip].concat(state.tips.filter(function (t) { return t.id !== tip.id; }));
      var creator = userById(state.selectedId);
      state.feedback = 'Gorjeta de ' + brl(amount) + ' enviada para @' + creator.username +
        (tip.receiptCode ? ' · comprovante ' + tip.receiptCode : '') + '.';
    } catch (e) {
      state.feedback = String(e && e.message || e);
    } finally {
      state.sending = false;
      render();
    }
  }

  function route() {
    var hash = location.hash || '';
    var m = /^#s9(?:\/@?([\w.]+))?/.exec(hash);
    if (m) {
      page.classList.add('open');
      document.body.style.overflow = 'hidden';
      page.scrollTop = 0;
      load(m[1] || null);
    } else {
      page.classList.remove('open');
      document.body.style.overflow = '';
    }
  }
  window.addEventListener('hashchange', route);
  route();

  /* Entrada no menu: item "S9 · Gorjetas" no drawer mobile e na
     navegação lateral, logo depois do item Premium, sem quebrar o design. */
  function injectMenuEntry() {
    if (!state.me && !token()) return;
    var containers = document.querySelectorAll('.x-mobile-drawer, .x-left-nav, nav');
    containers.forEach(function (box) {
      if (box.querySelector('[data-testid="s9-menu-entry"]')) return;
      var items = box.querySelectorAll('a, button');
      var anchor = null;
      items.forEach(function (el) {
        if (!anchor && /premium/i.test(el.textContent || '') && el.closest('a,button') === el) anchor = el;
      });
      if (!anchor) return;
      var entry = document.createElement('a');
      entry.href = '#s9';
      entry.className = anchor.className;
      entry.setAttribute('data-testid', 's9-menu-entry');
      entry.innerHTML = anchor.innerHTML.replace(/premium/gi, 'S9 · Gorjetas');
      if (!/S9/.test(entry.textContent)) entry.textContent = 'S9 · Gorjetas';
      /* Ícone de dinheiro (cédula), mesmo traço dos ícones do menu. */
      var money = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" ' +
        'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<rect x="2.5" y="6" width="19" height="12" rx="2.5"/>' +
        '<circle cx="12" cy="12" r="2.6"/>' +
        '<path d="M6 9.5h.01M18 14.5h.01"/></svg>';
      var oldIcon = entry.querySelector('svg');
      if (oldIcon) {
        var wrap = document.createElement('span');
        wrap.innerHTML = money;
        var newIcon = wrap.firstChild;
        newIcon.setAttribute('class', oldIcon.getAttribute('class') || '');
        var w = oldIcon.getAttribute('width'), h = oldIcon.getAttribute('height');
        if (w) newIcon.setAttribute('width', w);
        if (h) newIcon.setAttribute('height', h);
        oldIcon.replaceWith(newIcon);
      }
      anchor.insertAdjacentElement('afterend', entry);
    });
  }
  injectMenuEntry();
  new MutationObserver(injectMenuEntry).observe(document.documentElement,
    { childList: true, subtree: true });
})();
