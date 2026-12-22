(() => {
  // Native horizontal scrolling preserves trackpad momentum and touch gestures.
  // Shift + wheel supports mice on the same scrollable rails.
  const rails = '.franmer-photo-window,.popular-grid,.site-catalog-rail,.equipment-cards,.path-stage-rail,.path-stage-desktop-viewport,.team-departments-viewport,.team-departments-tabs,.franmer-story-rail,.franmer-review-cards,.franmer-mobile-rail,.promo-grid,.case-grid,.estimate-case-rail,.site-catalog-tabs,.water-tabs,.gydronix-mobile-tabs';
  if (matchMedia('(min-width:1200px)').matches) {
    const attach = (selector, kind, label) => {
      const rail = document.querySelector(selector);
      if (!rail || rail.dataset.progressAttached) return;
      rail.dataset.progressAttached = 'true';
      const progress = document.createElement('input');
      progress.type = 'range'; progress.min = '0'; progress.max = '1000'; progress.value = '0';
      progress.className = `franmer-slider-progress franmer-slider-progress-${kind}`;
      progress.setAttribute('aria-label',label);
      progress.addEventListener('input', () => {
        rail.scrollLeft = (rail.scrollWidth - rail.clientWidth) * Number(progress.value) / 1000;
      });
      const sync = () => {
        const max = rail.scrollWidth - rail.clientWidth;
        progress.disabled = max <= 1;
        progress.value = max > 1 ? String(Math.round(rail.scrollLeft / max * 1000)) : '0';
      };
      rail.parentElement.append(progress);
      rail.addEventListener('scroll',sync,{passive:true});
      new ResizeObserver(sync).observe(rail);
      new MutationObserver(sync).observe(rail,{childList:true,subtree:true});
      sync();
    };
    const mount = () => {
      attach('#equipment-cards','equipment','Прокрутка дополнительных систем');
      attach('.path-stage-desktop-viewport','process','Прокрутка этапов строительства');
      attach('.team-departments-desktop .team-departments-viewport','team','Прокрутка сотрудников');
    };
    mount();
    new MutationObserver(mount).observe(document.getElementById('figma-desktop'),{childList:true,subtree:true});
  }
  document.addEventListener('wheel', event => {
    if (event.defaultPrevented || event.ctrlKey || !event.shiftKey || event.deltaX || !event.deltaY) return;
    const rail = event.target.closest(rails);
    if (!rail || rail.scrollWidth <= rail.clientWidth) return;
    const next = Math.max(0,Math.min(rail.scrollWidth - rail.clientWidth,rail.scrollLeft + event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? rail.clientWidth : 1)));
    if (next === rail.scrollLeft) return;
    event.preventDefault();
    rail.scrollLeft = next;
  },{passive:false});
})();
