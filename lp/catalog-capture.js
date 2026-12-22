(() => {
  const copy = {
    family: { title: 'Получите полный каталог бассейнов для семейного отдыха', label: 'Семейный отдых', detail: 'Модели для всей семьи: удобный вход, разные глубины и пространство для отдыха вместе.' },
    swim: { title: 'Получите полный каталог бассейнов для плавания и тренировок', label: 'Плавание и тренировки', detail: 'Длинные чаши и компактные дорожки: размеры, варианты входа и оснащение для плавания.' },
    spa: { title: 'Получите полный каталог бассейнов для отдыха и SPA', label: 'Отдых и SPA', detail: 'Чаши с подводными сиденьями, лежаками и возможностью установки гидромассажа.' },
    sauna: { title: 'Получите полный каталог бассейнов и купелей для бани', label: 'Рядом с баней', detail: 'Купели и компактные бассейны для банной зоны: формы, глубины и варианты размещения.' },
    compact: { title: 'Получите полный каталог бассейнов для небольшого участка', label: 'Небольшой участок', detail: 'Компактные чаши: сравните габариты, полезную площадь и варианты для вашего участка.' }
  };
  const consent = () => '<label class="catalog-capture-consent franmer-consent-standard"><input type="checkbox" name="consent" required><span>Я принимаю условия <a href="/lp/policy/" target="_blank" rel="noopener">политики конфиденциальности</a></span></label>';
  const book = id => `<div class="catalog-book-scene" role="img" aria-label="Каталог бассейнов: ${copy[id].label}">
    <div class="catalog-book-pages" aria-hidden="true"><img src="assets/catalog-page59-${id}.webp" alt="" loading="lazy" decoding="async"></div><div class="catalog-book" aria-hidden="true">
      <img class="catalog-book-photo" src="${window.franmerCatalog.scenarioPhotos[id]}" alt="" loading="lazy" decoding="async">
      <div class="catalog-book-brand"><img src="assets/141-229-imgLogo-b3846.svg" alt=""></div>
      <div class="catalog-book-caption"><b>Каталог<br>бассейнов</b><span>${copy[id].label}</span></div>
    </div><span class="catalog-book-note" aria-hidden="true">Модели · размеры · оснащение</span></div>`;
  window.FranmerCatalogLead = {
    card(scenario) {
      const id = scenario.id;
      return `<article class="site-model site-catalog-lead" data-catalog="${id}">
        <figure>${book(id)}</figure>
        <div class="catalog-capture-body"><h4>${copy[id].title}</h4>
          <form data-catalog-id="${id}" data-catalog-label="${copy[id].label}" data-catalog-title="${copy[id].title}" novalidate aria-label="Запросить каталог: ${copy[id].label}">
            <label class="catalog-capture-phone"><span class="catalog-sr-only">Номер телефона</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+7 (___) ___-__-__" required></label>
            <button class="catalog-capture-submit" type="submit">Получить полный каталог <span aria-hidden="true">↗</span></button>
            ${consent()}
            <p class="catalog-form-status franmer-lead-status" role="status"></p>
          </form>
        </div></article>`;
    }
  };
})();
