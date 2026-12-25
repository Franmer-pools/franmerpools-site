(() => {
  const root = document.querySelector('#pool-quiz');
  const $ = id => document.getElementById(id);
  const choicePhotos = {
    purpose: {family:'family',sport:'sport',both:'both',spa:'spa',unknown:'unknown'},
    placement: {outdoor:'outdoor',covered:'covered',indoor:'indoor',unknown:'unknown'}
  };
  const figmaPurposePhotos = {
    family:'assets/quiz-purpose-family-20261225.webp',
    sport:'assets/quiz-purpose-sport-20261225.webp',
    spa:'assets/quiz-purpose-spa-20261225.webp',
    unknown:'assets/quiz-purpose-unknown-20261225.webp'
  };
  const lengthPhotos={small:'assets/quiz-model-67.webp',medium:window.FranmerModelMedia?.[68]?.image||'assets/quiz-model-68.webp',large:'assets/quiz-model-52.webp',unknown:'assets/quiz-choice-unknown.webp',round:'assets/model-photo49-furako.webp',long:window.FranmerModelMedia?.[32]?.image||'assets/model-real-20261126-jovik-960.webp'};
  const equipmentPhotos = {
    heat:'assets/quiz-equipment-heat.webp',light:'assets/quiz-equipment-light.webp',
    current:'assets/quiz-equipment-current.webp',massage:'assets/quiz-equipment-massage.webp',
    robot:'assets/quiz-equipment-robot.webp',cover:'assets/quiz-choice-covered.webp',
    base:'assets/quiz-equipment-base.webp',help:'assets/quiz-choice-unknown.webp'
  };
  const fresh = () => ({step:0,purpose:null,placement:null,length:null,equipment:[],equipmentAnswered:false,finished:false});
  const purposeOptions = [
    ['family','Отдых всей семьёй','Игры, отдых и время вместе','☀'],
    ['sport','Спортивное плавание','Регулярные тренировки и поддержание формы','↔'],
    ['spa','Купель рядом с баней','Отдельная зона для банного отдыха','◉'],
    ['unknown','Пока выбираю','Помогите определиться с решением','?']
  ];
  const placementOptions = [
    ['outdoor','На открытом участке','Бассейн рядом с домом','☀'],
    ['covered','Под павильоном или навесом','Защищённая зона у воды','⌂'],
    ['indoor','В помещении','В доме или отдельной пристройке','▤'],
    ['unknown','Нужна помощь с выбором','Сравним варианты размещения','?']
  ];
  const lengthOptions = [['small','До 6 метров','Компактный бассейн у дома','S'],['medium','6–8 метров','Для отдыха и плавания','M'],['large','Более 8 метров','Больше пространства в воде','L'],['unknown','Подберите под мой участок','Размер пока не определён','?']];
  const spaOptions = [['round','Круглая купель','Для отдельной зоны отдыха','○'],['long','Вытянутая купель','Для размещения вдоль стены','▯'],['unknown','Помогите выбрать','Сравним формы и габариты','?']];
  const equipmentOptions = [['heat','Подогрев','Комфортная температура воды','°'],['light','Подсветка','Для вечернего отдыха','✦'],['current','Противоток','Плавание на месте','↔'],['massage','Гидромассаж','Отдых и расслабление','≈'],['robot','Робот для уборки','Помощь с уходом за чашей','▣'],['cover','Покрытие или павильон','Защита бассейна','⌂'],['base','Только базовый комплект','Фильтрация и подготовка воды','✓'],['help','Помогите подобрать','Посоветуйте нужные опции','?']];
  let state = fresh();
  try { sessionStorage.removeItem('franmer-quiz-v1'); } catch (_) {}
  let route='consult';
  let deliveryPreference='';
  let loadingTimer=null;
  let advanceTimer=null;
  const label = (options,value) => options.find(o=>o[0]===value)?.[1];
  const equipmentList = () => state.purpose==='spa' ? equipmentOptions.filter(o=>!['current','robot','cover'].includes(o[0])) : equipmentOptions;
  const lengthList = () => state.purpose==='spa' ? spaOptions : lengthOptions;
  const completeCount = () => [state.purpose,state.placement,state.length,state.equipmentAnswered].filter(Boolean).length;
  const discount = () => [0,1,2,3,5][completeCount()];
  function track(event,details={}) { root.dispatchEvent(new CustomEvent('franmer:quiz',{bubbles:true,detail:{event,...details}})); }
  function modelsForState() {
    let ids;
    if (state.purpose==='spa') ids=state.length==='round'?[41]:state.length==='long'?[32]:[32,41];
    else if (state.length==='small') ids=[67,75];
    else if (state.length==='large' || (state.length==='unknown' && state.purpose==='sport')) ids=[52,62];
    else ids=state.purpose==='sport'?[57,68]:[68,57];
    return ids.map(id=>QUIZ_MODELS.find(m=>m.id===id)).filter(Boolean);
  }
  function summaryRows() {
    return [['Сценарий',label(purposeOptions,state.purpose)||'Выберем вместе'],['Размещение',label(placementOptions,state.placement)||'Следующий шаг'],['Размер',label(lengthList(),state.length)||'Подберём под участок'],['Оснащение',state.equipment.map(x=>label(equipmentOptions,x)).filter(Boolean).join(', ')||'Под ваши задачи']];
  }
  function renderLive() {
    const count=completeCount();
    root.style.setProperty('--quiz-progress', `${state.finished ? 100 : state.step*25}%`);
    $('quiz-discount').replaceChildren(document.createTextNode(String(discount())));
    const percent=document.createElement('span');percent.textContent='%';$('quiz-discount').append(percent);
    $('quiz-percent').textContent=count*25+'%';
    $('quiz-mobile-discount').textContent=`Скидка ${discount()}% · `;
    root.querySelectorAll('.quiz-track i,.quiz-bonus-track i').forEach((el,i)=>el.classList.toggle('done',(i%4)<count));
    $('quiz-bonus-caption').innerHTML=count===4?'Ваш бонус собран<br>на оборудование':'Соберите до 5%<br>за четыре ответа';
    $('quiz-bonus-next').textContent=['Первый ответ откроет скидку 1%','Размещение откроет скидку 2%','Выбор размера откроет скидку 3%','Завершите подбор — получите скидку 5%','Скидка 5% при заказе бассейна под ключ'][count];
    root.querySelector('.quiz-bonus').classList.toggle('unlocked',count===4);
    renderProjectBoard();
    const context = summaryRows().map(([name, value]) => `${name}: ${value}`).join(' | ');
    const models = modelsForState().map(model => `${model.name} (${model.length} × ${model.width} м)`).join(', ');
    for (const id of ['quiz-consult-form']) {
      $(id).dataset.leadContext = `${context} | Скидка на оборудование: ${discount()}%`;
      $(id).dataset.selectedModels = models;
      $(id).dataset.selectedOptions = equipmentList().filter(option => state.equipment.includes(option[0])).map(option => option[1]).join(', ');

    }
  }
  function renderProjectBoard() {
    const tiles=[];
    function tile(kind,src,title,note) {
      const item=document.createElement('div');item.className=`quiz-board-tile quiz-board-${kind}`;
      const img=document.createElement('img');img.src=src;img.alt=title;img.width=600;img.height=400;img.decoding='async';
      const caption=document.createElement('div');caption.className='quiz-board-caption';
      const strong=document.createElement('strong');strong.textContent=title;caption.append(strong);
      if(note){const small=document.createElement('small');small.textContent=note;caption.append(small);}
      item.append(img,caption);tiles.push(item);
    }
    if(state.purpose)tile('scenario',`assets/quiz-choice-${choicePhotos.purpose[state.purpose]}.webp`,label(purposeOptions,state.purpose),'Ваш сценарий');
    else tile('empty','assets/141-3-img-36225.webp','От идеи — к своему бассейну','Собираем проект по вашим ответам');
    if(state.placement)tile('placement',`assets/quiz-choice-${choicePhotos.placement[state.placement]}.webp`,label(placementOptions,state.placement),'Размещение');
    if(state.length){const model=modelsForState()[0];if(model)tile('model',model.image,`${model.name} · ${model.length} × ${model.width} м`,state.length==='unknown'?'Пример чаши для обсуждения':label(lengthList(),state.length)+' · пример чаши');}
    $('quiz-project-board').dataset.stage=state.length?'model':state.placement?'placement':state.purpose?'scenario':'empty';
    $('quiz-board-tiles').replaceChildren(...tiles);
    $('quiz-board-equipment').hidden=!state.equipment.length;
    $('quiz-board-equipment').replaceChildren(...equipmentList().filter(option=>state.equipment.includes(option[0])).map(option=>{
      const value=option[0];const card=document.createElement('div');card.className='quiz-equipment-card';card.dataset.equipment=value;
      const img=document.createElement('img');img.src=equipmentPhotos[value];img.alt='';img.width=400;img.height=267;img.decoding='async';
      const name=document.createElement('strong');name.textContent=option[1];card.append(img,name);return card;
    }));
  }
  function tip() {
    if(state.step===0) return {family:'Учитываем удобный вход, размеры чаши и свободное пространство для семейного отдыха',sport:'Сравним длину чаши и возможность установки противотока для тренировок',both:'Подберём варианты, в которых можно сочетать отдых и плавание',spa:'Покажем купели для банной зоны и подходящие варианты оснащения',unknown:'Покажем варианты и объясним, чем они отличаются'}[state.purpose]||'Выберите свой сценарий — подскажем, на что обратить внимание';
    if(state.step===1) return {outdoor:'Проверим подъезд техники, коммуникации и место для оборудования',covered:'Габариты чаши и павильона нужно согласовать вместе',indoor:'Для помещения дополнительно уточним вентиляцию, доступ для доставки и техническую зону',unknown:'Обсудим размещение и условия установки на инженерном выезде'}[state.placement]||'Условия размещения влияют на доставку, установку и оборудование';
    if(state.step===2) return state.length?state.purpose==='spa'?'В карточке проекта появилась купель выбранной формы. Габариты проверим по месту установки':'В карточке проекта появился пример чаши вашего размера. В результате покажем варианты для сравнения':state.purpose==='spa'?'Выберите форму — точные габариты согласуем по месту установки':'Выберите примерный размер — точные габариты согласуем после обследования';
    return state.equipment.includes('help')?'Подберём оснащение с учётом сценария, воды и условий установки':state.equipment.includes('base')?'В основе остаются фильтрация и подготовка воды. Дополнительные опции можно добавить позже':'Выбирайте несколько опций. Каждую включим в расчёт отдельной позицией';
  }
  function updateSelection(key,value,checked) {
    if(key==='equipment') {
      if(['base','help'].includes(value)) state.equipment=checked?[value]:[];
      else {state.equipment=state.equipment.filter(x=>!['base','help',value].includes(x));if(checked)state.equipment.push(value);}
      state.equipmentAnswered=state.equipment.length>0;
      root.querySelectorAll('input[name="equipment"]').forEach(i=>i.checked=state.equipment.includes(i.value));
    } else {
      if(key==='purpose' && (state.purpose==='spa')!==(value==='spa')) {state.length=null;state.equipment=[];state.equipmentAnswered=false;}
      state[key]=value;
    }
    state.finished=false;renderLive();$('quiz-tip').textContent=tip();$('quiz-error').textContent='';track('answer',{question:key,value});
  }
  function showPanel(id) {
    ['pool-quiz-form', 'quiz-loading', 'quiz-result', 'quiz-complete'].forEach(panel => {
      $(panel).hidden = panel !== id;
    });
    const resultVisible = id === 'quiz-result' || id === 'quiz-complete';
    root.classList.toggle('quiz-is-result', resultVisible);
    $('quiz-project-board').hidden = false;
    $('quiz-carousel').hidden = id !== 'quiz-result';
    $('quiz-recommendations').append($('quiz-carousel'));
  }
  function showQuizTop() {
    if (innerWidth >= 1200) return;
    const dialog = root.closest('dialog[open]');
    if (dialog) dialog.scrollTo({top: 0, behavior: 'instant'});
    else {
      const top = root.querySelector('.quiz-workspace').getBoundingClientRect().top + window.scrollY;
      window.scrollTo({top: Math.max(0, top - 20), behavior: 'instant'});
    }
  }
  function showQuestion(focus=false) {
    clearTimeout(advanceTimer);
    advanceTimer = null;
    showPanel('pool-quiz-form');
    const steps=[['purpose','Ваш сценарий','Как вы хотите пользоваться бассейном?','Начнём с того, что важно именно вам',purposeOptions],['placement','Размещение',state.purpose==='spa'?'Где планируете установить купель?':'Где планируете установить бассейн?','Учитываем условия будущей установки',placementOptions],['length',state.purpose==='spa'?'Форма':'Размер',state.purpose==='spa'?'Какая форма купели вам ближе?':'Какой размер бассейна рассматриваете?',state.purpose==='spa'?'Покажем подходящие формы и габариты':'Можно выбрать приблизительно — мы поможем уточнить',lengthList()],['equipment','Оснащение',state.purpose==='spa'?'Что важно добавить к купели?':'Что важно добавить к бассейну?','Можно выбрать несколько опций или попросить помощь',equipmentList()]];
    const [key,name,question,note,options]=steps[state.step];
    $('quiz-step-label').textContent=`Шаг ${state.step+1} из 4 · ${name}`;$('quiz-question').textContent=question;$('quiz-question-note').textContent=note;
    $('quiz-options').dataset.question=key;
    $('quiz-options').replaceChildren(...options.map(([value,title,description,icon])=>{
      const choice=document.createElement('label');choice.className='quiz-choice';
      const input=document.createElement('input');input.type=key==='equipment'?'checkbox':'radio';input.name=key;input.value=value;input.checked=key==='equipment'?state.equipment.includes(value):state[key]===value;
      const symbol=document.createElement('span');symbol.className='quiz-choice-symbol';symbol.textContent=icon;symbol.setAttribute('aria-hidden','true');
      const text=document.createElement('span');text.className='quiz-choice-text';const strong=document.createElement('strong'),small=document.createElement('small');strong.textContent=title;small.textContent=description;text.append(strong,small);
      const photo=key==='purpose' ? figmaPurposePhotos[value] : key==='equipment' ? equipmentPhotos[value] : key==='length' ? lengthPhotos[value] : choicePhotos[key]?.[value] ? `assets/quiz-choice-${choicePhotos[key][value]}.webp` : null;
      if(photo) {
        choice.classList.add('quiz-choice-visual');
        const media=document.createElement('span');media.className='quiz-choice-media';media.setAttribute('aria-hidden','true');
        const img=document.createElement('img');img.src=photo;img.alt='';img.width=600;img.height=400;img.decoding='async';media.append(img);
        choice.append(input,media,text);
      } else choice.append(input,symbol,text);
      input.addEventListener(key === 'equipment' ? 'change' : 'click', () => {
        updateSelection(key,value,input.checked);
        $('quiz-error').textContent = '';
        if (key !== 'equipment') {
          clearTimeout(advanceTimer);
          const answeredStep = state.step;
          advanceTimer = setTimeout(() => {
            advanceTimer = null;
            if (state.step !== answeredStep) return;
            state.step++;
            showQuestion(true);
          }, 240);
        }
      });
      return choice;
    }));
    $('quiz-back').hidden=state.step===0;$('quiz-next').innerHTML=state.step===3?'Показать мой подбор <span aria-hidden="true">↗</span>':'Далее <span aria-hidden="true">↗</span>';
    $('quiz-error').textContent='';$('quiz-tip').textContent=tip();renderLive();
    if (focus && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      for (const node of [$('quiz-question'), $('quiz-question-note')]) node.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}],{duration:240,easing:'ease-out'});
    }
    if (focus) {
      $('quiz-question').tabIndex = -1;
      $('quiz-question').focus({preventScroll:true});
      showQuizTop();
    }
  }
  function showResult(focus=false) {
    state.finished=true;showPanel('quiz-result');$('quiz-step-label').textContent='4 шага завершены · Ваш подбор';renderLive();$('quiz-result-discount').textContent=discount()+'%';
    renderRecommendedModels();
    if(focus)$('quiz-result-title').focus({preventScroll:true});track('result');
    if (focus && innerWidth < 1200) requestAnimationFrame(showQuizTop);
  }
  function renderRecommendedModels() {
    $('quiz-models').replaceChildren(...modelsForState().map(model => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'quiz-recommended-model';
      card.setAttribute('aria-label', `Подробнее о модели ${model.name}`);
      const image = document.createElement('img');
      image.src = model.image;
      if (model.srcset) { image.srcset=model.srcset; image.sizes='(min-width:760px) 300px, 45vw'; }
      if (model.gallery) { image.dataset.realPhoto='true'; image.style.objectFit=model.gallery[0]?.fit||'cover'; }
      image.alt = `${model.visualization ? "Визуализация бассейна" : "Бассейн"} ${model.name}`;
      image.width = 400;
      image.height = 240;
      const copy = document.createElement('span');
      const name = document.createElement('strong');
      name.textContent = model.name;
      const dimensions = document.createElement('small');
      dimensions.textContent = `${model.length} × ${model.width} м`;
      const more = document.createElement('span');
      more.className = 'quiz-model-more';
      more.textContent = 'Подробнее о модели ↗';
      copy.append(name, dimensions, more);
      card.append(image, copy);
      card.addEventListener('click', () => {
        window.FranmerOpenModel({
          ...model,
          size: `${model.length} × ${model.width} м`,
          tag: 'Под ваш проект',
          note: 'Модель подобрана по вашим ответам. Условия установки уточним для вашего участка.'
        }, card);
      });
      return card;
    }));
  }
  function startResultLoading() {
    if(loadingTimer!==null)return;
    showPanel('quiz-loading');$('quiz-step-label').textContent='4 шага завершены · Готовим подбор';
    const phases=[['Анализируем ваши ответы','Учитываем сценарий, размещение и размер'],['Подбираем чаши из каталога','Сравниваем модели под ваши пожелания'],['Добавляем оснащение','Собираем выбранные опции в ваш проект'],['Формируем ваш подбор','Подготавливаем варианты для сравнения']];
    const start=performance.now(),duration=3300;let previousPhase=-1;
    function tick() {
      const elapsed=performance.now()-start,percent=Math.min(100,Math.floor(elapsed/duration*100)),phase=Math.min(3,Math.floor(elapsed/duration*4));
      $('quiz-loading-percent').innerHTML=percent+'<span>%</span>';
      $('quiz-loading-progress').setAttribute('aria-valuenow',String(percent));
      $('quiz-loading-progress').style.setProperty('--progress',percent+'%');
      $('quiz-loading-fill').style.transform=`scaleX(${percent/100})`;
      if(phase!==previousPhase){previousPhase=phase;$('quiz-loading-title').textContent=phases[phase][0];$('quiz-loading-phase').textContent=phases[phase][1];if(!matchMedia('(prefers-reduced-motion: reduce)').matches)$('quiz-loading-title').animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}],{duration:280,easing:'ease-out'});}
      if(elapsed>=duration){clearInterval(loadingTimer);loadingTimer=setTimeout(()=>{loadingTimer=null;showResult(true);},200);}
    }
    tick();loadingTimer=setInterval(tick,40);
    showQuizTop();
    $('quiz-loading-title').focus({preventScroll:true});track('loading');
  }
  $('pool-quiz-form').addEventListener('submit',e=>{
    e.preventDefault();const keys=['purpose','placement','length','equipmentAnswered'];
    if(!state[keys[state.step]]) {$('quiz-error').textContent=state.step===3?'Выберите опции, базовый комплект или помощь с подбором':'Выберите подходящий вариант';$('quiz-options').querySelector('input').focus({preventScroll:true});return;}
    if(state.step<3){state.step++;showQuestion(true);}else{startResultLoading();}
  });
  $('quiz-back').addEventListener('click',()=>{state.step--;showQuestion(true);});
  $('quiz-edit').addEventListener('click',()=>{state.step=0;state.finished=false;$('quiz-consult-form').dispatchEvent(new CustomEvent('franmer:lead-reset',{bubbles:true}));showQuestion(true);});
  function setCalculationMode() {
    const mode = $('quiz-consult-form').elements.calculation_mode.value;
    const silent = mode === 'Без звонка';
    route = silent ? 'silent' : 'consult';
    $('quiz-capture-description').textContent = silent
      ? 'Отправим расчёт сообщением на указанный номер — без звонка'
      : 'Свяжемся с вами, уточним условия участка и подготовим смету со сроками и скидкой';
    $('quiz-capture-submit').innerHTML = `${silent ? 'Получить расчёт без звонка' : 'Получить расчёт с консультацией'} <span aria-hidden="true">↗</span>`;
  }
  root.querySelectorAll('input[name="calculation_mode"]').forEach(input => {
    input.addEventListener('change', setCalculationMode);
  });
  setCalculationMode();
  $('quiz-restart')?.addEventListener('click', () => {
    state = fresh();
    deliveryPreference = '';
    $('quiz-consult-form').reset();
    setCalculationMode();
    $('quiz-consult-error').textContent = '';
    $('quiz-timing').value = '';
    $('quiz-budget-preference').value = '';
    showQuestion(true);
    track('restart');
  });
  $('quiz-complete-back').addEventListener('click', () => showResult(true));
  $('quiz-consult-form').addEventListener('franmer:lead-success', () => {
    deliveryPreference = route === 'silent' ? 'Расчёт сообщением, без звонка' : 'Расчёт с консультацией';
    $('quiz-budget-preference').value = $('quiz-consult-budget').value.trim();
    showPanel('quiz-complete');
    $('quiz-step-label').textContent = 'Заявка отправлена · Ваш подбор';
    $('quiz-complete-description').textContent = `Вы выбрали: ${deliveryPreference}. Сохраните подобранные модели и комплектацию.`;
    $('quiz-complete-title').focus({preventScroll:true});
  });
  $('quiz-download').addEventListener('click',()=>{
    const lines=['ВАШ ПОДБОР FRANMER','',...summaryRows().map(([key,value])=>`${key}: ${value}`),'','МОДЕЛИ',...modelsForState().map(m=>`${m.name} — ${m.length} × ${m.width} м, глубина ${m.depth} м\n${m.url}`),'','СОСТАВ ПРОЕКТА','Чаша; фильтрация и подготовка воды; выбранные опции; доставка, установка, подключение и запуск','Стоимость, земляные работы, техническая зона и благоустройство требуют уточнения по участку','',`БОНУС: скидка ${discount()}% на комплект оборудования при заказе бассейна под ключ`,'Скидка распространяется на комплект оборудования при заказе бассейна под ключ','',`Связь: ${deliveryPreference||'Способ связи не выбран'}`,'','Установка модели подтверждается после обследования участка'];
    if($('quiz-timing').value)lines.push(`Сроки установки: ${$('quiz-timing').value}`);
    if($('quiz-budget-preference').value.trim())lines.push(`Пожелание по бюджету: ${$('quiz-budget-preference').value.trim()}`);
    const url=URL.createObjectURL(new Blob(['\ufeff'+lines.join('\n')],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='Мой_подбор_FRANMER.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);track('download');
  });
  document.querySelectorAll('[data-config]').forEach(button=>button.addEventListener('click',()=>{root.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});track('start');}));
  showQuestion();
})();
