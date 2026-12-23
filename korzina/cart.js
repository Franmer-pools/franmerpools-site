/* Корзина franmerpools.ru. В браузере хранится только список моделей и количество.
   Название, фото и цену корзина каждый раз берёт со страницы модели, поэтому старой цены в ней не бывает. */
(function(){
var KEY='franmer_cart',MAIL='artem010@yandex.ru',TEL='+7 (495) 187-48-04';
function read(){try{var a=JSON.parse(localStorage.getItem(KEY));return Array.isArray(a)?a.filter(function(x){return x&&/^[a-z0-9-]+$/.test(x.id)&&x.n>0}):[]}catch(e){return[]}}
function save(a){try{localStorage.setItem(KEY,JSON.stringify(a))}catch(e){}badge()}
function count(){return read().reduce(function(s,x){return s+x.n},0)}
function has(id){return read().some(function(x){return x.id===id})}
function set(id,n){var a=read(),f=false;a.forEach(function(x){if(x.id===id){x.n=n;f=true}});if(!f)a.push({id:id,n:n});save(a.filter(function(x){return x.n>0}))}
function rub(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'\u00a0')+'\u00a0₽'}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function badge(){var n=count();document.querySelectorAll('[data-cart-count]').forEach(function(e){e.textContent=n;e.hidden=!n});
 document.querySelectorAll('.cart-link').forEach(function(e){e.setAttribute('aria-label',n?'Корзина, товаров: '+n:'Корзина');e.classList.toggle('has-items',!!n)});
 document.querySelectorAll('[data-add-cart]').forEach(function(b){var h=has(b.dataset.addCart);b.classList.toggle('in-cart',h);b.textContent=h?'В корзине. Оформить заказ':'Добавить в корзину'})}
document.addEventListener('click',function(e){var b=e.target.closest('[data-add-cart]');if(!b)return;var id=b.dataset.addCart;if(has(id)){location.href='/korzina/';return}set(id,1)});
addEventListener('storage',function(e){if(e.key===KEY){badge();if(root)draw()}});
addEventListener('pageshow',badge);
/* ссылка из Яндекс Товаров (?variant=код): нужный вариант павильона ставим первым в своей группе, прокручиваем к нему и мягко выделяем */
(function(){var id=(/[?&]variant=([a-z0-9-]+)/.exec(location.search)||[])[1],c=null;if(!id)return;
 document.querySelectorAll('[data-pv]').forEach(function(e){if(e.getAttribute('data-pv')===id)c=e});if(!c)return;
 c.parentNode.insertBefore(c,c.parentNode.firstChild);c.style.background='#eef6ff';c.style.boxShadow='0 0 26px rgba(0,0,0,.12)';
 function go(){c.scrollIntoView({block:'center'})}go();addEventListener('load',go)})();

var root=document.querySelector('[data-cart]'),info={};
function url(id){var m=/^pav-(.+?)--/.exec(id);return m?'/pavilony/'+m[1]+'/':'/katalog/'+id+'/'}
/* павильон: строка с data-pv на странице /pavilony/<бассейн>/ */
function loadPav(id){
 return fetch(url(id),{cache:'no-cache'}).then(function(r){if(r.status===404)return null;if(!r.ok)throw 0;return r.text()}).then(function(t){
  if(t===null)return{id:id,gone:true};
  var d=new DOMParser().parseFromString(t,'text/html'),v=null;
  d.querySelectorAll('[data-pv]').forEach(function(e){if(e.getAttribute('data-pv')===id)v=e});
  var pr=v?+v.getAttribute('data-price'):0;
  if(!v||!pr)return{id:id,gone:true};
  return info[id]={id:id,name:v.getAttribute('data-name'),price:pr,img:v.getAttribute('data-img')||'',size:v.getAttribute('data-size')||'',url:url(id)};
 });
}
function load(id){
 if(info[id])return Promise.resolve(info[id]);
 if(/^pav-/.test(id))return loadPav(id);
 return fetch('/katalog/'+id+'/',{cache:'no-cache'}).then(function(r){if(r.status===404)return null;if(!r.ok)throw 0;return r.text()}).then(function(t){
  if(t===null)return{id:id,gone:true};
  var d=new DOMParser().parseFromString(t,'text/html'),p=null;
  d.querySelectorAll('script[type="application/ld+json"]').forEach(function(s){try{var j=JSON.parse(s.textContent);if(j['@type']==='Product')p=j}catch(e){}});
  var b=d.querySelector('.minfo .price b'),shown=b?+b.textContent.replace(/\D/g,''):0,h=d.querySelector('h1'),im=d.querySelector('.gal img'),sz=[];
  d.querySelectorAll('.minfo .specs div').forEach(function(x){var k=x.querySelector('dt').textContent;if(k==='Длина'||k==='Ширина'||k==='Глубина')sz.push(k.toLowerCase()+' '+x.querySelector('dd').textContent)});
  if(!shown||!h)return{id:id,gone:true};
  return info[id]={id:id,name:h.textContent.trim(),price:shown,img:im?im.getAttribute('src'):'',size:sz.join(', '),url:url(id)};
 });
}
var sum=0,lines=[],seq=0;
function draw(){
 var list=root.querySelector('.ct-list'),a=read(),my=++seq;
 root.classList.toggle('empty',!a.length);
 if(!a.length){list.innerHTML='';sum=0;lines=[];return}
 if(!list.children.length)list.innerHTML='<p class="ct-wait">Загружаем корзину…</p>';
 Promise.all(a.map(function(x){return load(x.id).then(function(i){return{i:i,n:x.n}})})).then(function(r){
  if(my!==seq)return;
  var gone=r.filter(function(x){return x.i.gone});
  if(gone.length){var ids=gone.map(function(x){return x.i.id});save(read().filter(function(x){return ids.indexOf(x.id)<0}));r=r.filter(function(x){return!x.i.gone});if(!r.length)return draw()}
  sum=0;lines=r;
  list.innerHTML=r.map(function(x){var i=x.i;sum+=i.price*x.n;
   return '<article class="ct-item" data-id="'+i.id+'"><a class="ct-img" href="'+i.url+'"><img src="'+esc(i.img)+'" alt="'+esc(i.name)+'"></a><div class="ct-info"><a class="ct-name" href="'+i.url+'">'+esc(i.name)+'</a><p>'+esc(i.size)+'</p>'+
   '<div class="ct-row"><div class="ct-qty"><button type="button" data-q="-1" aria-label="Меньше"'+(x.n<2?' disabled':'')+'>−</button><span>'+x.n+'</span><button type="button" data-q="1" aria-label="Больше">+</button></div><b class="ct-price">'+rub(i.price*x.n)+'</b></div>'+
   '<button type="button" class="ct-del" data-del>Убрать</button></div></article>'}).join('');
  root.querySelectorAll('[data-sum]').forEach(function(e){e.textContent=rub(sum)});
  var hasPav=r.some(function(x){return/^pav-/.test(x.i.id)});root.querySelectorAll('[data-sum]').forEach(function(e){var l=e.previousElementSibling;if(l&&l.tagName==='SPAN')l.textContent=hasPav?'Итого':'Итого за чаши'});
 }).catch(function(){if(my===seq){lines=[];list.innerHTML='<p class="ct-wait">Не получилось загрузить корзину. Обновите страницу или позвоните: '+TEL+'</p>'}});
}
if(root){
 root.addEventListener('click',function(e){
  var it=e.target.closest('.ct-item');if(!it)return;var id=it.dataset.id,cur=read().filter(function(x){return x.id===id})[0];if(!cur)return;
  var q=e.target.closest('[data-q]');if(q){set(id,Math.max(1,Math.min(20,cur.n+ +q.dataset.q)));draw()}
  if(e.target.closest('[data-del]')){set(id,0);draw()}
 });
 var f=root.querySelector('form');
 f.addEventListener('submit',function(e){
  e.preventDefault();var err=f.querySelector('.err'),btn=f.querySelector('button.btn');err.hidden=true;
  function fail(t){err.textContent=t;err.hidden=false}
  if(!lines.length)return fail('Корзина ещё загружается. Подождите пару секунд и нажмите снова.');
  var tel=f.elements['Телефон'],dg=tel.value.replace(/\D/g,'').length;
  if(dg<10||dg>15){fail('Проверьте номер телефона: по нему мы подтвердим заказ.');tel.focus();return}
  btn.disabled=true;btn.textContent='Отправляем…';
  var now=new Date(),p=function(n){return('0'+n).slice(-2)},no=p(now.getDate())+p(now.getMonth()+1)+'-'+(1000+Math.floor(Math.random()*9000));
  var d={'Заказ':'№ '+no};
  lines.forEach(function(x,k){d['Товар '+(k+1)]=x.i.name+', '+x.n+' шт. × '+rub(x.i.price)+' = '+rub(x.i.price*x.n)+' (https://franmerpools.ru'+x.i.url+')'});
  d[lines.some(function(x){return/^pav-/.test(x.i.id)})?'Итого, без доставки и монтажа':'Итого за чаши, без доставки и монтажа']=rub(sum);
  new FormData(f).forEach(function(v,k){v=String(v).trim();if(v&&k!=='Согласие')d[k]=v});
  d['Что сделать']='Позвонить покупателю в течение 24 часов: подтвердить цену, назвать стоимость и срок доставки';
  d._subject='Заказ из корзины FRANMER № '+no;d._template='table';d._captcha='false';
  (window.FRANMER_OFIS?FRANMER_OFIS():Promise.resolve('rum@franmerpools.ru')).then(function(o){d._cc=o;return fetch('https://formsubmit.co/ajax/'+MAIL,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(d)})})
  .then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){
   if(String(j.success)!=='true')throw 0;if(window.FRANMER_OFIS)FRANMER_OFIS.ushla();
   root.querySelector('[data-no]').textContent=no;root.querySelector('[data-done-sum]').textContent=rub(sum);
   save([]);root.classList.remove('empty');root.classList.add('done');scrollTo(0,0)})
  .catch(function(){btn.disabled=false;btn.textContent='Оформить заказ';fail('Не удалось отправить заказ. Позвоните нам: '+TEL)});
 });
 draw();
}
/* на главной своя шапка: корзина висит кружком под кнопкой меню */
if(document.querySelector('.fr-burger')&&!document.querySelector('.cart-link')){
 var l=document.createElement('a');l.className='cart-link cart-float';l.href='/korzina/';
 l.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4h2.2l2.3 11h10.3l2-8H6"/><circle cx="9" cy="19.5" r="1.4"/><circle cx="16.5" cy="19.5" r="1.4"/></svg><span data-cart-count hidden>0</span>';
 document.body.appendChild(l);
}
badge();
})();
