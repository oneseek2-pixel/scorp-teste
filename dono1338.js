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
    H + ':is(#fn-settings-modal,[data-testid="settings-root"],.delta-settings-root){' +
    'height:min(92dvh,100%)!important;max-height:92dvh!important}' +
    D + ':is(#fn-settings-modal,[data-testid="settings-root"],.delta-settings-root,' +
    '.delta-set-header,.fn-set-head){background:#000!important;color:#fff!important}' +
    L + ':is(#fn-settings-modal,[data-testid="settings-root"],.delta-settings-root,' +
    '.delta-set-header,.fn-set-head){background:#fff!important;color:#0f1419!important}' +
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
  var SETTINGS_GRACE_MS = 1500;
  function normHash(h) {
    return !h || h === '#' ? '#home' : h;
  }
  var settingsEl = null;      /* identidade do modal atual */
  var settingsBorn = 0;       /* nascimento (re)carimbado */
  var settingsHome = '';      /* hash-casa do modal */
  var settingsDetached = false; /* saiu do DOM: voltar = novo */
  var lastHash = location.hash || '';
  var lastSeenHash = normHash(lastHash);
  var hashNavSeq = 0;         /* hashchanges vistos */
  var seenNavSeq = 0;         /* hashchanges ja lidos no purge */
  var navTargetHash = lastSeenHash; /* destino do ultimo hashchange */
  function stampSettingsModal(el) {
    settingsEl = el;
    settingsBorn = Date.now();
    settingsHome = normHash(location.hash || '');
    settingsDetached = false;
    el.dataset.d1338Born = String(settingsBorn);
    el.dataset.d1338Hash = settingsHome;
  }
  function settingsModalIn(node) {
    if (!node || node.nodeType !== 1) return null;
    if (node.id === 'fn-settings-modal') return node;
    return node.querySelector
      ? node.querySelector('#fn-settings-modal') : null;
  }
  new MutationObserver(function (muts) {
    muts.forEach(function (m) {
      /* removido (inclusive dentro de wrapper): se o mesmo
         elemento voltar, e reabertura, nao o modal velho */
      m.removedNodes.forEach(function (node) {
        var gone = settingsModalIn(node);
        if (gone && gone === settingsEl) settingsDetached = true;
      });
      m.addedNodes.forEach(function (node) {
        var el = settingsModalIn(node);
        if (!el) return;
        /* identidade nova (recriado/clone) ou reutilizado apos
           sair: carimbo novo sempre, por cima do dataset velho.
           Mesmo elemento so movido dentro do DOM tambem passa
           por remove+add e ganha graca nova: e reinsercao. */
        if (el !== settingsEl || settingsDetached)
          stampSettingsModal(el);
      });
    });
  }).observe(document.documentElement,
    { childList: true, subtree: true });
  function purge() {
    /* trocou de pagina: modal de Configuracoes nao fica por cima
       (so quando a rota anterior era Configuracoes: sem corrida
       com a abertura) */
    var curHash = location.hash || '';
    var curNorm = normHash(curHash);
    var sm = document.getElementById('fn-settings-modal');
    /* rede de seguranca: modal que o observer nao viu nascer
       (ja estava no DOM, insercao fora do alcance) nunca e
       fechado na primeira vez que aparece: adota e carimba.
       Orfao so e limpo numa troca de pagina DEPOIS disso. */
    if (sm && (sm !== settingsEl || settingsDetached))
      stampSettingsModal(sm);
    /* hash mudou sem hashchange = replaceState/pushState
       corrigindo a rota sob o modal (voltar da opcao profunda
       faz isso): adota o hash novo e consome a transicao.
       Idem se houve hashchange mas o hash final nao e o destino
       dele (replaceState logo depois, antes do purge ler):
       o passo final foi silencioso. Navegacao que pousa no
       destino do hashchange nao adota: orfao continua limpo. */
    if (curNorm !== lastSeenHash) {
      var silentStep = hashNavSeq === seenNavSeq ||
        curNorm !== navTargetHash;
      if (sm && silentStep) {
        settingsHome = curNorm;
        sm.dataset.d1338Hash = curNorm;
        lastHash = curHash;
      }
      lastSeenHash = curNorm;
    }
    seenNavSeq = hashNavSeq;
    var born = sm ? settingsBorn : 0;
    var fresh = born && Date.now() - born < SETTINGS_GRACE_MS;
    /* assinatura do voltar profundo: modal nasceu sob rota
       #settings e, ainda na graca, a rota assentou fora dela
       (replaceState p/ origem): a casa e a origem, nao fecha */
    if (sm && fresh &&
        /^#settings(\/|$)/.test(settingsHome) &&
        !/^#settings(\/|$)/.test(curNorm)) {
      settingsHome = curNorm;
      sm.dataset.d1338Hash = curNorm;
      lastHash = curHash;
    }
    var settingsExit = /^#settings(\/|$)/.test(lastHash) &&
      !/^#settings(\/|$)/.test(curHash);
    /* trocou de pagina depois que o modal nasceu: passado a
       graca, modal fora do hash-casa e orfao. Hash de
       Configuracoes nao conta: opcao profunda remove a lista
       pelo bloco abaixo e voltar recria outra. */
    var movedAfterOpen = !!(sm && born && !fresh &&
      settingsHome !== curNorm &&
      !/^#settings(\/|$)/.test(curHash));
    if (settingsExit || movedAfterOpen) {
      if (sm && fresh) {
        /* recem-reaberto sobre a tela de origem: nao fecha;
           espera a graca p/ decidir pelo hash (abaixo) */
      } else if (sm && born && settingsHome === curNorm) {
        /* casa e o hash atual: e a lista legitima reaberta apos
           o replaceState; consome a transicao p/ nao fechar
           depois que a graca passar */
        lastHash = curHash;
      } else if (sm) {
        /* orfao de verdade: nasceu/adotado num hash e a pagina
           trocou (hashchange) depois da graca */
        var closeBtn = sm.querySelector(
          '[aria-label="Fechar"],[data-close],.fn-set-close');
        if (closeBtn) closeBtn.click(); else sm.remove();
      }
      var sb = document.getElementById('fn-settings-bg');
      if (sb && !document.getElementById('fn-settings-modal')) sb.remove();
    }
    var deep = document.querySelector(
      '[data-testid="settings-root"], .delta-settings-root');
    var modal = document.getElementById('fn-settings-modal');
    if (deep && modal && /^#settings\//.test(location.hash || '')) {
      /* opcao profunda aberta: lista do modal atras e o que
         aparecia cortado no topo do print. Remove de vez;
         voltar recria pelo hash #settings. */
      modal.remove();
      var bg = document.getElementById('fn-settings-bg');
      if (bg) bg.remove();
    }
    /* lista antiga do bundle (com busca) nunca coexiste */
    document.querySelectorAll(
      '[data-testid="settings-root"], .delta-settings-root')
      .forEach(function (r) {
        if (r.querySelector('.delta-set-search-wrap') &&
            document.getElementById('fn-settings-modal')) r.remove();
      });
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
  window.addEventListener('hashchange', function () {
    hashNavSeq++;
    navTargetHash = normHash(location.hash || '');
    setTimeout(function () { lastHash = location.hash || ''; }, 400);
  });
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
