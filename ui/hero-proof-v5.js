(() => {
  const loaded = new Map();
  const loadScript = (src) => {
    if (!loaded.has(src)) {
      loaded.set(src, new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = src;
        script.onload = resolve;
        script.onerror = () => { script.remove(); loaded.delete(src); reject(new Error(src)); };
        document.head.append(script);
      }));
    }
    return loaded.get(src);
  };

  const openers = [
    ['[data-node-id="141:473"], .figma-stat-blue', '[data-node-id="179:108"], [data-node-id="141:475"]',
      '3000+ бассейнов — карта проектов', 'hero-project-map.html?v=20261229-bezmest', 'project-map-title', 'map'],
    ['[data-node-id="141:459"], .figma-rating', '[data-node-id="141:457"]',
      'Рейтинг 5,0 на Яндексе — читать отзывы', 'hero-review-content.html', 'hero-reviews-title', 'reviews'],
    ['#figma-desktop a[aria-label="Посмотреть установленные бассейны"], .figma-hero-actions .figma-secondary', null,
      'Посмотреть установленные бассейны', 'hero-realized.html?v=20261229-bezmest', 'realized-title', 'projects'],
  ];

  for (const [selector, extra, label, source, titleId, kind] of openers) {
    const primary = document.querySelector(selector);
    if (!primary) continue;
    const triggers = [primary, ...(extra ? document.querySelectorAll(extra) : [])];
    const dialog = document.createElement('dialog');
    dialog.className = 'franmer-proof-dialog';
    dialog.dataset.kind = kind;
    dialog.setAttribute('aria-label', label);
    dialog.innerHTML = '<form method="dialog"><button type="submit" aria-label="Закрыть">×</button></form><div class="franmer-proof-content"></div>';
    document.body.append(dialog);
    const content = dialog.querySelector('.franmer-proof-content');
    let initialized;
    const open = () => {
      if (dialog.open) return;
      dialog.showModal();
      if (initialized) return;
      content.textContent = 'Загрузка…';
      content.inert = true;
      content.setAttribute('aria-busy', 'true');
      initialized = fetch(source + '?v=20261109-q2').then((response) => {
        if (!response.ok) throw new Error(source);
        return response.text();
      }).then(async (html) => {
        content.innerHTML = html;
        if (kind === 'map') {
          if (!document.querySelector('[data-hero-leaflet]')) {
            const css = document.createElement('link');
            css.rel = 'stylesheet';
            css.href = 'vendor/leaflet/leaflet.css';
            css.dataset.heroLeaflet = '';
            document.head.append(css);
          }
          await Promise.all([loadScript('vendor/leaflet/leaflet.js'), loadScript('project-map-data.js')]);
          await loadScript('hero-project-map.js?v=20261229-bezmest');
        } else if (kind === 'reviews') {
          await loadScript('hero-review-tabs.js?v=20261110-q4');
        } else if (kind === 'projects') {
          await loadScript('hero-realized.js?v=20261109-q2');
        }
        dialog.setAttribute('aria-labelledby', titleId);
        content.inert = false;
        content.removeAttribute('aria-busy');
      }).catch(() => {
        initialized = null;
        content.textContent = 'Не удалось загрузить данные. Закройте окно и попробуйте ещё раз.';
        content.inert = false;
        content.removeAttribute('aria-busy');
      });
    };

    primary.setAttribute('role', 'button');
    primary.setAttribute('aria-label', label);
    primary.setAttribute('aria-haspopup', 'dialog');
    primary.tabIndex = 0;
    for (const trigger of triggers) {
      trigger.classList.add('hero-proof-trigger');
      trigger.addEventListener('click', (event) => {
        if (kind === 'projects') {
          event.preventDefault();
          event.stopImmediatePropagation();
        }
        open();
      }, kind === 'projects');
    }
    primary.addEventListener('keydown', (event) => {
      if (!['Enter', ' '].includes(event.key)) return;
      event.preventDefault();
      open();
    });
    dialog.addEventListener('click', (event) => {
      if (event.target !== dialog) return;
      const box = dialog.getBoundingClientRect();
      if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
    });
    dialog.addEventListener('close', () => {
      if (primary.matches(':focus-visible')) primary.blur();
    });
  }
})();
