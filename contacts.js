(()=>{
const vp=document.querySelector('.contacts-section .franmer-office-map-viewport');
if(vp){const frame=vp.querySelector('iframe'),act=vp.querySelector('.office-map-activate');
const set=e=>{vp.classList.toggle('map-engaged',e);frame.inert=!e;act.setAttribute('aria-pressed',String(e));act.textContent=e?'Завершить работу с картой':'Управлять картой'};
act.addEventListener('click',ev=>{ev.stopPropagation();set(!vp.classList.contains('map-engaged'))});
vp.addEventListener('click',()=>{if(!vp.classList.contains('map-engaged'))set(true)});
document.addEventListener('pointerdown',ev=>{if(vp.classList.contains('map-engaged')&&!vp.contains(ev.target))set(false)},true);}
const rq=document.querySelector('[data-contact-requisites]');
rq&&rq.addEventListener('click',()=>{const c=document.getElementById('contacts-requisites');c.hidden=!c.hidden;rq.setAttribute('aria-expanded',String(!c.hidden));rq.querySelector('b').textContent=c.hidden?'+':'−'});
})();

