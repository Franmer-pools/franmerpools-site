(function(){
/* Отзыв с сайта: уходит тем же путём, что заявки; на сайте появляется после проверки */
var MAIL='artem010@yandex.ru',CC='rum@franmerpools.ru';
var dlg=document.querySelector('.otz-dlg');if(!dlg)return;
var f=dlg.querySelector('form.otz-form');
document.addEventListener('click',function(e){
 var b=e.target.closest('[data-open-otz]');if(!b)return;e.preventDefault();
 dlg.classList.remove('done');var s=f.querySelector('[name="Модель"]');if(s&&b.dataset.model)s.value=b.dataset.model;
 dlg.showModal?dlg.showModal():dlg.setAttribute('open','');
});
f.addEventListener('submit',function(e){
 e.preventDefault();var btn=f.querySelector('button.btn');btn.disabled=true;btn.textContent='Отправляем…';
 var d={};new FormData(f).forEach(function(v,k){if(v)d[k]=v});
 d['Страница']=location.href;d['Что сделать']='Проверить отзыв и, если это не спам и не ругань, добавить на сайт (otzyvy/reviews.json)';
 d._subject='Отзыв с сайта FRANMER — '+(d['Модель']||'без модели')+', оценка '+(d['Оценка']||'?')+' из 5';
 d._template='table';d._captcha='false';d._cc=CC;
 fetch('https://formsubmit.co/ajax/'+MAIL,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(d)})
 .then(function(r){if(!r.ok)throw 0;dlg.classList.add('done');f.reset()})
 .catch(function(){var p=f.querySelector('.err')||document.createElement('p');p.className='err';p.textContent='Не удалось отправить. Позвоните нам: +7 (495) 187-48-04';f.appendChild(p)})
 .then(function(){btn.disabled=false;btn.textContent='Отправить отзыв'});
});
})();
