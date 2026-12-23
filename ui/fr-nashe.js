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
 var slot=null;
 function mkSlot(){if(innerWidth>=1200||slot&&document.contains(slot))return;var s=document.querySelector('#app .figma-socials');if(!s)return;var a=s.querySelector('a');var sz=a?a.getBoundingClientRect().height:36;slot=document.createElement('span');slot.className='fr-slot';slot.style.width=slot.style.height=sz+'px';slot.style.marginRight='8px';s.insertBefore(slot,s.firstChild);b.style.width=b.style.height=sz+'px'}
 function place(){var fl=window.scrollY>window.innerHeight*0.6;document.body.classList.toggle('fr-float',fl);mkSlot();
  if(innerWidth<1200&&slot&&!fl){var r=slot.getBoundingClientRect();b.classList.add('fr-inline');b.style.top=(r.top+scrollY)+'px';b.style.left=(r.left+scrollX)+'px';b.style.right='auto'}
  else{b.classList.remove('fr-inline');b.style.top=b.style.left=b.style.right='';if(innerWidth<1200){b.style.width=b.style.height=''}}}
 addEventListener('scroll',place,{passive:true});addEventListener('resize',place);
 var n=0,iv=setInterval(function(){place();if(++n>20)clearInterval(iv)},250);place();
 /* блоки «коротко» и «вопросы»: на компьютере после лендинга, на телефоне перед подвалом */
 /* на компьютере: блоки перед подвалом лендинга; подвал сдвигаем вниз на их высоту, остальное не трогаем */
 function desk(){var s=document.querySelector('.fr-seo'),sh=document.getElementById('figma-desktop-shell'),c=document.getElementById('figma-desktop');if(!s||!sh||!c)return false;
  var bar=c.querySelector('[data-node-id="460:1046"]');if(!bar)return false;
  [].forEach.call(c.querySelectorAll('.fr-foot-move'),function(el){el.classList.remove('fr-foot-move')});
  var sc=innerWidth/1920,ct=c.getBoundingClientRect().top,ft=(bar.getBoundingClientRect().top-ct)/sc;
  if(s.parentNode!==sh){s.classList.add('fr-seo-desk');sh.appendChild(s)}
  s.style.top=(ft*sc)+'px';var H=s.offsetHeight;
  [].forEach.call(c.querySelectorAll('*'),function(el){if(el.offsetParent!==c)return;if((el.getBoundingClientRect().top-ct)/sc>=ft-1)el.classList.add('fr-foot-move')});
  document.documentElement.style.setProperty('--fr-foot',(H/sc)+'px');var base=parseFloat(sh.style.height)||31348*sc;document.documentElement.style.setProperty('--fr-shell-h',(base+H)+'px');sh.classList.add('fr-grow');return true}
 function moveSeo(){if(innerWidth>=1200){var n=0,iv2=setInterval(function(){if(desk()||++n>40)clearInterval(iv2)},300);setTimeout(desk,2500);var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(desk,300)},{passive:true});return}
  var s=document.querySelector('.fr-seo'),foot=document.querySelector('#app > footer, #app .footer');if(s&&foot&&foot.parentNode)foot.parentNode.insertBefore(s,foot)}
 /* закрытый каталог и отзывы: синяя кнопка раскрывает и сворачивает */
 document.addEventListener('click',function(e){var b=e.target.closest('.fr-open');if(b){var box=document.getElementById(b.getAttribute('aria-controls'));if(!box)return;var open=box.hidden;box.hidden=!open;b.setAttribute('aria-expanded',open?'true':'false');b.textContent=open?b.dataset.c:b.dataset.o;if(open)[].forEach.call(box.querySelectorAll('iframe[data-src]'),function(f){f.src=f.dataset.src;f.removeAttribute('data-src')});if(!open){var sec=b.closest('section');if(sec&&sec.getBoundingClientRect().top<0)sec.scrollIntoView({block:'start'})}if(innerWidth>=1200)setTimeout(desk,60);return}
  var v=e.target.closest('.fr-more .vid[data-rutube]');if(v&&!v.querySelector('iframe')){v.innerHTML='<iframe src="https://rutube.ru/play/embed/'+encodeURIComponent(v.dataset.rutube)+'?autoplay=1" allow="autoplay; fullscreen" allowfullscreen></iframe>'}});
 var tries=0,t=setInterval(function(){tries++;if(document.querySelector('#figma-desktop [data-node-id], #app footer, #app .footer')||tries>40){clearInterval(t);moveSeo()}},250);
})();
