(() => {
  const rail=document.querySelector('#popular-grid');
  const previous=document.querySelector('#popular-scroll-prev'),next=document.querySelector('#popular-scroll-next');
  function syncRail(){previous.disabled=rail.scrollLeft<=2;next.disabled=rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-2;}
  function scrollRail(direction){
    const card=rail.querySelector('.popular-card');
    rail.scrollBy({left:direction*(card.offsetWidth+parseFloat(getComputedStyle(rail).gap)),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
  }
  previous.addEventListener('click',()=>scrollRail(-1));next.addEventListener('click',()=>scrollRail(1));
  rail.addEventListener('scroll',syncRail,{passive:true});window.addEventListener('resize',syncRail);
  const models = [
  {
    "id": 86,
    "name": "Ален",
    "size": "4,66 × 2,66 м",
    "depth": "1,55 м",
    "volume": "15 м³",
    "tag": "Для небольшого участка",
    "description": "Компактная прямоугольная чаша с лестницей и подводными сиденьями — для купания и отдыха рядом с домом",
    "features": [
      "Встроенная лестница",
      "Подводные сиденья"
    ],
    "price": 933538,
    "photo": "assets/model-photo49-alen.webp",
    "bowl": "assets/selection-model-86.webp",
    "photoIsBowl": false,
    "visualization": true,
    "marshall": {
      "name": "Монблан",
      "price": 723037,
      "source": "https://marshallpools.ru/catalog/"
    }
  },
  {
    "id": 56,
    "name": "Хортен",
    "size": "5,2 × 2,9 м",
    "depth": "1,55 м",
    "volume": "17 м³",
    "tag": "Отдых у воды",
    "description": "Прямоугольная чаша с подводными сиденьями и столиком — для неспешного отдыха всей семьёй",
    "features": [
      "Подводные сиденья",
      "Встроенный столик"
    ],
    "price": 1071343,
    "photo": "assets/selection-model-56.webp",
    "bowl": "assets/selection-bowl-56.webp",
    "photoIsBowl": false,
    "marshall": {
      "name": "Памир",
      "price": 853103,
      "source": "https://marshallpools.ru/catalog/"
    }
  },
  {
    "id": 111,
    "name": "Корсика",
    "size": "6,12 × 3 м",
    "depth": "1,68 м",
    "volume": "23,4 м³",
    "tag": "Семейный формат",
    "description": "Прямоугольная чаша с лестницей и подводными сиденьями, в которой удобно сочетать купание и отдых",
    "features": [
      "Встроенная лестница",
      "Подводные сиденья"
    ],
    "price": 1343976,
    "photo": "assets/selection-model-111.webp",
    "bowl": "assets/selection-bowl-111.webp",
    "photoIsBowl": false,
    "marshall": {
      "name": "Эйгер",
      "price": 1096805,
      "source": "https://marshallpools.ru/catalog/"
    }
  },
  {
    "id": 58,
    "name": "Нарвик",
    "size": "6,15 × 3 м",
    "depth": "1,68 м",
    "volume": "22 м³",
    "tag": "Купание всей семьёй",
    "description": "Прямоугольный бассейн с удобной лестницей и подводными сиденьями для семейного отдыха",
    "features": [
      "Встроенная лестница",
      "Подводные сиденья"
    ],
    "price": 1292001,
    "photo": "assets/selection-model-58.webp",
    "bowl": "assets/selection-bowl-58.webp",
    "photoIsBowl": false
  },
  {
    "id": 107,
    "name": "Кан",
    "size": "7,25 × 3 м",
    "depth": "1,5 м",
    "volume": "18 м³",
    "tag": "Для плавания",
    "description": "Удлинённая прямоугольная чаша с лестницей и местами для отдыха — для плавания и спокойного купания",
    "features": [
      "Встроенная лестница",
      "Подводные сиденья"
    ],
    "price": 1528299,
    "photo": "assets/selection-model-107.webp",
    "bowl": "assets/selection-bowl-107.webp",
    "photoIsBowl": false,
    "marshall": {
      "name": "Люберон",
      "price": 1231439,
      "source": "https://marshallpools.ru/catalog/"
    }
  },
  {
    "id": 106,
    "name": "Драммен",
    "size": "7,5 × 3,5 м",
    "depth": "1,32–1,85 м",
    "volume": "39 м³",
    "tag": "Разные сценарии отдыха",
    "description": "Просторный бассейн с переменной глубиной, подводными сиденьями и диванчиком для отдыха",
    "features": [
      "Переменная глубина",
      "Подводный диван и сиденья"
    ],
    "price": 1602389,
    "photo": "assets/selection-model-106.webp",
    "bowl": "assets/selection-bowl-106.webp",
    "photoIsBowl": false,
    "marshall": {
      "name": "Олимп",
      "price": 1317663,
      "source": "https://marshallpools.ru/catalog/"
    }
  },
  {
    "id": 48,
    "name": "Савой",
    "size": "8,4 × 4 м",
    "depth": "1,3–1,8 м",
    "volume": "41 м³",
    "tag": "Свободное плавание",
    "description": "Вместительная прямоугольная чаша с плавным переходом глубины и встроенной лестницей",
    "features": [
      "Переменная глубина",
      "Встроенная лестница"
    ],
    "price": 1902654,
    "photo": "assets/model-photo59-savoy.webp",
    "bowl": "assets/selection-model-48.webp",
    "photoIsBowl": false,
    "visualization": true
  },
  {
    "id": 108,
    "name": "Ксабия",
    "size": "10,9 × 4,04 м",
    "depth": "1,31–1,85 м",
    "volume": "68 м³",
    "tag": "Больше пространства",
    "description": "Большая прямоугольная чаша с переменной глубиной — для плавания, активного отдыха и большой компании",
    "features": [
      "Переменная глубина",
      "Встроенная лестница"
    ],
    "price": 2646655,
    "photo": "assets/selection-model-108.webp",
    "bowl": "assets/selection-bowl-108.webp",
    "photoIsBowl": false
  },
  {
    "id": 101,
    "name": "Дижон",
    "size": "10,09 × 3,7 м",
    "depth": "1,26–1,64 м",
    "volume": "40 м³",
    "tag": "Плавание и отдых",
    "description": "Удлинённая прямоугольная чаша с лестницей и подводным диванчиком — для заплывов и отдыха у воды",
    "features": [
      "Переменная глубина",
      "Подводный диван"
    ],
    "price": 2367290,
    "photo": "assets/selection-model-101.webp",
    "bowl": "assets/selection-bowl-101.webp",
    "photoIsBowl": false,
    "marshall": {
      "name": "Эверест",
      "price": 1747877,
      "source": "https://marshallpools.ru/catalog/"
    }
  }
];
  for (const model of models) {
    const media = window.FranmerModelMedia?.[model.id];
    if (!media?.image) continue;
    const photos = (media.gallery || []).filter(photo => photo.type === 'photo' && photo.image);
    model.photo = media.image;
    model.photoSrcset = media.srcset || '';
    model.photoIsBowl = false;
    model.visualization = false;
    model.gallery = [
      ...(photos.length ? photos : [{image: media.image, src: media.full, srcset: media.srcset, type: 'photo'}]),
      {image: model.bowl, type: 'diagram'}
    ];
  }
  const money=value=>new Intl.NumberFormat('ru-RU').format(value)+' ₽';
  const storageKey = 'franmer-popular-selection-v2';
  let selected = [];
  let brands = {};
  try {
    const saved = JSON.parse(sessionStorage.getItem(storageKey));
    const legacy = JSON.parse(sessionStorage.getItem('franmer-popular-selection-v1'));
    const ids = saved?.selected || legacy || [];
    if (Array.isArray(ids)) {
      selected = [...new Set(ids.filter(id => models.some(model => model.id === id)))].slice(0, 3);
    }
    for (const model of models.filter(model => model.marshall)) {
      const brand = saved?.brands?.[model.id];
      if (brand === 'franmer' || brand === 'marshall') brands[model.id] = brand;
      else if (!saved && selected.includes(model.id)) brands[model.id] = 'franmer';
    }
  } catch (_) {}

  function currentModel(model) {
    const marshall = model.marshall && brands[model.id] !== 'franmer';
    return {
      ...model,
      ...(marshall ? model.marshall : {}),
      brand: marshall ? 'Marshall' : 'FRANMER',
      source: marshall ? model.marshall.source : `https://new.franmerpools.ru/product-${model.id}/`
    };
  }
  const modelLabel = model => `${model.brand} ${model.name}`;
  const modelSummary = model => `${modelLabel(model)} — цена чаши от ${money(model.price)}`;
  const slidesFor = model => model.gallery || [
    {image: model.photo, type: model.photoIsBowl ? 'diagram' : 'photo', visualization: model.visualization},
    {image: model.bowl, type: 'diagram'}
  ];
  function selectPhoto(card, position) {
    const model = currentModel(models.find(item => item.id === Number(card.dataset.model)));
    const slides = slidesFor(model);
    const index = (position + slides.length) % slides.length;
    const slide = slides[index];
    const diagram = slide.type === 'diagram';
    const image = card.querySelector('.popular-image img');
    card.dataset.photoIndex = String(index);
    if (!diagram) card.dataset.photoReturnIndex = String(index);
    if (image.getAttribute('src') !== slide.image) image.src = slide.image;
    if (!diagram && slide.srcset) {
      image.srcset = slide.srcset;
      image.sizes = '(min-width:1200px) 28vw, (min-width:760px) 45vw, 90vw';
    } else {
      image.removeAttribute('srcset');
      image.removeAttribute('sizes');
    }
    image.alt = diagram
      ? `Чаша ${modelLabel(model)}: ${model.photoIsBowl && index ? 'вид сбоку' : 'вид сверху'}`
      : `${slide.visualization ? 'Визуализация бассейна' : 'Готовый бассейн'} ${modelLabel(model)}`;
    const real = !!model.gallery && !diagram;
    image.toggleAttribute('data-real-photo', real);
    image.style.objectFit = slide.fit || (diagram ? 'contain' : 'cover');
    if (real) {
      image.tabIndex = 0;
      image.setAttribute('role', 'button');
      image.setAttribute('aria-label', `${image.alt}. Фото ${index + 1}. Открыть на весь экран`);
    } else {
      image.removeAttribute('tabindex');
      image.removeAttribute('role');
      image.removeAttribute('aria-label');
    }
    card.toggleAttribute('data-real-gallery', !!model.gallery);
    let counter = card.querySelector('.popular-photo-position');
    if (model.gallery && !counter) {
      counter = document.createElement('output');
      counter.className = 'popular-photo-position';
      counter.setAttribute('aria-live', 'polite');
      card.querySelector('.popular-photo-controls').append(counter);
    }
    if (counter) counter.textContent = `${index + 1} / ${slides.length}`;
    const toggle = card.querySelector('.popular-view-bowl');
    toggle.setAttribute('aria-pressed', String(diagram));
    toggle.textContent = model.photoIsBowl ? (index ? 'Вид сверху' : 'Вид сбоку') : (diagram ? 'Вернуться к фото' : 'Посмотреть чашу');
    card.querySelector('.popular-image').classList.toggle('is-diagram', diagram);
  }
  function brandControl(model) {
    if (!model.marshall) return '';
    const franmer = model.brand === 'FRANMER';
    return `<button type="button" class="popular-brand-switch" role="switch"
      aria-checked="${franmer}" aria-label="Бренд ${model.marshall.name} / ${models.find(item => item.id === model.id).name}. Включить FRANMER"
      title="${franmer ? 'Выбран FRANMER. Переключить на Marshall' : 'Выбран Marshall. Переключить на FRANMER'}">
      <span><img src="assets/marshall-logo52.svg" alt="" width="128" height="38"><strong>Стандартное качество</strong><small>Выбран</small></span>
      <span><img src="assets/141-229-imgLogo-b3846.svg" alt="" width="128" height="42"><strong>Премиум-качество</strong><small>Выбран</small></span>
    </button>`;
  }
  const grid=document.querySelector('#popular-grid'),bar=document.querySelector('#popular-selection'),dialog=document.querySelector('#popular-dialog');
  const selectionDialog = document.createElement('dialog');
  selectionDialog.className = 'popular-selection-dialog';
  selectionDialog.setAttribute('aria-label', 'Подбор похожих моделей');
  selectionDialog.innerHTML = '<button type="button" aria-label="Закрыть подбор моделей">×</button>';
  bar.before(selectionDialog);
  selectionDialog.append(bar);
  const selectionToggle = document.createElement('button');
  selectionToggle.type = 'button';
  selectionToggle.className = 'popular-selection-toggle';
  selectionToggle.hidden = true;
  rail.after(selectionToggle);
  selectionToggle.addEventListener('click', () => selectionDialog.showModal());
  selectionDialog.querySelector('button').addEventListener('click', () => selectionDialog.close());
  selectionDialog.addEventListener('close', () => selectionToggle.focus({preventScroll:true}));

  const $=id=>document.getElementById(id);
  let returnFocus=null,delivery='',budget='';
  grid.innerHTML=models.map(model=>{const m=currentModel(model);return `<article class="popular-card" data-model="${m.id}" data-brand="${m.brand}" data-selection-summary="${modelSummary(m)}"><div class="popular-image${m.photoIsBowl?' is-diagram':''}"><img id="popular-visual-${m.id}" src="${m.photo}" alt="${m.photoIsBowl?'Чаша':m.visualization?'Визуализация бассейна':'Готовый бассейн'} ${m.name}" loading="lazy" decoding="async"><div class="popular-photo-controls"><button type="button" data-popular-photo="prev" aria-label="Предыдущее фото бассейна" aria-controls="popular-visual-${m.id}"><span class="model-gallery-arrow" aria-hidden="true">‹</span><span class="model-gallery-mobile-label">Предыдущее фото</span></button><button type="button" data-popular-photo="next" aria-label="Следующее фото бассейна" aria-controls="popular-visual-${m.id}"><span class="model-gallery-arrow" aria-hidden="true">›</span><span class="model-gallery-mobile-label">Следующее фото</span></button></div><button type="button" hidden class="popular-view-bowl" aria-controls="popular-visual-${m.id}" aria-pressed="false">${m.photoIsBowl?'Вид сбоку':'Посмотреть чашу'}</button><span>${m.tag}</span></div><div class="popular-body"><div class="popular-model-heading"><div class="popular-model-title"><h3>${m.name}</h3>${brandControl(m)}</div><strong>${m.size}</strong></div><dl class="popular-specs"><div><dt>Глубина</dt><dd>${m.depth}</dd></div><div><dt>Объём</dt><dd>${m.volume}</dd></div></dl><p class="popular-description">${m.description}</p><ul class="popular-features">${m.features.map(x=>`<li>${x}</li>`).join('')}</ul><div class="popular-price"><span>Цена чаши от</span><strong>${money(m.price)}</strong></div><label class="popular-select"><input type="checkbox" value="${m.id}" aria-label="Добавить ${m.name} к расчёту"><span class="popular-select-box" aria-hidden="true"></span><span class="popular-select-text">Добавить к расчёту</span><span aria-hidden="true">+</span></label></div></article>`;}).join('');
  grid.querySelectorAll('.popular-card').forEach(card => selectPhoto(card, 0));
  grid.addEventListener('click',e=>{
    const brandSwitch = e.target.closest('.popular-brand-switch');
    if (brandSwitch) {
      const card = brandSwitch.closest('.popular-card');
      const model = models.find(item => item.id === Number(card.dataset.model));
      brands[model.id] = currentModel(model).brand === 'Marshall' ? 'franmer' : 'marshall';
      const chosen = currentModel(model);
      card.dataset.brand = chosen.brand;
      card.dataset.selectionSummary = modelSummary(chosen);
      card.querySelector('h3').textContent = chosen.name;
      card.querySelector('.popular-price strong').textContent = money(chosen.price);
      card.querySelector('.popular-select input').setAttribute('aria-label', `Добавить ${chosen.name} к расчёту`);
      brandSwitch.setAttribute('aria-checked', String(chosen.brand === 'FRANMER'));
      brandSwitch.title = `Выбран ${chosen.brand}. Переключить на ${chosen.brand === 'FRANMER' ? 'Marshall' : 'FRANMER'}`;
      selectPhoto(card, Number(card.dataset.photoIndex) || 0);
      update();
      return;
    }
    const photo = e.target.closest('.popular-image > img[data-real-photo]');
    if (photo) {
      const card = photo.closest('.popular-card');
      window.FranmerOpenModelPhoto?.(Number(card.dataset.model), Number(card.dataset.photoIndex) || 0, photo);
      return;
    }
    const arrow = e.target.closest('[data-popular-photo]');
    if (arrow) {
      const card = arrow.closest('.popular-card');
      selectPhoto(card, (Number(card.dataset.photoIndex) || 0) + (arrow.dataset.popularPhoto === 'next' ? 1 : -1));
      return;
    }
    const toggle=e.target.closest('.popular-view-bowl'),info=e.target.closest('.popular-inclusions');
    if (toggle) {
      const card = toggle.closest('.popular-card');
      const model = currentModel(models.find(item => item.id === Number(card.dataset.model)));
      const slides = slidesFor(model);
      const index = Number(card.dataset.photoIndex) || 0;
      const diagramIndex = slides.findIndex(slide => slide.type === 'diagram');
      selectPhoto(card, model.photoIsBowl ? (index ? 0 : 1) : slides[index].type === 'diagram' ? Number(card.dataset.photoReturnIndex) || 0 : diagramIndex);
    }
    if(info){const m=currentModel(models.find(x=>x.id===Number(info.closest('.popular-card').dataset.model)));$('popular-inclusions-model').textContent=`${m.name} под ключ — ${money(m.price+1000000)}`;$('popular-inclusions-dialog').showModal();returnFocus=info;}
  });
  grid.addEventListener('keydown', event => {
    const photo = event.target.closest('.popular-image > img[data-real-photo]');
    if (!photo || !['Enter', ' '].includes(event.key)) return;
    event.preventDefault();
    const card = photo.closest('.popular-card');
    window.FranmerOpenModelPhoto?.(Number(card.dataset.model), Number(card.dataset.photoIndex) || 0, photo);
  });
  $('popular-inclusions-dialog').addEventListener('close',()=>returnFocus?.focus());
  function update(){
    grid.querySelectorAll('input').forEach(input=>{const active=selected.includes(Number(input.value));input.checked=active;input.disabled=!active&&selected.length>=3;const card=input.closest('.popular-card');card.classList.toggle('is-selected',active);card.querySelector('.popular-select-text').textContent=active?'Добавлен в расчёт':'Добавить к расчёту';});
    $('popular-selection-count').textContent=`Выбрано ${selected.length} из 3`;
    $('popular-selected').replaceChildren();
    for (const id of selected) {
      const model = currentModel(models.find(item => item.id === id));
      const button = document.createElement('button');
      button.type = 'button';
      button.setAttribute('aria-label', `Убрать ${modelLabel(model)} из расчёта`);
      const image = document.createElement('img');
      image.src = model.photo;
      if (model.photoSrcset) {
        image.srcset = model.photoSrcset;
        image.sizes = '160px';
      }
      image.alt = modelLabel(model);
      image.loading = 'lazy';
      button.append(image);
      button.addEventListener('click', () => { selected = selected.filter(item => item !== id); update(); });
      $('popular-selected').append(button);
    }
    for (const id of ['popular-capture-form', 'popular-consult-form', 'popular-silent-form']) {
      const form = $(id);
      form.dispatchEvent(new CustomEvent('franmer:lead-reset', { bubbles: true }));
      form.dataset.selectedModels = selected.map(id => modelSummary(currentModel(models.find(model => model.id === id)))).join('; ');
    }
    $('popular-selection-hint').textContent = selected.length ? 'Найдём похожие варианты по форме и размеру' : 'Выберите до трёх понравившихся моделей выше';
    $('popular-calculate').disabled=!selected.length;
    bar.classList.toggle('has-selection',!!selected.length);
    selectionToggle.hidden = !selected.length;
    selectionToggle.textContent = `Выбрано ${selected.length} из 3 — открыть расчёт`;
    if (!selected.length && selectionDialog.open) selectionDialog.close();
    try{sessionStorage.setItem(storageKey,JSON.stringify({selected,brands}));}catch(_){}
  }
  grid.addEventListener('change',e=>{if(!e.target.matches('.popular-select input'))return;const id=Number(e.target.value);if(e.target.checked&&selected.length<3)selected.push(id);else selected=selected.filter(x=>x!==id);update();if(e.target.checked)selectionDialog.showModal();});
  $('popular-capture-form').addEventListener('franmer:lead-success', () => {
    returnFocus = $('popular-calculate');
    delivery = document.querySelector('input[name="popular-capture-channel"]:checked').value;
    budget = $('popular-capture-budget').value.trim();
    $('popular-leads').hidden = true;
    $('popular-complete').hidden = false;
    $('popular-dialog-title').textContent = 'Заявка на подбор отправлена';
    $('popular-dialog-models').textContent = selected.map(id => modelLabel(currentModel(models.find(model => model.id === id)))).join(' / ');
    $('popular-complete-description').textContent = 'Подберём похожие чаши по форме, габаритам и условиям участка. Вы можете сохранить выбранные модели.';
    selectionDialog.close();
    dialog.showModal();
    $('popular-download').focus();
  });
  dialog.addEventListener('close',()=>returnFocus?.focus());
  const phoneValid=v=>{const d=v.replace(/\D/g,'');return (d.length===11&&/^[78]/.test(d))||(d.length===10&&d[0]==='9');};
  function setChannel(){const ch=document.querySelector('input[name="popular-channel"]:checked').value;const input=$('popular-silent-contact');input.type=ch==='email'?'email':'text';input.placeholder=ch==='email'?'name@example.ru':ch==='max'?'+7 (___) ___-__-__':'+7… или @username';$('popular-silent-label').textContent=ch==='email'?'Ваша почта':ch==='max'?'Телефон в MAX':'Телефон или @username в Telegram';}
  document.querySelectorAll('input[name="popular-channel"]').forEach(x=>x.addEventListener('change',setChannel));
  function finish(kind){
    const consult=kind==='consult',input=$(consult?'popular-phone':'popular-silent-contact'),err=$(consult?'popular-consult-error':'popular-silent-error'),value=input.value.trim(),channel=consult?'':document.querySelector('input[name="popular-channel"]:checked').value;
    const valid=consult||channel==='max'?phoneValid(value):channel==='email'?/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value):phoneValid(value)||/^@[A-Za-z0-9_]{5,32}$/.test(value);
    if(!valid){err.textContent=channel==='email'?'Укажите корректную почту':channel==='telegram'?'Укажите телефон или @username в Telegram':'Укажите корректный номер телефона';input.focus();return;}
    const consent=$(consult?'popular-consult-consent':'popular-silent-consent');if(!consent.checked){err.textContent='Нужно согласие на обработку данных';consent.focus();return;}
    err.textContent='';delivery=consult?'Расчёт с консультацией':`Без звонка — ${channel==='email'?'почта':channel==='max'?'MAX':'Telegram'}`;budget=consult?$('popular-budget').value.trim():'';
    $('popular-leads').hidden=true;$('popular-complete').hidden=false;$('popular-dialog-title').textContent='Ваши модели сохранены в подборе';
    $('popular-complete-description').textContent=`${selected.map(id=>modelLabel(currentModel(models.find(m=>m.id===id)))).join(', ')} — сохраните выбор для сравнения в одинаковой комплектации`;
    document.dispatchEvent(new CustomEvent('franmer:models',{detail:{event:'selection_complete',models:[...selected],delivery:consult?'consult':channel}}));
    $('popular-download').focus();
  }
  $('popular-consult-form').addEventListener('submit',e=>{e.preventDefault();finish('consult');});
  $('popular-silent-form').addEventListener('submit',e=>{e.preventDefault();finish('silent');});
  $('popular-download').addEventListener('click',()=>{
    const lines=['СРАВНЕНИЕ МОДЕЛЕЙ FRANMER И MARSHALL','',...selected.flatMap(id=>{const m=currentModel(models.find(x=>x.id===id));return [modelLabel(m),`${m.size} · глубина ${m.depth} · объём ${m.volume}`,m.description,m.features.join('; '),`Цена чаши: от ${money(m.price)}`,m.source,''];}),'Цены Marshall — официальный каталог marshallpools.ru/catalog/, проверены 11.11.2026. Цены FRANMER — калькулятор московской команды на 12.10.2026, белая чаша, заявленная скидка 10%. Доставка, работы и оборудование отдельно. Условия и стоимость уточняются при расчёте.','','СРАВНИВАЕМ В ОДИНАКОВОЙ КОМПЛЕКТАЦИИ','Чаша: модель, серия, покрытие','Оборудование: фильтрация, водоподготовка, освещение, согласованный подогрев','Доставка и разгрузка','Земляные работы','Основание и дренаж по проекту','Монтаж, коммуникации, подключение и запуск','Дополнительные решения: камень, противоток, автоматика, покрытие и павильон','','После обследования отдельно учитываются сложный грунт, дополнительный дренаж, нестандартная разгрузка и кран, длинные коммуникации, вывоз грунта, дополнительные системы и благоустройство.','','Индивидуальную смету, сроки производства и установки нужно согласовать по вашему участку.',`Предпочтение связи: ${delivery}`];
    if(budget)lines.push(`Желаемый бюджет: ${budget}`);
    lines.push('','Контактные данные в файл не включены.');
    const blob=new Blob(['\uFEFF'+lines.join('\n')],{type:'text/plain;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='FRANMER_сравнение_моделей.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  });
  update();setChannel();syncRail();
})();
