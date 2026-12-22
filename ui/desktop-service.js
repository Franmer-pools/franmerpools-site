(() => {
  const canvas = document.getElementById('figma-desktop');
  if (!canvas) return;

  const anchor = document.createElement('span');
  anchor.id = 'service';
  anchor.style.cssText = 'position:absolute;left:0;top:21480px;width:1px;height:1px;pointer-events:none';
  canvas.append(anchor);

  if (location.hash === '#service' && innerWidth >= 1200) {
    requestAnimationFrame(() => anchor.scrollIntoView({ block: 'start' }));
  }
})();
