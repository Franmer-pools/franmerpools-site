(() => {
  const root = document.querySelector('.hero-review-design');
  if (!root) return;
  const tabs = [...root.querySelectorAll('[data-hero-review-tab]')];
  for (const source of ['yandex', 'otzovik']) {
    const panel = document.getElementById('hero-review-panel-' + source);
    const rail = panel.querySelector('.yandex-review-grid');
    if (source === 'otzovik') rail.replaceChildren();
    rail.tabIndex = 0;
    rail.setAttribute('aria-label', 'Отзывы клиентов, горизонтальная прокрутка');
    for (const [index, item] of (window.FranmerReviewImages?.[source] || []).entries()) {
      const card = window.FranmerCreateReviewCard(item, index, source, 'yandex-review-card');
      rail.append(card);
    }
  }

  function select(tab) {
    for (const item of tabs) {
      const active = item === tab;
      item.setAttribute('aria-selected', String(active));
      item.tabIndex = active ? 0 : -1;
      document.getElementById(item.getAttribute('aria-controls')).hidden = !active;
    }
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => select(tab));
    tab.addEventListener('keydown', event => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const next = event.key === 'Home' ? tabs[0] : event.key === 'End' ? tabs.at(-1) : tabs[(index + 1) % tabs.length];
      select(next);
      next.focus();
    });
  });
})();
