(function(){
'use strict';
document.querySelectorAll('[data-yt]').forEach(function(b){b.addEventListener('click',function(){
var f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+b.dataset.yt+'?autoplay=1&rel=0';
f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.title='The CRINO film';
var d=document.createElement('div');d.className='screen';d.appendChild(f);b.replaceWith(d)})});
document.addEventListener('click',function(e){document.querySelectorAll('details.menu[open]').forEach(function(m){if(!m.contains(e.target))m.removeAttribute('open')})});
if(window.__home)return;
var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.querySelectorAll('.tilt').forEach(function(el){
el.addEventListener('pointermove',function(e){if(reduce||e.pointerType!=='mouse')return;var r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.transform='rotateY('+x*7+'deg) rotateX('+(-y*7)+'deg) translateZ(10px)'});
el.addEventListener('pointerleave',function(){el.style.transform=''})});
var medal=document.getElementById('medal');
if(medal)addEventListener('pointermove',function(e){if(e.pointerType!=='mouse')return;var r=medal.getBoundingClientRect();medal.style.setProperty('--lx',Math.max(-20,Math.min(120,(e.clientX-r.left)/r.width*100))+'%');medal.style.setProperty('--ly',Math.max(-20,Math.min(120,(e.clientY-r.top)/r.height*100))+'%')});
})();
