(() => {
  if (!matchMedia('(max-width: 1199px)').matches) return;
  const preparedRails = new WeakSet();

  function setText(element, text) {
    if (element && element.textContent !== text) element.textContent = text;
  }

  function prepareHero() {
    const hero = document.querySelector('#app .hero-figma');
    if (!hero || hero.dataset.mobilePrepared) return;
    hero.dataset.mobilePrepared = 'true';
    const lines = hero.querySelectorAll('.figma-hero-list li');
    ['Подберём чашу под участок и бюджет', 'Установим и запустим под ключ', 'Обучим уходу и поможем с сервисом'].forEach((text, index) => setText(lines[index], text));
    setText(hero.querySelector('.figma-primary'), 'Подобрать бассейн за 4 шага');
    setText(hero.querySelector('.figma-secondary'), 'Посмотреть готовые бассейны');
    const cards = hero.querySelector('.figma-hero-cards');
    if (cards) {
      const proof = document.createElement('section');
      proof.className = 'mobile-hero-proof';
      proof.setAttribute('aria-label', 'Опыт, гарантия и отзывы FRANMER');
      proof.append(cards);
      hero.after(proof);
    }
  }

  function prepareShuttle() {
    const visual = document.querySelector('#app #shuttle .shuttle-main');
    if (!visual || visual.dataset.mobilePrepared) return;
    visual.dataset.mobilePrepared = 'true';
    const video = document.createElement('video');
    video.src = 'assets/shuttle-video.mp4';
    video.poster = visual.querySelector('img')?.getAttribute('src') || '';
    video.autoplay = true;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.controls = true;
    video.preload = 'metadata';
    video.setAttribute('aria-label', 'Видео выездного шоурума FRANMER SHUTTLE');
    visual.replaceChildren(video);
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      }
    }, { rootMargin: '180px' });
    observer.observe(video);
  }

  function prepareNearbyForm() {
    const section = document.querySelector('#app #installed');
    const form = section?.querySelector('form[data-installed-form]');
    if (!form) return;
    const dialog = document.createElement('dialog');
    dialog.className = 'mobile-nearby-dialog';
    dialog.setAttribute('aria-label', 'Получить адреса ближайших установленных бассейнов');
    const close = document.createElement('button');
    close.type = 'button';
    close.textContent = '×';
    close.setAttribute('aria-label', 'Закрыть форму адресов');
    close.addEventListener('click', () => dialog.close());
    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'mobile-nearby-trigger';
    trigger.textContent = 'Получить адреса ближайших установленных бассейнов';
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.addEventListener('click', () => dialog.showModal());
    dialog.addEventListener('close', () => trigger.focus({ preventScroll: true }));
    setText(form.querySelector('button[type="submit"]'), 'Получить адреса бассейнов');
    form.before(trigger);
    dialog.append(close, form);
    document.body.append(dialog);
  }

  function prepareFooter() {
    const footer = document.querySelector('#app .footer-inner');
    if (!footer || footer.dataset.mobilePrepared) return;
    footer.dataset.mobilePrepared = 'true';
    const oldLogo = footer.querySelector('.logo');
    const brand = document.createElement('div');
    brand.className = 'mobile-footer-brand';
    const link = document.createElement('a');
    link.href = '#top';
    link.setAttribute('aria-label', 'FRANMER — наверх');
    const logo = document.createElement('img');
    logo.src = 'assets/459-1007-imgLogo-dc4eb.svg';
    logo.alt = 'FRANMER';
    link.append(logo);
    const text = document.createElement('p');
    text.innerHTML = 'Производство и установка<br>композитных бассейнов<br>с 2003 года';
    brand.append(link, text);
    oldLogo?.replaceWith(brand);
    const navigation = document.createElement('nav');
    navigation.className = 'mobile-footer-nav';
    navigation.setAttribute('aria-label', 'Разделы сайта');
    for (const [name, href] of [['Каталог', '#catalog'], ['Выездной шоурум', '#shuttle'], ['О нас', '#process'], ['Отзывы', '#reviews']]) {
      const item = document.createElement('a');
      item.textContent = name;
      item.href = href;
      navigation.append(item);
    }
    brand.after(navigation);
    const contact = document.createElement('a');
    contact.href = 'tel:+74951874804';
    contact.textContent = '+7 (495) 187-48-04';
    contact.className = 'contacts-phone';
    navigation.after(contact);
    const credit = document.createElement('div');
    credit.className = 'mobile-footer-credit';
    credit.innerHTML = '<img src="assets/459-1007-imgGroup-41d45.svg" alt="TFA"><span>Разработка сайта</span>';
    footer.append(credit);
  }

  function refine() {
    prepareHero();
    prepareShuttle();
    prepareNearbyForm();
    prepareFooter();
    for (const rail of document.querySelectorAll('#app .franmer-mobile-rail, #app .site-catalog-rail, #app .equipment-cards, #app .popular-grid, #app .path-stage-rail, #app .franmer-review-cards, #app .water-types, #app .promo-grid, #app .franmer-story-rail, #app .team-departments-viewport')) {
      if (preparedRails.has(rail)) continue;
      preparedRails.add(rail);
      requestAnimationFrame(() => requestAnimationFrame(() => { rail.scrollLeft = 0; }));
    }
    for (const toggle of document.querySelectorAll('#app .popular-view-bowl[hidden]')) toggle.hidden = false;
    const heading = document.querySelector('#app .quiz-heading');
    if (heading && !heading.querySelector('.mobile-quiz-discount')) {
      const discount = document.createElement('p');
      discount.className = 'mobile-quiz-discount';
      discount.textContent = 'И получите скидку 5%';
      heading.append(discount);
    }
    const budgetItems = document.querySelectorAll('.franmer-site-quiz .quiz-budget li');
    setText(budgetItems[0], 'Подробная смета');
    setText(budgetItems[1], 'Сроки под ключ');
    const discountValue = budgetItems[2]?.querySelector('#quiz-result-discount');
    if (discountValue && !budgetItems[2].textContent.startsWith('Фиксация скидки')) {
      budgetItems[2].replaceChildren(document.createTextNode('Фиксация скидки '), discountValue);
    }
    for (const title of document.querySelectorAll('#app .promo-card h3')) {
      if (title.textContent.includes('— до 25%') && !title.querySelector('.mobile-offer-saving')) {
        title.replaceChildren(document.createTextNode('Зимние скидки на бассейны FRANMER'));
        const saving = document.createElement('span');
        saving.className = 'mobile-offer-saving';
        saving.textContent = '— до 25%';
        title.append(saving);
      }
    }
    const department = document.querySelector('#app .team-departments-summary strong');
    if (department?.textContent === 'Устанавливаем и подключаем системы') department.innerHTML = 'Устанавливаем<br>и подключаем системы';
    const production = document.querySelector('#app .production-intro h2');
    if (production && production.textContent.includes('ТОП-5крупнейших')) production.innerHTML = production.innerHTML.replace('ТОП-5', 'ТОП-5 ');
    for (const button of document.querySelectorAll('#app button, #app a, dialog button')) {
      const textNodes = document.createTreeWalker(button, NodeFilter.SHOW_TEXT);
      let node;
      while ((node = textNodes.nextNode())) {
        if (node.textContent.includes('↗')) node.textContent = node.textContent.replace(/\s*↗/g, '');
      }
    }
  }

  let scheduled = false;
  function schedule() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => { scheduled = false; refine(); });
  }
  new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true });
  schedule();
})();
