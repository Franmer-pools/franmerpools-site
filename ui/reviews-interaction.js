(() => {
  const videos = window.FranmerTestimonials;
  if (!Array.isArray(videos) || !videos.length) return;
  const reviews = {
    yandex: [
      ['Александр Сергеевич Москаленко','Удачливое приобретение сделано 12 лет назад: чаша «Дижон» и оборудование для водоподготовки. Всё это время бассейн радовал семью.','20 июля','yandex-review-1.webp',664],
      ['Михаил Еремин','Всё сделали оперативно и качественно. Аккуратно смонтировали оборудование, выполнили пусконаладку, показали и обучили, как всем пользоваться. Посоветовали другую форму бассейна — она идеально вписалась в ландшафт.','24 августа','yandex-review-2.webp',814],
      ['Архитектор Илья Елисеев','Обратились в компанию и уже через 1,5 месяца купались всей семьёй. Бассейн пришлось устанавливать на практически благоустроенном участке, где уже не было доступа для техники.','8 сентября','yandex-review-3.webp',652]
    ],
    otzovik: [
      ['dodokniga','Установка на небольшом участке со сложным подъездом: подготовка котлована, вывоз грунта и монтаж чаши краном.','1 июля 2025','https://otzovik.com/review_17482261.html'],
      ['LogOl','Команда помогла выбрать решение и продолжает консультировать после монтажа и наладки бассейна.','23 июня 2025','https://otzovik.com/review_17455676.html'],
      ['nev5556','Шесть лет пользования бассейном; автор отмечает качество чаши, чистку и помощь с уходом за водой.','23 мая 2025','https://otzovik.com/review_17364638.html']
    ]
  };
  const esc = (value) => String(value || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const modal = document.createElement('dialog');
  modal.className = 'franmer-story-dialog';
  modal.innerHTML = '<button type="button" aria-label="Закрыть видеоотзыв">×</button><div class="franmer-story-player"></div>';
  document.body.append(modal);
  let opener;
  modal.querySelector('button').addEventListener('click',() => modal.close());
  modal.addEventListener('click',(event) => { if (event.target === modal) modal.close(); });
  modal.addEventListener('close',() => { modal.querySelector('.franmer-story-player').replaceChildren();opener?.focus({preventScroll:true}); });
  const make = (desktop, options = {}) => {
    const wrap = document.createElement('div');
    wrap.id = 'reviews';
    wrap.className = `franmer-reviews-wrap${desktop ? ' franmer-reviews-desktop' : ' franmer-reviews-mobile'}`;
    wrap.innerHTML = `<section class="franmer-stories"><header><h2>История от наших клиентов о<br class="franmer-desktop-break"> выборе установки и жизни с бассейном</h2><p>Истории об установке, купании и жизни с бассейном — из первых рук</p></header><div class="franmer-story-rail" tabindex="0" aria-label="Видеоотзывы, горизонтальная прокрутка">${videos.map((video,i) => `<article><button type="button" data-story="${i}" aria-label="Смотреть видеоотзыв ${i+1}"><img src="${esc((options.assetPrefix || '') + video.image)}" alt="Кадр видеоотзыва владельца бассейна" style="object-position:${Number(video.position)||50}% center" loading="lazy"><span>▶</span></button><small>Видеоистория ${String(i+1).padStart(2,'0')}</small></article>`).join('')}</div></section><section class="franmer-review-texts"><header><h2>Выполняем свои обязательства —<br>клиенты подтверждают это отзывами</h2><div class="franmer-review-tabs" role="tablist" aria-label="Площадки отзывов"><button type="button" role="tab" aria-selected="true" data-review-tab="yandex">Яндекс отзывы</button><button type="button" role="tab" aria-selected="false" data-review-tab="otzovik">Отзовик</button></div></header><div class="franmer-review-panel" role="tabpanel"></div></section>`;
    wrap.querySelectorAll('[data-story]').forEach((button) => button.addEventListener('click',() => { const video=videos[Number(button.dataset.story)];opener=button;const frame=document.createElement('iframe');frame.src=`https://rutube.ru/play/embed/${video.id}/?autoplay=1`;frame.title='Видеоотзыв владельца бассейна FRANMER';frame.allow='autoplay; encrypted-media; fullscreen';frame.allowFullscreen=true;frame.referrerPolicy='strict-origin-when-cross-origin';modal.querySelector('.franmer-story-player').replaceChildren(frame);modal.showModal(); }));
    if (options.storiesOnly) {
      wrap.querySelector('.franmer-review-texts').remove();
      return wrap;
    }
    const panel = wrap.querySelector('.franmer-review-panel');
    const tabs = wrap.querySelectorAll('[data-review-tab]');
    const render = (source) => {
      tabs.forEach((tab) => tab.setAttribute('aria-selected',String(tab.dataset.reviewTab===source)));
      if (source === 'yandex') {
        panel.innerHTML = `<div class="fr-ya-live"><div class="fr-ya-reviews"><span class="fr-ya-wait">Отзывы загружаются с Яндекс Карт…</span><iframe src="https://yandex.ru/maps-reviews-widget/231972252928?comments" title="Отзывы о FRANMER на Яндекс Картах" loading="lazy"></iframe></div><div class="fr-ya-map"><span class="fr-ya-wait">Карта загружается…</span><iframe src="https://yandex.ru/map-widget/v1/org/kompozitnyye_basseyny_franmer/231972252928/?ll=37.437143%2C55.635284&amp;z=16" title="FRANMER на Яндекс Картах" loading="lazy" allowfullscreen></iframe></div></div><a class="fr-ya-link" href="https://yandex.ru/maps/org/kompozitnyye_basseyny_franmer/231972252928/reviews/" target="_blank" rel="noopener">Все отзывы на Яндекс Картах</a>`;
        return;
      }
      panel.innerHTML = `<div class="franmer-review-cards">${(source === 'yandex' ? reviews[source] : []).map(([name,text,note,asset,height]) => `<article><span class="franmer-review-stars" aria-label="Пять звёзд">★★★★★</span><h3>${esc(name)}</h3><p>${esc(text)}</p><small>${esc(note)}</small>${source==='yandex'?`<button class="franmer-review-enlarge" type="button" data-review-image="assets/${esc(asset)}" aria-label="Увеличить отзыв: ${esc(name)}"><img src="assets/${esc(asset)}" alt="Скриншот отзыва" width="1260" height="${height}" loading="lazy"></button>`:`<a href="${asset}" target="_blank" rel="noopener">Читать оригинал ↗</a>`}</article>`).join('')}</div>`;
      const rail = panel.querySelector('.franmer-review-cards');
      rail.tabIndex = 0;
      rail.setAttribute('aria-label', 'Отзывы клиентов, горизонтальная прокрутка');
      for (const [index, item] of (window.FranmerReviewImages?.[source] || []).entries()) {
        const card = window.FranmerCreateReviewCard(item, index, source, '');
        rail.append(card);
      }
    };
    tabs.forEach((button) => button.addEventListener('click',() => render(button.dataset.reviewTab)));
    render('yandex');
    return wrap;
  };
  const storiesSlot = document.querySelector('[data-franmer-stories]');
  if (storiesSlot) storiesSlot.replaceChildren(make(false, {
    storiesOnly: true, assetPrefix: storiesSlot.dataset.assetPrefix || ''
  }));
  const showroom = document.querySelector('#app .showroom-section');
  if (showroom) showroom.before(make(false));
  const canvas = document.getElementById('figma-desktop');
  if (canvas && matchMedia('(min-width:1200px)').matches) canvas.append(make(true));
})();
