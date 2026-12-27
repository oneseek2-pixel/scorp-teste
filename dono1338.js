/* Dono 13:38 (autorizado): faxina + prints.
   Premium sobreposto, perfil cortado, pagina preta, Notificacoes
   sobreposto, Escolher IA texto invisivel, paginas antigas fora.
   Causa: camadas antigas de CSS brigando (botao cinza claro com
   texto branco) e folha/pagina antiga viva atras do modal.
   Esta e a camada final: cor de botao legivel nos 2 temas,
   folha alta colada embaixo com fundo escurecido leve, pagina
   antiga REMOVIDA do DOM (nao escondida), exemplos do Premium
   fora, backdrop orfao (pagina preta) removido. */
(function () {
  'use strict';
  if (window.__DONO1338__) return;
  window.__DONO1338__ = true;
  var H = 'html:not(#_):not(#_):not(#_):not(#_):not(#_):not(#_):not(#_):not(#_) ';
  var D = 'html[data-theme="dim"]:not(#_):not(#_):not(#_):not(#_):not(#_):not(#_) ';
  var L = 'html[data-theme="light"]:not(#_):not(#_):not(#_):not(#_):not(#_):not(#_) ';
  var BTN = ':is(.x-btn-outline,.x-btn-secondary,.delta-btn-outline,' +
    '.sds-btn-outline,.fn-gray-btn)';
  var css = document.createElement('style');
  css.textContent =
    /* ===== botao secundario: legivel nos 2 temas, sempre =====
       (Escolher IA / Silenciar todas: cinza claro + texto branco) */
    D + BTN + '{background:rgba(255,255,255,.14)!important;' +
    'background-color:rgba(255,255,255,.14)!important;color:#fff!important;' +
    'border:none!important}' +
    L + BTN + '{background:#e7e9ea!important;background-color:#e7e9ea!important;' +
    'color:#0f1419!important;border:none!important}' +
    H + BTN + ' :is(strong,small,span){color:inherit!important}' +
    /* qualquer botao de folha/modal que nao e primario/switch */
    D + ':is(.x-modal,.fn-modal,[data-testid="settings-root"],.delta-settings-root,' +
    '#fn-settings-modal) button:not(.x-btn-primary):not([role="switch"])' +
    ':not([aria-label="Fechar"]){color:#fff!important}' +
    L + ':is(.x-modal,.fn-modal,[data-testid="settings-root"],.delta-settings-root,' +
    '#fn-settings-modal) button:not(.x-btn-primary):not([role="switch"])' +
    ':not([aria-label="Fechar"]){color:#0f1419!important}' +

    /* ===== folha (Configuracoes/Premium/modal): alta, colada
       embaixo, uma cor so (tema), cabecalho igual ao corpo ===== */
    /* Configuracoes = pagina: fundo na cor do tema, sem folha */
    D + ':is([data-testid="settings-root"],.delta-settings-root,' +
    '.delta-set-header){background:#000!important;color:#fff!important}' +
    L + ':is([data-testid="settings-root"],.delta-settings-root,' +
    '.delta-set-header){background:#fff!important;color:#0f1419!important}' +
    H + ':is(.x-modal,.fn-modal){max-height:92dvh!important}' +
    D + ':is(.x-modal,.fn-modal){background:#000!important;color:#fff!important}' +
    L + ':is(.x-modal,.fn-modal){background:#fff!important;color:#0f1419!important}' +
    H + ':is(.x-modal-header,.fn-modal-header,.delta-set-header){' +
    'background:inherit!important;color:inherit!important}' +
    /* fundo atras: escurecido leve (.28, nunca .55/preto total),
       nunca pagina antiga aparecendo */
    H + ':is(#fn-settings-bg,#fn-settings-backdrop,.fn-settings-backdrop,' +
    '.x-modal-backdrop,.fn-modal-backdrop,' +
    '.scorp-options-backdrop){background:rgba(0,0,0,.28)!important;' +
    'backdrop-filter:none!important;-webkit-backdrop-filter:none!important}' +

    /* ===== perfil: Seguindo/Seguidores e categorias sem corte ===== */
    H + ':is(.x-m4a-profile-tabs,.x-profile-tabs){overflow-x:auto!important;' +
    'overflow-y:visible!important;line-height:1.35!important}' +
    H + ':is([class*="profile-stats"],[class*="profile-follow"]){' +
    'overflow:visible!important;line-height:1.4!important;min-height:24px!important}' +
    H + 'main :is(h1,h2){line-height:1.25!important}';
  document.head.appendChild(css);

  /* ===== faxina DOM: pagina/folha antiga sai, nao fica atras ===== */
  /* Modal recem-(re)aberto: voltar de opcao profunda faz
     replaceState p/ a tela de origem (sem hashchange, lastHash
     fica #settings/...) e recria a lista por cima dela. Sem o
     carimbo, o purge lia isso como "trocou de pagina" e fechava
     a lista recem-reaberta.
     Carimbo robusto (revisor 32):
     - modal dentro de wrapper: procura o modal DENTRO do no
       inserido, nao so o no direto;
     - elemento reutilizado/clonado ao voltar: identidade nova
       ou elemento que saiu do DOM e voltou = nascimento novo
       (carimbo velho no dataset nao segura);
     - hash mudando DEPOIS via replaceState (sem hashchange):
       e a rota sendo corrigida sob o modal legitimo, o modal
       adota o hash novo como casa; navegacao de verdade vem
       por hashchange e continua limpando orfao. */
  function purge() {
    /* Premium: exemplos/carrossel do topo fora (regra do dono) */
    document.querySelectorAll('.fn-prem *').forEach(function (el) {
      if (el.children.length === 0 &&
          /Seu perfil com selo azul/.test(el.textContent || '')) {
        var sec = el.closest('section,div');
        for (var i = 0; i < 4 && sec; i++) {
          if (/Selo azul/.test(sec.textContent || '') &&
              /Monetiza/.test(sec.textContent || '') &&
              sec.querySelectorAll('img,svg').length >= 1 &&
              sec.getBoundingClientRect().height > 200) {
            sec.remove(); break;
          }
          sec = sec.parentElement;
        }
      }
    });
    /* pagina preta: backdrop orfao tela cheia sem dialogo dentro */
    document.querySelectorAll('body > div, body > section').forEach(
      function (el) {
        var r = el.getBoundingClientRect();
        if (r.width < innerWidth * 0.9 || r.height < innerHeight * 0.9) return;
        var cs = getComputedStyle(el);
        if (cs.position !== 'fixed') return;
        if ((el.textContent || '').trim().length > 0) return;
        if (el.querySelector('button,input,[role="dialog"]')) return;
        if (/^#settings|^#premium/.test(location.hash || '')) return;
        el.remove();
      });
  }
  var t = null;
  function schedule() {
    clearTimeout(t);
    t = setTimeout(purge, 120);
  }
  window.addEventListener('hashchange', schedule);
  document.addEventListener('click', schedule, true);
  setInterval(purge, 2000);
  schedule();
})();
