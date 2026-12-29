/* Dono 29/12 13:53 Android: avatar/banner azul, coracao rosa,
   Quem seguir faixa vazia, prova no feed (cache local), Mostrar
   fio sem nome, FAB cobre compartilhar, abas perfil sobrepostas.
   So classe/span proprios, nunca remove no React. */
(function(){'use strict';if(window.__DONO1356__)return;window.__DONO1356__=true;
var H='html'+':not(#_)'.repeat(50)+' ';
var css=[
'html{--fn-heart:#e7e9ea!important;--d240-like:#e7e9ea!important}',
'html[data-theme="light"]{--fn-heart:#0f1419!important;--d240-like:#0f1419!important}',
H+'.d1356-hide{display:none!important}',
H+'img.d1356-img-hide{display:none!important}',
/* coracao rosa/azul fora: acoes sempre cor do tema */
H+':is(.x-post-actions,.x-action-btn) :is(svg,path){color:var(--d240-muted)!important}',
H+':is(.x-action-btn.liked,.x-action-btn.is-liked,.x-action-btn[aria-pressed="true"]) :is(svg,path){color:var(--d240-text)!important;fill:var(--d240-text)!important;stroke:var(--d240-text)!important}',
H+'.x-action-btn{color:var(--d240-muted)!important}',
H+':is(.x-action-btn.liked,.x-action-btn.is-liked){color:var(--d240-text)!important}',
/* Quem seguir: sem faixa cinza; card transparente no fluxo */
H+':is(.lt-who,.lt-who-card){background:transparent!important;border:none!important;box-shadow:none!important;border-radius:0!important;padding:8px 0!important}',
H+'.lt-who h2{font-size:20px!important;padding:8px 16px!important}',
/* FAB menor, acima da barra, sem cobrir compartilhar */
'@media (max-width:767px){'+
H+':is(.x-compose-fab,.scorp-fab,.x-fab,button[aria-label="Postar"],button[aria-label="Novo post"]){width:52px!important;height:52px!important;right:16px!important;bottom:calc(96px + env(safe-area-inset-bottom,0px))!important;z-index:60!important}'+
'}',
/* perfil: banner neutro, avatar tamanho certo */
H+'.x-profile-banner{background:var(--d240-surface)!important;aspect-ratio:3/1!important;max-height:180px!important}',
H+':is(.x-profile-avatar,.x-m4a-profile-avatar-btn){width:84px!important;height:84px!important;min-width:84px!important;margin-top:-42px!important;border-radius:50%!important;overflow:hidden!important;background:var(--d240-chip)!important}',
H+':is(.x-profile-avatar,.x-m4a-profile-avatar-btn) img{width:100%!important;height:100%!important;object-fit:cover!important}',
/* abas perfil: rolaveis, sem sobrepor */
H+':is(.x-m4a-profile-tabs,.x-profile-tabs){display:flex!important;flex-wrap:nowrap!important;overflow-x:auto!important;overflow-y:hidden!important;scrollbar-width:none!important;gap:0!important}',
H+':is(.x-m4a-profile-tabs,.x-profile-tabs)::-webkit-scrollbar{display:none!important}',
H+':is(.x-m4a-profile-tabs,.x-profile-tabs)>*{flex:0 0 auto!important;position:static!important;transform:none!important;padding:14px 16px!important;white-space:nowrap!important}',
/* avatar barra inferior neutro */
H+'.scorp-mobile-dock-stack img{border-radius:50%!important;object-fit:cover!important}'
].join('\n');
var st=document.createElement('style');st.id='dono1356';st.textContent=css;document.head.appendChild(st);
var BLUE=/a46422e8b30d92c6b236|82024f1e2525f57d7095|72d647d6a32c68978716/;
var PROVA=/@(prova\d|prova_|provaapk|provaconfete|provadm|provaesq|provafig|provamodal|provanav|provaonda|provaou|qa\d|qa_|testeapp|teste\d|teste_)/i;
function run(){
 try{
  document.querySelectorAll('img').forEach(function(img){
   var src=img.getAttribute('src')||'';
   var blueBanner=src.indexOf('data:image/jpeg;base64,/9j/4AAQ')===0&&src.length<3000;
   if(BLUE.test(src)||blueBanner)img.classList.add('d1356-img-hide');
  });
  document.querySelectorAll('article').forEach(function(a){
   var t=a.textContent||'';
   var prova=PROVA.test(t)||/Post de prova da varredura|prova apk .*\(apagar\)/i.test(t);
   a.classList.toggle('d1356-hide',prova);
  });
  /* Quem seguir: card de prova sai; card real NUNCA (antes o
     card era avaliado como secao: sem .lt-who-row dentro,
     visible=0 e todo card sumia, sobrando so o titulo).
     Secao some so se nenhum card real sobrar. */
  document.querySelectorAll('.lt-who-card').forEach(function(c){
   c.classList.toggle('d1356-hide',PROVA.test(c.textContent||''));
  });
  document.querySelectorAll('.lt-who').forEach(function(sec){
   var cards=sec.querySelectorAll('.lt-who-card:not(.d1356-hide)');
   sec.classList.toggle('d1356-hide',cards.length===0);
  });
  document.querySelectorAll('button,a,div,span').forEach(function(el){
   if(el.children.length===0&&(el.textContent||'').trim()==='Mostrar este fio'){
     var row=el.parentElement;while(row&&row!==document.body&&(row.textContent||'').trim().length<40)row=row.parentElement;
     if(row&&row!==document.body&&(row.textContent||'').length<200&&!/@\w+/.test(row.textContent||''))row.classList.add('d1356-hide');
   }
  });
 }catch(e){}
}
var q=false;function queue(){if(!q){q=true;setTimeout(function(){q=false;run();},100);}}
new MutationObserver(queue).observe(document.documentElement,{childList:true,subtree:true});
queue();[500,1500,3500].forEach(function(t){setTimeout(queue,t);});
})();
