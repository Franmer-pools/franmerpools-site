(() => {
  const canvas = document.getElementById('figma-desktop');
  const desktop = matchMedia('(min-width:1200px)').matches;
  const rails = '.popular-grid,.equipment-cards,.path-stage-desktop-viewport,.team-departments-viewport,.franmer-story-rail,.franmer-review-cards,.promo-grid,.showroom-loop-desktop';
  const originals = new WeakMap();
  const mobileExpandedWidths = new WeakMap();
  function expandRails() {
    const scope = desktop ? canvas : document.getElementById('app');
    const viewportWidth = desktop ? innerWidth : document.documentElement.clientWidth;
    const scale = desktop ? viewportWidth / 1920 : 1;
    const origin = desktop ? canvas.getBoundingClientRect().left : 0;
    for (const rail of scope.querySelectorAll(rails + (desktop ? '' : ',.franmer-mobile-rail,.site-catalog-rail,.showroom-photos,.path-stage-rail'))) {
      if (rail.closest('dialog')) continue;
      // Reapplying the narrow source layout clamps a scrolled rail before it is expanded again.
      // On mobile, recalculate only for a new rail or a changed viewport.
      if (!desktop && mobileExpandedWidths.get(rail) === viewportWidth) continue;
      const previousScrollLeft = rail.scrollLeft;
      if (!originals.has(rail)) originals.set(rail, rail.getAttribute('style') || '');
      rail.setAttribute('style', originals.get(rail));
      const style = getComputedStyle(rail);
      const left = (rail.getBoundingClientRect().left - origin) / scale;
      const padding = parseFloat(style.paddingLeft) || 0;
      const margin = parseFloat(style.marginLeft) || 0;
      rail.style.width = (desktop ? 1920 : viewportWidth) + 'px';
      rail.style.maxWidth = 'none';
      rail.style.boxSizing = 'border-box';
      rail.style.marginLeft = (margin - left) + 'px';
      rail.style.paddingLeft = (padding + left) + 'px';
      rail.style.paddingRight = (padding + left) + 'px';
      if (!desktop) {
        mobileExpandedWidths.set(rail, viewportWidth);
      }
      rail.scrollLeft = previousScrollLeft;
    }
  }
  function textLinks() {
    for (const button of document.querySelectorAll('[aria-label="Реквизиты компании"], [data-contact-requisites], a[aria-label^="Написать FRANMER в"], [data-contact-channel]')) {
      if (button.classList.contains('franmer-social-link')) continue;
      button.classList.add('franmer-subtle-link');
    }
  }
  expandRails();
  textLinks();
  addEventListener('resize', expandRails, {passive:true});
  let queued = false;
  new MutationObserver(() => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {queued=false;expandRails();textLinks();});
  }).observe(document.body, {childList:true,subtree:true});
})();
