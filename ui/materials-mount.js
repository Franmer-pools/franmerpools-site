(async () => {
  const desktop = matchMedia('(min-width:1200px)').matches;
  const finish = document.querySelector(desktop ? '[data-node-id="258:19"]' : '#app #config');
  const equipment = document.querySelector(desktop ? '[data-node-id="265:96"]' : '#app .equipment-section');
  if (!finish || !equipment) return;
  try {
    const response = await fetch('materials-content.html?v=20261225-legche');
    if (!response.ok) throw new Error('materials content unavailable');
    const template = document.createElement('template');
    template.innerHTML = await response.text();
    const palette = template.content.querySelector('#pool-finishes');
    const systems = template.content.querySelector('#pool-equipment');
    const dialog = template.content.querySelector('#materials-dialog');
    const anchor = document.createElement('span');
    anchor.id = 'config';
    palette.prepend(anchor);
    dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
    document.body.append(dialog);
    finish.replaceWith(palette);
    equipment.replaceWith(systems);
    // Видео грузится и играет, только когда до него долистали.
    const shuttle = palette.querySelector('.appearance-capture-shuttle video');
    if (shuttle) {
      new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) shuttle.play().catch(() => {});
          else shuttle.pause();
        }
      }, { rootMargin: '300px' }).observe(shuttle);
    }
    const restore = () => {
      palette.replaceWith(finish);
      systems.replaceWith(equipment);
      dialog.remove();
    };
    const script = document.createElement('script');
    script.src = 'materials-flow.js?v=20261119-coatings';
    script.onload = () => {
      if (!palette.querySelector('.finish-swatch') || !systems.querySelector('.equipment-card')) restore();
      if (location.hash === '#config') palette.scrollIntoView();
    };
    script.onerror = restore;
    document.head.append(script);
  } catch (error) {
    console.error('Не удалось загрузить подбор материалов', error);
  }
})();
