(() => {
  if (!matchMedia('(max-width:1199px)').matches) return;
  const rails = new WeakSet();

  function prepareRail(rail) {
    if (rails.has(rail)) return;
    rails.add(rail);
    if (!rail.hasAttribute('tabindex')) rail.tabIndex = 0;
    rail.addEventListener('keydown', event => {
      if (event.target !== rail || !['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
      event.preventDefault();
      const maximum = Math.max(0, rail.scrollWidth-rail.clientWidth);
      const target = event.key === 'Home' ? 0 : event.key === 'End' ? maximum : rail.scrollLeft + (event.key === 'ArrowLeft' ? -1 : 1) * rail.clientWidth * .85;
      rail.scrollLeft = Math.max(0,Math.min(maximum,target));
    });
    const paginated = rail.matches('.promo-grid, .path-stage-rail');
    const cardOffsets = () => [...rail.children].map(card => card.offsetLeft - rail.firstElementChild.offsetLeft);
    const closestCard = () => cardOffsets().reduce((best, offset, index, offsets) =>
      Math.abs(offset - rail.scrollLeft) < Math.abs(offsets[best] - rail.scrollLeft) ? index : best, 0);
    let drag = null;
    let suppressClickUntil = 0;
    rail.addEventListener('pointerdown', event => {
      const touch = event.pointerType === 'touch' && paginated && event.isPrimary;
      if ((!touch && event.pointerType !== 'mouse') || event.button !== 0 || rail.scrollWidth <= rail.clientWidth || event.target.closest('input,select,textarea,a,label')) return;
      suppressClickUntil = 0;
      drag = {id:event.pointerId, x:event.clientX, y:event.clientY, left:rail.scrollLeft, moved:false, touch, index:paginated ? closestCard() : 0};
    });
    rail.addEventListener('pointermove', event => {
      if (!drag || drag.id !== event.pointerId) return;
      const dx = event.clientX - drag.x;
      const dy = event.clientY - drag.y;
      if (drag.touch && !drag.moved && Math.abs(dy) > Math.abs(dx) && Math.abs(dy) >= 6) {
        drag = null;
        return;
      }
      if (!drag.moved && Math.abs(dx) < 6) return;
      if (!drag.moved) {
        drag.moved = true;
        rail.setPointerCapture(event.pointerId);
        rail.classList.add('is-rail-dragging');
      }
      event.preventDefault();
      rail.scrollLeft = Math.max(0, Math.min(rail.scrollWidth-rail.clientWidth, drag.left-dx));
    });
    const finish = event => {
      const completed = drag;
      drag = null;
      rail.classList.remove('is-rail-dragging');
      if (!completed?.moved) return;
      suppressClickUntil = performance.now() + 300;
      if (!paginated) return;
      const distance = event.clientX - completed.x;
      const direction = event.type === 'pointerup' && Math.abs(distance) >= 24 ? (distance < 0 ? 1 : -1) : 0;
      const offsets = cardOffsets();
      const index = Math.max(0, Math.min(offsets.length - 1, completed.index + direction));
      rail.scrollTo({left: offsets[index], behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
    };
    rail.addEventListener('pointerup', finish);
    rail.addEventListener('pointercancel', finish);
    rail.addEventListener('lostpointercapture', finish);
    rail.addEventListener('click', event => {
      if (performance.now() > suppressClickUntil) return;
      suppressClickUntil = 0;
      event.preventDefault();
      event.stopImmediatePropagation();
    }, true);
  }

  function lines(element, text, html) {
    if (!element || element.querySelector('br') || element.textContent.trim() !== text) return;
    element.innerHTML = html;
  }

  function refine() {
    for (const rail of document.querySelectorAll('#app .popular-grid,#app .site-catalog-rail,#app .equipment-cards,#app .path-stage-rail,#app .team-departments-viewport,#app .franmer-story-rail,#app .franmer-review-cards,#app .franmer-mobile-rail,#app .promo-grid,#app .showroom-photos,#app .water-types,#app .gydronix-mobile-features')) prepareRail(rail);
    const promise = document.querySelector('#app .figma-promise');
    if (promise && !promise.dataset.video1444) {
      promise.dataset.video1444 = 'true';
      promise.innerHTML = '<strong>за 8–14 дней</strong> от FRANMER<br>— компании №1 в РФ';
    }
    const primary = document.querySelector('#app .figma-hero-actions .figma-primary');
    if (primary && !primary.dataset.video1444) {
      primary.dataset.video1444 = 'true';
      primary.innerHTML = '<span>Сконфигурировать бассейн<br>за 4 шага</span>';
    }
    const waterTitle = document.querySelector('#q4-water-types-title h2');
    if (waterTitle) {
      for (const node of waterTitle.childNodes) {
        if (node.nodeType === Node.TEXT_NODE && node.textContent.startsWith('скиммерная')) node.textContent = ' ' + node.textContent;
      }
    }
    const prime = document.querySelector('#hero-prime h2');
    if (prime && !prime.dataset.video1444) {
      prime.dataset.video1444 = 'true';
      prime.innerHTML = 'Долговечность бассейна<br>обеспечивает<br>конструкция PRIME';
    }
    const quizHeading = document.querySelector('#quiz .quiz-heading h2');
    if (quizHeading && !quizHeading.dataset.video1444) {
      quizHeading.dataset.video1444 = 'true';
      quizHeading.innerHTML = 'Подберите бассейн<br>под свой ритм жизни<br>за четыре шага';
    }
    lines(document.querySelector('#water-detail h3'), 'Готовим воду к комфортному купанию', 'Готовим воду<br>к комфортному купанию');
    lines(document.querySelector('#gydronix-mobile-heating'), 'Подогрев воды', 'Подогрев<br>воды');
    for (const h of document.querySelectorAll('#app h3')) {
      lines(h, 'Илья Андреев и Сергей Сморчков', 'Илья Андреев<br>и Сергей Сморчков');
    }
    lines(document.querySelector('.team-departments-mobile .team-departments-summary strong'), 'Готовим объект под выбранную чашу', 'Готовим объект<br>под выбранную чашу');
    for (const p of document.querySelectorAll('#app p')) {
      if (p.textContent.trim() === 'Координируют инженеров и монтажников, согласуют этапы и сообщают о ходе работы.') {
        p.textContent = 'Координируют инженеров и монтажников, согласуют этапы и сообщают о ходе работы';
      }
    }
    for (const img of document.querySelectorAll('#app .popular-grid img, #app .equipment-cards img, #app .team-departments-viewport img, #app .franmer-mobile-rail img')) {
      if (img.draggable) img.draggable = false;
    }
  }
  let pending = false;
  const schedule = () => {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => { pending = false; refine(); });
  };
  new MutationObserver(schedule).observe(document.body, {childList:true,subtree:true});
  schedule();
})();
