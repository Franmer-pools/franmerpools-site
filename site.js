(function(){
var MAIL='artem010@yandex.ru';
var top=document.querySelector('.top'),bur=document.querySelector('.burger');
if(bur)bur.addEventListener('click',function(){var o=top.classList.toggle('open');bur.setAttribute('aria-expanded',o)});
var dlg=document.querySelector('.lead-dlg');
document.addEventListener('click',function(e){
 var b=e.target.closest('[data-open-lead]');
 if(b&&dlg){e.preventDefault();var f=dlg.querySelector('form[data-lead]');f.dataset.model=b.dataset.model||'';var t=f.querySelector('textarea');if(t&&b.dataset.model&&!t.value)t.value='Модель: '+b.dataset.model;dlg.showModal?dlg.showModal():dlg.setAttribute('open','')}
 var v=e.target.closest('.vid[data-rutube]');
 if(v&&!v.querySelector('iframe')){v.innerHTML='<iframe src="https://rutube.ru/play/embed/'+encodeURIComponent(v.dataset.rutube)+'?autoplay=1" allow="autoplay; fullscreen" allowfullscreen></iframe>'}
 var g=e.target.closest('.gal.multi img');
 if(g&&g.previousElementSibling){var first=g.parentNode.firstElementChild,s=first.src;first.src=g.src;g.src=s}
});
document.querySelectorAll('form[data-lead]').forEach(function(f){
 f.addEventListener('submit',function(e){
  e.preventDefault();var btn=f.querySelector('button.btn');if(btn){btn.disabled=true;btn.textContent='Отправляем…'}
  var d={};new FormData(f).forEach(function(v,k){if(v)d[k]=v});
  if(f.dataset.model)d['Модель']=f.dataset.model;d['Страница']=location.href;
  d._subject='Заявка с сайта FRANMER'+(f.dataset.model?' — '+f.dataset.model:'');d._template='table';d._captcha='false';
  (window.FRANMER_OFIS?FRANMER_OFIS():Promise.resolve('rum@franmerpools.ru')).then(function(o){d._cc=o;return fetch('https://formsubmit.co/ajax/'+MAIL,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(d)})})
  .then(function(r){if(!r.ok)throw 0;if(window.FRANMER_OFIS)FRANMER_OFIS.ushla();location.href='/spasibo/index.html'})
  .catch(function(){if(btn){btn.disabled=false;btn.textContent='Отправить'}var p=f.querySelector('.err')||document.createElement('p');p.className='err';p.textContent='Не удалось отправить. Позвоните нам: +7 (495) 187-48-04';f.appendChild(p)});
 });
});
document.querySelectorAll('[data-gal]').forEach(function(g){if(g.querySelectorAll('img').length>1)g.classList.add('multi')});
var flt=document.querySelector('[data-filters]'),grid=document.querySelector('[data-grid]');
if(flt&&grid){
 var cards=[].slice.call(grid.querySelectorAll('.mcard')),cnt=flt.querySelector('[data-count]');
 function rng(v){if(!v)return null;var p=v.split('-');return[+p[0],+p[1]]}
 function apply(){
  var q={};flt.querySelectorAll('select').forEach(function(s){q[s.name]=s.value});
  var l=rng(q.l),d=rng(q.d),n=0;
  cards.forEach(function(c){var L=+c.dataset.l,D=+c.dataset.d,ok=true;
   if(l&&!(L>l[0]&&L<=l[1]))ok=false;if(d&&!(D>d[0]&&D<=d[1]))ok=false;
   if(q.k&&c.dataset.k!==q.k)ok=false;if(q.b&&c.dataset.b!==q.b)ok=false;if(q.c&&(' '+c.dataset.c+' ').indexOf(' '+q.c+' ')<0)ok=false;
   c.hidden=!ok;if(ok)n++});
  cnt.textContent='Найдено: '+n;
  var u=new URLSearchParams();Object.keys(q).forEach(function(k){if(q[k])u.set(k,q[k])});history.replaceState(null,'',u.toString()?'?'+u:location.pathname);
 }
 var init=new URLSearchParams(location.search);flt.querySelectorAll('select').forEach(function(s){if(init.get(s.name))s.value=init.get(s.name);s.addEventListener('change',apply)});apply();
}
var qres=document.querySelector('.qres');
document.querySelectorAll('.qopt').forEach(function(b){b.addEventListener('click',function(){
 document.querySelectorAll('.qopt').forEach(function(x){x.classList.remove('on')});b.classList.add('on');
 var names=b.dataset.names.split(','),go=b.dataset.go,found=[];
 document.querySelectorAll('.mcard').forEach(function(c){var h=c.querySelector('h3');if(h&&names.indexOf(h.textContent.trim())>=0&&found.indexOf(h.textContent.trim())<0){found.push(h.textContent.trim())}});
 qres.hidden=false;qres.innerHTML='<h3>'+b.querySelector('b').textContent+': подходящие модели</h3><p>'+names.join(', ')+'</p><a class="btn" href="'+go+'">Смотреть подборку</a> <button class="btn btn-ghost" type="button" data-open-lead data-model="'+names.join(', ')+'">Получить расчёт</button>';
 qres.scrollIntoView({behavior:'smooth',block:'nearest'});
})});
})();

(function(){var t=document.querySelector(".top");if(!t)return;function f(){t.classList.toggle("scrolled",scrollY>40)}addEventListener("scroll",f,{passive:true});f()})();
(function(){var v=document.querySelector(".hero-video");if(!v)return;var c=navigator.connection;if(c&&(c.saveData||/2g/.test(c.effectiveType||"")))return;var go=function(){setTimeout(st,800)};if(document.readyState==="complete")go();else addEventListener("load",go);function st(){var m=matchMedia("(max-width:960px)").matches;v.muted=true;v.setAttribute("muted","");v.src=m?"/img/lp/hero-video55-mobile.mp4":"/img/lp/hero-video55-desktop.mp4";v.addEventListener("playing",function(){v.classList.add("on")});var p=v.play();if(p&&p.catch)p.catch(function(){})}})();
(function(){var on=null,f=function(){var n=scrollY>60;if(n===on)return;var was=on;on=n;var c=document.body.classList;c.toggle("float-menu",n);if(was!==null&&!n){c.add("menu-back");setTimeout(function(){c.remove("menu-back")},450)}};addEventListener("scroll",f,{passive:true});f()})();
(function(){var b=document.querySelector(".top .burger");if(!b)return;if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;var ly=scrollY,lt=performance.now(),y=0,v=0,t=0,run=false;function frame(){var k=0.12,d=0.78;v=(v+(t-y)*k)*d;y+=v;t*=0.82;var s=Math.min(0.3,Math.abs(y)/16);if(document.body.classList.contains("float-menu")){b.style.transform="translate3d(0,"+Math.max(-14,Math.min(14,y*1.1)).toFixed(2)+"px,0)"}else{b.style.transform=""}if(Math.abs(y)>0.05||Math.abs(v)>0.05||Math.abs(t)>0.05){requestAnimationFrame(frame)}else{y=v=t=0;b.style.transform="";run=false}}addEventListener("scroll",function(){var n=performance.now(),dy=scrollY-ly,dt=Math.max(16,n-lt);ly=scrollY;lt=n;t=Math.max(-40,Math.min(40,-dy/dt*16));if(!run){run=true;requestAnimationFrame(frame)}},{passive:true})})();
(function(){
 var io='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'}):null;
 document.querySelectorAll('.lp2-rv').forEach(function(el){io?io.observe(el):el.classList.add('in')});
 document.addEventListener('click',function(e){var b=e.target.closest('[data-topic]');if(!b)return;var d=document.querySelector('.lead-dlg');var t=d&&d.querySelector('textarea');if(t){t.value=b.dataset.topic||t.value}},true);
 var eq=document.querySelector('.lp2-eq');if(eq){var bar=eq.querySelector('.eq-bar'),lst=eq.querySelector('.eq-list'),snd=eq.querySelector('[data-eq-send]');
  eq.addEventListener('change',function(){var v=[];eq.querySelectorAll('.eq-add input').forEach(function(c){c.closest('.eq-card').classList.toggle('on',c.checked);if(c.checked)v.push(c.value)});bar.hidden=!v.length;lst.textContent=v.join(', ');snd.dataset.topic='Пожелания по оснащению: '+v.join(', ')});}
 var w=document.querySelector('.lp2-water');if(w)w.querySelectorAll('[data-wt]').forEach(function(b){b.addEventListener('click',function(){w.querySelectorAll('[data-wt]').forEach(function(x){x.setAttribute('aria-selected',x===b)});w.querySelectorAll('[data-wt-pane]').forEach(function(p){p.classList.toggle('on',p.dataset.wtPane===b.dataset.wt)})})});
})();
