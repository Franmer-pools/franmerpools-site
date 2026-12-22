(() => {
  const canvas = document.getElementById('figma-desktop');
  if (!canvas) return;

  const anchor = document.createElement('span');
  anchor.id = 'team';
  anchor.style.cssText = 'position:absolute;left:0;top:23590px;width:1px;height:1px;pointer-events:none';
  canvas.append(anchor);

  const ids = [
    '468:1138', '480:154', '473:1270', '481:155',
    '473:1271', '481:162', '481:167',
    '481:172', '481:173', '481:175',
    '481:176', '481:177', '481:178',
    '481:183', '481:184', '481:185',
    '481:188', '481:189', '481:190',
  ];
  const items = ids.map((id) => canvas.querySelector(`[data-node-id="${id}"]`));
  const thumb = canvas.querySelector('[data-node-id="473:1275"]');
  if (items.some((item) => !item) || !thumb) return;

  items.forEach((item) => item.classList.add('team-carousel-item'));

  const mask = document.createElement('div');
  mask.className = 'team-carousel-mask';
  mask.setAttribute('aria-hidden', 'true');
  canvas.append(mask);

  const slider = document.createElement('input');
  slider.type = 'range';
  slider.min = '0';
  slider.max = '100';
  slider.value = '0';
  slider.className = 'team-carousel-range';
  slider.setAttribute('aria-label', 'Листать сотрудников');
  canvas.append(slider);

  slider.addEventListener('input', () => {
    const progress = Number(slider.value) / 100;
    const offset = -234 * progress;
    items.forEach((item) => { item.style.transform = `translateX(${offset}px)`; });
    thumb.style.transform = `translateX(${1333 * progress}px)`;
  });

  if (location.hash === '#team' && innerWidth >= 1200) {
    requestAnimationFrame(() => anchor.scrollIntoView({ block: 'start' }));
  }
})();
