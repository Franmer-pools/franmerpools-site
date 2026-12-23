(() => {
  const originalRails = new WeakMap();
  let scheduled = false;
  const observedDialogs = new WeakSet();
  const initializedRails = new WeakSet();
  const dialogResize = new ResizeObserver(scheduleUpdate);
  function updateDialogs() {
    for (const rail of document.querySelectorAll('#equipment-cards,.franmer-offers-desktop .promo-grid')) {
      if (initializedRails.has(rail)) continue;
      initializedRails.add(rail);
      requestAnimationFrame(() => requestAnimationFrame(() => {rail.scrollLeft = 0;}));
    }
    const shuttleTitle = document.querySelector('[data-node-id="306:68"]');
    if (shuttleTitle && shuttleTitle.textContent.includes('Весь выбор бассейна')) {
      shuttleTitle.innerHTML = '<p class="leading-[70px] mb-0">Сравните материалы</p><p class="leading-[70px]">у себя на участке</p>';
    }
    const water = document.querySelector('[data-node-id="354:104"]');
    if (water && !water.dataset.q4Spacing) {
      for (const element of water.querySelectorAll('*')) {
        if (element.parentElement.closest('.q4-water-spacing')) continue;
        const style = getComputedStyle(element);
        if (style.position === 'absolute' && style.display !== 'contents') element.classList.add('q4-water-spacing');
      }
      water.dataset.q4Spacing = 'true';
    }
    const mobileTypes = document.querySelector('#app .water-types');
    if (mobileTypes && !document.getElementById('q4-water-types-title')) {
      const heading = document.createElement('header');
      heading.id = 'q4-water-types-title';
      heading.className = 'section-title';
      heading.innerHTML = '<h2><span class="blue">Два варианта чаши —</span><br>скиммерная и переливная</h2><p>Для обеих систем настроим фильтрацию, обеззараживание<br>и подогрев с автоматическим управлением</p>';
      mobileTypes.before(heading);
    }
    for (const heading of document.querySelectorAll('.shuttle-banner h3')) {
      if (heading.textContent === 'Весь выбор бассейна — у вас на участке') heading.textContent = 'Сравните материалы у себя на участке';
    }

    for (const label of document.querySelectorAll('.franmer-consent-standard')) {
      const text = label.querySelector('span');
      if (!text || !label.getBoundingClientRect().width) continue;
      text.style.fontSize = '12px';
      const available = label.clientWidth - 23;
      if (text.scrollWidth > available) text.style.fontSize = `${12 * available / text.scrollWidth * .98}px`;
    }
    for (const dialog of document.querySelectorAll('dialog[open]')) {
      if (!observedDialogs.has(dialog)) {
        observedDialogs.add(dialog);
        dialogResize.observe(dialog);
      }
      const close = dialog.querySelector('.franmer-dialog-close');
      if (close) {
        const bounds = dialog.getBoundingClientRect();
        const local = getComputedStyle(dialog).transform !== 'none';
        const compactClose = innerWidth < 1200 && dialog.matches('.franmer-quiz-dialog,.popular-selection-dialog');
        const topInset = compactClose ? 8 : 18;
        const rightInset = compactClose ? close.offsetWidth + 8 : 62;
        close.style.setProperty('position', 'fixed', 'important');
        close.style.setProperty('inset', 'auto', 'important');
        close.style.setProperty('top', `${local ? topInset : bounds.top + topInset}px`, 'important');
        close.style.setProperty('left', `${local ? bounds.width - rightInset : bounds.right - rightInset}px`, 'important');
      }
      for (const rail of dialog.querySelectorAll('.yandex-review-grid,.estimate-case-rail,.quiz-models,.franmer-story-rail')) {
        if (!['auto','scroll'].includes(getComputedStyle(rail).overflowX)) continue;
        if (!originalRails.has(rail)) originalRails.set(rail, rail.getAttribute('style') || '');
        rail.setAttribute('style', originalRails.get(rail));
        const style = getComputedStyle(rail);
        const zoom = rail.getBoundingClientRect().width / rail.offsetWidth;
        const left = (rail.getBoundingClientRect().left - dialog.getBoundingClientRect().left) / zoom;
        const margin = parseFloat(style.marginLeft) || 0;
        rail.style.width = `${dialog.clientWidth / zoom}px`;
        rail.style.maxWidth = 'none';
        rail.style.boxSizing = 'border-box';
        rail.style.marginLeft = `${margin - left}px`;
        rail.style.paddingInline = '20px';
        rail.style.scrollPaddingInline = '20px';
      }
    }
  }
  function scheduleUpdate() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => { scheduled = false; updateDialogs(); });
  }
  new MutationObserver(scheduleUpdate).observe(document.body, {childList:true,subtree:true,attributes:true,attributeFilter:['open','hidden']});
  addEventListener('resize', scheduleUpdate, {passive:true});
  document.addEventListener('animationend', event => {
    if (event.target.closest('dialog[open]')) scheduleUpdate();
  }, true);
  document.addEventListener('transitionend', event => {
    if (['transform', 'translate'].includes(event.propertyName) && event.target.closest('dialog[open]')) scheduleUpdate();
  }, true);
  scheduleUpdate();

  const targets = {
    'Каталог':['#catalog','#catalog'],
    'Бассейны':['#catalog','#catalog'],
    'Выездной шоурум':['[data-node-id="303:29"]','#shuttle'],
    'О нас':['#process-steps','#process'],
    'Отзывы':['.franmer-reviews-desktop','#reviews'],
    'Отзывы и проекты':['.franmer-reviews-desktop','#reviews']
  };
  let scrollFrame;
  function cancelScroll() { cancelAnimationFrame(scrollFrame); }
  addEventListener('wheel',cancelScroll,{passive:true});
  addEventListener('touchstart',cancelScroll,{passive:true});
  document.addEventListener('click', event => {
    const link = event.target.closest('.figma-hotspot, .figma-nav a');
    const name = link?.getAttribute('aria-label') || link?.textContent.trim();
    if (!targets[name]) return;
    const target = document.querySelector(targets[name][innerWidth >= 1200 ? 0 : 1]);
    if (!target) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    document.querySelector('.figma-nav')?.classList.remove('open');
    document.querySelector('.menu-toggle')?.setAttribute('aria-expanded','false');
    cancelScroll();
    const start = scrollY;
    const end = Math.max(0, Math.min(document.documentElement.scrollHeight-innerHeight, target.getBoundingClientRect().top+start-24));
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) {
      scrollTo({top:end,behavior:'instant'});
      return;
    }
    const started = performance.now();
    const duration = 1000;
    function frame(now) {
      const progress = Math.min(1,(now-started)/duration);
      const eased = progress < .5 ? 4*progress**3 : 1-(-2*progress+2)**3/2;
      scrollTo({top:start+(end-start)*eased,behavior:'instant'});
      if (progress < 1) scrollFrame = requestAnimationFrame(frame);
    }
    scrollFrame = requestAnimationFrame(frame);
  },true);
  document.addEventListener('click',event => {
    const offer = event.target.closest('.promo-card button');
    if (offer) {
      const card = offer.closest('.promo-card');
      event.preventDefault();
      event.stopImmediatePropagation();
      window.FranmerOpenRequest('offer', {
        trigger:offer,
        image:card.querySelector('img')?.getAttribute('src'),
        scenario:{title:card.querySelector('h3').textContent,description:card.querySelector('.promo-content p').textContent,action:offer.textContent.trim()}
      });
      return;
    }
  },true);
  document.addEventListener('click',event => {
    if (event.target.closest('button,a,input,select,img')) return;
    const card = event.target.closest('.yandex-review-card,.franmer-review-cards article');
    const button = card?.querySelector('[data-review-image]');
    if (button) button.click();
    else if (card?.querySelector('img')) card.querySelector('img').click();
  });
})();
