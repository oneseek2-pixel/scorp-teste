/* Dono 14:12 prints Branco: modal Premium grande demais (texto
   gigante), perfil cortado embaixo, figurinha no canto do
   composer voltou, curtos/foto fullscreen pretos com icone/texto
   invisiveis no Branco, posts de prova ainda aparecendo.
   Camada final. */
(function () {
  'use strict';
  if (window.__DONO1412__) return;
  window.__DONO1412__ = true;
  var H = 'html:not(#_):not(#_):not(#_):not(#_):not(#_):not(#_):not(#_):not(#_):not(#_) ';
  var css = document.createElement('style');
  css.textContent =
    /* ===== Premium compacto: modal menor, fonte normal ===== */
    H + '.d345-sheet:has(.fn-prem){height:auto!important;' +
    'max-height:76dvh!important}' +
    H + '.fn-prem{padding:16px!important}' +
    H + '.fn-prem h2{font-size:20px!important;line-height:1.25!important;' +
    'margin:14px 0 8px!important}' +
    H + '.fn-prem p{font-size:14px!important;line-height:1.45!important;' +
    'margin:8px 0!important}' +
    H + '.fn-prem .fn-prem-card,' + H + '.fn-prem .fn-emp-card{' +
    'padding:14px!important;margin:10px 0!important}' +
    H + '.fn-prem :is(strong,b){font-size:15px!important}' +

    /* ===== perfil: nada cortado pela barra de baixo ===== */
    H + '.delta-route-view{padding-bottom:96px!important}' +
    H + '.scorp-swipe-panel{padding-bottom:96px!important;' +
    'overflow:visible!important}' +
    H + '.x-profile-stat-btn{height:auto!important;min-height:24px!important;' +
    'line-height:1.4!important;overflow:visible!important}' +

    /* ===== composer: figurinhazinha do canto fora (grupo e DM);
       figurinhas continuam no menu do + ===== */
    H + '.ca-sticker-btn,' + H + '.ca-dm-sticker{display:none!important}' +

    /* ===== fullscreen (curtos/foto): fundo preto e icone/texto
       BRANCOS nos 2 temas, com sombra pra ler sobre a midia ===== */
    H + ':is(.scorp-shorts-overlay,.x-lightbox,.x-lightbox-stage){' +
    'background:#000!important;color:#fff!important}' +
    /* coracao de dois toques fora da regra branca (ele e os
       filhos mantem a cor propria); :where() pra exclusao nao
       subir a especificidade e vencer as excecoes abaixo */
    H + ':is(.scorp-shorts-overlay,.x-lightbox) ' +
    ':is(button,a,span,p,div)' +
    ':not(:where(.scorp-short-heart-fly,.scorp-short-heart-fly *)){' +
    'color:#fff!important;text-shadow:0 1px 6px rgba(0,0,0,.8)!important}' +
    H + ':is(.scorp-shorts-overlay,.x-lightbox) ' +
    'svg:not(:where(.scorp-short-heart-fly,.scorp-short-heart-fly *)){' +
    'color:#fff!important;stroke:#fff!important;' +
    'filter:drop-shadow(0 1px 4px rgba(0,0,0,.8))!important}' +
    /* botao Seguir continua legivel (fundo claro, texto escuro) */
    H + ':is(.scorp-shorts-overlay,.x-lightbox) ' +
    ':is(.scorp-short-follow-btn){background:#e7e9ea!important;' +
    'color:#0f1419!important;text-shadow:none!important}' +
    H + ':is(.scorp-shorts-overlay,.x-lightbox) ' +
    ':is(.scorp-short-follow-btn) :is(span,div){color:#0f1419!important;' +
    'text-shadow:none!important}' +
    /* Saiba mais idem: pilula cinza clara, texto escuro (a regra
       branca acima deixava branco no cinza, ilegivel) */
    H + ':is(.scorp-shorts-overlay,.x-lightbox) ' +
    ':is(.lt-ads-cta){color:#0f1419!important;' +
    'text-shadow:none!important}' +
    H + ':is(.scorp-shorts-overlay,.x-lightbox) ' +
    ':is(.lt-ads-cta) :is(span,div){color:#0f1419!important;' +
    'text-shadow:none!important}';
  document.head.appendChild(css);

  /* posts de prova/teste fora da tela (cache local do aparelho
     ainda mostrava; servidor ja remove, aqui e a faxina visual) */
  var TEST = /Anúncio de prova da Scorp|Post de auditoria de perfil|Prova de migração para o Cloudflare|Prova Cloudflare \(teste\)|Estou ao vivo agora no Space: "teste"/;
  function purge() {
    document.querySelectorAll('article,.scorp-short-slide').forEach(
      function (el) {
        if (TEST.test(el.textContent || '')) el.remove();
      });
    document.querySelectorAll('.ca-sticker-btn,.ca-dm-sticker')
      .forEach(function (el) { el.remove(); });
  }
  var t = null;
  function schedule() { clearTimeout(t); t = setTimeout(purge, 150); }
  window.addEventListener('hashchange', schedule);
  document.addEventListener('click', schedule, true);
  setInterval(purge, 2500);
  schedule();
  /* QA 14:16: Videos no Explorar fora, menu visitante sem Sair,
     pagina de conta sem login avisa em vez de voltar calada */
  function qa() {
    document.querySelectorAll('button,a').forEach(function (b) {
      /* botao Videos do Explorar: escondido por CSS (dono1322),
         no do React nao se remove (piscava) */
      if (b.getAttribute('data-testid') ===
          'scorp-explore-videos-btn') return;
      var t = (b.textContent || '').trim();
      if (t === 'Vídeos' || b.getAttribute('aria-label') ===
          'Abrir página de Vídeos') b.remove();
    });
    var logged = false;
    try { logged = !!localStorage.getItem('scorp_auth_token_v1'); }
    catch (e) {}
    if (!logged) {
      document.querySelectorAll('.x-drawer-item,button,a')
        .forEach(function (el) {
          if ((el.textContent || '').trim() === 'Sair') {
            var lab = el.querySelector('.x-nav-label,span:last-child');
            if (lab) lab.textContent = 'Entrar';
            el.setAttribute('aria-label', 'Entrar');
          }
        });
    }
  }
  var lastHash = location.hash || '';
  window.addEventListener('hashchange', function () {
    var cur = location.hash || '';
    var logged = false;
    try { logged = !!localStorage.getItem('scorp_auth_token_v1'); }
    catch (e) {}
    if (!logged && /^#(profile|wallet|carteira)/.test(lastHash) &&
        /^#home/.test(cur)) {
      var toast = document.createElement('div');
      toast.textContent = 'Entre para continuar — esta área é da sua conta.';
      toast.style.cssText = 'position:fixed;left:50%;bottom:96px;' +
        'transform:translateX(-50%);z-index:99999;background:#1d9bf0;' +
        'color:#fff;padding:10px 16px;border-radius:999px;' +
        'font:600 14px system-ui;max-width:88vw;text-align:center';
      document.body.appendChild(toast);
      setTimeout(function () { toast.remove(); }, 3200);
    }
    lastHash = cur;
    schedule();
  });
  setInterval(qa, 1500); qa();
})();
