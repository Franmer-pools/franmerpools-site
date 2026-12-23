/* Очередь заявок: одна уходит первому офису, следующая второму. Одно правило для всех форм и корзины.
   Чья очередь, говорит счётчик на нашем сервере (/_fp/next); имя, телефон и заказ ему не передаются.
   Счётчик молчит дольше 3 секунд или его нет: офис выбирается случайно, заявка всё равно уходит. */
(function(){
var OFIS={rum:'rum@franmerpools.ru',mobile:'mobile-office@franmerpools.ru'},chej=null;
function sluchajno(){return Math.random()<.5?OFIS.rum:OFIS.mobile}
function sprosit(){return new Promise(function(ok){
 var t=setTimeout(function(){ok('')},3000);
 fetch('/_fp/next',{method:'POST',cache:'no-store'}).then(function(r){return r.ok?r.text():''}).catch(function(){return''}).then(function(s){clearTimeout(t);ok(s.trim())})})}
/* отправка не удалась и человек нажал ещё раз: заявка идёт тому же офису, чужая очередь не сгорает */
window.FRANMER_OFIS=function(){
 if(!chej)chej=sprosit().then(function(s){return OFIS.hasOwnProperty(s)?OFIS[s]:sluchajno()});
 return chej};
/* заявка ушла: следующая с этой же страницы снова встаёт в очередь */
window.FRANMER_OFIS.ushla=function(){chej=null};
})();
