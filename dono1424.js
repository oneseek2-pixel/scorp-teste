/* Dono 29/12 14:24+14:30: teclado responder, video lateral ordem,
foto botoes embaixo, Ads topo+pesquisa Clash, banner maior,
categorias primario, coracao branco, sem monetizacao/Oscix/video menu.
So nos proprios/classe, nunca remove no React. */
(function(){'use strict';if(window.__DONO1424__)return;window.__DONO1424__=true;
var H='html'+':not(#_)'.repeat(50)+' ';
var css=[
H+'.d1424-hide{display:none!important}',
/* coracao branco (preto no Branco) */
'html{--fn-heart:#fff!important;--d240-like:#fff!important}',
'html[data-theme="light"]{--fn-heart:#0f1419!important;--d240-like:#0f1419!important}',
H+':is(.x-action-btn.liked,.x-action-btn.is-liked,.x-action-btn[aria-pressed="true"]) :is(svg,path){color:#fff!important;fill:#fff!important;stroke:#fff!important}',
'html[data-theme="light"] :is(.x-action-btn.liked,.x-action-btn.is-liked) :is(svg,path){color:#0f1419!important;fill:#0f1419!important;stroke:#0f1419!important}',
/* banner perfil maior */
H+'.x-profile-banner{aspect-ratio:2.6/1!important;max-height:240px!important;min-height:180px!important}',
/* categorias perfil design primario: icones linha limpa */
H+':is(.x-m4a-profile-tabs,.x-profile-tabs){display:flex!important;flex-wrap:nowrap!important;overflow-x:auto!important;scrollbar-width:none!important;border:none!important;background:transparent!important}',
H+':is(.x-m4a-profile-tabs,.x-profile-tabs)>*{flex:0 0 auto!important;position:static!important;transform:none!important;padding:14px 16px!important;white-space:nowrap!important;background:transparent!important;border:none!important}',
/* video curto: acoes laterais ordem curtir comentar repost compartilhar */
H+':is(.x-shorts-actions,.shorts-actions,.x-short-actions){display:flex!important;flex-direction:column!important;gap:18px!important}',
H+':is(.x-shorts-actions,.shorts-actions)>*:nth-child(1){order:1!important}',
/* foto: acoes embaixo (fluxo normal) */
H+'.x-post-media~.x-post-actions{position:static!important;display:flex!important;flex-direction:row!important}',
/* responder: barra sobe com teclado (visualViewport via JS var) */
H+':is(.x-reply-bar,.x-comment-bar,.x-composer-bar){bottom:var(--d1424-kb,0px)!important;transition:bottom .18s ease!important}',
/* Ads pesquisa */
H+'.d1424-ad{margin:12px 16px;color:var(--d240-text,#e7e9ea)}',
H+'.d1424-ad-card{display:flex;border-radius:16px;overflow:hidden;background:var(--d240-surface,#16181c)}',
H+'.d1424-ad img{width:42%;display:block;aspect-ratio:4/3;object-fit:cover}',
H+'.d1424-ad-body{padding:12px 16px 16px}',
H+'.d1424-ad-tag{display:inline-block;background:#ffd400;color:#000;font-size:12px;font-weight:800;padding:2px 8px;border-radius:999px;margin-bottom:8px}',
H+'.d1424-ad h3{margin:0 0 4px;font-size:17px}',
H+'.d1424-ad p{margin:0 0 12px;font-size:14px;opacity:.75}',
H+'.d1424-ad a{display:block;text-align:center;margin-top:10px;background:#fff;color:#000;font-weight:700;padding:11px 18px;border-radius:999px;text-decoration:none}',
'html[data-theme="light"] .d1424-ad a{background:#0f1419;color:#fff}'
].join('\n');
var st=document.createElement('style');st.id='dono1424';st.textContent=css;document.head.appendChild(st);
function kb(){var vv=window.visualViewport;if(!vv)return;var h=Math.max(0,window.innerHeight-vv.height-vv.offsetTop);document.documentElement.style.setProperty('--d1424-kb',h+'px');}
if(window.visualViewport){visualViewport.addEventListener('resize',kb);visualViewport.addEventListener('scroll',kb);}
var bad=/monetiza|carteira|pagamento|saque|pix|oscix|vídeos curtos|videos curtos|curtos/i;
function scan(){
 document.querySelectorAll('a,button,[role="menuitem"],[role="tab"]').forEach(function(el){
  var t=(el.textContent||'').trim();
  if(t&&t.length<40&&bad.test(t)&&!/premium|empresas|ads/i.test(t))el.classList.add('d1424-hide');
 });
 var h=location.hash;
 if(/#(explore|search|pesquisa)/.test(h)&&!document.querySelector('.d1424-ad')){
  var host=document.querySelector('main')||document.body;
  var ad=document.createElement('section');ad.className='d1424-ad';
  ad.innerHTML='<div class="d1424-ad-card"><img src="./assets/ads-clash-royale.jpg" alt="Clash Royale"><div class="d1424-ad-body"><span class="d1424-ad-tag">Anúncio</span><h3>Clash Royale</h3><p>Monte seu deck e entre na arena.</p></div></div><a href="https://supercell.com/en/games/clashroyale/" target="_blank" rel="noopener sponsored">Saiba mais</a>';
  var bar=document.querySelector('.x-explore-tabs,.x-search-tabs,[role="tablist"]');
  if(bar&&bar.parentNode)bar.parentNode.insertBefore(ad,bar);else host.insertBefore(ad,host.firstChild);
 }
 if(!/#(explore|search|pesquisa)/.test(h)){var a=document.querySelector('.d1424-ad');if(a)a.remove();}
}
new MutationObserver(function(){requestAnimationFrame(scan)}).observe(document.documentElement,{childList:true,subtree:true});
addEventListener('hashchange',scan);scan();
})();
