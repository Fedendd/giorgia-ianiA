(function(){
var nav=document.getElementById('nav'),btn=nav.querySelector('.menu-btn');
btn.addEventListener('click',function(){var o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o);});
nav.querySelectorAll('ul a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');btn.setAttribute('aria-expanded','false');});});
var s=document.getElementById('strip'),rm=matchMedia('(prefers-reduced-motion: reduce)');
document.querySelectorAll('.arrows button').forEach(function(b){b.addEventListener('click',function(){s.scrollBy({left:+b.dataset.dir*s.clientWidth*.8,behavior:rm.matches?'auto':'smooth'});});});
})();
