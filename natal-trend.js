/* Scørp — pedido do dono: nos Assuntos do momento, assunto de Natal
 * ganha ao lado o ícone de bengalas que ele enviou
 * (icons/natal-bengalas.jpg). Só isso: design original intocado,
 * sem skeleton/fade/animação. */
(function () {
  'use strict';
  if (window.__SCORP_NATAL_TREND__) return;
  window.__SCORP_NATAL_TREND__ = true;

  // Pega #FelizNatal; evita "natalidade" e "pré-natal" (falso positivo).
  var NATAL = /(?<!pr[eé]-)(natal(?![a-zà-ÿ])|noel(?![a-zà-ÿ])|christmas|xmas|pres[eé]pio)/i;

  function decorate(root) {
    var items = (root || document).querySelectorAll('.x-trend-item');
    for (var i = 0; i < items.length; i++) {
      var item = items[i];
      var topic = item.querySelector('.x-trend-topic') || item;
      var text = topic.textContent || '';
      if (item.getAttribute('data-natal-text') === text) continue;
      item.setAttribute('data-natal-text', text);
      if (!NATAL.test(text)) {
        var orphan = topic.querySelector('img.scorp-natal-bengalas');
        if (orphan) orphan.remove(); // trend mudou: ícone não fica órfão
        continue;
      }
      if (topic.querySelector('img.scorp-natal-bengalas')) continue;
      var img = document.createElement('img');
      img.src = './icons/natal-bengalas.jpg';
      img.alt = '';
      img.setAttribute('aria-hidden', 'true');
      img.className = 'scorp-natal-bengalas';
      img.width = 18;
      img.height = 18;
      img.style.cssText = 'width:18px;height:18px;margin-left:6px;vertical-align:-3px;border-radius:50%;object-fit:cover;display:inline-block';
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
  new MutationObserver(schedule).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
})();
