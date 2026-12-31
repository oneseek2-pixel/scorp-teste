// Player próprio da Scorp (reutilizável: chat, prévia do composer e,
// como prévia que abre os Curtos, feed/detalhe). Sem controles nativos:
// o <video> nunca leva `controls`, toca inline (playsinline) e a tela
// cheia é do nosso invólucro — no iPhone, onde só o vídeo teria tela
// cheia nativa, entra a tela cheia própria (fixa), nunca o do aparelho.
// Com `openPost`, tocar no vídeo de um post abre direto a versão
// vídeos curtos (#/curtos/<post>, fullscreen, ações embaixo).
import { icon } from './icons.js?v=20261231buscacarrossel';
import { postById, recordWatch, markSeenPost, soundOn, setSoundOn, applySound, playWithSound } from './store.js?v=20261231buscacarrossel';

const escAttr = (s) => String(s ?? '').replace(/[&<>"']/g,
  c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export const fmtTime = (s) => {
  s = Math.max(0, Math.floor(Number(s) || 0));
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = s % 60;
  const mm = h ? String(m).padStart(2, '0') : String(m);
  return (h ? h + ':' : '') + mm + ':' + String(r).padStart(2, '0');
};

function playerHtml(src, { cls = '', audio = false, openPost = '', preview = false, poster = '', width = 0, height = 0 } = {}) {
  const open = !audio && (openPost || preview);
  // Prévia do feed: NÃO carrega o arquivo ao renderizar (era isso que
  // pesava/travava o feed: todo vídeo baixando junto). O src fica em
  // data-src e só entra quando a prévia aparece na tela; aí toca muda
  // em loop, pausando ao sair. Toque abre os Curtos.
  // Poster (frame real) aparece antes de qualquer byte do vídeo:
  // nada de caixa preta/spinner esperando carregar (QA 30/12).
  const posterAttr = !audio && poster ? ` poster="${escAttr(poster)}"` : '';
  const ratio = !audio && !open && Number(width) > 0 && Number(height) > 0
    ? ` style="aspect-ratio:${Number(width)}/${Number(height)}"` : '';
  const media = audio
    ? `<audio src="${escAttr(src)}" preload="metadata"></audio>`
    : open
      ? `<video data-src="${escAttr(src)}"${posterAttr} muted loop playsinline webkit-playsinline preload="none" disableremoteplayback></video>`
      : `<video src="${escAttr(src)}"${posterAttr} data-sound-video playsinline webkit-playsinline preload="metadata" disableremoteplayback></video>`;
  const posterBg = !audio && poster
    ? ` style="background-image:url('${escAttr(poster)}')"` : '';
  const orient = !audio && Number(width) > 0 && Number(height) > 0
    ? (Number(width) > Number(height) ? ' is-landscape' : ' is-vertical') : '';
  return `<div class="vplayer${audio ? ' is-audio' : ''}${open ? ' is-open-short' : ''}${posterAttr ? ' has-poster' : ''}${orient} ${cls}" data-vplayer tabindex="0"${ratio || posterBg}
      ${openPost ? `data-open-short="${escAttr(openPost)}" role="button"` : preview ? 'data-preview-only="1" role="button"' : ''}
      aria-label="${audio ? 'Áudio' : openPost ? 'Abrir vídeo nos Curtos' : preview ? 'Vídeo citado' : 'Vídeo'}">
    ${media}
    ${audio ? '' : `<button type="button" class="vp-center" data-vp="toggle" aria-label="${openPost ? 'Abrir vídeo nos Curtos' : 'Tocar vídeo'}">${icon('playFill', 20)}</button>
    <div class="vp-spin" aria-hidden="true"></div>
    <div class="vp-error" hidden>Não foi possível carregar este vídeo.</div>
    ${openPost ? `<span class="vp-dur" data-vp-dur hidden></span>
    <span class="vp-open-ic" aria-hidden="true">${icon('expand', 13)}</span>` : ''}`}
    ${`<div class="vp-bar">
      <button type="button" class="vp-btn" data-vp="toggle" aria-label="Tocar">${icon('playFill', 16)}</button>
      <span class="vp-time">0:00 / 0:00</span>
      <span class="vp-spacer"></span>
      <button type="button" class="vp-btn" data-vp="mute" aria-label="Silenciar" aria-pressed="false">${icon('volume', 17)}</button>
      ${audio ? '' : `<button type="button" class="vp-btn" data-vp="full" aria-label="Tela cheia">${icon('expand', 16)}</button>`}
    </div>
    <div class="vp-progress" data-vp="seek" role="slider" tabindex="0"
      aria-label="Progresso ${audio ? 'do áudio' : 'do vídeo'}"
      aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
      <span class="vp-fill"></span><span class="vp-knob"></span>
    </div>`}
  </div>`;
}
export const videoPlayerHtml = (src, opts) => playerHtml(src, opts);
export const audioPlayerHtml = (src, opts = {}) => playerHtml(src, { ...opts, audio: true });

function exitPseudoFs(wrap) {
  wrap.classList.remove('vplayer-fs');
  document.body.classList.remove('vp-lock');
  syncFull(wrap);
}
function syncFull(wrap) {
  const on = document.fullscreenElement === wrap || wrap.classList.contains('vplayer-fs');
  wrap.classList.toggle('is-fs', on);
  const btn = wrap.querySelector('[data-vp="full"]');
  if (btn) {
    btn.innerHTML = icon(on ? 'shrink' : 'expand', 16);
    btn.setAttribute('aria-label', on ? 'Sair da tela cheia' : 'Tela cheia');
  }
}
async function toggleFull(wrap) {
  if (document.fullscreenElement === wrap) { await document.exitFullscreen().catch(() => {}); return; }
  if (wrap.classList.contains('vplayer-fs')) { exitPseudoFs(wrap); return; }
  try {
    if (!wrap.requestFullscreen) throw new Error('sem fullscreen de elemento');
    await wrap.requestFullscreen({ navigationUI: 'hide' });
  } catch {
    // iPhone: fullscreen de elemento não existe e o do <video> abriria o
    // player nativo. Tela cheia própria, com os nossos controles.
    wrap.classList.add('vplayer-fs');
    document.body.classList.add('vp-lock');
  }
  syncFull(wrap);
}
document.addEventListener('fullscreenchange', () =>
  document.querySelectorAll('[data-vplayer]').forEach(syncFull));
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  document.querySelectorAll('.vplayer-fs').forEach(exitPseudoFs);
});

function bindOne(wrap) {
  wrap.dataset.bound = '1';
  const media = wrap.querySelector('video, audio');
  if (!media) return;
  const isAudio = media.tagName === 'AUDIO';
  const center = wrap.querySelector('.vp-center');
  const toggles = wrap.querySelectorAll('[data-vp="toggle"]');
  const barToggle = wrap.querySelector('.vp-bar [data-vp="toggle"]');
  const muteBtn = wrap.querySelector('[data-vp="mute"]');
  const timeEl = wrap.querySelector('.vp-time');
  const progress = wrap.querySelector('.vp-progress');
  const fill = wrap.querySelector('.vp-fill');
  const knob = wrap.querySelector('.vp-knob');
  const errorEl = wrap.querySelector('.vp-error');
  const openPost = wrap.dataset.openShort || '';
  const openShort = () => { location.hash = '#/curtos/' + encodeURIComponent(openPost); };
  if ((openPost || wrap.dataset.previewOnly) && !isAudio) {
    // Prévia viva do feed, controlada por visibilidade: carrega/toca
    // (muda) só com metade na tela; fora da tela pausa e não baixa.
    media.muted = true;
    const io = new IntersectionObserver((entries) => {
      for (const en of entries) {
        if (en.isIntersecting && en.intersectionRatio >= 0.5) {
          // Previa tocando na tela = ja viu: nao volta nos proximos.
          const seenPost = postById(openPost || wrap.closest('[data-post]')?.dataset.post || '');
          if (seenPost) markSeenPost(seenPost);
          if (!media.src && media.dataset.src) { media.src = media.dataset.src; media.load(); }
          wrap.classList.add('is-previewing');
          media.play().catch(() => {});
        } else {
          wrap.classList.remove('is-previewing');
          if (!media.paused) media.pause();
        }
      }
    }, { threshold: [0, 0.5] });
    io.observe(wrap);
  }
  let hideTimer = 0, raf = 0, seeking = false;

  const showControls = (temp = false) => {
    wrap.classList.remove('controls-hidden');
    clearTimeout(hideTimer);
    if (temp && !media.paused && !seeking)
      hideTimer = setTimeout(() => {
        if (!media.paused && !wrap.matches(':hover') && !wrap.contains(document.activeElement))
          wrap.classList.add('controls-hidden');
      }, 2600);
  };
  const paint = () => {
    if (!progress) return; // prévia que abre os Curtos: sem barra
    const d = media.duration || 0, t = media.currentTime || 0;
    const pct = d ? Math.min(100, t / d * 100) : 0;
    fill.style.width = pct + '%';
    knob.style.left = `clamp(6px, ${pct}%, calc(100% - 6px))`;
    timeEl.textContent = fmtTime(t) + ' / ' + fmtTime(d);
    progress.setAttribute('aria-valuenow', String(Math.round(pct)));
    progress.setAttribute('aria-valuetext', fmtTime(t) + ' de ' + fmtTime(d));
  };
  const syncPlay = () => {
    const paused = media.paused || media.ended;
    wrap.classList.toggle('is-paused', paused);
    wrap.classList.toggle('is-playing', !paused);
    wrap.classList.toggle('is-ended', !!media.ended);
    if (barToggle) {
      barToggle.innerHTML = icon(paused ? 'playFill' : 'pauseFill', 16);
      barToggle.setAttribute('aria-label', paused ? 'Tocar' : 'Pausar');
    }
    if (center) center.setAttribute('aria-label', openPost ? 'Abrir vídeo nos Curtos'
      : media.ended ? 'Tocar de novo' : paused ? 'Tocar vídeo' : 'Pausar vídeo');
    if (paused) { showControls(); cancelAnimationFrame(raf); }
    else {
      showControls(true);
      cancelAnimationFrame(raf);
      const tick = () => { paint(); if (!media.paused && !media.ended) raf = requestAnimationFrame(tick); };
      raf = requestAnimationFrame(tick);
    }
    paint();
  };
  const syncMute = () => {
    if (!muteBtn) return;
    const muted = media.muted || media.volume === 0;
    muteBtn.innerHTML = icon(muted ? 'volumeX' : 'volume', 17);
    muteBtn.setAttribute('aria-label', muted ? 'Ativar som' : 'Silenciar');
    muteBtn.setAttribute('aria-pressed', String(muted));
  };
  const toggle = () => {
    if (media.paused || media.ended) {
      if (media.ended) media.currentTime = 0;
      // Um de cada vez: pausa qualquer outro vídeo/áudio da página.
      document.querySelectorAll('video, audio').forEach(v => { if (v !== media) v.pause(); });
      if (isAudio) media.play().catch(() => syncPlay());
      else playWithSound(media).catch(() => syncPlay());
    } else media.pause();
  };

  // Tempo assistido alimenta o algoritmo desta pessoa (store):
  // soma só reprodução de verdade (pulo de seek não conta).
  const watchPostId = openPost || wrap.closest('[data-post]')?.dataset.post || '';
  let watchedSec = 0, lastT = null;
  const flushWatch = () => {
    if (watchPostId && watchedSec > 0)
      recordWatch(postById(watchPostId), watchedSec, media.duration || 0);
  };
  media.addEventListener('timeupdate', () => {
    const t = media.currentTime || 0;
    if (lastT !== null && !media.paused) {
      const d = t - lastT;
      if (d > 0 && d < 2) watchedSec += d;
    }
    lastT = t;
    if (watchedSec >= 6) flushWatch();
  });
  media.addEventListener('pause', flushWatch);
  media.addEventListener('ended', flushWatch);
  media.addEventListener('play', syncPlay);
  media.addEventListener('pause', syncPlay);
  media.addEventListener('ended', syncPlay);
  media.addEventListener('loadedmetadata', () => {
    // Orientação real (spec 31/12): vertical 9:16, horizontal 3:2
    // no feed/detalhe (cover 100%); player avulso usa a natural.
    if (!isAudio && media.videoWidth > 0 && media.videoHeight > 0) {
      const land = media.videoWidth > media.videoHeight;
      wrap.classList.toggle('is-landscape', land);
      wrap.classList.toggle('is-vertical', !land);
      const pm = wrap.closest('.post-media');
      if (pm && !pm.classList.contains('grid2') && !pm.classList.contains('grid3') && !pm.classList.contains('grid4')) {
        pm.classList.toggle('post-media--landscape', land);
        pm.classList.toggle('post-media--vertical', !land);
      }
      if (land && !openPost && !wrap.dataset.previewOnly)
        wrap.style.aspectRatio = media.videoWidth + ' / ' + media.videoHeight;
    }
    paint();
    const dur = wrap.querySelector('[data-vp-dur]');
    if (dur && media.duration) { dur.textContent = fmtTime(media.duration); dur.hidden = false; }
  });
  media.addEventListener('durationchange', paint);
  media.addEventListener('timeupdate', paint);
  media.addEventListener('volumechange', syncMute);
  media.addEventListener('waiting', () => { if (!media.paused) wrap.classList.add('is-loading'); });
  media.addEventListener('playing', () => wrap.classList.remove('is-loading'));
  media.addEventListener('canplay', () => wrap.classList.remove('is-loading'));
  // Erro de rede/codec: tenta de novo 2x (cache-bust) mantendo o
  // poster visivel; so depois mostra aviso pequeno sobre o poster,
  // nunca area preta "Unable to play media" (QA 30/12).
  let mediaRetries = 0;
  media.addEventListener('error', () => {
    wrap.classList.remove('is-loading');
    const src0 = media.dataset.src || media.currentSrc || media.src;
    if (!isAudio && src0 && mediaRetries < 2) {
      mediaRetries++;
      setTimeout(() => {
        if (!wrap.isConnected) return;
        media.src = src0.split('?')[0] + '?r=' + mediaRetries;
        media.load();
        if (wrap.classList.contains('is-previewing'))
          media.play().catch(() => {});
      }, 700 * mediaRetries);
      return;
    }
    wrap.classList.add('is-error');
    // Sem src = sem overlay nativo "Unable to play media" nem
    // caixa preta: fica o poster real + nosso aviso pequeno.
    try { media.removeAttribute('src'); media.load(); } catch {}
    if (errorEl) errorEl.hidden = false;
  }, true);
  media.addEventListener('canplay', () => {
    wrap.classList.remove('is-error');
    wrap.classList.add('has-frame');
    if (errorEl) errorEl.hidden = true;
  });
  media.addEventListener('playing', () => wrap.classList.add('has-frame'));

  wrap.addEventListener('click', (e) => {
    e.stopPropagation(); // toque no vídeo nunca abre o post por baixo
    // Horizontal do feed: controles funcionam sem abrir os Curtos.
    if (openPost && e.target.closest('.vp-bar,.vp-progress')) {
      const b = e.target.closest('[data-vp]');
      if (b?.dataset.vp === 'seek') return;
      if (b?.dataset.vp === 'mute') { setSoundOn(!soundOn()); applySound(media); syncMute(); showControls(true); return; }
      if (b?.dataset.vp === 'full') { toggleFull(wrap); showControls(true); return; }
      if (b?.dataset.vp === 'toggle') { toggle(); showControls(true); return; }
      showControls(true); return;
    }
    if (openPost) { e.preventDefault(); openShort(); return; }
    const btn = e.target.closest('[data-vp]');
    if (btn?.dataset.vp === 'seek') return; // progresso trata no pointer
    if (btn?.dataset.vp === 'mute') { setSoundOn(!soundOn()); applySound(media); syncMute(); showControls(true); return; }
    if (btn?.dataset.vp === 'full') { toggleFull(wrap); showControls(true); return; }
    if (!isAudio && e.target.closest('.vp-bar') && btn?.dataset.vp !== 'toggle') { showControls(true); return; }
    toggle();
  });
  wrap.addEventListener('contextmenu', (e) => e.preventDefault());
  wrap.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') showControls(true); });
  wrap.addEventListener('keydown', (e) => {
    if (openPost && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault(); openShort(); return;
    }
    if (e.target.closest('button')) return;
    if (e.key === ' ' || e.key.toLowerCase() === 'k') { e.preventDefault(); toggle(); }
    else if (e.key.toLowerCase() === 'm') { setSoundOn(!soundOn()); applySound(media); syncMute(); }
    else if (e.key.toLowerCase() === 'f' && !isAudio) toggleFull(wrap);
  });

  // Barra fina buscável: toque/clique e arrastar (só onde há barra).
  if (progress) {
  const seekTo = (clientX) => {
    const r = progress.getBoundingClientRect();
    if (!r.width || !media.duration) return;
    const ratio = Math.min(1, Math.max(0, (clientX - r.left) / r.width));
    media.currentTime = ratio * media.duration;
    paint();
  };
  progress.addEventListener('pointerdown', (e) => {
    e.preventDefault(); e.stopPropagation();
    seeking = true;
    wrap.classList.add('is-seeking');
    progress.setPointerCapture?.(e.pointerId);
    seekTo(e.clientX);
    showControls();
  });
  progress.addEventListener('pointermove', (e) => { if (seeking) seekTo(e.clientX); });
  const endSeek = () => { seeking = false; wrap.classList.remove('is-seeking'); showControls(true); };
  progress.addEventListener('pointerup', endSeek);
  progress.addEventListener('pointercancel', endSeek);
  progress.addEventListener('keydown', (e) => {
    if (!media.duration) return;
    const step = { ArrowRight: 5, ArrowLeft: -5 }[e.key];
    if (step) { e.preventDefault(); media.currentTime = Math.min(media.duration, Math.max(0, media.currentTime + step)); paint(); }
    else if (e.key === 'Home') { e.preventDefault(); media.currentTime = 0; paint(); }
    else if (e.key === 'End') { e.preventDefault(); media.currentTime = media.duration; paint(); }
  });
  }

  toggles.forEach(b => b.type = 'button');
  syncPlay();
  syncMute();
  paint();
}

// Liga todos os players ainda não ligados dentro de `root` (rota nova,
// prévia do composer, chat). Idempotente.
export function bindPlayers(root = document) {
  root.querySelectorAll('[data-vplayer]:not([data-bound])').forEach(bindOne);
}
