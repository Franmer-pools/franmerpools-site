(() => {
  const { models, scenarios, scenarioPhotos } = window.franmerCatalog;
  const desktop = matchMedia('(min-width:1200px)').matches;
  const original = document.querySelector(desktop ? '[data-node-id="141:101"]' : '#app #catalog');
  if (!original) return;

  const catalog = document.createElement('section');
  catalog.id = 'catalog';
  catalog.className = 'site-catalog';
  catalog.setAttribute('aria-labelledby', 'site-catalog-title');
  catalog.innerHTML = `
    <h2 id="site-catalog-title"><span>Более 90 моделей бассейнов —</span><br>для вашего образа жизни</h2>
    <div class="site-catalog-tabs" role="tablist" aria-label="Сценарий использования бассейна"></div>
    <div class="site-catalog-panel" id="site-catalog-panel" role="tabpanel"></div>
  `;
  original.replaceWith(catalog);
  const tabs = catalog.querySelector('.site-catalog-tabs');
  const panel = catalog.querySelector('.site-catalog-panel');
  const detail = document.createElement('dialog');
  detail.className = 'site-catalog-dialog';
  detail.setAttribute('aria-labelledby', 'site-catalog-model-title');
  detail.innerHTML = `
    <form method="dialog"><button type="submit" aria-label="Закрыть">×</button></form>
    <img id="site-catalog-model-photo" alt="" decoding="async">
    <nav class="model-gallery-controls" aria-label="Фотографии модели" hidden>
      <button type="button" data-model-photo="prev" aria-controls="site-catalog-model-photo">Предыдущее фото</button>
      <output aria-live="polite"></output>
      <button type="button" data-model-photo="next" aria-controls="site-catalog-model-photo">Следующее фото</button>
    </nav>
    <div><p class="site-model-tag"></p><h2 id="site-catalog-model-title"></h2>
      <dl class="site-model-spec"><div><dt>Размер чаши</dt><dd></dd></div><div><dt>Глубина</dt><dd></dd></div></dl>
      <p class="site-model-note"></p>
      <button type="button" class="site-catalog-button" data-model-request>Подобрать под мой участок</button>
    </div>
  `;
  document.body.append(detail);
  let detailTrigger;
  detail.addEventListener('close', () => detailTrigger?.focus({ preventScroll: true }));

  let railResize;
  let activeScenario = scenarios[0];
  let activeModel;
  let detailPhotos = [];
  let detailPhotoIndex = 0;
  const mediaId = model => model.id || Number(/product-(\d+)/.exec(model.url || '')?.[1]) || null;
  const realPhotos = model => (model.gallery || []).filter(photo => photo.type === 'photo' && (photo.image || photo.src));
  const detailImage = detail.querySelector('img');
  const detailControls = detail.querySelector('.model-gallery-controls');
  const showDetailPhoto = position => {
    detailPhotoIndex = (position + detailPhotos.length) % detailPhotos.length;
    const photo = detailPhotos[detailPhotoIndex];
    detailImage.src = photo.src || photo.full || photo.image;
    if (photo.srcset) {
      detailImage.srcset = photo.srcset;
      detailImage.sizes = '(min-width:760px) 560px, calc(100vw - 24px)';
    } else {
      detailImage.removeAttribute('srcset');
      detailImage.removeAttribute('sizes');
    }
    const real = realPhotos(activeModel).length > 0;
    detailImage.toggleAttribute('data-real-photo', real);
    detailImage.style.objectFit = real && photo.fit === 'contain' && photo.width > photo.height
      ? 'var(--catalog-landscape-fit, contain)'
      : photo.fit || 'cover';
    detailImage.alt = `${activeModel.visualization ? 'Визуализация бассейна' : 'Бассейн'} ${activeModel.name}${real ? ` — фото ${detailPhotoIndex + 1} из ${detailPhotos.length}` : ''}`;
    if (real) {
      detailImage.tabIndex = 0;
      detailImage.setAttribute('role', 'button');
      detailImage.setAttribute('aria-label', `${detailImage.alt}. Открыть на весь экран`);
    } else {
      detailImage.removeAttribute('tabindex');
      detailImage.removeAttribute('role');
      detailImage.removeAttribute('aria-label');
    }
    detailControls.hidden = detailPhotos.length < 2;
    detailControls.querySelector('output').textContent = `${detailPhotoIndex + 1} / ${detailPhotos.length}`;
  };
  detailControls.addEventListener('click', event => {
    const button = event.target.closest('[data-model-photo]');
    if (!button) return;
    event.preventDefault();
    event.stopPropagation();
    showDetailPhoto(detailPhotoIndex + (button.dataset.modelPhoto === 'next' ? 1 : -1));
  });
  const openDetailPhoto = event => {
    if (!detailImage.hasAttribute('data-real-photo')) return;
    event.preventDefault();
    event.stopPropagation();
    window.FranmerOpenModelPhoto?.(mediaId(activeModel), detailPhotoIndex, detailImage);
  };
  detailImage.addEventListener('click', openDetailPhoto);
  detailImage.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') openDetailPhoto(event);
  });
  const requestForSite = (trigger, model) => window.FranmerOpenRequest(model ? 'cost' : 'selection', {
    trigger, scenario: activeScenario, model,
    image: model?.image || models[activeScenario.models[0]].image
  });
  detail.querySelector('[data-model-request]').addEventListener('click', event => requestForSite(event.currentTarget, activeModel));

  tabs.innerHTML = scenarios.map((scenario) => `
    <button id="site-catalog-tab-${scenario.id}" type="button" role="tab" aria-controls="${panel.id}">
      <img src="${scenario.tabPhoto || scenarioPhotos[scenario.id]}" alt="" loading="lazy" decoding="async">
      <i class="franmer-check" aria-hidden="true"></i><span>${scenario.label}</span>
    </button>`).join('');

  const render = (index) => {
    const scenario = activeScenario = scenarios[index];
    for (const [i, button] of [...tabs.children].entries()) {
      button.setAttribute('aria-selected', String(i === index));
      button.tabIndex = i === index ? 0 : -1;
    }
    panel.setAttribute('aria-labelledby', tabs.children[index].id);
    panel.innerHTML = `
      <div class="site-catalog-story">
        <h3>${scenario.title}</h3>
        <ul>${scenario.points.map(point => `<li>${point}</li>`).join('')}</ul>
        <button type="button" class="site-catalog-button" data-site-request>Подобрать под мой участок</button>
      </div>
      <div class="site-catalog-products">
        <div class="site-catalog-rail" tabindex="0" aria-label="Модели для выбранного сценария">
          ${scenario.models.map((key) => {
            const model = models[key];
            const photos = realPhotos(model);
            return `<article class="site-model" data-model="${key}"><figure${model.diagram ? ' class="is-diagram"' : ''} data-model-preview role="button" tabindex="0" aria-label="Подробнее о модели ${model.name}" aria-haspopup="dialog">
              <img src="${model.image}" alt="${model.diagram ? 'Схема чаши' : model.visualization ? 'Визуализация бассейна' : 'Бассейн'} ${model.name}" loading="lazy" decoding="async">
              <figcaption>${model.tag}</figcaption>
              ${photos.length ? `<span class="model-photo-count">Открыть фото${photos.length > 1 ? ` · ${photos.length}` : ''}</span>` : ''}
              </figure><div>
              <h4>${model.name}</h4><strong>${model.size}</strong><small>Глубина ${model.depth}</small><p>${model.note}</p>
              <button type="button" data-site-model="${key}" aria-haspopup="dialog">Рассчитать стоимость ↗</button>
              </div></article>`;
          }).join('')}
          ${window.FranmerCatalogLead.card(scenario)}
        </div>
        <div class="site-catalog-controls">
          <input class="site-catalog-scrollbar" type="range" min="0" max="1000" value="0" aria-label="Прокрутка моделей бассейнов">
        </div>
      </div>`;
    panel.querySelectorAll('.site-model:not(.site-catalog-lead)').forEach(card => {
      const model = models[card.dataset.model];
      const image = card.querySelector('figure img');
      if (model.srcset) {
        image.srcset = model.srcset;
        image.sizes = '(min-width:1200px) 28vw, (min-width:760px) 45vw, 90vw';
      }
      image.toggleAttribute('data-real-photo', realPhotos(model).length > 0);
      image.style.objectFit = model.gallery?.[0]?.fit || (model.diagram ? 'contain' : 'cover');
    });
    panel.querySelector('[data-site-request]').addEventListener('click', event => requestForSite(event.currentTarget));
    const rail = panel.querySelector('.site-catalog-rail');
    const scrollbar = panel.querySelector('.site-catalog-scrollbar');
    const syncRail = () => {
      const maximum = rail.scrollWidth - rail.clientWidth;
      scrollbar.disabled = maximum <= 1;
      scrollbar.closest('.site-catalog-controls').hidden = rail.children.length <= 2 || maximum <= 1;
      scrollbar.value = maximum > 0 ? String(Math.round(rail.scrollLeft / maximum * 1000)) : '0';
    };
    scrollbar.addEventListener('input', () => {
      rail.scrollLeft = (rail.scrollWidth - rail.clientWidth) * Number(scrollbar.value) / 1000;
    });
    railResize?.disconnect();
    railResize = new ResizeObserver(syncRail);
    railResize.observe(rail);
    rail.addEventListener('scroll', syncRail, { passive: true });
    syncRail();
  };

  for (const [index, button] of [...tabs.children].entries()) {
    button.addEventListener('click', () => render(index));
    button.addEventListener('keydown', (event) => {
      const positions = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: scenarios.length - 1 };
      if (!Object.hasOwn(positions, event.key)) return;
      event.preventDefault();
      const next = (positions[event.key] + scenarios.length) % scenarios.length;
      render(next);
      tabs.children[next].focus();
    });
  }
  const openModel = (model, trigger) => {
    const depth = String(model.depth || '').trim();
    model = { ...model, depth: depth && !/м(?:\s|$)/u.test(depth) ? `${depth} м` : depth };
    detailTrigger = trigger;
    activeModel = model;
    detailPhotos = realPhotos(model);
    if (!detailPhotos.length) detailPhotos = [{image: model.image, fit: model.diagram ? 'contain' : 'cover'}];
    showDetailPhoto(0);
    detail.querySelector('h2').textContent = model.name;
    detail.querySelector('.site-model-tag').textContent = model.tag;
    const [size, depthValue] = detail.querySelectorAll('dd');
    size.textContent = model.size;
    depthValue.textContent = model.depth;
    detail.querySelector('.site-model-note').textContent = model.note;
    detail.showModal();
  };
  window.FranmerOpenModel = openModel;
  panel.addEventListener('click', event => {
    const card = event.target.closest('.site-model');
    if (!card || card.classList.contains('site-catalog-lead')) return;
    const preview = event.target.closest('[data-model-preview]');
    if (preview) {
      openModel(models[card.dataset.model], preview);
      return;
    }
    requestForSite(card.querySelector('[data-site-model]'), models[card.dataset.model]);
  });
  panel.addEventListener('keydown', event => {
    const preview = event.target.closest('[data-model-preview]');
    if (!preview || !['Enter', ' '].includes(event.key)) return;
    event.preventDefault();
    const card = preview.closest('.site-model');
    openModel(models[card.dataset.model], preview);
  });
  render(0);
  if (location.hash === '#catalog') requestAnimationFrame(() => catalog.scrollIntoView({ block: 'start' }));
})();
