const A = window.FIGMA_ASSETS || {};
if (window.FranmerModelMedia?.[57]) A['141-101:imgModernFamilySwimmingPoolDesign2K202610211112471'] = window.FranmerModelMedia[57].image;
if (window.FranmerModelMedia?.[68]) A['141-101:imgSwimmingPoolWithModernHouse2K202610211106221'] = window.FranmerModelMedia[68].image;
const img = (key, alt = '', cls = '') => `<img class="${cls}" src="${A[key] || ''}" alt="${alt}" loading="lazy">`;
const blue = (text) => `<span class="blue">${text}</span>`;
const cta = (text = 'Обсудить проект', type = 'lead') => `<button class="btn" type="button" data-modal="${type}">${text}<span aria-hidden="true"> ↗</span></button>`;
const sectionTitle = (eyebrow, title, subtitle = '') => `<div class="section-head"><span class="eyebrow">${eyebrow}</span><h2>${title}</h2>${subtitle ? `<p>${subtitle}</p>` : ''}</div>`;
const promoCards = [
  {image:'326-271:img', tag:'Зимнее предложение', title:'Планируйте бассейн заранее', text:'Подберём чашу и заранее согласуем график установки под готовность участка.', action:'Рассчитать зимнее предложение'},
  {image:'326-271:img1', tag:'Семейный формат', title:'Вечерний бассейн. Подсветка в подарок', text:'При заказе бассейна под ключ добавим комплект подводного освещения. Количество светильников и управление подберём под вашу чашу.', action:'Рассчитать с подсветкой'},
  {image:'326-271:img2', tag:'Поддержка после запуска', title:'Первая консервация в подарок', text:'После установки бассейна под ключ подготовим чашу и оборудование к первому зимнему сезону.', action:'Рассчитать с консервацией'}
];
const models = [
  {name:'Марсель',size:'7,86 × 3,66 м',depth:'1,25–1,72 м',image:'141-101:imgSwimmingPoolWithModernHouse2K202610211106221',tag:'Для отдыха вместе',description:'Лестница, подводный диван и просторная зона для купания',url:'https://franmer.ru/basid12'},
  {name:'Авиньон',size:'7,1 × 3,6 м',depth:'1,3–1,8 м',image:'141-101:imgModernFamilySwimmingPoolDesign2K202610211112471',tag:'Переменная глубина',description:'Переменная глубина — сравним вход и зоны отдыха под вашу семью',url:'https://franmer.ru/basid11'}
];
const catalogCategories = [
  {title:'Семейный отдых',image:'141-101:imgFamilyEnjoyingLuxuryPoolVaca2K202610211031001'},
  {title:'Плавание и тренировки',image:'141-101:imgSwimmerTrainingInOutdoorPool2K202610211036281'},
  {title:'Отдых и SPA',image:'141-101:imgLuxuryOutdoorSpaSwimmingPool2K202610211044001'},
  {title:'Рядом с баней',image:'141-101:imgSaunaHouseAndSwimmingPool2K202610211047061'},
  {title:'Небольшой участок',image:'141-101:imgSwimmingPoolInPrivateBackyard2K202610211055361'}
];
const benefits = [
  ['Больше места для жизни','Компактная чаша оставляет пространство для сада, террасы и зоны отдыха','УЧАСТОК'],
  ['Меньше метров — разумнее расходы','Меньшая чаша и объём земляных работ помогают снизить бюджет относительно большого бассейна','БЮДЖЕТ'],
  ['Меньше воды для подогрева и ухода','Небольшой объём требует меньше воды при заполнении и энергии на её нагрев при одинаковых условиях','ЭКСПЛУАТАЦИЯ'],
  ['Длина компактная. Плавание — без границ','Добавьте противоток и плывите навстречу потоку на месте. Мощность подберём под ваш темп и уровень подготовки','ПЛАВАНИЕ']
];
const advantages = [
  {image:'326-276:img',title:'Геометрия известна заранее',text:'Размеры, глубина, ступени и зоны отдыха определены моделью — можно изучить чертёж до заказа.'},
  {image:'326-276:img1',title:'Отделка уже выполнена',text:'Цвет и гладкая внутренняя поверхность создаются на производстве.'},
  {image:'326-276:img2',title:'Готовый корпус с завода',text:'Чашу не собирают из отдельных стен на объекте — основные производственные операции завершены.'},
  {image:'326-276:img3',title:'Инженерия до монтажа',text:'По геометрии чаши заранее проектируем коммуникации, техническую зону и доступ для установки.'}
];
const bowlColors = [["Бланже","assets/coating-0-dry.svg","url(assets/coating-0-dry.svg) center/cover no-repeat","assets/coating-0-water.svg"],["Берлинская лазурь","assets/coating-1-dry.svg","url(assets/coating-1-dry.svg) center/cover no-repeat","assets/coating-1-water.svg"],["Тритон","assets/coating-2-dry.svg","url(assets/coating-2-dry.svg) center/cover no-repeat","assets/coating-2-water.svg"],["Мунлайт","assets/coating-3-dry.svg","url(assets/coating-3-dry.svg) center/cover no-repeat","assets/coating-3-water.svg"],["Мореон","assets/coating-7-dry.svg","url(assets/coating-7-dry.svg) center/cover no-repeat","assets/coating-7-water.svg"],["Стратосфера","assets/coating-17-dry.svg","url(assets/coating-17-dry.svg) center/cover no-repeat","assets/coating-17-water.svg"],["Кристалл","assets/coating-18-dry.svg","url(assets/coating-18-dry.svg) center/cover no-repeat","assets/coating-18-water.svg"],["Изумруд","assets/coating-19-dry.svg","url(assets/coating-19-dry.svg) center/cover no-repeat","assets/coating-19-water.svg"],["Королевский бриллиант","assets/coating-20-dry.svg","url(assets/coating-20-dry.svg) center/cover no-repeat","assets/coating-20-water.svg"],["Платинум","assets/coating-21-dry.svg","url(assets/coating-21-dry.svg) center/cover no-repeat","assets/coating-21-water.svg"],["Бланже жемчуг","assets/coating-22-dry.svg","url(assets/coating-22-dry.svg) center/cover no-repeat","assets/coating-22-water.svg"]];
const stoneTextures = [
  ['Бисквит','258-19:img1'],['Карамель','258-19:imgStoneCaramelTexture39A8637B1'],
  ['Орех','258-19:imgStoneWalnutColorTexture9A262F512K1'],['Фарфор','258-19:imgStoneColorPorcelainTextureB2D458802K1'],
  ['Щербет','258-19:imgStoneSherbetTexture9A8Be2F22K1']
];
const equipment = [
  {image:'265-96:imgMakeSomethingSimilar23F830342K1',title:'Подогрев воды',tag:'По проекту',text:'Поддерживать комфортную температуру воды и восполнять теплопотери.'},
  {image:'265-96:imgRequestingSimilarTranslationF1Ed4D882K1',title:'Подводное освещение',tag:'По комплектации',text:'Пользоваться бассейном вечером и подчеркнуть цвет воды.'},
  {image:'265-96:imgMakeSomethingFromDifferentAngle0Fc33A392K1',title:'Противоток',tag:'Добавляется отдельно',text:'Плавать на месте против искусственного течения.'},
  {image:'265-96:imgMakeSomethingSimilarDifferent0Aee89822K1',title:'Гидромассаж',tag:'По проекту',text:'Зона расслабления с управляемым потоком воды.'}
];
const stages = [
  {image:'385-479:img',title:'Подбираем бассейн',text:'Обсудим оснащение и подберём подходящие модели чаши, камень и закладные.',result:'Понятный состав будущего проекта'},
  {image:'385-479:imgMakeItDifferentAngle61986Fe92K1',title:'Обследование участка',text:'Инженерное обследование даёт исходные данные для установки и точной сметы.',result:'Подтверждённое место установки'},
  {image:'385-479:img1',title:'Конфигурация бассейна',text:'После обследования уточняем окончательную модель и состав оснащения.',result:'Состав проекта, стоимость и план работ'},
  {image:'385-479:imgManSketchingSwimmingPoolDesigns379F3D862K1',title:'Строительство и запуск',text:'Подготавливаем участок, устанавливаем чашу, подключаем оборудование и обучаем уходу.',result:'Готовый бассейн на вашем участке'}
];
const team = [
  {image:'432-83:img2',name:'Руслан Еркебаев',role:'Менеджер продаж',exp:'16 лет в компании'},
  {image:'432-83:img3',name:'Роман Ивашкин',role:'Менеджер продаж',exp:'12 лет в компании'},
  {image:'432-83:img4',name:'Ирина Воробьева',role:'Помощник бухгалтера',exp:'2 года в компании'},
  {image:'432-83:imgPlacingWomanOntoBackground8D17618B2K1',name:'Ксения Кожевникова',role:'Генеральный директор',exp:'20 лет в компании'}
];
const service = [
  {image:'431-68:img1',title:'Вода и регулярный уход',text:'Контроль параметров, водоподготовка и очистка поверхностей.'},
  {image:'431-68:img2',title:'Оборудование',text:'Проверка фильтрации, автоматики, подогрева и других систем.'},
  {image:'431-68:img3',title:'Сезонные работы',text:'Подготовим бассейн к зиме и поможем открыть новый сезон.'},
  {image:'431-68:img5',title:'Гарантийный ремонт',text:'Диагностируем неисправность, согласуем решение и восстановим работу чаши или оборудования в рамках гарантии.'}
];
const cases = [
  {image:'448-698:imgVisualPoolPlanning1',place:'КП Гайд Парк',model:'Корсика',size:'6,12 × 3 м',volume:'23,4 м³',time:'18 дней строительства',description:'Земляные работы, установка чаши, монтаж оборудования и подключение коммуникаций',price:'1 343 976 ₽'},
  {image:'448-698:imgCaseHorten11',place:'Тишково Парк - Ярославское шоссе',model:'Хортен',size:'5,2 × 2,9 м',volume:'17 м³',time:'12 дней строительства',description:'Компактный бассейн под ключ на участке в Московской области',price:'1 071 343 ₽'},
  {image:'448-698:imgCaseDijon11',place:'КП Новорижский',model:'Дижон',size:'12,9 × 3,7 м',volume:'40 м³',time:'16 дней строительства',description:'Установка композитного бассейна, оборудования и всех необходимых коммуникаций',price:'2 367 290 ₽'}
];
const render = () => {
document.getElementById('app').innerHTML = `
<section class="hero hero-figma" id="top"><div class="hero-stage">
  <img class="figma-hero-photo" src="assets/hero-poster51-mobile.webp" alt="" fetchpriority="high">
  <div class="figma-hero-top-shade"></div>
  <img class="figma-hero-orbit" src="${A['141-229:imgGroup1']}" alt="">
  <header class="figma-header">
    <a href="#top" class="figma-logo" aria-label="FRANMER — наверх"><img src="${A['141-229:imgLogo']}" alt="FRANMER"></a>
    <span class="figma-header-rule" aria-hidden="true"></span>
    <p class="figma-tagline">Производство и установка<br>композитных бассейнов<br>с 2003 года</p>
    <nav class="figma-nav" id="nav" aria-label="Основная навигация"><a href="#catalog">Каталог</a><a href="#shuttle">Выездной шоурум</a><a href="#process">О нас</a><a href="#reviews">Отзывы</a></nav>
    <button class="figma-nav-cta" data-modal="lead">Обсудить проект</button>
    <div class="figma-socials"><a class="tg" href="https://t.me/Franmer_Expo" aria-label="Telegram" target="_blank" rel="noopener"><img src="${A['141-229:img3']}" alt=""></a><a class="max" href="https://max.ru/u/f9LHodD0cOL2Ip9S5RCrnpbHGJflEOG01QzcPxIX8SYpIDZP9cIlCNpHIZs" aria-label="Связаться через MAX"><img src="${A['141-229:imgMax']}" alt=""></a></div>
    <a class="figma-phone" href="tel:+74951874804"><img src="${A['141-229:imgVector']}" alt=""> +7 (495) 187-48-04<small>Звоните мы на связи!</small></a>
    </header>
  <div class="figma-hero-content">
    <h1><span>Композитные бассейны</span><span>повышенной долговечности <img src="${A['141-229:imgGroup']}" alt=""></span><span>под ключ в Москве и МО</span></h1>
    <p class="figma-promise"><strong>за 8–14 дней</strong> от FRANMER — компании №1 в РФ</p>
    <ul class="figma-hero-list"><li>Подберём чашу и оборудование под бюджет, пожелания и участок</li><li><strong>Под ключ:</strong> проект, строительство, доставка, монтаж и запуск</li><li>Обучим пользованию бассейном и поможем с сервисом</li></ul>
    <div class="figma-hero-actions"><a href="#quiz" class="figma-primary">Сконфигурировать бассейн за 4 шага</a><a href="#cases" class="figma-secondary">Посмотреть<br>установленные бассейны <span aria-hidden="true">↗</span></a></div>
  </div>
  <div class="figma-hero-cards"><div class="figma-stat figma-stat-blue"><strong>3000+</strong><b>БАССЕЙНОВ</b><span>Установили<br>с 2003 года</span></div><div class="figma-stat figma-stat-purple"><small>ГАРАНТИЯ ДО</small><strong>35 лет</strong><span>на корпус чаш<br>FRANMER PRIME</span></div><div class="figma-rating"><img class="ya" src="${A['141-229:img8']}" alt="Яндекс"><strong>5.0</strong><span class="figma-rating-detail"><b>★★★★★</b><small>Яндекс 162 оценки</small></span><i>↗</i></div></div>
</div></section>

<section id="quiz" class="section quiz-section"><div class="container quiz-wrap">
  <div class="quiz-intro">${sectionTitle('Подбор бассейна','Подберите бассейн под свой ритм жизни за четыре шага')}
    ${img('141-3:img','Бассейн на загородном участке','quiz-image')}</div>
  <div class="quiz-discount"><span>Ваша скидка на оборудование:</span><div><strong id="quiz-discount-value">1%</strong><p>Соберите до 5%<br>за четыре ответа</p></div><div class="quiz-discount-steps"><i></i><i></i><i></i><i></i></div></div>
  <div class="quiz-panel" id="quiz-panel"></div>
  <div class="quiz-preview"><b>ВАШ БУДУЩИЙ БАССЕЙН:</b><div id="quiz-preview-card"></div></div>
</div></section>

<section id="catalog" class="section catalog-section"><div class="container">
  <h2 class="catalog-title"><span>Более 90 моделей бассейнов —</span><br>для вашего образа жизни</h2>
  <div class="catalog-categories" role="group" aria-label="Как вы планируете пользоваться бассейном">${catalogCategories.map((c,i)=>`<button class="catalog-category${i===0?' active':''}" type="button" data-catalog-category="${i}" aria-pressed="${i===0}">${img(c.image,c.title)}<span class="catalog-check" aria-hidden="true">✓</span><b>${c.title}</b></button>`).join('')}</div>
  <div class="catalog-main"><div class="catalog-copy"><h3>Плавание,<br>игры и время вместе</h3><ul><li>Удобные ступени и места для отдыха</li><li>Полезная площадь для нескольких человек</li><li>Глубина под возраст и привычки семьи</li></ul><a class="catalog-primary" href="#quiz">Подобрать под мой участок</a><a class="catalog-secondary" href="https://franmer.ru/model" target="_blank" rel="noopener">Посмотреть весь<br>ассортимент FRANMER <span aria-hidden="true">↗</span></a></div>
    <div class="catalog-products"><div class="catalog-rail" id="catalog-rail">${models.map(m=>`<article class="catalog-product">${img(m.image,`Бассейн ${m.name}`)}<span class="catalog-product-tag">${m.tag}</span><div class="catalog-product-body"><h3>${m.name}</h3><strong>${m.size}</strong><small>Глубина ${m.depth}</small><p>${m.description}</p><a class="catalog-detail" href="${m.url}" target="_blank" rel="noopener">Подробнее о модели <span aria-hidden="true">↗</span></a></div></article>`).join('')}</div><div class="catalog-rail-controls"><button type="button" data-catalog-prev aria-label="Предыдущая модель">‹</button><div class="catalog-progress"><span></span></div><button type="button" data-catalog-next aria-label="Следующая модель">›</button></div></div>
  </div>
</div></section>

<section class="section compact-section"><div class="container">
  <div class="compact-head"><h2><span>Бассейн до 6 метров —</span><br>выбор большинства наших клиентов</h2><p>Всё для семейного отдыха — с разумным бюджетом<br>и местом для сада и террасы</p></div>
  <div class="compact-photo">${img('179-120:img','Компактный бассейн Хортен рядом с домом')}<div class="compact-overlay"><span class="tag">ХОРТЕН · 5,2 × 2,9 М</span><h3>Личный бассейн<br>без лишнего масштаба</h3><p>Купаться, играть с детьми и отдыхать<br>у воды — каждый день у себя дома</p></div><div class="compact-stat"><strong>97%</strong><span>клиентов выбирают<br>формат до 6 метров</span></div></div>
  <div class="benefit-grid">${benefits.map((b,i)=>`<article><span class="benefit-number">0${i+1} / ${b[2]}</span><h3>${b[0]}</h3><p>${b[1]}</p></article>`).join('')}</div>
</div></section>

<section id="config" class="section config-section"><div class="container">
 <div class="config-heading"><h2><span>Бассейн будет выглядеть именно так,</span><br>как вы его себе представляли</h2><div class="config-stats"><div><strong>25</strong><span>покрытий<br>чаши</span></div><div><strong>26</strong><span>вариантов<br>камня</span></div></div></div>
 <div class="config-grid">
  <div class="config-preview"><div class="config-preview-top"><b>ВАШЕ СОЧЕТАНИЕ:</b><span>ПРИМЕР ОФОРМЛЕНИЯ:</span></div><div class="config-main-photo"><img src="assets/coating-1-water.svg" alt="Берлинская лазурь под водой" loading="lazy"></div><div class="config-preview-labels"><div><small>ЦВЕТ ЧАШИ:</small><strong id="config-color-name">Берлинская лазурь</strong></div><b>+</b><div><small>БОРДЮРНЫЙ КАМЕНЬ:</small><strong id="config-stone-name">Бисквит</strong></div></div><div class="config-sample"><div><span id="config-color-sample" style="background:url(assets/coating-1-dry.svg) center/cover no-repeat"></span><small id="config-color-sample-name">Берлинская лазурь</small></div><b>+</b><div>${img('258-19:img1','Образец камня Бисквит','config-stone-sample')}<small id="config-stone-sample-name">Бисквит</small></div></div></div>
  <div class="config-controls"><h3>Цвет чаши</h3><p>От спокойных оттенков до мерцающих фактур</p><div class="swatches" role="group" aria-label="Цвет чаши">${bowlColors.map(v=>`<button type="button" data-color="${v[0]}" data-sample="${v[2]}" data-water="${v[3]}" class="${v[0]==='Берлинская лазурь'?'active':''}" aria-pressed="${v[0]==='Берлинская лазурь'}"><span><img src="${v[1]}" alt="${v[0]}" loading="lazy"></span><small>${v[0]}</small></button>`).join('')}</div><div class="config-card-foot">Все 25 покрытий</div></div>
  <div class="config-stone-card"><h3>Бордюрный камень</h3><p>Подберите материал и оттенок края бассейна</p><div class="stone-options">${['Тессера','Натуральный камень','Террацо','Мраморная крошка','Морская галька','Каспийская галька'].map((v,i)=>`<button type="button" data-material="${v}" class="${i===0?'active':''}" aria-pressed="${i===0}">${v}</button>`).join('')}</div><h4>Тессера</h4><p class="stone-description">Ровная фактура и спокойные оттенки для края бассейна</p><div class="stone-textures">${stoneTextures.map((v,i)=>`<button type="button" data-stone="${v[0]}" data-stone-image="${A[v[1]]}" class="${i===0?'active':''}" aria-pressed="${i===0}">${img(v[1],`Камень ${v[0]}`)}<span>${v[0]}</span></button>`).join('')}</div><div class="stone-card-foot"><span>Бетон с мраморной крошкой</span><small>5 вариантов в коллекции</small></div></div>
 </div><div class="config-cta"><div><h3>Понравилось выбранное сочетание?</h3><p>Обсудим выбранные цвет чаши и камень, уточним детали и подготовим расчёт</p><div id="config-choice">ГОЛУБОЙ + БИСКВИТ</div><p>FRANMER SHUTTLE привезёт образцы к вам на участок, чтобы сравнить их с фасадом и террасой</p><div class="config-cta-actions"><button type="button" data-modal="lead">Обсудить выбранное сочетание по телефону</button><button type="button" data-modal="shuttle">Заказать доставку образцов домой</button></div></div>${img('258-19:img6','FRANMER SHUTTLE привезёт образцы к вам на участок')}</div>
 </div></section>

<section class="section promos"><div class="container">${sectionTitle('Специальные условия',`${blue('Больше выгоды')} для вашего бассейна`)}
  <div class="promo-grid">${promoCards.map(p=>`<article class="promo-card">${img(p.image,p.title)}<div class="promo-shade"></div><div class="promo-content"><span class="glass-tag">${p.tag}</span><h3>${p.title.replace('бассейн. Подсветка', 'бассейн.<br> Подсветка')}</h3><p>${p.text}</p>${cta(p.action)}</div></article>`).join('')}</div>
</div></section>

<section class="section water-section"><div class="container">${sectionTitle('Инженерия',`${blue('Кристально чистая вода')} — без ежедневных хлопот`)}
 <div class="water-grid"><div class="water-scheme">
   <p class="water-scheme-title">Вода проходит полный цикл</p>
   <figure class="water-scheme-bowl">${img('354-104:img','')}<figcaption>Ваша чаша</figcaption></figure>
   <div class="water-tabs" role="tablist" aria-label="Цикл воды"><button type="button" data-water="0">Забор воды</button><button type="button" data-water="1">Фильтрация</button><button type="button" data-water="2">Обеззараживание</button><button type="button" data-water="3">Подогрев</button></div>
 </div><article class="water-detail" id="water-detail" role="tabpanel" tabindex="0"></article></div>
 <div class="water-types"><article>${img('362-200:img113','Скиммерный бассейн')}<div><span class="eyebrow">СКИММЕРНАЯ</span><h3>Автоматический уход и спокойный отдых</h3><p>Вода с поверхности поступает в скиммеры, а фильтр задерживает пыль и мелкий мусор.</p></div></article><article>${img('362-200:img227','Переливной бассейн')}<div><span class="eyebrow">ПЕРЕЛИВНАЯ</span><h3>Вода вровень с бортом</h3><p>Вода переливается в желоб, проходит через балансную ёмкость и систему очистки, затем возвращается в чашу.</p></div></article></div>
 </div></section>

<section class="section advantages-section"><div class="container">${sectionTitle('Конструкция',`${blue('Композитный бассейн')} — продуман до монтажа`)}<div class="advantage-grid">${advantages.map(v=>`<article class="advantage-card">${img(v.image,v.title)}<div><h3>${v.title}</h3><p>${v.text}</p></div></article>`).join('')}</div></div></section>

<section class="section equipment-section"><div class="container">${sectionTitle('Дополнительное оснащение',`${blue('Ваша будущая комплектация')} — под ваш образ жизни`,'Выберите то, что делает каждый день у бассейна удобнее.')}
 <div class="equipment-grid">${equipment.map(v=>`<article class="equipment-card">${img(v.image,v.title)}<div><span class="eyebrow">${v.tag}</span><h3>${v.title}</h3><p>${v.text}</p><button class="text-button" data-wish="${v.title}">Добавить в пожелания ↗</button></div></article>`).join('')}</div><p class="wishlist" id="wishlist">Пожелания: пока ничего не выбрано</p></div></section>

<section id="shuttle" class="section shuttle-section"><div class="container">${sectionTitle('FRANMER SHUTTLE',`${blue('Весь выбор бассейна')} — у вас на участке`,'Привезём образцы покрытий и камня, обсудим размещение чаши и подберём оборудование.')}
 <div class="shuttle-grid"><div class="shuttle-main">${img('306-67:imgFranmerShuttle','Реальный автомобиль FRANMER SHUTTLE')}</div><div class="shuttle-features">${[
 ['306-67:img','01','Экспозиция оборудования','Стенд показывает образцы элементов, которые встраиваются в чашу бассейна.'],
 ['306-67:img2','02','Цвета чаши и бордюрный камень','Сравните фактуру и оттенки материалов на месте.'],
 ['306-67:img4','03','Каталоги и подбор комплектации','Обсудите решения с менеджером рядом с местом будущего бассейна.']
 ].map(v=>`<article>${img(v[0],v[2])}<div><b>${v[1]}</b><h3>${v[2]}</h3><p>${v[3]}</p></div></article>`).join('')}</div></div>
 <div class="shuttle-banner" data-banner="${A['306-67:imgFranmerShuttle']}"><div><h3>Весь выбор бассейна — у вас на участке</h3><p>Сравните материалы с вашим домом при естественном освещении.</p></div>${cta('Пригласить SHUTTLE','shuttle')}</div>
 </div></section>

<section id="process" class="section process-section"><div class="container">${sectionTitle('Как мы работаем',`${blue('Путь к вашему бассейну')} — шаг за шагом`)}<div class="stage-grid">${stages.map((v,i)=>`<article class="stage-card"><div class="stage-photo">${img(v.image,v.title)}<span>ЭТАП 0${i+1}</span></div><div class="stage-body"><h3>${v.title}</h3><p>${v.text}</p><div><small>РЕЗУЛЬТАТ ЭТАПА</small><p>${v.result}</p></div></div></article>`).join('')}</div></div></section>

<section class="section team-section"><div class="container">${sectionTitle('Люди FRANMER',`${blue('Ваш проект ведёт команда')} с опытом`)}<div class="team-grid">${team.map(v=>`<article class="team-card">${img(v.image,`${v.name}, ${v.role}`)}<div><h3>${v.name}</h3><p>${v.role}</p><small>${v.exp}</small></div></article>`).join('')}</div></div></section>

<section class="section service-section"><div class="container">${sectionTitle('Сервис',`${blue('Мы остаёмся рядом')} после установки`,'Уход за водой, оборудование, сезон и ремонт — сервис продолжается после сдачи объекта.')}
 <div class="manager-card">${img('431-68:img','Илья Андреев и Сергей Сморчков, руководители проектов FRANMER')}<div><span>РУКОВОДИТЕЛИ ПРОЕКТОВ</span><h3>Илья Андреев и Сергей Сморчков</h3><p>Координируют инженеров и монтажников, согласуют этапы и сообщают о ходе работы.</p></div></div>
 <div class="service-grid">${service.map(v=>`<article class="service-card">${img(v.image,v.title)}<div><h3>${v.title}</h3><p>${v.text}</p></div></article>`).join('')}</div>
 </div></section>

<section id="production" class="section production-section"><div class="container production-layout">
 <div class="production-intro"><h2><span>FRANMER входит в ТОП-5</span><br>крупнейших производств композитных бассейнов Европы</h2><p>От материалов до готовой чаши — производство и контроль качества на одной площадке</p></div>
 <div class="production-stats"><div><strong>21 000 м²</strong><span>Площадь производственной площадки</span></div><div><strong>до 3 500</strong><span>Чаш в год —<br>производственная мощность</span></div><div><strong>Контроль</strong><span>Проверка соответствия изделий требованиям<br>и выявление производственных дефектов</span></div></div>
 <div class="production-visual">${img('445-56:imgImprovePhotoQualityRedrawFormatFe7E966E2K11','Производственная площадка FRANMER')}<span class="production-play" aria-hidden="true">${img('445-56:img')}</span></div>
 </div></section>

<section id="installed" class="section installed-section"><div class="container installed-wrap">
 <header class="installed-head"><h2>С 2003 года установили под ключ <br><span>более 3 000 бассейнов</span></h2><p>Посмотрите проекты на карте или оставьте вашу локацию —<br>подберём установленные бассейны поблизости</p></header>
 <div class="installed-filters"><label>Регион карты:<span>Балашиха <i aria-hidden="true">⌄</i></span></label><label>Модель чаши:<span>Алта <i aria-hidden="true">⌄</i></span></label><button type="button" class="installed-reset">↻ Сбросить фильтр</button></div>
 <div class="installed-map"><img src="assets/447-357-img-7dc05.webp" alt="Карта района установленных бассейнов FRANMER" loading="lazy"></div>
 <form class="installed-form" data-installed-form><h3>Возможно, у вашего соседа<br>уже есть бассейн FRANMER</h3><p>Или он устанавливается прямо сейчас. Укажите адрес или коттеджный посёлок — подберём ближайшие установленные бассейны нашей команды</p>
  <label>Где находится ваш участок?<input name="address" type="text" placeholder="Адрес или название посёлка" autocomplete="street-address" required></label>
  <fieldset><legend>Как прислать подборку?</legend><div class="installed-channels"><label><input type="radio" name="channel" value="sms" required><span>По смс</span></label><label><input type="radio" name="channel" value="max"><span>MAX</span></label><label><input type="radio" name="channel" value="telegram"><span>Telegram</span></label></div></fieldset>
  <label>Номер телефона:<input name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+7 (___) ___-__-__" required></label>
  <button type="submit" disabled>Получить адреса ближайших<br>установленных бассейнов</button>
  <label class="installed-consent"><input name="consent" type="checkbox" required><span>Я принимаю условия <u>политики конфиденциальности</u></span></label><p class="installed-status" role="status" aria-live="polite"></p>
 </form>
 </div></section>

<section id="cases" class="section cases-section"><div class="container"><h2>Посмотрите реализованные проекты</h2><div class="case-grid">${cases.map(v=>`<article class="case-card"><div class="case-photo">${img(v.image,`Установленный бассейн ${v.model} в ${v.place}`)}<span class="case-place">${v.place}</span><div class="case-photo-arrows" aria-hidden="true"><span>‹</span><span>›</span></div></div><div class="case-body"><h3>${v.model}</h3><div class="case-specs"><span>${v.size}</span><span>${v.volume}</span><span>${v.time}</span></div><p>${v.description}</p><div class="case-price"><small>ЦЕНА ЧАШИ ОТ:</small><strong>${v.price}</strong></div><div class="case-actions"><a href="#process" class="case-stages">Разбор выполненных этапов</a><button type="button" class="case-calculate" data-case="${v.model}" data-place="${v.place}">Рассчитать похожий проект <span aria-hidden="true">↗</span></button></div></div></article>`).join('')}</div></div></section>

<section id="showroom" class="section showroom-section"><div class="container showroom-grid"><header class="showroom-head"><h2>Будем рады встрече в нашем офисе</h2><p>Посмотрим образцы, обсудим ваш участок и подберём решение<br>для бассейна</p></header><div class="showroom-photos"><figure><img src="${A['457-881:imgOfficeInterior21']}" alt="Чаша бассейна в офисе FRANMER" loading="lazy"><figcaption>Приходите посмотреть<br>всё вживую</figcaption></figure><figure><img src="${A['457-881:imgOfficeInterior11']}" alt="Образцы чаш и оборудования в офисе FRANMER" loading="lazy"><figcaption>Чаша и оборудование</figcaption></figure><figure><img src="${A['457-881:imgOfficeInterior31']}" alt="Материалы и оснащение бассейна в офисе FRANMER" loading="lazy"><figcaption>Цвета, материалы и оснащение</figcaption></figure></div><div class="showroom-action">${cta('Записаться на встречу в офис','visit')}</div></div></section>

<section id="contacts" class="contacts-section"><div class="contacts-map"><img src="${A['457-882:img']}" alt="Карта Москвы и ближайших районов" loading="lazy"><img class="contacts-pin" src="${A['457-882:imgLocationPinNavigationMapMapsPinGpsLocation']}" alt="" aria-hidden="true"></div><div class="contacts-card"><h2>Приходите знакомиться</h2><p class="contacts-address">Киевское шоссе, 22-й км, БЦ «Румянцево»,<br>корпус Г. 2-й этаж, павильон 308Г</p><h3>Контакт-центр</h3><p class="contacts-hours"><strong>Пн–сб:</strong> 10:00–21:00<br><strong>Вс:</strong> 10:00–20:00</p><p class="contacts-note">Время встречи в салоне согласуем по телефону</p><h3>Номер телефона:</h3><a class="contacts-phone" href="tel:+74951874804">+7 (495) 187-48-04</a><div class="contacts-channels"><button type="button" data-contact-channel="Telegram"><img src="${A['457-882:img2']}" alt=""><span>Написать<br><b>в Telegram</b></span></button><button type="button" data-contact-channel="MAX"><img src="${A['457-882:imgMax']}" alt=""><span>Написать<br><b>в MAX</b></span></button></div><div class="contacts-links"><button type="button" data-contact-requisites aria-expanded="false" aria-controls="contacts-requisites">Реквизиты компании <b aria-hidden="true">+</b></button><div id="contacts-requisites" hidden><h3>ООО «Франмэр-Пулс»</h3><dl>
<div><dt>Юридический адрес</dt><dd>127410, Москва, муниципальный округ Алтуфьевский, Алтуфьевское шоссе, д. 79А, стр. 25, помещ. 4/1</dd></div>
<div><dt>Фактический адрес</dt><dd>127410, Москва, муниципальный округ Алтуфьевский, Алтуфьевское шоссе, д. 79А, стр. 25, помещ. 4/1, этаж 3, № 3-015</dd></div>
<div><dt>ИНН</dt><dd>7709870617</dd></div><div><dt>КПП</dt><dd>774301001</dd></div>
<div><dt>Расчётный счёт</dt><dd>40702810902610001107</dd></div><div><dt>Банк</dt><dd>АО «АЛЬФА-БАНК», г. Москва</dd></div>
<div><dt>Корреспондентский счёт</dt><dd>30101810200000000593</dd></div><div><dt>БИК</dt><dd>044525593</dd></div>
</dl></div><a href="https://yandex.ru/maps/?ll=37.437143%2C55.635284&amp;z=16&amp;mode=routes&amp;rtext=~55.635284%2C37.437143&amp;rtt=auto" target="_blank" rel="noopener noreferrer">Построить маршрут на Яндекс.Карте <span aria-hidden="true">↗</span></a></div></div></section>
</main>
<footer class="footer"><div class="container footer-inner"><a href="#top" class="logo">FRAN<span>MER</span><small>КОМПОЗИТНЫЕ БАССЕЙНЫ</small></a><nav aria-label="Правовая информация"><a href="/lp/policy/">Политика конфиденциальности</a><a href="/lp/personal-agreement/">Согласие на обработку персональных данных</a><a href="/lp/adv-agreement/">Согласие на рекламную рассылку</a></nav><p>Комплектацию, состав работ и условия предложения фиксируем в договоре.</p><small>© FRANMER · 2026</small></div></footer>
<dialog id="lead-dialog"><form method="dialog" class="lead-form" id="lead-form"><button class="dialog-close" type="button" aria-label="Закрыть">×</button><span class="eyebrow">FRANMER</span><h2 id="dialog-title">Обсудить проект</h2><p id="dialog-desc">Оставьте телефон и пожелания к бассейну. Пока форма работает как черновик — для отправки свяжитесь с нами по телефону.</p><label>Ваш телефон<input name="phone" type="tel" inputmode="tel" required placeholder="+7 (___) ___-__-__" autocomplete="tel"></label><label>Что важно для проекта<textarea name="message" rows="3" placeholder="Размер, участок, оснащение"></textarea></label><button class="btn" type="submit">Подготовить заявку ↗</button><p class="form-status" id="form-status" role="status"></p><p class="form-note">Отправка на сервер будет подключена после выбора канала получения заявок.</p></form></dialog>
`;
init();
const mobileOrder = ['.hero-figma','.quiz-section','.catalog-section','.compact-section','.config-section','.equipment-section','.shuttle-section','.promos','.advantages-section','.water-section','.process-section','.service-section','.team-section','.production-section','.installed-section','.cases-section','.showroom-section','.contacts-section'];
const mobileFooter = document.querySelector('#app .footer');
for (const selector of mobileOrder) {
  const block = document.querySelector('#app ' + selector);
  if (block) document.querySelector('#app').insertBefore(block, mobileFooter);
}
};
const quizQuestions = [
  {title:'Как вы хотите пользоваться бассейном?',subtitle:'Начнём с того, что важно именно вам:',options:[
    {title:'Отдых всей семьёй',detail:'Игры, отдых и время вместе',image:'141-3:img3'},
    {title:'Спортивное плавание',detail:'Регулярные тренировки и поддержание формы',image:'141-3:img6'},
    {title:'Купель рядом с баней',detail:'Отдельная зона для банного отдыха',image:'141-3:img5'},
    {title:'Пока выбираю',detail:'Помогите определиться с решением',image:'141-3:imgLaptopTurnedTowardPeople2K202610211225341'}
  ]},
  {title:'Где будет расположен бассейн?',options:['На открытом участке','Рядом с домом','У террасы','Ещё не решили']},
  {title:'Какая длина вам ближе?',options:['До 6 метров','6–8 метров','Больше 8 метров','Помогите подобрать']},
  {title:'Что добавить в комплектацию?',options:['Подогрев воды','Подводное освещение','Противоток','Пока не знаю']}
];
const quizState = {step:0,answers:['Отдых всей семьёй']};
function renderQuiz(){
 const el=document.getElementById('quiz-panel'); if(!el)return;
 const n=quizState.step;
 const value=document.getElementById('quiz-discount-value');if(value)value.textContent=['1%','2%','3%','5%','5%'][n];
 document.querySelectorAll('.quiz-discount-steps i').forEach((step,i)=>step.classList.toggle('active',i<=Math.min(n,3)));
 const preview=document.getElementById('quiz-preview-card'),choice=quizQuestions[0].options.find(o=>o.title===quizState.answers[0])||quizQuestions[0].options[0];
 if(preview)preview.innerHTML=`<img src="${A[choice.image]}" alt=""><span><strong>${choice.title}</strong><small>${choice.detail}</small></span>`;
 if(n===4){el.innerHTML=`<span class="eyebrow">ПОДБОР ГОТОВ</span><h3>Ваши пожелания собраны</h3><p>${quizState.answers.join(' · ')}</p><button class="btn" type="button" id="quiz-lead">Обсудить подбор</button><button class="text-button" id="quiz-restart">Пройти заново</button>`;el.querySelector('#quiz-restart').onclick=()=>{quizState.step=0;quizState.answers=['Отдых всей семьёй'];renderQuiz()};el.querySelector('#quiz-lead').onclick=()=>{document.getElementById('dialog-title').textContent='Ваш подбор бассейна';document.getElementById('lead-form').elements.message.value=quizState.answers.join('; ');document.getElementById('lead-dialog').showModal()};return;}
 const question=quizQuestions[n];
 el.innerHTML=`<div class="quiz-progress"><span>Вопрос ${n+1} из 4</span></div><div class="progress-track"><i style="width:${(n+1)*25}%"></i></div><h3>${question.title}</h3>${question.subtitle?`<p class="quiz-subtitle">${question.subtitle}</p>`:''}<div class="quiz-options ${n===0?'quiz-photo-options':''}">${question.options.map((q,i)=>{const title=typeof q==='string'?q:q.title;return n===0?`<button type="button" data-answer="${i}" class="quiz-photo-option ${quizState.answers[n]===title?'active':''}"><img src="${A[q.image]}" alt=""><span class="quiz-photo-shade"></span><span class="quiz-photo-copy"><strong>${title}</strong><small>${q.detail}</small></span><span class="quiz-check" aria-hidden="true">✓</span></button>`:`<button type="button" data-answer="${i}" class="${quizState.answers[n]===title?'active':''}">${title}</button>`}).join('')}</div><div class="quiz-buttons"><button type="button" id="quiz-back" ${n===0?'disabled':''}>Назад</button><button class="btn" type="button" id="quiz-next" ${!quizState.answers[n]?'disabled':''}>${n===3?'Завершить':'Перейти далее'} <span aria-hidden="true">›››</span></button></div>`;
 el.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>{const q=question.options[Number(b.dataset.answer)];quizState.answers[n]=typeof q==='string'?q:q.title;renderQuiz()});
 el.querySelector('#quiz-back').onclick=()=>{quizState.step--;renderQuiz()};
 el.querySelector('#quiz-next').onclick=()=>{quizState.step++;renderQuiz()};
}
window.franmerQuiz={questions:quizQuestions,state:quizState,renderMobile:renderQuiz};
function init(){
 const sizeHero=()=>{const hero=document.querySelector('.hero-figma');if(hero)hero.style.setProperty('--figma-scale',String(window.innerWidth/1920))};sizeHero();window.addEventListener('resize',sizeHero,{passive:true});
 renderQuiz();
 const rail=document.getElementById('catalog-rail');
 const updateCatalogProgress=()=>{const max=rail.scrollWidth-rail.clientWidth;const fraction=max>0?rail.scrollLeft/max:0;const track=document.querySelector('.catalog-progress');const thumb=track.querySelector('span');thumb.style.transform=`translateX(${fraction*100}%)`;};
 document.querySelectorAll('[data-catalog-category]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-catalog-category]').forEach(x=>{const active=x===b;x.classList.toggle('active',active);x.setAttribute('aria-pressed',String(active))});const first=b.dataset.catalogCategory==='0';document.querySelector('.catalog-copy h3').textContent=first?'Плавание, игры и время вместе':catalogCategories[Number(b.dataset.catalogCategory)].title;document.querySelector('.catalog-copy').classList.toggle('is-alternate',!first);});
 document.querySelector('[data-catalog-prev]').onclick=()=>rail.scrollBy({left:-rail.clientWidth*.85,behavior:'smooth'});
 document.querySelector('[data-catalog-next]').onclick=()=>rail.scrollBy({left:rail.clientWidth*.85,behavior:'smooth'});
 rail.addEventListener('scroll',updateCatalogProgress,{passive:true});
 const updateConfig=()=>{const color=document.querySelector('[data-color].active'),stone=document.querySelector('[data-stone].active'),material=document.querySelector('[data-material].active').dataset.material;const stoneName=material==='Тессера'?stone.dataset.stone:material;document.getElementById('config-color-name').textContent=color.dataset.color;document.getElementById('config-stone-name').textContent=stoneName;document.getElementById('config-color-sample-name').textContent=color.dataset.color;document.getElementById('config-color-sample').style.background=color.dataset.sample;const waterPreview=document.querySelector('.config-main-photo img');waterPreview.src=color.dataset.water;waterPreview.alt=color.dataset.color+' под водой';document.getElementById('config-stone-sample-name').textContent=stoneName;const sample=document.querySelector('.config-stone-sample');sample.hidden=material!=='Тессера';sample.src=stone.dataset.stoneImage;sample.alt=`Образец камня ${stone.dataset.stone}`;document.getElementById('config-choice').textContent=`${color.dataset.color.toUpperCase()} + ${stoneName.toUpperCase()}`;const gallery=document.querySelector('.stone-textures'),heading=document.querySelector('.config-stone-card h4'),description=document.querySelector('.stone-description'),footer=document.querySelector('.stone-card-foot');gallery.hidden=material!=='Тессера';footer.hidden=material!=='Тессера';heading.textContent=material;description.textContent=material==='Тессера'?'Ровная фактура и спокойные оттенки для края бассейна':'Образцы и доступные оттенки покажем при подборе комплектации';};
 document.querySelectorAll('[data-color],[data-stone]').forEach(b=>b.onclick=()=>{const type=b.hasAttribute('data-color')?'color':'stone';document.querySelectorAll(`[data-${type}]`).forEach(x=>{x.classList.remove('active');x.setAttribute('aria-pressed','false')});b.classList.add('active');b.setAttribute('aria-pressed','true');updateConfig()});
 document.querySelectorAll('[data-material]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-material]').forEach(x=>{x.classList.remove('active');x.setAttribute('aria-pressed','false')});b.classList.add('active');b.setAttribute('aria-pressed','true');updateConfig()});
 const wishes=new Set();document.querySelectorAll('[data-wish]').forEach(b=>b.onclick=()=>{wishes.has(b.dataset.wish)?wishes.delete(b.dataset.wish):wishes.add(b.dataset.wish);b.classList.toggle('selected',wishes.has(b.dataset.wish));b.textContent=wishes.has(b.dataset.wish)?'Добавлено ✓':'Добавить в пожелания ↗';document.getElementById('wishlist').textContent=wishes.size?`Пожелания: ${[...wishes].join(', ')}`:'Пожелания: пока ничего не выбрано'});
 const dialog=document.getElementById('lead-dialog'),form=document.getElementById('lead-form');
 dialog.querySelector('.dialog-close').onclick=()=>dialog.close();
 document.querySelectorAll('[data-modal]').forEach(b=>b.onclick=()=>{const type=b.dataset.modal;document.getElementById('dialog-title').textContent=({shuttle:'Пригласить FRANMER SHUTTLE',models:'Подобрать похожие модели',visit:'Записаться на встречу в офис',quiz:'Ваш подбор бассейна'})[type]||'Обсудить проект';let details=[];if(type==='quiz')details.push(...quizState.answers);if(type==='models')details.push(...[...document.querySelectorAll('input[name="model"]:checked')].map(x=>x.value));if(wishes.size)details.push(`Оснащение: ${[...wishes].join(', ')}`);form.elements.message.value=details.join('; ');document.getElementById('form-status').textContent='';dialog.showModal()});
 form.onsubmit=e=>{e.preventDefault();if(!form.reportValidity())return;const tel=form.elements.phone.value.replace(/\D/g,'');if(tel.length<10){document.getElementById('form-status').textContent='Проверьте номер телефона.';return}document.getElementById('form-status').innerHTML='Черновик готов. Позвоните нам: <a href="tel:+74951874804">+7 (495) 187-48-04</a>.'};
 dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
}
render();
const shuttleBanner = document.querySelector('.shuttle-banner[data-banner]');
if (shuttleBanner) {
  const loadShuttleBanner = () => shuttleBanner.style.setProperty('--banner', 'url("' + shuttleBanner.dataset.banner + '")');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      if (entries.some(entry => entry.isIntersecting)) {
        loadShuttleBanner();
        observer.disconnect();
      }
    }, {rootMargin: '800px'});
    observer.observe(shuttleBanner);
  } else loadShuttleBanner();
}
document.querySelectorAll('#app img').forEach(image => {
  if (!image.src.endsWith('.webp')) return;
  const variant = window.FRANMER_IMAGE_VARIANTS?.[image.src.split('/').pop()];
  if (!variant) return;
  image.srcset = [...variant.variants.map(([name, width]) => `assets/${name} ${width}w`), `${image.getAttribute('src')} ${variant.full}w`].join(', ');
  image.sizes = image.loading === 'lazy' ? 'auto, 100vw' : '100vw';
});
