(() => {
  const {colors,stones}=window.FranmerMaterials,$=id=>document.getElementById(id);
  const swatchImage=c=>c.sample;
  const stoneImage=s=>s.image;
  const systems=[
    {id:'heat',name:'Подогрев воды',short:'Комфортная температура и более длинный сезон',image:'assets/quiz-equipment-heat.webp',status:'По проекту',text:'Поддерживать комфортную температуру воды и восполнять теплопотери',points:['Теплообменник, электрический нагреватель или тепловой насос','Выбор по мощности электросети и отоплению дома','Учитываем объём бассейна и режим купания']},
    {id:'light',name:'Подводное освещение',short:'Вечерний отдых и настроение у воды',image:'assets/265-96-imgRequestingSimilarTranslationF1Ed4D882K1-73e08.webp',status:'По комплектации',text:'Пользоваться бассейном вечером и подчеркнуть цвет воды',points:['Количество и расположение светильников','Цвет, режимы и удобное управление','Кабельные трассы прорабатываем до монтажа']},
    {id:'current',name:'Противоток',short:'Тренировки даже в компактной чаше',image:'assets/quiz-equipment-current.webp',status:'Добавляется отдельно',text:'Плавать на месте против искусственного течения',points:['Альтернатива длинной плавательной дорожке','Мощность под размер чаши и вашу нагрузку','Согласуем оборудование и монтаж отдельной позицией']},
    {id:'cover',name:'Покрытие поверхности',short:'Меньше испарения и потерь тепла',image:'assets/equipment-cover.webp',status:'Добавляется отдельно',text:'Подбираем систему под геометрию чаши и удобство открывания и закрывания воды',points:['Теплоизолирующая плёнка помогает сохранять тепло','Совместимость: модель чаши и спецификация конкретной системы','Место для хранения покрытия или механизма и обслуживания']},
    {id:'pavilion',name:'Телескопический павильон',short:'Купание с весны до поздней осени',image:'assets/quiz-choice-covered.webp',status:'Добавляется отдельно',text:'Защитить воду от части осадков, листьев и загрязнений и продлить сезон',points:['Секции сдвигаются в тёплую погоду','Закрывают бассейн при похолодании и осадках','Не заменяет утеплённое зимнее помещение']}
  ];
  let color=colors.find(c=>c.id===1)||colors[0],group=stones[0],stone=group.items[0],chosen=new Set();
  function colorButton(c){const b=document.createElement('button');b.type='button';b.className='finish-swatch';b.dataset.color=c.id;b.setAttribute('aria-label','Покрытие '+c.name);b.innerHTML=`<span class="finish-swatch-image"><img src="${swatchImage(c)}" alt="" loading="lazy"></span><span>${c.name}</span>`;b.addEventListener('click',()=>{color=c;renderColor();});return b;}
  colors.filter(c=>c.popular).forEach(c=>$('finish-palette').append(colorButton(c)));
  colors.forEach(c=>$('finish-extra-palette').append(colorButton(c)));
  document.querySelector('#pool-finishes .appearance-counts strong').textContent=colors.length;
  document.querySelector('#pool-finishes .finish-more summary').textContent='Все '+colors.length+' покрытий';
  function renderColor(){
    document.querySelectorAll('.finish-swatch').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.color)===color.id?'true':'false'));
    $('finish-selected-name').textContent=color.name;
    $('finish-sample').src=swatchImage(color);$('finish-sample').alt='Покрытие без воды — '+color.name;
    $('finish-water-sample').src=color.water;$('finish-water-sample').alt='Покрытие под водой — '+color.name;
    $('finish-example').hidden=!color.pool;
    $('appearance-no-photo').hidden=!!color.pool;
    if(color.pool){$('finish-example-photo').src=color.pool;$('finish-example-photo').alt='Пример покрытия '+color.name+' на фотографии производителя';$('finish-example-name').textContent=color.name;}
    renderAppearance();
  }
  function renderStones(){
    $('border-groups').replaceChildren();
    stones.forEach(g=>{const b=document.createElement('button');b.type='button';b.textContent=g.name;b.setAttribute('aria-pressed',g===group?'true':'false');b.addEventListener('click',()=>{group=g;stone=g.items[0];renderStones();});$('border-groups').append(b);});
    $('border-description').textContent=group.description;$('border-material-name').textContent=group.name;$('border-material-subtitle').textContent=group.subtitle;
    $('border-samples').replaceChildren();
    group.items.forEach(s=>{const b=document.createElement('button');b.type='button';b.className='border-swatch';b.innerHTML=`<img src="${stoneImage(s)}" alt="" loading="lazy"><span>${s.name}</span>`;b.setAttribute('aria-label','Камень '+s.name);b.setAttribute('aria-pressed',s===stone?'true':'false');b.addEventListener('click',()=>{stone=s;renderStones();});$('border-samples').append(b);});
    $('border-photo').src=stoneImage(stone);$('border-photo').alt='Реальный образец бордюрного камня '+stone.name;
    $('border-selected-name').textContent=stone.name;$('border-group-count').textContent=group.items.length+' вариантов в коллекции';
    renderAppearance();
  }
  function renderAppearance(){
    $('appearance-water-texture').setAttribute('href',color.water);
    $('appearance-water-texture').setAttribute('y','0');
    $('appearance-water-texture').setAttribute('height','570');
    $('appearance-stone-texture').setAttribute('href',stoneImage(stone));
    $('appearance-color-name').textContent=color.name;$('appearance-stone-name').textContent=stone.name;
    $('appearance-capture-choice').textContent=`${color.name} + ${stone.name}`;
    $('appearance-scene-title').textContent=`${color.name} + ${stone.name}`;
    $('appearance-scene-description').textContent=`Пример сочетания покрытия ${color.name} и бордюрного камня ${stone.name}. Схема не показывает геометрию конкретной модели`;
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches)$('appearance-combination').animate([{opacity:.6},{opacity:1}],{duration:280,easing:'ease-out'});
  }
  function renderSystems(){
    const rail=$('equipment-cards');
    if(!rail.children.length)systems.forEach(s=>{
      const card=document.createElement('article');card.className='equipment-panel equipment-card';card.setAttribute('aria-labelledby','equipment-name-'+s.id);
      card.innerHTML=`<div class="equipment-image"><img src="${s.image}" alt="${s.name}" width="700" height="466" loading="lazy" decoding="async"><span>${s.status}</span></div><div class="equipment-detail"><h3 id="equipment-name-${s.id}">${s.name}</h3><p>${s.text}</p><ul>${s.points.map(t=>`<li>${t}</li>`).join('')}</ul><button class="equipment-add" id="equipment-add-${s.id}" type="button" aria-pressed="false">+ Добавить в пожелания</button></div>`;
      card.querySelector('button').addEventListener('click',()=>{chosen.has(s.id)?chosen.delete(s.id):chosen.add(s.id);renderSystems();});rail.append(card);
    });
    systems.forEach(s=>{const b=$('equipment-add-'+s.id),selected=chosen.has(s.id);b.setAttribute('aria-pressed',String(selected));b.textContent=selected?'✓ Добавлено в пожелания':'+ Добавить в пожелания';b.closest('article').classList.toggle('is-selected',selected);});
    $('equipment-chosen').replaceChildren(...[...chosen].map(id=>{const s=systems.find(x=>x.id===id),b=document.createElement('button');b.type='button';b.textContent=s.name+' ×';b.setAttribute('aria-label','Убрать '+s.name+' из пожеланий');b.addEventListener('click',()=>{chosen.delete(id);renderSystems();});return b;}));$('equipment-empty').hidden=!!chosen.size;
  }
  const dialog=$('materials-dialog');let opener=null;
  function openRequest(mode, button) {
    opener = button;
    dialog.dataset.context = mode === 'equipment' ? 'equipment' : 'materials';
    $('materials-form').hidden = false;
    $('materials-complete').hidden = true;
    $('materials-error').textContent = '';
    $('materials-request-mode').value = mode;
    syncRequestMode();
    dialog.showModal();
  }
  function syncRequestMode() {
    const mode = $('materials-request-mode').value;
    const equipmentOnly = dialog.dataset.context === 'equipment';
    const options = [...chosen].map(id => systems.find(system => system.id === id).name);
    $('materials-dialog-title').textContent = equipmentOnly ? 'Обсудим вашу комплектацию' :
      mode === 'shuttle' ? 'Образцы приедут к вам' :
      mode === 'phone' ? 'Обсудим выбранное сочетание' : 'Сравните материалы вживую';
    $('materials-summary').textContent = equipmentOnly
      ? (options.length ? 'Опции: ' + options.join(', ') : 'Подберём оснащение под ваши задачи')
      : `Покрытие: ${color.name} · Камень: ${stone.name}` + (options.length ? ' · Опции: ' + options.join(', ') : '');
    const form = $('materials-form');
    form.dataset.selectedOptions = options.join(', ');
    form.dataset.coating = equipmentOnly ? '' : color.name;
    form.dataset.borderStone = equipmentOnly ? '' : group.name + ' — ' + stone.name;
    const description = $('materials-form').querySelector('p');
    description.hidden = equipmentOnly;
    description.textContent = equipmentOnly ? '' : 'Согласуем формат встречи и подготовим выбранные образцы.';
    $('materials-location-wrap').hidden = mode !== 'shuttle';
    $('materials-location').required = mode === 'shuttle';
  }
  $('materials-request-mode').addEventListener('change',syncRequestMode);
  document.querySelectorAll('[data-materials-request]').forEach(b=>b.addEventListener('click',()=>openRequest(b.dataset.materialsRequest,b)));
  dialog.addEventListener('close',()=>opener?.focus());
  $('materials-form').addEventListener('franmer:lead-success', () => {
    $('materials-form').hidden = true;
    $('materials-complete').hidden = false;
    $('materials-dialog-title').textContent = 'Заявка отправлена';
    $('materials-download').focus();
  });
  $('materials-download').addEventListener('click',()=>{const mode=$('materials-request-mode').value;const lines=['МАТЕРИАЛЫ И КОМПЛЕКТАЦИЯ FRANMER','',`Покрытие: ${color.name}`,`Бордюрный камень: ${group.name} — ${stone.name}`,'',...systems.filter(s=>chosen.has(s.id)).flatMap(s=>[s.name,s.text,s.status,...s.points,'']),`Формат: ${mode==='shuttle'?'Выезд FRANMER SHUTTLE':mode==='equipment'?'Обсуждение комплектации':mode==='phone'?'Обсуждение сочетания по телефону':'Встреча в шоуруме'}`,'','Доступность покрытия зависит от серии и модели. Стоимость, сроки поставки и уход согласуются отдельно. Камень и оборудование добавляются по проекту. Каждая опция в смете: что устанавливаем, какую задачу решает, сколько стоит и входит ли монтаж.','','Цвет на экране может отличаться от реального. Вид воды зависит от глубины, освещения и окружения.','Схема пустой чаши — иллюстрация цвета, не точная модель изделия.','Павильон продлевает сезон с весны до поздней осени и не заменяет утеплённое зимнее помещение.','','https://franmer.ru/color','https://new.franmerpools.ru/decor-colors/','','Контактные данные в файл не включены.'];const blob=new Blob(['\uFEFF'+lines.join('\n')],{type:'text/plain;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='FRANMER_материалы_и_опции.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});
  renderColor();renderStones();renderSystems();
  const rail=$('equipment-cards'),previous=$('equipment-scroll-prev'),next=$('equipment-scroll-next');
  function syncRail(){previous.disabled=rail.scrollLeft<=2;next.disabled=rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-2;}
  function scrollRail(direction){const card=rail.querySelector('article');rail.scrollBy({left:direction*(card.offsetWidth+parseFloat(getComputedStyle(rail).gap)),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}
  previous.addEventListener('click',()=>scrollRail(-1));next.addEventListener('click',()=>scrollRail(1));
  rail.addEventListener('scroll',syncRail,{passive:true});window.addEventListener('resize',syncRail);syncRail();
})();
