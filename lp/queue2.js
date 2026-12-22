(() => {
  const desktop = matchMedia('(min-width:1200px)').matches;
  const canvas = document.getElementById('figma-desktop');
  const figma = id => canvas.querySelector(`[data-node-id="${id}"]`);

  const winter = {
    title: 'Зимние скидки на бассейны FRANMER — до 25%',
    text: 'Бесплатное хранение бассейна на фабрике до 1 июня 2027 года. Первоначальный взнос — от 30%.',
    action: 'Рассчитать зимнее предложение'
  };

  function addOffers() {
    let rail = document.querySelector('#app .promo-grid');
    if (desktop) {
      const banners = ['325:245', '325:250', '325:260'].map(figma);
      const images = ['480:19', '2043:15', '480:51'].map(id => figma(id)?.querySelector('img')?.getAttribute('src'));
      if (banners.some(item => !item) || images.some(item => !item)) return;
      const data = [
        ['Зимнее предложение', winter.title, winter.text, winter.action],
        ['Семейный формат', 'Вечерний бассейн. Подсветка в подарок', 'При заказе бассейна под ключ добавим комплект подводного освещения. Подберём светильники и управление под вашу чашу.', 'Рассчитать с подсветкой'],
        ['Поддержка после запуска', 'Первая консервация в подарок', 'Подготовим чашу и оборудование к первому зимнему сезону после установки бассейна под ключ.', 'Рассчитать с консервацией']
      ];
      const section = document.createElement('section');
      section.className = 'promos franmer-offers-desktop';
      section.setAttribute('aria-label', 'Специальные предложения');
      section.innerHTML = `<div class="promo-grid">${data.map(([tag,title,text,action],index) => `<article class="promo-card"><img src="${images[index]}" alt="" loading="lazy"><div class="promo-shade"></div><div class="promo-content"><span class="glass-tag">${tag}</span><h3>${title.replace('бассейн. Подсветка', 'бассейн.<br> Подсветка')}</h3><p>${text}</p><button class="btn" type="button" data-offer="${action}">${action}</button></div></article>`).join('')}</div>`;
      canvas.append(section);
      rail = section.querySelector('.promo-grid');
      for (const banner of banners) banner.style.setProperty('display', 'none', 'important');
      const backdrop = figma('483:3457');
      if (backdrop) backdrop.style.height = '1175px';
      const originalStyles = new WeakMap();
      const shift = () => {
        for (const node of canvas.querySelectorAll('.franmer-layout-shift')) {
          node.classList.remove('franmer-layout-shift');
          const original = originalStyles.get(node);
          node.style.top = original?.top || '';
          node.style.height = original?.height || '';
          node.style.bottom = original?.bottom || '';
          node.style.removeProperty('translate');
        }
        const origin = canvas.getBoundingClientRect().top;
        const scale = innerWidth / 1920;
        const popularHeight = document.getElementById('popular-pools')?.offsetHeight || 1369;
        for (const node of canvas.querySelectorAll('*')) {
          if (node.parentElement.closest('.franmer-layout-shift')) continue;
          const style = getComputedStyle(node);
          if (style.position !== 'absolute' || style.display === 'contents' || style.display === 'none') continue;
          const top = (node.getBoundingClientRect().top - origin) / scale;
          const compactGap = top >= 7756 ? 25 : 0;
          const removedCapture = top >= 6400 ? 2214 - popularHeight : 0;
          const offersGap = top >= 15830 ? 1190 : 0;
          const casesGap = top >= 28890 ? 140 : 0;
          const processGap = top >= 21500 ? 142 : 0;
          const offset = compactGap - removedCapture - offersGap - casesGap - processGap;
          if (!offset) continue;
          if (!originalStyles.has(node)) originalStyles.set(node, {
            top: node.style.top, height: node.style.height, bottom: node.style.bottom
          });
          // Percentage insets constrain height as well as position. Keep the
          // measured height when moving the element to the revised section.
          if (String(node.className).includes('inset-[')) {
            node.style.height = style.height;
            node.style.bottom = 'auto';
          }
          node.classList.add('franmer-layout-shift');
          node.style.top = `${parseFloat(style.top) + offset}px`;
        }
        document.getElementById('figma-desktop-shell').style.height = `${(33638 + 25 - (2214 - popularHeight) - 1190 - 140 - 98 - 142) * innerWidth / 1920}px`;
      };
      shift();
      addEventListener('resize', shift, { passive: true });
      new MutationObserver(() => requestAnimationFrame(shift)).observe(canvas, { childList: true, subtree: true });
    } else if (rail) {
      const first = rail.querySelector('.promo-card');
      first.querySelector('h3').textContent = winter.title;
      first.querySelector('p').textContent = winter.text;
    }
    if (!rail) return;
    rail.tabIndex = 0;
    rail.setAttribute('aria-label', 'Акции, горизонтальная прокрутка');
    const cards = [...rail.children];
    const controls = document.createElement('div');
    controls.className = 'franmer-offer-controls';
    controls.innerHTML = '<button type="button" aria-label="Предыдущая акция">‹</button><div aria-label="Акции"></div><button type="button" aria-label="Следующая акция">›</button>';
    const dots = controls.querySelector('div');
    const [prev, next] = controls.querySelectorAll('button');
    let index = 0;
    const left = card => (card.getBoundingClientRect().left - rail.getBoundingClientRect().left) / (desktop ? innerWidth / 1920 : 1) + rail.scrollLeft;
    const go = target => rail.scrollTo({ left: left(cards[target]) - left(cards[0]), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    cards.forEach((card, item) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.setAttribute('aria-label', `Акция ${item + 1}: ${card.querySelector('h3').textContent}`);
      dot.addEventListener('click', () => go(item));
      dots.append(dot);
    });
    function sync() {
      index = cards.reduce((best, card, i) => Math.abs(left(card) - left(cards[0]) - rail.scrollLeft) < Math.abs(left(cards[best]) - left(cards[0]) - rail.scrollLeft) ? i : best, 0);
      [...dots.children].forEach((dot, item) => dot.setAttribute('aria-current', String(index === item)));
      prev.disabled = rail.scrollLeft < 2;
      next.disabled = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2;
    }
    prev.addEventListener('click', () => go(Math.max(0, index - 1)));
    next.addEventListener('click', () => go(Math.min(cards.length - 1, index + 1)));
    rail.addEventListener('scroll', sync, { passive: true });
    rail.after(controls);
    sync();
    new ResizeObserver(sync).observe(rail);
  }

  const lightbox = document.createElement('dialog');
  lightbox.className = 'franmer-review-lightbox';
  lightbox.setAttribute('aria-label', 'Оригинальный скриншот отзыва');
  lightbox.innerHTML = '<form method="dialog"><button aria-label="Закрыть скриншот">×</button></form><img alt="Скриншот отзыва в исходном разрешении">';
  document.body.append(lightbox);
  let reviewTrigger;
  lightbox.addEventListener('close', () => reviewTrigger?.focus({ preventScroll: true }));
  document.addEventListener('click', event => {
    const trigger = event.target.closest('[data-review-image], .hero-review-design article img');
    if (!trigger) return;
    const src = trigger.dataset.reviewImage || trigger.getAttribute('src');
    if (!src?.startsWith('assets/')) return;
    event.preventDefault();
    reviewTrigger = trigger;
    lightbox.querySelector('img').src = src;
    lightbox.showModal();
  });

  function addMapIcons() {
    for (const input of document.querySelectorAll('.installed-channels input, .popular-contact-channels input')) {
      const caption = input.nextElementSibling;
      if (!caption || caption.querySelector('i')) continue;
      const icon = document.createElement('i');
      const type = input.value.toLowerCase() === 'смс' ? 'sms' : input.value.toLowerCase();
      icon.className = 'franmer-channel-icon channel-' + type;
      icon.setAttribute('aria-hidden', 'true');
      caption.append(icon);
    }
  }
  addMapIcons();
  new MutationObserver(addMapIcons).observe(document.body, { childList: true, subtree: true });

  if (desktop) {
    const compactBadge = [...canvas.querySelectorAll('[data-node-id]')].find(node => node.className.includes('size-[200px]') && node.className.includes('from-[#364fd8]'));
    if (compactBadge) compactBadge.style.borderColor = 'transparent';
    const cases = [...canvas.querySelectorAll('p')].filter(node => /Разбор выпол(?:н)?енных этапов|Фото, модель и срок/.test(node.textContent));
    for (const node of cases) {
      node.style.setProperty('display','none','important');
      const parent = node.parentElement;
      if (parent.children.length <= 4 && parent.dataset.name === 'btn') parent.style.setProperty('display','none','important');
    }
  } else {
    const requisites = document.querySelector('[data-contact-requisites]');
    requisites?.addEventListener('click', () => {
      const content = document.getElementById('contacts-requisites');
      content.hidden = !content.hidden;
      requisites.setAttribute('aria-expanded', String(!content.hidden));
      requisites.querySelector('b').textContent = content.hidden ? '+' : '−';
    });
    for (const rail of document.querySelectorAll('#app :is(.benefit-grid, .shuttle-features, .advantage-grid, .service-grid, .production-stats, .case-grid)')) {
      rail.classList.add('franmer-mobile-rail');
      rail.tabIndex = 0;
      rail.setAttribute('aria-label', 'Карточки, горизонтальная прокрутка');
    }
  }
  addOffers();
})();
