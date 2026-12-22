/* FRANMER: меню сайта, ссылки моделей на наш каталог, отправка заявок на почту */
(function(){
 var map=window.FRANMER_KATALOG_MAP||{};
 function norm(s){return String(s||'').toLowerCase().replace(/ё/g,'е').replace(/[^a-zа-я0-9]/g,'')}
 var idx={};Object.keys(map).forEach(function(k){var b=norm(k.replace(/\s*\(.*\)/,''));idx[norm(k)]=map[k];if(!idx[b])idx[b]=map[k]});
 window.FRANMER_KATALOG=function(name){var s=idx[norm(name)];return s?'/katalog/'+s+'/':null};
 window.FRANMER_FLAT=function(p){
  var d={};function put(k,v){if(v==null||v==='')return;if(typeof v==='object'){Object.keys(v).forEach(function(kk){put(kk,v[kk])})}else d[k]=String(v)}
  put('Форма',p.source);put('Контакт',p.contact);put('Поля',p.fields);
  d['Страница']=location.href;d._subject='Заявка с сайта FRANMER — '+(p.source||'главная');d._template='table';d._captcha='false';d._cc='rum@franmerpools.ru';
  return d};
 var b=document.querySelector('.fr-burger'),m=document.getElementById('fr-menu');
 function set(o){b.setAttribute('aria-expanded',o);m.hidden=!o}
 b.addEventListener('click',function(e){e.stopPropagation();set(m.hidden)});
 document.addEventListener('click',function(e){if(!m.hidden&&!m.contains(e.target)&&e.target!==b)set(false)});
 document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false)});
 function f(){document.body.classList.toggle('fr-float',window.scrollY>window.innerHeight*0.6)}
 addEventListener('scroll',f,{passive:true});f();
 function moveSeo(){var s=document.querySelector('.fr-seo');if(!s)return;var foot=document.querySelector('#figma-desktop [data-node-id="459:1008"]');foot=foot&&foot.closest('footer,section,div[data-node-id]');if(!foot)foot=document.querySelector('#app footer');if(foot&&foot.parentNode)foot.parentNode.insertBefore(s,foot)}
 var tries=0,t=setInterval(function(){tries++;if(document.querySelector('#figma-desktop [data-node-id="459:1008"], #app footer')||tries>40){clearInterval(t);moveSeo()}},250);
})();
