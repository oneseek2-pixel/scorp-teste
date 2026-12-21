(function(){
  function isVideosRoute(){return /^#\/?(videos|video)(\/|$|\?)/i.test(location.hash||'');}
  function killRoute(){if(isVideosRoute()){history.replaceState(null,'','#home');window.dispatchEvent(new HashChangeEvent('hashchange'));}}
  function clean(){
    killRoute();
    document.querySelectorAll('a,button,[role="tab"],[role="menuitem"]').forEach(function(el){
      var t=(el.textContent||'').trim().replace(/\s+/g,' ');
      var href=el.getAttribute&& (el.getAttribute('href')||'');
      if(t==='Vídeos'||t==='Videos'||/^#\/?(videos|video)(\/|$)/i.test(href)){el.remove();}
    });
  }
  clean();
  window.addEventListener('hashchange',clean);
  new MutationObserver(clean).observe(document.documentElement,{childList:true,subtree:true});
})();
