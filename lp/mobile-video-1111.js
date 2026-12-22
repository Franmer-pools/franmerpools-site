(() => {
  if (!matchMedia('(max-width:1199px)').matches) return;

  function setText(element, value) {
    if (element && element.textContent !== value) element.textContent = value;
  }

  function prepareHero() {
    const hero = document.querySelector('#app .hero-figma');
    if (!hero || hero.dataset.videoRevision) return;
    hero.dataset.videoRevision = '1111';
    setText(hero.querySelector('.figma-primary'), 'Сконфигурировать бассейн за 4 шага');
    const promise = hero.querySelector('.figma-promise');
    if (promise) promise.innerHTML = '<strong>за 8–14 дней</strong><br>— от FRANMER — компании №1 в РФ';
  }

  function prepareQuiz() {
    setText(document.querySelector('.mobile-quiz-discount'), 'и получите скидку 5%');
    const badge = document.querySelector('#quiz-options[data-question="length"] .quiz-choice-badge');
    if (badge && !badge.closest('.quiz-choice-media')) {
      badge.closest('.quiz-choice').querySelector('.quiz-choice-media')?.append(badge);
    }
  }

  function prepareWater() {
    const panel = document.querySelector('#water-detail');
    const active = document.querySelector('[data-water][aria-selected="true"]');
    if (!panel || !active) return;
    const index = Number(active.id.split('-').at(-1));
    const copy = [
      'Вода поступает через скиммеры или переливной желоб. Схему подбираем под форму и объём чаши.',
      'Фильтр задерживает песок, пыль и мелкие частицы. Подбираем его под объём чаши.',
      'GYDRONIX контролирует pH и обеззараживание воды. Автоматика поддерживает выбранный режим.',
      'Подогрев поддерживает комфортную температуру. В GYDRONIX можно включить его заранее.'
    ];
    if (copy[index]) setText(panel.querySelector('p'), copy[index]);
  }

  function prepareReviewTabs() {
    for (const tab of document.querySelectorAll('.franmer-review-tabs [data-review-tab]')) {
      if (tab.dataset.mobileLogo) continue;
      tab.dataset.mobileLogo = 'true';
      const icon = document.createElement('i');
      icon.className = 'mobile-review-logo';
      icon.setAttribute('aria-hidden', 'true');
      const label = document.createElement('span');
      label.textContent = tab.dataset.reviewTab === 'yandex' ? 'Яндекс отзывы' : 'Отзовик';
      tab.replaceChildren(icon, label);
    }
  }

  function prepareReviewDates() {
    for (const card of document.querySelectorAll('.review-screenshot-card')) {
      const date = card.querySelector('.review-extra-meta > span:last-child');
      const excerpt = card.querySelector('p');
      if (!date || date.classList.contains('testimonials-stars') || !excerpt) continue;
      date.classList.add('review-extra-date');
      excerpt.after(date);
    }
  }

  function refine() {
    prepareHero();
    prepareQuiz();
    prepareWater();
    prepareReviewTabs();
    prepareReviewDates();
    setText(document.querySelector('.popular-selection-dialog .popular-selection-copy h3'), 'Рассчитаем выбранные модели');
    for (const button of document.querySelectorAll('.popular-selection-dialog #popular-selected button')) {
      if (button.querySelector('.mobile-selected-name')) continue;
      const name = document.createElement('span');
      name.className = 'mobile-selected-name';
      name.textContent = button.querySelector('img')?.alt || '';
      button.append(name);
    }
    const title = document.querySelector('#popular-title');
    if (title && !title.dataset.videoRevision) {
      title.dataset.videoRevision = '1111';
      title.innerHTML = 'Или выбирайте из 9<br>самых популярных<br>моделей';
    }
    const waterIntro = document.querySelector('#q4-water-types-title > p');
    if (waterIntro && !waterIntro.dataset.videoRevision) {
      waterIntro.dataset.videoRevision = '1111';
      waterIntro.innerHTML = 'Для обеих систем настроим фильтрацию,<br>обеззараживание и подогрев<br>с автоматическим управлением';
    }
    const shuttle = document.querySelector('#shuttle .shuttle-main video');
    if (shuttle && !shuttle.dataset.videoRevision) {
      shuttle.dataset.videoRevision = '1111';
      shuttle.controls = false;
      shuttle.setAttribute('muted', '');
      shuttle.setAttribute('playsinline', '');
      shuttle.setAttribute('webkit-playsinline', '');
      shuttle.disablePictureInPicture = true;
    }
    for (const rail of document.querySelectorAll('.gydronix-mobile-features, .showroom-photos')) {
      if (rail.dataset.videoRail) continue;
      rail.dataset.videoRail = 'true';
      rail.tabIndex = 0;
      rail.setAttribute('aria-label', rail.classList.contains('showroom-photos')
        ? 'Фотографии офиса, горизонтальная прокрутка'
        : 'Возможности GYDRONIX, горизонтальная прокрутка');
    }
  }

  let scheduled = false;
  function schedule() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      scheduled = false;
      refine();
    });
  }
  new MutationObserver(schedule).observe(document.body, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['hidden', 'aria-selected']
  });
  schedule();
})();
