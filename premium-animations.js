(function(){
'use strict';
if(window.__SCORP_PREMIUM_MOTION__)return;window.__SCORP_PREMIUM_MOTION__=true;
var reduced=matchMedia('(prefers-reduced-motion: reduce)');
var seen=new WeakSet();
function kind(el){
 if(!(el instanceof Element))return '';
 var role=(el.getAttribute('role')||'').toLowerCase();
 var cls=(typeof el.className==='string'?el.className:'').toLowerCase();
 var label=((el.getAttribute('aria-label')||'')+' '+(el.id||'')).toLowerCase();
 if(role==='dialog'||role==='alertdialog'||/modal|dialog|sheet|login|signup|cadastro|confirm/.test(cls+' '+label))return 'scorp-motion-sheet';
 if(role==='menu'||role==='listbox'||role==='tooltip'||/dropdown|popover|tooltip|context-menu|menu-panel/.test(cls))return 'scorp-motion-pop';
 if(role==='status'||role==='alert'||/toast|notification|snackbar/.test(cls))return 'scorp-motion-toast';
 if(/drawer|sidebar|side-panel|painel-lateral/.test(cls))return 'scorp-motion-drawer';
 return '';
}
function tag(root){
 if(reduced.matches||!(root instanceof Element))return;
 var nodes=[root];root.querySelectorAll&&nodes.push.apply(nodes,root.querySelectorAll('[role="dialog"],[role="alertdialog"],[role="menu"],[role="listbox"],[role="tooltip"],[role="status"],[role="alert"],[class*="modal"],[class*="dialog"],[class*="sheet"],[class*="dropdown"],[class*="popover"],[class*="tooltip"],[class*="toast"],[class*="drawer"],[class*="sidebar"]'));
 nodes.forEach(function(el){if(seen.has(el))return;var k=kind(el);if(k){seen.add(el);el.classList.add(k);}});
}
function scan(){document.body&&tag(document.body)}
new MutationObserver(function(records){records.forEach(function(r){r.addedNodes.forEach(tag);});}).observe(document.documentElement,{childList:true,subtree:true});
document.addEventListener('click',function(e){
 if(reduced.matches)return;
 var b=e.target.closest&&e.target.closest('button,a,[role="button"]');if(!b)return;
 var t=((b.getAttribute('aria-label')||'')+' '+(b.textContent||'')).toLowerCase();
 if(/curtir|like|amei|favorite|favorito/.test(t)){b.classList.remove('scorp-motion-like');void b.offsetWidth;b.classList.add('scorp-motion-like');setTimeout(function(){b.classList.remove('scorp-motion-like')},400);}
},true);
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',scan);else scan();
})();
