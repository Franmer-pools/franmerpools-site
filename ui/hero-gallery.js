(() => {
  const desktop = matchMedia('(min-width: 1200px)').matches;
  const canvas = document.getElementById('figma-desktop');
  const hero = document.querySelector('#app .hero-figma');
  if (desktop ? !canvas : !hero) return;

  const order = ["assets/q3-gallery-01.webp", "assets/q3-gallery-02.webp", "assets/q3-gallery-03.webp", "assets/q3-gallery-04.webp", "assets/q3-gallery-05.webp", "assets/q3-gallery-06.webp", "assets/q3-gallery-07.webp", "assets/q3-gallery-08.webp", "assets/q3-gallery-09.webp", "assets/q3-gallery-10.webp", "assets/q3-gallery-11.webp", "assets/q3-gallery-12.webp"];
  const section = document.createElement('section');
  section.className = 'franmer-photo-rail';
  section.setAttribute('aria-label', 'Фотографии установленных бассейнов FRANMER');
  section.innerHTML = `
    <div class="franmer-photo-window" tabindex="0" aria-label="Прокрутка фотографий бассейнов">
      <div class="franmer-photo-track">
        <div class="franmer-photo-cycle"></div>
        <div class="franmer-photo-cycle" aria-hidden="true"></div>
      </div>
    </div>

  `;

  const viewport = section.querySelector('.franmer-photo-window');
  const [original, duplicate] = section.querySelectorAll('.franmer-photo-cycle');
  for (const [index, source] of order.entries()) {
    const photo = new Image(440, 270);
    photo.alt = `Установленный бассейн FRANMER, фото ${index + 1}`;
    photo.loading = index < (desktop ? 6 : 3) ? 'eager' : 'lazy';
    photo.decoding = 'async';
    photo.sizes = '(min-width: 1200px) 23vw, (min-width: 542px) 390px, 72vw';
    photo.srcset = `${source.replace('.webp', '-preview480.webp')} 480w, ${source.replace('.webp', '-preview960.webp')} 960w`;
    photo.src = source.replace('.webp', '-preview480.webp');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'franmer-gallery-photo';
    button.dataset.fullImage = source;
    button.setAttribute('aria-label', `Открыть фотографию бассейна ${index + 1}`);
    button.append(photo);
    original.append(button);
    const copy = button.cloneNode(true);
    copy.tabIndex = -1;
    copy.querySelector('img').alt = '';
    duplicate.append(copy);
  }

  if (desktop) {
    for (let id = 282; id <= 292; id++) canvas.querySelector(`[data-node-id="141:${id}"]`)?.remove();
    canvas.append(section);
    viewport.scrollLeft = 154;
  } else {
    hero.after(section);
  }

  const lightbox = document.createElement('dialog');
  lightbox.className = 'franmer-gallery-lightbox';
  lightbox.setAttribute('aria-label', 'Фотография установленного бассейна');
  lightbox.innerHTML = '<button type="button" aria-label="Закрыть фотографию">×</button><img alt="">';
  document.body.append(lightbox);
  let opener;
  let activeImageSource = '';
  viewport.addEventListener('click', event => {
    const button = event.target.closest('.franmer-gallery-photo');
    if (!button) return;
    opener = button;
    const image = button.querySelector('img');
    const viewer = lightbox.querySelector('img');
    viewer.src = image.currentSrc || image.src;
    viewer.alt = image.alt || 'Установленный бассейн FRANMER';
    activeImageSource = button.dataset.fullImage;
    lightbox.showModal();
    const fullImage = new Image();
    const source = activeImageSource;
    fullImage.decoding = 'async';
    fullImage.fetchPriority = 'high';
    fullImage.src = source;
    fullImage.decode().then(() => {
      if (lightbox.open && activeImageSource === source) viewer.src = fullImage.src;
    }).catch(() => {
      // Keep the visible preview if the full-resolution image cannot load.
    });
  });
  lightbox.querySelector('button').addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('close', () => {
    activeImageSource = '';
    opener?.focus({preventScroll:true});
  });

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = reducedMotion.matches;
  let onscreen = false;
  let lastManual = -Infinity;
  let frame = 0;
  let lastTime = 0;
  let fraction = 0;
  const animate = (time) => {
    frame = 0;
    if (!onscreen || paused || document.hidden) return;
    const elapsed = lastTime ? Math.min(time - lastTime, 48) : 0;
    lastTime = time;
    if (!document.querySelector('dialog[open]') && time - lastManual > 1200) {
      fraction += elapsed * .035;
      const pixels = Math.floor(fraction);
      if (pixels) {
        fraction -= pixels;
        const cycleWidth = original.offsetWidth;
        if (cycleWidth) viewport.scrollLeft = (viewport.scrollLeft + pixels) % cycleWidth;
      }
    }
    frame = requestAnimationFrame(animate);
  };
  const sync = () => {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    lastTime = 0;
    if (onscreen && !paused && !document.hidden) frame = requestAnimationFrame(animate);
  };
  const manual = () => {
    lastManual = performance.now();
    paused = true;
    sync();
  };
  for (const event of ['pointerdown', 'touchstart', 'touchend', 'wheel', 'keydown', 'franmer:manual-scroll']) {
    viewport.addEventListener(event, manual, { passive: true });
  }
  reducedMotion.addEventListener('change', (event) => { paused = event.matches; sync(); });
  document.addEventListener('visibilitychange', sync);
  new IntersectionObserver(([entry]) => { onscreen = entry.isIntersecting; sync(); }).observe(section);
})();
