/* Scørp — pedido do dono: nos Assuntos do momento, assunto de Natal
 * ganha ao lado o ícone de bengalas que ele enviou
 * (icons/natal-bengalas.jpg). Só isso: design original intocado,
 * sem skeleton/fade/animação. */
(function () {
  'use strict';
  if (window.__SCORP_NATAL_TREND__) return;
  window.__SCORP_NATAL_TREND__ = true;

  // Sem \b no início: pega #FelizNatal; (?![a-z]) evita "natalidade".
  var NATAL = /(natal(?![a-zà-ÿ])|noel(?![a-zà-ÿ])|christmas|xmas|pres[eé]pio)/i;

  function decorate(root) {
    var items = (root || document).querySelectorAll('.x-trend-item:not([data-natal-checked])');
    for (var i = 0; i < items.length; i++) {
      var item = items[i];
      item.setAttribute('data-natal-checked', '1');
      var topic = item.querySelector('.x-trend-topic') || item;
      if (!NATAL.test(topic.textContent || '')) continue;
      if (topic.querySelector('img.scorp-natal-bengalas')) continue;
      var img = document.createElement('img');
      img.src = './icons/natal-bengalas.jpg';
      img.alt = '';
      img.setAttribute('aria-hidden', 'true');
      img.className = 'scorp-natal-bengalas';
      img.width = 18;
      img.height = 18;
      img.style.cssText = 'width:18px;height:18px;margin-left:6px;vertical-align:-3px;border-radius:4px;object-fit:cover;display:inline-block';
      topic.appendChild(img);
    }
  }

  var scheduled = false;
  function schedule() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(function () { scheduled = false; decorate(document); });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', schedule);
  } else {
    schedule();
  }
  new MutationObserver(schedule).observe(document.documentElement, { childList: true, subtree: true });
})();
