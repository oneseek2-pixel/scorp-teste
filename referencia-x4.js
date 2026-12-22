/* Rodada 4 + correções do ciclo de auditoria (2026-12-22).
   Configurações uma a uma, DM conversa/ilustrações, Premium com ícones,
   e pendentes cobrados pelo dono: tema fora do menu lateral (só em
   Configurações; no menu entram Baixar o app e Sobre), estrela ao lado
   de Editar perfil fora, chip "Ao Vivo" duplicado em Space encerrado,
   #articles/#history/#live/#about com página própria em vez de cair
   na home, linhas de Configurações compactas. Identidade Scørp. */
(function () {
  var css = [
    /* Configurações: linhas compactas, título sem quebrar */
    'html:not(#_) .delta-set-row{min-height:0!important;padding:12px 16px!important;gap:16px!important;align-items:center!important}',
    'html:not(#_) .delta-set-row-icon{flex:none!important;width:24px!important;height:24px!important}',
    'html:not(#_) .delta-set-row-icon svg{width:24px!important;height:24px!important}',
    'html:not(#_) .delta-set-row-body{flex:1!important;min-width:0!important}',
    'html:not(#_) .delta-set-row-title{font-size:16px!important;font-weight:600!important;line-height:1.35!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}',
    'html:not(#_) .delta-set-row-desc,html:not(#_) .delta-set-row-sub{font-size:13px!important;line-height:1.4!important;color:var(--text-secondary)!important}',
    'html:not(#_) .delta-set-row-badge,html:not(#_) .delta-set-row-value{flex:none!important;font-size:12px!important;padding:2px 10px!important;border-radius:999px!important}',
    /* Drawer: itens numa linha só */
    'html:not(#_) .x-drawer-item{font-size:18px!important;min-height:52px!important}',
    'html:not(#_) .x-drawer-theme-section{display:none!important}',
    'html:not(#_) .x-drawer-item span{white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}',
    /* DM nova mensagem: uma pílula só (sem pílula dentro de pílula) */
    'html:not(#_) .x-dm-new-modal-search{display:flex!important;align-items:center!important;gap:10px!important;' +
      'margin:8px 16px!important;padding:0 16px!important;border-radius:999px!important;' +
      'background:var(--bg-elevated)!important;border:none!important;min-height:48px!important}',
    'html:not(#_) .x-dm-new-modal-search .x-search-input-wrap{flex:1!important;min-width:0!important;' +
      'background:transparent!important;border:none!important;border-radius:0!important;padding:0!important;box-shadow:none!important}',
    'html:not(#_) .x-dm-new-modal-search input{background:transparent!important;border:none!important;' +
      'border-radius:0!important;padding:12px 0!important;box-shadow:none!important;width:100%!important}',
    /* Compor: texto sem caixa (igual X) */
    'html:not(#_) [class*="compose"] textarea,html:not(#_) .x-compose-textarea{border:none!important;' +
      'background:transparent!important;box-shadow:none!important;outline:none!important}',
    /* Editar perfil: capa sem borrão no texto, botões de aparelho discretos */
    'html:not(#_) .x-edit-profile-banner-overlay,html:not(#_) .x-edit-profile-avatar-overlay{backdrop-filter:none!important}',
    'html:not(#_) .x-edit-profile-banner-pill{font-size:14px!important;padding:8px 14px!important}',
    /* Chip Premium do perfil sem cortar */
    'html:not(#_) .scorp-profile-get-verified-pill{font-size:13px!important;max-width:100%!important;white-space:normal!important;text-align:left!important;line-height:1.35!important}',
    /* Ilustração de estado vazio */
    '.rx4-empty-art{display:flex;justify-content:center;padding:8px 0 16px;color:var(--text-secondary,#8b98a5)}',
    '.rx4-empty-art svg{width:76px;height:76px}',
    /* Premium: fileira de ícones ilustrativos */
    '.rx4-prem-icons{display:flex;justify-content:center;gap:22px;padding:18px 0 4px;color:var(--text-primary,#e7e9ea)}',
    '.rx4-prem-icons svg{width:34px;height:34px}',
    /* Páginas próprias (artigos/história/live/sobre/baixar) */
    '#rx4-page{position:fixed;inset:0;z-index:9980;background:var(--bg,#0B0C0E);color:var(--text-primary,#e7e9ea);overflow-y:auto;display:none;font-family:inherit}',
    '#rx4-page.open{display:block}',
    '.rx4-wrap{max-width:600px;margin:0 auto;padding:0 16px 64px}',
    '.rx4-head{position:sticky;top:0;background:var(--bg,#0B0C0E);display:flex;align-items:center;gap:12px;padding:12px 0;z-index:2}',
    '.rx4-back{width:40px;height:40px;border:none;border-radius:999px;background:transparent;color:inherit;font-size:20px;cursor:pointer;flex:none}',
    '.rx4-back:hover{background:rgba(127,127,127,.14)}',
    '.rx4-title{font-size:20px;font-weight:800;line-height:1.2}',
    '.rx4-sub{font-size:13px;color:var(--text-secondary,#8b98a5)}',
    '.rx4-hero{padding:28px 8px 8px;text-align:center}',
    '.rx4-hero h1{font-size:26px;font-weight:800;margin:14px 0 8px;letter-spacing:-.02em}',
    '.rx4-hero p{margin:0 auto;max-width:420px;font-size:15px;line-height:1.55;color:var(--text-secondary,#8b98a5)}',
    '.rx4-art{display:flex;justify-content:center;color:var(--text-secondary,#8b98a5)}',
    '.rx4-art svg{width:84px;height:84px}',
    '.rx4-cta{display:block;width:fit-content;margin:22px auto 0;padding:13px 30px;border:none;border-radius:999px;' +
      'background:var(--text-primary,#e7e9ea);color:var(--bg,#0B0C0E);font-size:15px;font-weight:800;cursor:pointer;text-decoration:none}',
    '.rx4-cta2{display:block;width:fit-content;margin:12px auto 0;padding:12px 26px;border:1px solid var(--border,rgba(127,127,127,.4));' +
      'border-radius:999px;background:transparent;color:inherit;font-size:15px;font-weight:700;cursor:pointer;text-decoration:none}',
    '.rx4-row{display:flex;align-items:center;gap:16px;padding:16px 8px;border:none;background:transparent;color:inherit;' +
      'text-align:left;width:100%;cursor:pointer;border-radius:16px;text-decoration:none;box-sizing:border-box}',
    '.rx4-row:hover{background:rgba(127,127,127,.10)}',
    '.rx4-row svg{width:24px;height:24px;flex:none}',
    '.rx4-row b{display:block;font-size:16px;font-weight:600;color:var(--text-primary,#e7e9ea)}',
    '.rx4-row span{display:block;font-size:13px;color:var(--text-secondary,#8b98a5);line-height:1.45;margin-top:2px}',
    '.rx4-chev{margin-left:auto;color:var(--text-secondary,#8b98a5);font-size:20px}',
    '.rx4-tabs{display:flex;gap:8px;padding:12px 0}',
    '.rx4-tab{flex:1;padding:11px;border:none;border-radius:999px;background:rgba(127,127,127,.12);color:inherit;font-size:15px;font-weight:700;cursor:pointer;text-align:center;text-decoration:none}',
    '.rx4-tab.sel{background:var(--text-primary,#e7e9ea);color:var(--bg,#0B0C0E)}',
    '.rx4-hide{display:none!important}',
    'html:not(#_) .x-m4a-profile-actions button[aria-label="Amigos próximos"]{display:none!important}',
    '.rx4-note{margin-top:18px;padding:12px 16px;border-radius:16px;background:rgba(127,127,127,.12);font-size:13px;line-height:1.55;color:var(--text-secondary,#8b98a5)}'
  ].join('\n');
  var style = document.createElement('style');
  style.id = 'referencia-x4-style';
  style.textContent = css;
  document.head.appendChild(style);

  function icon(paths) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + paths + '</svg>';
  }
  var ICONS = {
    bubble: icon('<path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5c-1.5 0-3-.4-4.2-1.1L3 20l1.1-5.3A8.5 8.5 0 1 1 21 11.5z"/><path d="M8.5 10.5h.01M12 10.5h.01M15.5 10.5h.01"/>'),
    bell: icon('<path d="M18 8a6 6 0 1 0-12 0c0 7-3 8-3 8h18s-3-1-3-8"/><path d="M10.3 21a2 2 0 0 0 3.4 0"/>'),
    doc: icon('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M9 13h6M9 17h6"/>'),
    clock: icon('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
    live: icon('<circle cx="12" cy="12" r="2"/><path d="M7.5 7.5a6.4 6.4 0 0 0 0 9M16.5 7.5a6.4 6.4 0 0 1 0 9M4.9 4.9a10 10 0 0 0 0 14.2M19.1 4.9a10 10 0 0 1 0 14.2"/>'),
    info: icon('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>'),
    download: icon('<path d="M12 3v12M6.5 10.5 12 16l5.5-5.5M4 20h16"/>'),
    gear: icon('<circle cx="12" cy="12" r="3"/><path d="M19 12a7 7 0 0 0-.1-1.2l2-1.6-2-3.4-2.4 1a7 7 0 0 0-2-1.2L14 3h-4l-.5 2.6a7 7 0 0 0-2 1.2l-2.4-1-2 3.4 2 1.6A7 7 0 0 0 5 12c0 .4 0 .8.1 1.2l-2 1.6 2 3.4 2.4-1a7 7 0 0 0 2 1.2L10 21h4l.5-2.6a7 7 0 0 0 2-1.2l2.4 1 2-3.4-2-1.6c.1-.4.1-.8.1-1.2z"/>'),
    bolt: icon('<path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5z"/>'),
    check: icon('<path d="m4.5 12.5 5 5 10-11"/>'),
    bookmark: icon('<path d="M6 3h12v18l-6-4.5L6 21z"/>'),
    heart: icon('<path d="M12 20.5S3.5 15 3.5 9.3A4.6 4.6 0 0 1 12 6a4.6 4.6 0 0 1 8.5 3.3c0 5.7-8.5 11.2-8.5 11.2z"/>'),
    users: icon('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 5a3.5 3.5 0 0 1 0 6.6M17.5 14.2A6.5 6.5 0 0 1 21.5 20"/>'),
    list: icon('<path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/>')
  };

  /* ===== Páginas próprias para rotas que caíam na home ===== */
  var page = document.createElement('div');
  page.id = 'rx4-page';
  document.body.appendChild(page);
  var PAGES = {
    articles: {
      title: 'Artigos', sub: 'Textos longos da Scørp', art: ICONS.doc,
      hero: 'Nenhum artigo ainda',
      text: 'Escreva um texto longo e publique para quem te acompanha. Seus rascunhos ficam guardados aqui.',
      cta: ['Escrever artigo', '#compose'],
      rows: [['Rascunhos', 'Artigos começados e não publicados', '#bookmarks', ICONS.doc],
             ['Itens salvos', 'Artigos e posts guardados para ler depois', '#bookmarks', ICONS.bookmark]]
    },
    history: {
      title: 'História', sub: 'Salvos e curtidas', art: ICONS.clock,
      hero: 'Sua história na Scørp',
      text: 'Posts salvos e curtidos reunidos num lugar só, para você rever quando quiser.',
      tabs: [['Itens salvos', '#bookmarks'], ['Curtidas', '#history-likes']],
      rows: [['Itens salvos', 'Tudo que você guardou, com pastas e busca', '#bookmarks', ICONS.bookmark]]
    },
    'history-likes': {
      title: 'História', sub: 'Salvos e curtidas', art: ICONS.heart,
      hero: 'Curtidas',
      text: 'As curtidas aparecem na aba Curtidas do seu perfil.',
      tabs: [['Itens salvos', '#bookmarks'], ['Curtidas', '#history-likes', true]],
      cta: ['Abrir meu perfil', '#profile']
    },
    live: {
      title: 'Ao Vivo', sub: 'Lives e Spaces', art: ICONS.live,
      hero: 'Nenhuma live agora',
      text: 'Quando alguém que você segue entrar ao vivo, aparece aqui. Spaces de áudio ficam na página de Spaces.',
      cta: ['Ver Spaces', '#spaces'],
      rows: [['Spaces', 'Salas de áudio ao vivo e gravações', '#spaces', ICONS.live]]
    },
    about: {
      title: 'Sobre', sub: 'Scørp', art: ICONS.info,
      hero: 'Scørp',
      text: 'Posts reais, números reais. Rede social com Spaces de áudio ao vivo, vídeos curtos e Premium por código, sem compra.',
      rows: [['Configurações', 'Tema, conta, privacidade e acessibilidade', '#settings', ICONS.gear],
             ['Premium', 'Selo e recursos com código de uso único', '#premium', ICONS.bolt],
             ['S9 · Gorjetas', 'Apoie quem cria pela plataforma', '#s9', ICONS.heart],
             ['Baixar o app', 'Android e iPhone', '#download', ICONS.download]],
      note: 'Ambiente de teste: contas e posts daqui são descartáveis e não são as contas oficiais da Scørp.'
    },
    download: {
      title: 'Baixar o app', sub: 'Android e iPhone', art: ICONS.download,
      hero: 'App da Scørp',
      text: 'O app nativo está em desenvolvimento e teste. Enquanto isso, o site funciona completo no celular e pode ser adicionado à tela de início.',
      rows: [['Adicionar à tela de início', 'No menu do navegador, toque em “Adicionar à tela de início”', '#home', ICONS.download],
             ['Sobre a Scørp', 'O que é e como funciona', '#about', ICONS.info]],
      note: 'Nenhum download é cobrado. Quando o app oficial sair, o link aparece aqui.'
    }
  };
  function renderPage(key) {
    var p = PAGES[key];
    if (!p) return;
    var html = '<div class="rx4-wrap"><div class="rx4-head">' +
      '<button class="rx4-back" aria-label="Voltar">←</button>' +
      '<div><div class="rx4-title">' + p.title + '</div><div class="rx4-sub">' + p.sub + '</div></div></div>';
    if (p.tabs) {
      html += '<div class="rx4-tabs">' + p.tabs.map(function (t) {
        return '<a class="rx4-tab' + (t[2] ? ' sel' : '') + '" href="' + t[1] + '">' + t[0] + '</a>';
      }).join('') + '</div>';
    }
    html += '<div class="rx4-hero"><div class="rx4-art">' + p.art + '</div><h1>' + p.hero + '</h1><p>' + p.text + '</p>';
    if (p.cta) html += '<a class="rx4-cta" href="' + p.cta[1] + '">' + p.cta[0] + '</a>';
    html += '</div>';
    if (p.rows) {
      html += p.rows.map(function (r) {
        return '<a class="rx4-row" href="' + r[2] + '">' + r[3] +
          '<span style="flex:1;min-width:0"><b>' + r[0] + '</b><span>' + r[1] + '</span></span>' +
          '<span class="rx4-chev">›</span></a>';
      }).join('');
    }
    if (p.note) html += '<div class="rx4-note">' + p.note + '</div>';
    html += '</div>';
    page.innerHTML = html;
    page.querySelector('.rx4-back').addEventListener('click', function () {
      closePage();
      if (history.length > 1) history.back(); else location.hash = '#home';
    });
    page.classList.add('open');
    document.body.style.overflow = 'hidden';
    page.scrollTop = 0;
  }
  function closePage() {
    page.classList.remove('open');
    document.body.style.overflow = '';
  }
  function route() {
    var m = /^#(articles|history|history-likes|live|about|download)\b/.exec(location.hash || '');
    if (m) renderPage(m[1]);
    else if (page.classList.contains('open')) closePage();
  }
  window.addEventListener('hashchange', route);
  route();

  /* ===== Correções no DOM do bundle ===== */
  function fixDrawer() {
    var drawer = document.querySelector('.x-mobile-drawer');
    if (!drawer) return;
    /* Tema sai do menu (regra do dono: tema só em Configurações) */
    var label = drawer.querySelector('.x-drawer-theme-label');
    if (label) {
      var box = label;
      for (var i = 0; i < 5 && box.parentElement && box.parentElement !== drawer; i++) {
        box = box.parentElement;
        if (box.querySelectorAll('button').length >= 3) break;
      }
      if (box && box !== drawer) box.classList.add('rx4-hide');
    }
    drawer.querySelectorAll('a, button').forEach(function (el) {
      el.querySelectorAll('span').forEach(function (span) {
        if ((span.textContent || '').trim() === 'Configurações e privacidade') {
          span.textContent = 'Configurações';
        }
      });
    });
    /* No lugar: Baixar o app e Sobre */
    if (!drawer.querySelector('[data-rx4="drawer-extra"]')) {
      var items = drawer.querySelectorAll('a, button');
      var anchor = null;
      items.forEach(function (el) {
        if (/configura/i.test(el.textContent || '')) anchor = el;
      });
      if (anchor) {
        [['Baixar o app', '#download', ICONS.download], ['Sobre', '#about', ICONS.info]].forEach(function (spec) {
          var entry = document.createElement('a');
          entry.href = spec[1];
          entry.className = anchor.className;
          entry.setAttribute('data-rx4', 'drawer-extra');
          entry.innerHTML = spec[2] + '<span>' + spec[0] + '</span>';
          anchor.insertAdjacentElement('afterend', entry);
          anchor = entry;
        });
      }
    }
  }
  function fixProfileStar() {
    document.querySelectorAll('button[aria-label="Amigos próximos"]').forEach(function (btn) {
      var wrap = btn.parentElement;
      for (var i = 0; i < 7 && wrap; i++) {
        if (/Editar perfil/.test(wrap.textContent || '')) { btn.classList.add('rx4-hide'); return; }
        wrap = wrap.parentElement;
      }
    });
  }
  function fixSpaceChip() {
    document.querySelectorAll('.x-space-embed-topic').forEach(function (chip) {
      if (!/ao vivo/i.test(chip.textContent || '')) return;
      var scope = chip;
      for (var i = 0; i < 6 && scope && !/ENCERRADO/.test(scope.textContent || ''); i++) {
        scope = scope.parentElement;
      }
      if (scope && /ENCERRADO/.test(scope.textContent || '')) chip.classList.add('rx4-hide');
    });
  }
  var EMPTY_ART = [
    [/caixa de entrada está vazia/i, ICONS.bubble],
    [/Sem notificações/i, ICONS.bell],
    [/ainda não participa de comunidades|Nenhuma comunidade/i, ICONS.users],
    [/ainda não criou listas|Você ainda não criou/i, ICONS.list],
    [/Nenhum seguidor mútuo/i, ICONS.bubble]
  ];
  function fixEmptyArt() {
    document.querySelectorAll('h1,h2,h3').forEach(function (h) {
      if (h.dataset.rx4Art) return;
      for (var i = 0; i < EMPTY_ART.length; i++) {
        if (EMPTY_ART[i][0].test(h.textContent || '')) {
          h.dataset.rx4Art = '1';
          var art = document.createElement('div');
          art.className = 'rx4-empty-art';
          art.innerHTML = EMPTY_ART[i][1];
          h.parentElement.insertBefore(art, h);
          break;
        }
      }
    });
  }
  function fixPremiumIcons() {
    var hero = document.querySelector('.scorp-prem-hero-open');
    if (!hero || hero.querySelector('.rx4-prem-icons')) return;
    var row = document.createElement('div');
    row.className = 'rx4-prem-icons';
    row.innerHTML = ICONS.bolt + ICONS.check + ICONS.doc + ICONS.bubble;
    var heading = hero.querySelector('.scorp-prem-hero-heading');
    if (heading) hero.insertBefore(row, heading);
    else hero.appendChild(row);
  }
  var pending = false;
  function fixAll() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(function () {
      pending = false;
      fixDrawer(); fixProfileStar(); fixSpaceChip(); fixEmptyArt(); fixPremiumIcons();
    });
  }
  fixAll();
  new MutationObserver(fixAll).observe(document.documentElement, { childList: true, subtree: true });
})();
