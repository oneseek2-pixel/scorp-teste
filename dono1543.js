/* Refazer fiel videos 29/12 15:09 (frame a frame, 720px->390px x0.542).
   Medidas do video: post avatar40 nome/texto15/20 padding16 acoes
   espalhadas; barra pill vidro h56 margem12 icones26; FAB branco56;
   perfil banner~140 avatar76 sobreposto botoes36 nome20 contadores
   15 card verificacao verde Obter branco abas traco4; folha raio24
   itens17; Premium segmentado+cards preco24 Atualizar52; Ads
   Manager branco Nova campanha objetivo cards Proximo preto52.
   So CSS de camada final, nunca remove no React. */
(function(){'use strict';if(window.__DONO1543__)return;window.__DONO1543__=true;
var H='html'+':not(#_)'.repeat(28)+' ';
var s=document.createElement('style');s.id='dono1543-style';
s.textContent=
/* base tipografia video */
H+'body{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif!important;-webkit-font-smoothing:antialiased}'+
/* FEED topbar + abas Para voce/Seguindo largura toda */
H+'.d1457-feedtabs{top:52px!important;border-bottom:1px solid rgba(127,127,127,.22)!important}'+
H+'.d1457-feedtabs button{font-size:15px!important;padding:16px 0 14px!important;letter-spacing:-.2px!important}'+
H+'.d1457-feedtabs button.is-on:after{height:4px!important;border-radius:4px!important}'+
/* POST fiel: padding16 avatar40 nome15 texto15/20 */
H+'article.x-post-card{padding:12px 16px 8px!important;border-bottom:1px solid rgba(127,127,127,.18)!important}'+
H+'.x-post-avatar,'+H+'.x-post-avatar-btn img,'+H+'article.x-post-card .x-avatar{width:40px!important;height:40px!important;border-radius:50%!important;object-fit:cover!important;flex:0 0 40px!important}'+
H+'.x-post-text{font-size:15px!important;line-height:20px!important;letter-spacing:-.1px!important}'+
H+'article.x-post-card header,'+H+'.x-post-head{font-size:15px!important;line-height:20px!important}'+
H+'.x-post-media,'+H+'article.x-post-card img:not(.x-avatar),'+H+'article.x-post-card video{border-radius:16px!important}'+
H+'.x-post-media{border:1px solid rgba(127,127,127,.25)!important;overflow:hidden!important;margin-top:12px!important}'+
H+'.x-post-actions{display:flex!important;justify-content:space-between!important;max-width:425px!important;padding:6px 0 2px!important}'+
H+'.x-action-btn{font-size:13px!important;gap:4px!important;color:inherit!important;opacity:.75}'+
H+'.x-action-btn svg{width:19px!important;height:19px!important}'+
/* BARRA pill vidro + FAB branco compor */
H+'.x-mobile-bottom-nav{left:12px!important;right:12px!important;bottom:calc(10px + env(safe-area-inset-bottom,0px))!important;height:58px!important;border-radius:999px!important;background:rgba(22,24,28,.72)!important;backdrop-filter:blur(20px) saturate(1.4)!important;-webkit-backdrop-filter:blur(20px) saturate(1.4)!important;border:1px solid rgba(255,255,255,.14)!important;box-shadow:0 8px 28px rgba(0,0,0,.45)!important;padding:0 10px!important}'+
'html[data-theme="light"] .x-mobile-bottom-nav{background:rgba(255,255,255,.78)!important;border-color:rgba(0,0,0,.10)!important}'+
H+'.x-mobile-nav-btn svg{width:26px!important;height:26px!important}'+
H+'#fn-fab,'+H+'.scorp-android-fab,'+H+'[data-testid="scorp-home-fab"]{width:56px!important;height:56px!important;border-radius:50%!important;background:#fff!important;color:#000!important;box-shadow:0 4px 16px rgba(0,0,0,.4)!important;font-size:26px!important;bottom:calc(82px + env(safe-area-inset-bottom,0px))!important;right:16px!important}'+
'html[data-theme="light"] #fn-fab{background:#000!important;color:#fff!important}'+
/* PERFIL fiel video */
H+'.x-profile-banner{height:140px!important;min-height:140px!important}'+
H+'.x-profile-avatar-lg,'+H+'.x-m4a-profile-avatar-btn img{width:76px!important;height:76px!important;border-radius:50%!important;border:4px solid var(--bg,#000)!important;object-fit:cover!important}'+
H+'.x-m4a-profile-page h1,'+H+'.x-profile-name{font-size:20px!important;line-height:24px!important;font-weight:800!important;letter-spacing:-.3px!important}'+
H+'.x-m4a-profile-handle,'+H+'.x-profile-handle{font-size:15px!important;opacity:.65}'+
H+'.x-m4a-profile-actions button,'+H+'.x-profile-actions button{min-height:36px!important;border-radius:999px!important;font-size:15px!important;font-weight:700!important;padding:0 16px!important}'+
H+'.x-profile-stat-btn{font-size:15px!important}'+
H+':is(.x-profile-tabs,.x-m4a-profile-tabs){display:flex!important;overflow-x:auto!important;border-bottom:1px solid rgba(127,127,127,.22)!important;scrollbar-width:none}'+
H+':is(.x-profile-tabs,.x-m4a-profile-tabs) button{flex:1 0 auto!important;padding:16px 14px 14px!important;font-size:15px!important;font-weight:700!important;opacity:.65}'+
H+':is(.x-profile-tabs,.x-m4a-profile-tabs) :is(button.active,button[aria-selected="true"]){opacity:1!important;box-shadow:inset 0 -4px 0 currentColor!important}'+
/* card verificacao verde video: texto esquerda Obter branco */
'.d1457-verify{margin:12px 16px!important;padding:14px 16px!important;border-radius:16px!important;background:linear-gradient(135deg,#0b3d2c,#06231a)!important;color:#eafff5!important;display:block!important}'+
'.d1457-verify .ck{display:none!important}'+
'.d1457-verify b{font-size:15px!important;line-height:20px!important}'+
'.d1457-verify small{font-size:14px!important;line-height:19px!important;opacity:.9!important;display:block!important;margin-top:4px!important}'+
'.d1457-obter{margin:12px 0 0!important;background:#fff!important;color:#000!important;border-radius:999px!important;padding:7px 16px!important;font-size:15px!important;font-weight:700!important}'+
'.d1457-sug-row .d1457-obter{margin:0 0 0 auto!important}'+
/* EDITAR perfil campos caixa video */
H+'.d31-edit input,'+H+'.d31-edit textarea{border:1px solid rgba(127,127,127,.45)!important;border-radius:8px!important;padding:12px!important;background:transparent!important;width:100%!important;box-sizing:border-box!important}'+
/* FOLHA/modal/menu video */
H+':is(.fn-ctx-sheet,.x-options-sheet,.scorp-options-sheet,.x-modal,.x-reply-sheet){border-radius:24px 24px 0 0!important}'+
H+':is(.fn-ctx-sheet,.x-options-sheet,.scorp-options-sheet) button{min-height:52px!important;font-size:17px!important;padding:14px 20px!important;text-align:left!important}'+
H+'.x-mobile-drawer{width:min(82vw,320px)!important}'+
H+'.x-drawer-item{font-size:20px!important;font-weight:700!important;padding:14px 20px!important;gap:20px!important}'+
H+'.x-drawer-item svg{width:26px!important;height:26px!important}'+
/* COMPOSER/enquete video */
H+'.x-modal textarea{font-size:20px!important;line-height:26px!important}'+
H+'input[placeholder^="Opção"],'+H+'input[placeholder*="opção"]{height:48px!important;border:1px solid rgba(127,127,127,.45)!important;border-radius:999px!important;padding:0 16px!important;width:100%!important;box-sizing:border-box!important}'+
/* PREMIUM video: segmentado, cards, Atualizar branco52 */
H+'.d58-seg{border-radius:14px!important;padding:4px!important;background:rgba(127,127,127,.16)!important}'+
H+'.d58-seg-btn{border-radius:10px!important;padding:10px 0!important;font-size:15px!important}'+
H+'.d58-plan{border-radius:14px!important;padding:16px!important;border:1px solid rgba(127,127,127,.35)!important;background:transparent!important}'+
H+'.d58-plan-price{font-size:26px!important;font-weight:800!important}'+
/* ADS Manager branco video: Nova campanha/objetivo/Proximo preto */
'html.d1543-ads #scorp-funcoes-page,html.d1543-ads .lt-ad-form{background:#fff!important;color:#0f1419!important}'+
'html.d1543-ads .lt-ad-form input,html.d1543-ads .lt-ad-form textarea,html.d1543-ads .lt-ad-form select{background:#fff!important;color:#0f1419!important;border:1px solid #cfd9de!important;border-radius:8px!important;padding:12px!important}'+
'html.d1543-ads .lt-ads-cta{background:#0f1419!important;color:#fff!important;border-radius:999px!important;min-height:52px!important;font-size:16px!important;font-weight:700!important}'+
/* Mostrar posts pill vidro video */
'.d1457-pill{bottom:calc(84px + env(safe-area-inset-bottom,0px))!important;padding:9px 18px!important;font-size:15px!important;background:rgba(22,24,28,.78)!important;color:#fff!important;border:1px solid rgba(255,255,255,.16)!important;backdrop-filter:blur(16px)!important}';
document.head.appendChild(s);
function tick(){
 var r=(location.hash||'').replace(/^#\/?/,'').split('/')[0];
 document.documentElement.classList.toggle('d1543-ads',r==='scorp-ads');
 var v=document.querySelector('.d1457-verify b');
 if(v&&v.textContent==='Verificação'){v.textContent='Você ainda não é verificado';
  var sm=document.querySelector('.d1457-verify small');
  if(sm)sm.textContent='Faça a verificação para ter mais visibilidade nas respostas, estatísticas, navegação sem anúncios e muito mais. Atualize seu perfil agora.';
  var b=document.querySelector('.d1457-verify .d1457-obter');
  if(b)b.textContent='Obter verificação';}
}
window.addEventListener('hashchange',tick);
new MutationObserver(function(){setTimeout(tick,80)}).observe(document.documentElement,{childList:true,subtree:true});
setInterval(tick,1500);tick();
})();
