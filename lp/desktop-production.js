(() => {
  const canvas = document.getElementById('figma-desktop');
  if (!canvas) return;

  const anchor = document.createElement('span');
  anchor.id = 'production-desktop';
  anchor.style.cssText = 'position:absolute;left:0;top:24870px;width:1px;height:1px;pointer-events:none';
  canvas.append(anchor);

  if (location.hash === '#production') {
    requestAnimationFrame(() => {
      const target = innerWidth >= 1200 ? anchor : document.querySelector('#production');
      target?.scrollIntoView({ block: 'start' });
    });
  }
})();
