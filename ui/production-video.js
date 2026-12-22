(() => {
  const source = 'https://rutube.ru/play/embed/391c9835ed5d7df6cb9137300453ffec/';
  const mount = (container, className) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = className;
    button.setAttribute('aria-label', 'Воспроизвести видео о производстве FRANMER');
    button.addEventListener('click', () => {
      const frame = document.createElement('iframe');
      frame.src = source;
      frame.title = 'Производство бассейнов FRANMER — видео RuTube';
      frame.allow = 'clipboard-write; autoplay; fullscreen';
      frame.allowFullscreen = true;
      frame.referrerPolicy = 'strict-origin-when-cross-origin';
      frame.className = 'franmer-production-frame';
      button.replaceWith(frame);
    });
    container.append(button);
  };
  const mobile = document.querySelector('.production-visual');
  if (mobile) mount(mobile, 'franmer-production-play-mobile');
  const canvas = document.getElementById('figma-desktop');
  if (canvas && matchMedia('(min-width:1200px)').matches) {
    const image = canvas.querySelector('[data-node-id="475:1310"]');
    if (image) mount(image, 'franmer-production-play-desktop');
  }
})();
