(() => {
  if (!matchMedia('(min-width:1200px)').matches) return;

  const railSelector = '.franmer-photo-window,.site-catalog-rail,#popular-grid,.path-stage-desktop-viewport,.franmer-reviews-desktop .franmer-story-rail,.franmer-reviews-desktop .franmer-review-cards';
  const prepared = new WeakSet();
  const reducedMotion = matchMedia('(prefers-reduced-motion:reduce)');
  const interactive = 'input,textarea,select,label,a,[role="switch"],button:not(.franmer-gallery-photo):not([data-story]):not(.franmer-review-enlarge)';

  function firstCard(rail) {
    return rail.querySelector('.franmer-gallery-photo,.path-stage-desktop,article');
  }

  function move(rail, direction) {
    const card = firstCard(rail);
    if (!card) return;
    const gap = parseFloat(getComputedStyle(card.parentElement).columnGap) || 0;
    rail.dispatchEvent(new Event('franmer:manual-scroll'));
    rail.scrollBy({
      left: direction * (card.offsetWidth + gap),
      behavior: reducedMotion.matches ? 'auto' : 'smooth',
    });
  }

  function button(label, symbol, rail, direction) {
    const control = document.createElement('button');
    control.type = 'button';
    control.className = 'desktop-carousel-button';
    control.setAttribute('aria-label', label);
    control.textContent = symbol;
    control.addEventListener('click', () => move(rail, direction));
    return control;
  }

  function addControls(rail) {
    let controls;
    let previousLabel;
    let nextLabel;

    if (rail.matches('.franmer-photo-window')) {
      controls = document.createElement('div');
      controls.className = 'desktop-carousel-controls desktop-carousel-gallery';
      rail.after(controls);
      previousLabel = 'Предыдущие фотографии бассейнов';
      nextLabel = 'Следующие фотографии бассейнов';
    } else if (rail.matches('.site-catalog-rail')) {
      controls = rail.parentElement.querySelector('.site-catalog-controls');
      controls.classList.add('desktop-carousel-catalog');
      previousLabel = 'Предыдущие модели выбранного направления';
      nextLabel = 'Следующие модели выбранного направления';
    } else if (rail.matches('.franmer-story-rail,.franmer-review-cards')) {
      const section = rail.closest('section');
      const kind = rail.matches('.franmer-story-rail') ? 'desktop-carousel-stories' : 'desktop-carousel-reviews';
      section.querySelector(`:scope > .${kind}`)?.remove();
      controls = document.createElement('div');
      controls.className = `desktop-carousel-controls ${kind}`;
      section.append(controls);
      previousLabel = rail.matches('.franmer-story-rail') ? 'Предыдущие видеоотзывы' : 'Предыдущие отзывы';
      nextLabel = rail.matches('.franmer-story-rail') ? 'Следующие видеоотзывы' : 'Следующие отзывы';
    } else {
      return;
    }

    const previous = button(previousLabel, '‹', rail, -1);
    const next = button(nextLabel, '›', rail, 1);
    controls.prepend(previous);
    controls.append(next);

    const sync = () => {
      const maximum = rail.scrollWidth - rail.clientWidth;
      previous.disabled = rail.scrollLeft <= 2;
      next.disabled = rail.scrollLeft >= maximum - 2;
      controls.hidden = maximum <= 1;
    };
    rail.addEventListener('scroll', sync, { passive: true });
    new ResizeObserver(sync).observe(rail);
    new MutationObserver(sync).observe(rail, { childList: true, subtree: true });
    sync();
  }

  function prepare(rail) {
    if (prepared.has(rail)) return;
    prepared.add(rail);
    rail.classList.add('franmer-desktop-drag-rail');
    if (!rail.hasAttribute('tabindex')) rail.tabIndex = 0;
    addControls(rail);

    let drag = null;
    let suppressClickUntil = 0;

    const pointerMove = (event) => {
      if (!drag || drag.id !== event.pointerId) return;
      const distance = event.clientX - drag.x;
      if (!drag.moved && Math.abs(distance) < 6) return;
      if (!drag.moved) {
        drag.moved = true;
        rail.classList.add('is-desktop-rail-dragging');
        rail.setPointerCapture(event.pointerId);
        rail.dispatchEvent(new Event('franmer:manual-scroll'));
      }
      event.preventDefault();
      rail.scrollLeft = Math.max(0, Math.min(rail.scrollWidth - rail.clientWidth, drag.left - distance / drag.scale));
    };

    const finish = (event) => {
      if (!drag || drag.id !== event.pointerId) return;
      const completed = drag;
      drag = null;
      document.removeEventListener('pointermove', pointerMove);
      document.removeEventListener('pointerup', finish);
      document.removeEventListener('pointercancel', finish);
      rail.classList.remove('is-desktop-rail-dragging');
      if (rail.hasPointerCapture(completed.id)) rail.releasePointerCapture(completed.id);
      if (completed.moved) suppressClickUntil = performance.now() + 400;
    };

    rail.addEventListener('pointerdown', (event) => {
      if (event.pointerType !== 'mouse' || event.button !== 0 || !event.isPrimary || event.target.closest(interactive) || rail.scrollWidth <= rail.clientWidth) return;
      suppressClickUntil = 0;
      const scale = rail.getBoundingClientRect().width / rail.offsetWidth || 1;
      drag = { id: event.pointerId, x: event.clientX, left: rail.scrollLeft, scale, moved: false };
      document.addEventListener('pointermove', pointerMove, { passive: false });
      document.addEventListener('pointerup', finish);
      document.addEventListener('pointercancel', finish);
    });
    rail.addEventListener('lostpointercapture', finish);
    rail.addEventListener('dragstart', (event) => {
      if (event.target.closest('img')) event.preventDefault();
    });
    rail.addEventListener('click', (event) => {
      if (performance.now() >= suppressClickUntil) return;
      suppressClickUntil = 0;
      event.preventDefault();
      event.stopImmediatePropagation();
    }, true);
    rail.addEventListener('keydown', (event) => {
      if (event.target !== rail || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        move(rail, event.key === 'ArrowLeft' ? -1 : 1);
        return;
      }
      rail.dispatchEvent(new Event('franmer:manual-scroll'));
      rail.scrollTo({ left: event.key === 'Home' ? 0 : rail.scrollWidth - rail.clientWidth, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
    });
  }

  let pending = false;
  const mount = () => {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => {
      pending = false;
      document.querySelectorAll(railSelector).forEach(prepare);
    });
  };
  new MutationObserver(mount).observe(document.body, { childList: true, subtree: true });
  mount();
})();
