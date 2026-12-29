/* Dono 29/12 02:40: fidelidade maxima aos prints (preto minimalista).
   Padrao/medidas recriados com a identidade Scorp: sem logo, marca
   ou asset de terceiros. SOMENTE CSS: esta camada nao remove nem
   injeta nenhum no do React (so o proprio <style> no <head>), nao
   escuta clique, nao navega, nao tem intervalo/observador.
   Medidas-alvo: post fonte15/avatar40/padding16, Seguir pill
   branco h36 fonte15 bold, Editar outline, perfil nome20/800
   @15 bio15, abas underline branco, verificacao card, Quem
   seguir, enquete, detalhe do post, video fullscreen acoes pill
   vidro + compartilhar, Respostas folha radius24, Estudio lista
   Programas/Ferramentas/Apoio chevron chips, "Mostrar N posts"
   pill vidro, live video topo + chat embaixo, menu lateral
   grande, dialogos responder/enquete/salvar/descartar.
   PC: trilhos (275/600/350). Celular: barra pill vidro flutuante. */
(function () {
  'use strict';
  if (window.__DONO0240__) return;
  window.__DONO0240__ = true;
  var H = 'html' + ':not(#_)'.repeat(30) + ' ';
  var L = 'html[data-theme="light"]' + ':not(#_)'.repeat(30) + ' ';

  var css = [
    /* ---------- tokens ---------- */
    'html{--d240-bg:#000;--d240-text:#e7e9ea;--d240-muted:#71767b;' +
    '--d240-border:#2f3336;--d240-surface:#16181c;--d240-hover:rgba(231,233,234,.03);' +
    '--d240-chip:rgba(231,233,234,.10);--d240-primary:#eff3f4;--d240-on-primary:#0f1419;' +
    '--d240-glass:rgba(22,24,28,.72);--d240-glass-border:rgba(255,255,255,.09);' +
    '--d240-red:#f4212e;--d240-like:#f91880;--d240-repost:#00ba7c}',
    'html[data-theme="light"]{--d240-bg:#fff;--d240-text:#0f1419;--d240-muted:#536471;' +
    '--d240-border:#eff3f4;--d240-surface:#f7f9f9;--d240-hover:rgba(15,20,25,.03);' +
    '--d240-chip:rgba(15,20,25,.08);--d240-primary:#0f1419;--d240-on-primary:#fff;' +
    '--d240-glass:rgba(255,255,255,.78);--d240-glass-border:rgba(15,20,25,.08)}',
    H + 'body{background:var(--d240-bg)!important;color:var(--d240-text)!important;' +
    'font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif!important;' +
    '-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}',

    /* ---------- post (feed) ---------- */
    H + 'article.x-post-card,' + H + '.x-post{padding:12px 16px!important;' +
    'border-bottom:1px solid var(--d240-border)!important;background:transparent!important;' +
    'border-radius:0!important;box-shadow:none!important}',
    H + '.x-post-row{gap:12px!important}',
    H + '.x-post-avatar-btn,' + H + '.x-post-avatar,' + H + '.x-post-left .x-avatar{' +
    'width:40px!important;height:40px!important;flex:0 0 40px!important;border-radius:50%!important}',
    H + '.x-post-avatar img,' + H + '.x-post-avatar-btn img{width:40px!important;height:40px!important;' +
    'border-radius:50%!important;object-fit:cover!important}',
    H + '.x-post-header{gap:4px!important;line-height:20px!important}',
    H + '.x-post-name,' + H + '.x-post-author-name{font-size:15px!important;font-weight:700!important;' +
    'line-height:20px!important;letter-spacing:0!important;color:var(--d240-text)!important}',
    H + '.x-post-handle,' + H + '.x-post-time,' + H + '.x-post-dot{font-size:15px!important;' +
    'line-height:20px!important;font-weight:400!important;color:var(--d240-muted)!important}',
    H + '.x-post-text{font-size:15px!important;line-height:20px!important;font-weight:400!important;' +
    'letter-spacing:0!important;margin-top:0!important;color:var(--d240-text)!important;text-align:left!important}',
    H + '.x-post-more-btn{width:34px!important;height:34px!important;color:var(--d240-muted)!important}',
    H + '.x-verified-icon svg{width:18px!important;height:18px!important}',
    H + '.x-post-media,' + H + '.x-media-grid{margin-top:12px!important;border-radius:16px!important;' +
    'border:1px solid var(--d240-border)!important;overflow:hidden!important}',
    H + '.x-post-actions{margin-top:12px!important;margin-left:0!important;padding:0!important;' +
    'border-top:none!important;max-width:425px!important;width:100%!important;' +
    'display:flex!important;justify-content:space-between!important;align-items:center!important}',
    H + '.x-post-actions .x-action-btn{min-height:20px!important;min-width:0!important;gap:4px!important;' +
    'padding:0!important;font-size:13px!important;color:var(--d240-muted)!important;background:transparent!important;border:none!important}',
    H + '.x-post-actions .x-action-icon{width:34px!important;height:34px!important;margin:-7px 0!important;' +
    'display:inline-flex!important;align-items:center!important;justify-content:center!important;border-radius:50%!important}',
    H + '.x-post-actions .x-action-icon svg{width:19px!important;height:19px!important}',
    H + '.x-post-action-count,' + H + '.x-post-actions .x-action-btn>span:not(.x-action-icon){' +
    'display:inline!important;font-size:13px!important;line-height:16px!important;color:var(--d240-muted)!important;margin-left:0!important}',
    H + '.x-quote-card{border:1px solid var(--d240-border)!important;border-radius:16px!important;' +
    'padding:12px!important;margin-top:12px!important;background:transparent!important}',

    /* ---------- detalhe do post ---------- */
    H + '.x-post.is-detail-main,' + H + '.x-post.detail-main{padding:12px 16px!important;border-bottom:none!important}',
    H + '.x-post.is-detail-main .x-post-text,' + H + '.x-post.detail-main .x-post-text{' +
    'font-size:17px!important;line-height:24px!important;margin-top:12px!important}',
    H + '.x-post.is-detail-main .x-post-name,' + H + '.x-post.detail-main .x-post-name{font-size:15px!important}',
    H + '.x-post.is-detail-main .x-post-handle,' + H + '.x-post.detail-main .x-post-handle{font-size:15px!important}',
    H + '.x-post-detail-stats{border-top:1px solid var(--d240-border)!important;' +
    'border-bottom:1px solid var(--d240-border)!important;padding:16px 0!important;margin-top:16px!important;' +
    'font-size:14px!important;color:var(--d240-muted)!important;gap:20px!important}',
    H + '.x-post-detail-stats b,' + H + '.x-post-detail-stats strong{color:var(--d240-text)!important;font-weight:700!important}',
    H + '.x-post.is-detail-main .x-post-actions,' + H + '.x-post.detail-main .x-post-actions{' +
    'border-bottom:1px solid var(--d240-border)!important;padding:12px 0!important;max-width:100%!important}',
    H + '.x-post.is-detail-main .x-action-icon svg,' + H + '.x-post.detail-main .x-action-icon svg{' +
    'width:20px!important;height:20px!important}',
    H + '.x-detail-reply-dock{border-top:1px solid var(--d240-border)!important;' +
    'background:var(--d240-bg)!important;padding:8px 16px!important}',
    H + '.x-reply-textarea{font-size:17px!important;line-height:24px!important}',

    /* ---------- Seguir / Editar (pill) ---------- */
    H + ':is(.scorp-follow-btn,.fn-cta-follow-btn,.scorp-detail-follow-btn,.x-sidebar-follow-btn,' +
    '.lt-who-row button,.lt-who-card button){height:36px!important;min-height:36px!important;' +
    'padding:0 16px!important;border-radius:999px!important;font-size:15px!important;font-weight:700!important;' +
    'line-height:20px!important;background:var(--d240-primary)!important;color:var(--d240-on-primary)!important;' +
    'border:1px solid transparent!important;box-shadow:none!important}',
    H + ':is(.scorp-follow-btn,.fn-cta-follow-btn,.x-btn-following).is-following,' +
    H + ':is(.scorp-follow-btn,.fn-cta-follow-btn)[data-following="true"],' +
    H + '.x-btn-following{background:transparent!important;color:var(--d240-text)!important;' +
    'border:1px solid var(--d240-muted)!important}',
    H + ':is(.d31-edit,.scorp-edit-profile-btn,[data-edit-profile]){height:36px!important;min-height:36px!important;' +
    'padding:0 16px!important;border-radius:999px!important;font-size:15px!important;font-weight:700!important;' +
    'background:transparent!important;color:var(--d240-text)!important;border:1px solid var(--d240-muted)!important}',
    H + '.lt-who-row button,' + H + '.lt-who-card button{height:32px!important;min-height:32px!important;' +
    'font-size:14px!important;padding:0 16px!important}',

    /* ---------- perfil ---------- */
    H + '.x-profile-banner{aspect-ratio:3/1!important;width:100%!important}',
    H + '.x-profile-info,' + H + '.x-m4a-profile-page{padding-left:16px!important;padding-right:16px!important}',
    H + '.x-profile-avatar,' + H + '.x-m4a-profile-avatar-btn{width:96px!important;height:96px!important;' +
    'border:4px solid var(--d240-bg)!important;border-radius:50%!important;margin-top:-48px!important;box-sizing:border-box!important}',
    H + '.x-profile-avatar img,' + H + '.x-m4a-profile-avatar-btn img{width:100%!important;height:100%!important;' +
    'border-radius:50%!important;object-fit:cover!important}',
    H + '.x-profile-name,' + H + '.x-m4a-profile-name,' + H + '.x-m4a-profile-name-row{' +
    'font-size:20px!important;font-weight:800!important;line-height:24px!important;letter-spacing:0!important;' +
    'color:var(--d240-text)!important;text-decoration:none!important}',
    H + '.x-profile-handle,' + H + '.x-m4a-profile-handle{font-size:15px!important;line-height:20px!important;' +
    'color:var(--d240-muted)!important;font-weight:400!important}',
    H + '.x-profile-bio,' + H + '.x-m4a-profile-bio,' + H + '.scorp-profile-bio{font-size:15px!important;' +
    'line-height:20px!important;color:var(--d240-text)!important;margin-top:12px!important}',
    H + '.x-profile-meta-row{gap:12px!important;margin-top:12px!important;flex-wrap:wrap!important}',
    H + '.x-profile-meta-item{font-size:14px!important;line-height:16px!important;color:var(--d240-muted)!important}',
    H + '.x-profile-stats{gap:20px!important;margin-top:12px!important;font-size:14px!important;color:var(--d240-muted)!important}',
    H + '.x-profile-stat-btn{font-size:14px!important;color:var(--d240-muted)!important;padding:0!important;background:transparent!important;border:none!important}',
    H + '.x-profile-stat-btn b,' + H + '.x-profile-stat-btn strong{color:var(--d240-text)!important;font-weight:700!important}',
    /* abas: underline branco */
    H + ':is(.x-profile-tabs,.x-m4a-profile-tabs,.x-tabs,.x-explore-tabs){' +
    'border-bottom:1px solid var(--d240-border)!important;background:var(--d240-bg)!important}',
    H + ':is(.scorp-profile-tab,.x-profile-tabs .x-tab,.x-m4a-profile-tabs button,.x-tab){' +
    'height:53px!important;min-height:53px!important;padding:0 16px!important;font-size:15px!important;' +
    'font-weight:500!important;color:var(--d240-muted)!important;background:transparent!important;' +
    'border-radius:0!important;position:relative!important;border:none!important}',
    H + ':is(.scorp-profile-tab,.x-profile-tabs .x-tab,.x-m4a-profile-tabs button,.x-tab).active,' +
    H + ':is(.scorp-profile-tab,.x-tab)[aria-selected="true"]{color:var(--d240-text)!important;font-weight:700!important}',
    H + ':is(.scorp-profile-tab,.x-profile-tabs .x-tab,.x-m4a-profile-tabs button,.x-tab).active::after,' +
    H + ':is(.scorp-profile-tab,.x-tab)[aria-selected="true"]::after{content:""!important;position:absolute!important;' +
    'left:16px!important;right:16px!important;bottom:0!important;height:4px!important;border-radius:999px!important;' +
    'background:var(--d240-text)!important;display:block!important}',
    H + '.scorp-tab-glider{display:none!important}',

    /* ---------- Quem seguir / trilho direito / busca / assuntos ---------- */
    H + ':is(.lt-who-card,.lt-who,.x-right-sidebar section,.x-right-rail section){' +
    'background:var(--d240-surface)!important;border-radius:16px!important;border:none!important}',
    H + '.lt-who-card{padding:12px 0!important;margin:16px 0!important}',
    H + '.lt-who-row{padding:12px 16px!important;gap:12px!important;align-items:center!important}',
    H + '.lt-who-row img{width:40px!important;height:40px!important;border-radius:50%!important}',
    H + ':is(.x-search-box,.x-search-input-wrap,.fn-search,.fn-dm-search,.x-dm-search-wrap){' +
    'height:44px!important;border-radius:999px!important;background:var(--d240-surface)!important;' +
    'border:1px solid transparent!important;padding:0 16px!important}',
    H + ':is(.x-search-input,.fn-search input){font-size:15px!important;background:transparent!important}',
    H + '.x-trend-item{padding:12px 16px!important}',
    H + '.x-trend-topic{font-size:15px!important;font-weight:700!important;line-height:20px!important;color:var(--d240-text)!important}',
    H + ':is(.x-right-sidebar h2,.x-right-rail h2,.lt-who-card h2,.lt-who h2){font-size:20px!important;' +
    'font-weight:800!important;line-height:24px!important;padding:12px 16px 4px!important;margin:0!important}',

    /* ---------- enquete ---------- */
    H + '.x-poll-box{margin-top:12px!important;display:flex!important;flex-direction:column!important;gap:8px!important}',
    H + ':is(.x-poll-opt-btn,.x-poll-option){min-height:36px!important;border-radius:999px!important;' +
    'border:1px solid var(--d240-muted)!important;background:transparent!important;padding:0 16px!important;' +
    'font-size:15px!important;font-weight:700!important;color:var(--d240-text)!important;text-align:left!important;' +
    'position:relative!important;overflow:hidden!important}',
    H + ':is(.x-poll-bar,.x-poll-fill){background:var(--d240-chip)!important;border-radius:999px!important}',
    H + '.x-poll-footer{font-size:13px!important;color:var(--d240-muted)!important;margin-top:4px!important}',
    H + '.x-poll-input{height:44px!important;border-radius:12px!important;border:1px solid var(--d240-border)!important;' +
    'background:transparent!important;padding:0 12px!important;font-size:15px!important}',

    /* ---------- verificacao / cards / botoes primarios ---------- */
    H + ':is(.d58-card,.fn-sheet,.scorp-sheet-card){background:var(--d240-surface)!important;' +
    'border-radius:16px!important;border:none!important}',
    H + '.d58-card{padding:16px!important;margin:12px 16px!important}',
    H + '.d58-card h3{font-size:20px!important;font-weight:800!important;line-height:24px!important}',
    H + '.d58-card p{font-size:15px!important;line-height:20px!important;color:var(--d240-muted)!important}',
    H + ':is(.x-btn-primary,.d58-btn-primary,.x-composer-submit){background:var(--d240-primary)!important;' +
    'color:var(--d240-on-primary)!important;border-radius:999px!important;font-weight:700!important;border:none!important}',
    H + '.x-composer-submit{height:36px!important;min-height:36px!important;padding:0 20px!important;font-size:15px!important}',
    H + '.x-btn-outline{border:1px solid var(--d240-muted)!important;color:var(--d240-text)!important;' +
    'background:transparent!important;border-radius:999px!important;font-weight:700!important}',

    /* ---------- "Mostrar N posts" pill vidro ---------- */
    H + '.scorp-new-posts-top-wrap{top:61px!important;padding:8px 12px 2px!important}',
    H + '.scorp-new-posts-top-wrap>button{height:36px!important;min-height:36px!important;padding:0 16px!important;' +
    'border-radius:999px!important;background:var(--d240-glass)!important;color:var(--d240-text)!important;' +
    'border:1px solid var(--d240-glass-border)!important;font-size:15px!important;font-weight:700!important;' +
    'backdrop-filter:blur(16px) saturate(1.5)!important;-webkit-backdrop-filter:blur(16px) saturate(1.5)!important;' +
    'box-shadow:0 8px 28px rgba(0,0,0,.38)!important;display:inline-flex!important;align-items:center!important;gap:8px!important}',
    H + '.scorp-new-posts-top-wrap>button img{width:24px!important;height:24px!important;border-radius:50%!important;' +
    'border:2px solid var(--d240-bg)!important;margin-left:-8px!important}',

    /* ---------- folhas: respostas / compartilhar / opcoes ---------- */
    H + ':is(.scorp-short-comments-sheet,.x-reply-sheet,.scorp-options-sheet,.scorp-repost-sheet,' +
    '.scorp-short-more-sheet,.lt-sheet,.d1837-sheet,.fn-sheet,.scorp-sheet,.d58-sheet){' +
    'border-radius:24px 24px 0 0!important;background:var(--d240-bg)!important;color:var(--d240-text)!important;' +
    'border-top:1px solid var(--d240-border)!important;box-shadow:0 -12px 40px rgba(0,0,0,.5)!important}',
    H + ':is(.scorp-repost-sheet-handle,.scorp-sheet-handle,.x-reply-sheet-handle,.sp-sheet-handle){' +
    'width:36px!important;height:4px!important;border-radius:999px!important;background:var(--d240-muted)!important;' +
    'margin:12px auto 8px!important;opacity:.55!important}',
    H + ':is(.scorp-repost-sheet-item,.scorp-short-more-row,.fn-ctx-item){min-height:56px!important;' +
    'padding:12px 20px!important;font-size:17px!important;font-weight:600!important;gap:16px!important;' +
    'color:var(--d240-text)!important;background:transparent!important}',
    H + ':is(.scorp-short-more-pill){height:40px!important;border-radius:999px!important;' +
    'background:var(--d240-surface)!important;font-size:14px!important;font-weight:700!important;padding:0 16px!important}',
    H + ':is(.scorp-sheet-backdrop,.scorp-options-backdrop,.x-reply-sheet-backdrop,.scorp-short-more-backdrop){' +
    'background:rgba(91,112,131,.4)!important}',

    /* ---------- dialogos: responder / enquete / salvar / descartar ---------- */
    H + ':is(.x-modal,.d58-confirm,.scorp-modal){border-radius:24px!important;background:var(--d240-bg)!important;' +
    'color:var(--d240-text)!important;border:1px solid var(--d240-border)!important;padding:20px!important}',
    H + ':is(.x-modal h2,.d58-confirm h3,.x-modal-title){font-size:20px!important;font-weight:800!important;line-height:24px!important}',
    H + ':is(.x-modal p,.d58-confirm p){font-size:15px!important;line-height:20px!important;color:var(--d240-muted)!important}',
    H + ':is(.d58-confirm .d58-btn,.x-modal .x-btn){height:44px!important;min-height:44px!important;width:100%!important;' +
    'border-radius:999px!important;font-size:15px!important;font-weight:700!important;margin-top:12px!important}',
    H + '.x-composer{padding:16px!important}',
    H + '.x-composer-textarea,' + H + '.x-composer-input{font-size:20px!important;line-height:24px!important;' +
    'background:transparent!important;border:none!important}',
    H + '.x-composer-toolbar{border-top:1px solid var(--d240-border)!important;padding-top:12px!important}',
    H + '.x-composer-tools button{width:34px!important;height:34px!important;color:var(--d240-text)!important}',
    H + '.x-reply-submit-pill{height:36px!important;padding:0 20px!important;border-radius:999px!important;' +
    'background:var(--d240-primary)!important;color:var(--d240-on-primary)!important;font-size:15px!important;font-weight:700!important}',

    /* ---------- video fullscreen / curtos: acoes pill vidro ---------- */
    H + ':is(.scorp-shorts-overlay,.scorp-short-stage){background:#000!important}',
    H + '.scorp-short-rail-btn{width:48px!important;height:48px!important;border-radius:50%!important;' +
    'background:rgba(0,0,0,.45)!important;color:#fff!important;border:1px solid rgba(255,255,255,.14)!important;' +
    'backdrop-filter:blur(14px) saturate(1.4)!important;-webkit-backdrop-filter:blur(14px) saturate(1.4)!important;' +
    'display:flex!important;align-items:center!important;justify-content:center!important}',
    H + '.scorp-short-rail-btn svg{width:26px!important;height:26px!important}',
    H + '.scorp-short-author-name{font-size:15px!important;font-weight:700!important;color:#fff!important}',
    H + '.scorp-short-author-handle{font-size:15px!important;color:rgba(255,255,255,.75)!important}',
    H + '.scorp-short-caption{font-size:15px!important;line-height:20px!important;color:#fff!important}',
    H + '.scorp-short-follow-btn{height:32px!important;min-height:32px!important;padding:0 16px!important;' +
    'border-radius:999px!important;background:rgba(0,0,0,.45)!important;color:#fff!important;' +
    'border:1px solid rgba(255,255,255,.5)!important;font-size:14px!important;font-weight:700!important;' +
    'backdrop-filter:blur(14px)!important;-webkit-backdrop-filter:blur(14px)!important}',
    H + '.scorp-short-bottom-bar{padding:12px 16px calc(12px + env(safe-area-inset-bottom,0px))!important}',

    /* ---------- live: video topo, chat embaixo ---------- */
    H + ':is(.x-live-embed,.fn-room-page video){border-radius:0!important;background:#000!important}',
    H + '.fn-room-page{background:var(--d240-bg)!important;color:var(--d240-text)!important}',
    H + '.fn-room-msg{gap:8px!important;padding:6px 16px!important}',
    H + '.fn-room-msg-ava{width:32px!important;height:32px!important;border-radius:50%!important;flex:0 0 32px!important}',
    H + '.fn-room-text{font-size:15px!important;line-height:20px!important;color:var(--d240-text)!important}',
    H + '.fn-room-input{height:40px!important;border-radius:999px!important;background:var(--d240-surface)!important;' +
    'border:1px solid var(--d240-border)!important;padding:0 16px!important;font-size:15px!important;color:var(--d240-text)!important}',
    H + '.fn-room-reactions{gap:8px!important}',
    H + '.fn-room-reactions button{width:40px!important;height:40px!important;border-radius:50%!important;' +
    'background:var(--d240-glass)!important;border:1px solid var(--d240-glass-border)!important;' +
    'backdrop-filter:blur(14px)!important;-webkit-backdrop-filter:blur(14px)!important}',
    H + ':is(.fn-room-newpill){height:36px!important;border-radius:999px!important;background:var(--d240-glass)!important;' +
    'color:var(--d240-text)!important;font-size:14px!important;font-weight:700!important;padding:0 16px!important;' +
    'backdrop-filter:blur(16px)!important;-webkit-backdrop-filter:blur(16px)!important}',

    /* ---------- Estudio / Configuracoes: lista com chevron e chips ---------- */
    H + '.d58-head{padding:12px 16px!important;background:var(--d240-bg)!important}',
    H + '.d58-title{font-size:20px!important;font-weight:800!important;line-height:24px!important}',
    H + '.d58-subtitle{font-size:13px!important;color:var(--d240-muted)!important}',
    H + '.d58-h{font-size:24px!important;font-weight:800!important;line-height:28px!important;margin:16px 16px 4px!important}',
    H + '.d58-lead{font-size:15px!important;line-height:20px!important;margin:0 16px 12px!important;color:var(--d240-muted)!important}',
    H + '.d58-hero{margin:12px 16px!important;border-radius:16px!important;aspect-ratio:16/7!important}',
    H + '.d58-stats{gap:12px!important;margin:12px 16px!important}',
    H + '.d58-stat{background:var(--d240-surface)!important;border-radius:16px!important;padding:16px 12px!important}',
    H + '.d58-section{font-size:13px!important;font-weight:700!important;letter-spacing:.06em!important;' +
    'text-transform:uppercase!important;color:var(--d240-muted)!important;margin:24px 16px 4px!important}',
    H + '.d58-row{min-height:64px!important;padding:12px 16px!important;gap:16px!important;border-radius:0!important;'+'background:transparent!important;color:var(--d240-text)!important;border:none!important}',
    H + '.d58-row-label{font-size:17px!important;font-weight:600!important;line-height:22px!important}',
    H + '.d58-row-sub{font-size:14px!important;line-height:18px!important;color:var(--d240-muted)!important}',
    H + '.d58-chev{color:var(--d240-muted)!important}',
    H + ':is(.d58-chip,.fn-chip,.d58-badge){display:inline-flex!important;align-items:center!important;' +
    'height:24px!important;padding:0 10px!important;border-radius:999px!important;font-size:13px!important;' +
    'font-weight:700!important;background:var(--d240-surface)!important;color:var(--d240-muted)!important}',
    H + ':is(.d58-chip-new,.d58-badge-new){background:var(--d240-primary)!important;color:var(--d240-on-primary)!important}',

    /* ---------- menu lateral grande (celular) ---------- */
    H + '.x-mobile-drawer{width:min(320px,85vw)!important;background:var(--d240-bg)!important;' +
    'color:var(--d240-text)!important;border-radius:0!important;padding:16px!important}',
    H + '.x-drawer-user-btn{gap:12px!important;padding:8px 0 16px!important;text-align:left!important}',
    H + '.x-drawer-user-btn img{width:64px!important;height:64px!important;border-radius:50%!important}',
    H + '.x-drawer-item{min-height:56px!important;padding:12px 0!important;gap:20px!important;' +
    'font-size:20px!important;font-weight:700!important;line-height:24px!important;color:var(--d240-text)!important;' +
    'background:transparent!important;border-radius:0!important}',
    H + '.x-drawer-item svg{width:26px!important;height:26px!important}',
    H + '.x-drawer-stat-btn{font-size:14px!important;color:var(--d240-muted)!important;padding:0 16px 0 0!important}',

    /* ---------- PC: trilhos ---------- */
    '@media (min-width:1025px){' +
    H + '.x-nav-item{padding:12px!important;gap:20px!important;border-radius:999px!important;width:fit-content!important}',
    H + '.x-nav-label{font-size:20px!important;line-height:24px!important;font-weight:400!important}',
    H + '.x-nav-item.active .x-nav-label,' + H + '.x-nav-item.is-active .x-nav-label{font-weight:700!important}',
    H + '.x-nav-icon-wrap svg{width:26px!important;height:26px!important}',
    H + '.x-post-cta{height:52px!important;min-height:52px!important;border-radius:999px!important;' +
    'background:var(--d240-primary)!important;color:var(--d240-on-primary)!important;' +
    'font-size:17px!important;font-weight:700!important;width:90%!important;margin-top:16px!important}',
    H + '.x-main{border-left:1px solid var(--d240-border)!important;border-right:1px solid var(--d240-border)!important}',
    H + ':is(.x-modal,.d58-confirm){border-radius:16px!important}' +
    '}',

    /* ---------- celular: topbar vidro + barra pill vidro ---------- */
    '@media (max-width:767px){' +
    H + '.x-home-mobile-bar{height:53px!important;min-height:53px!important;padding:0 16px!important;' +
    'background:rgba(0,0,0,.65)!important;backdrop-filter:blur(12px)!important;' +
    '-webkit-backdrop-filter:blur(12px)!important;border-bottom:none!important}',
    L + '.x-home-mobile-bar{background:rgba(255,255,255,.85)!important}',
    H + '.x-mobile-avatar-trigger img,' + H + '.x-avatar-36{width:32px!important;height:32px!important;border-radius:50%!important}',
    H + '.x-main{padding-bottom:calc(92px + env(safe-area-inset-bottom,0px))!important}',
    H + '.scorp-mobile-dock-stack{display:flex!important;left:16px!important;right:16px!important;width:auto!important;' +
    'bottom:calc(12px + env(safe-area-inset-bottom,0px))!important;height:58px!important;' +
    'border-radius:999px!important;border:1px solid var(--d240-glass-border)!important;overflow:hidden!important;' +
    'background:var(--d240-glass)!important;backdrop-filter:blur(20px) saturate(1.5)!important;' +
    '-webkit-backdrop-filter:blur(20px) saturate(1.5)!important;' +
    'box-shadow:0 12px 36px rgba(0,0,0,.45)!important;padding:4px!important;box-sizing:border-box!important}',
    H + '.scorp-mobile-dock-stack .x-mobile-bottom-nav,' +
    H + '.scorp-mobile-dock-stack .delta-dock{background:transparent!important;height:50px!important;width:100%!important;' +
    'display:flex!important;align-items:center!important;padding:0!important;border:none!important;border-radius:999px!important}',
    H + '.scorp-mobile-dock-stack .x-mobile-nav-btn{flex:1 1 0!important;height:50px!important;min-height:50px!important;max-height:50px!important;margin:0 2px!important;' +
    'border-radius:999px!important;background:transparent!important;color:var(--d240-muted)!important;' +
    'display:flex!important;align-items:center!important;justify-content:center!important;font-size:0!important;' +
    'box-shadow:none!important}',
    H + '.scorp-mobile-dock-stack .x-mobile-nav-btn svg{width:26px!important;height:26px!important}',
    H + '.scorp-mobile-dock-stack .x-mobile-nav-btn.active,' +
    H + '.scorp-mobile-dock-stack .x-mobile-nav-btn.is-active{background:var(--d240-chip)!important;' +
    'color:var(--d240-text)!important;box-shadow:none!important}',
    H + ':is(#fn-fab,.scorp-android-fab,[data-testid="scorp-home-fab"]){width:56px!important;height:56px!important;' +
    'border-radius:50%!important;background:var(--d240-primary)!important;color:var(--d240-on-primary)!important;' +
    'bottom:calc(86px + env(safe-area-inset-bottom,0px))!important;right:16px!important;' +
    'box-shadow:0 8px 28px rgba(0,0,0,.4)!important}',
    H + '.d58-wrap{padding-bottom:calc(92px + env(safe-area-inset-bottom,0px))!important}' +
    '}',


    H + '.x-btn-outline,' + H + '.x-btn-outline *{color:var(--d240-text)!important;-webkit-text-fill-color:var(--d240-text)!important;opacity:1!important}',
    H + '.scorp-skeleton-post{background:transparent!important}',
    H + '.x-right-sidebar section,' + H + '.x-right-rail section{margin-bottom:16px!important}',
    H + ':is(.x-search-box,.fn-search) :is(.x-search-input-wrap,.fn-search-host){background:transparent!important;height:auto!important;border:none!important;padding:0!important}',
    '@media (max-width:767px){' +
    H + '.scorp-guest-web-bar{bottom:calc(82px + env(safe-area-inset-bottom,0px))!important;left:16px!important;right:16px!important;' +
    'transform:none!important;width:auto!important;max-width:none!important;box-sizing:border-box!important;'+'border-radius:24px!important;background:var(--d240-glass)!important;border:1px solid var(--d240-glass-border)!important;' +
    'backdrop-filter:blur(20px) saturate(1.5)!important;-webkit-backdrop-filter:blur(20px) saturate(1.5)!important}' +
    '}',
    /* ---------- hover/foco web ---------- */
    '@media (hover:hover){' +
    H + ':is(article.x-post-card,.x-nav-item,.d58-row,.lt-who-row,.x-trend-item):hover{' +
    'background:var(--d240-hover)!important}' +
    H + ':is(.scorp-follow-btn,.fn-cta-follow-btn,.x-post-cta,.x-composer-submit):hover{opacity:.88!important}' +
    '}',
    H + ':focus-visible{outline:2px solid var(--d240-text)!important;outline-offset:2px!important}'
  ].join('\n');

  var style = document.createElement('style');
  style.id = 'dono0240-style';
  style.textContent = css;
  document.head.appendChild(style);
})();
