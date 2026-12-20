(function(){
var lb=document.querySelector('.gi-lb'),im=lb.querySelector('img'),cap=lb.querySelector('p'),btn=lb.querySelector('button'),last;
function close(){lb.classList.remove('on');if(last)last.focus();}
document.querySelectorAll('a[data-zoom]').forEach(function(a){a.addEventListener('click',function(e){
e.preventDefault();last=a;var i=a.querySelector('img');im.src=i.src;im.alt=i.alt;
cap.textContent=Array.prototype.map.call(a.querySelectorAll('p'),function(p){return p.textContent}).join(' — ');
lb.classList.add('on');btn.focus();});});
btn.addEventListener('click',close);
lb.addEventListener('click',function(e){if(e.target===lb)close();});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&lb.classList.contains('on'))close();});
})();
