(() => {
  const stages = window.FranmerPath;
  if (!Array.isArray(stages) || stages.length !== 10) return;
  const esc = (value) => String(value || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const card = (stage, i, desktop) => `<article class="path-stage-card${desktop ? ' path-stage-desktop' : ''}" data-path-step="${i}"><div class="path-stage-photo"><img src="assets/${encodeURIComponent(stage.image)}" alt="${esc(stage.alt)}" loading="lazy"><span>ЭТАП ${String(i + 1).padStart(2, '0')}</span></div><div class="path-stage-body"><h3>${esc(stage.name)}</h3><p>${esc(stage.text)}</p><button type="button" class="path-stage-details" data-path-detail="${i}">Узнать подробнее <span aria-hidden="true">↗</span></button><div class="path-stage-result"><small>РЕЗУЛЬТАТ ЭТАПА</small><p>${esc(stage.result)}</p></div></div></article>`;
  const dialog = document.createElement('dialog');
  dialog.className = 'path-stage-dialog';
  dialog.innerHTML = '<button type="button" class="path-dialog-close" aria-label="Закрыть">×</button><div class="path-dialog-content"></div>';
  document.body.append(dialog);
  let opener;
  dialog.querySelector('.path-dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => opener?.focus({ preventScroll: true }));
  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-path-detail]');
    if (!button) return;
    const i = Number(button.dataset.pathDetail);
    const stage = stages[i];
    if (!stage) return;
    opener = button;
    dialog.querySelector('.path-dialog-content').innerHTML = `<img class="path-dialog-photo" src="assets/${encodeURIComponent(stage.image)}" alt="${esc(stage.alt)}"><span class="path-dialog-kicker">ЭТАП ${String(i + 1).padStart(2, '0')} / 10</span><h2>${esc(stage.title)}</h2><p>${esc(stage.text)}</p><ul>${stage.points.map((point) => `<li>${esc(point)}</li>`).join('')}</ul><aside class="path-dialog-result"><h3>Результат этапа</h3><p>${esc(stage.result)}</p></aside>`;
    dialog.showModal();
  });

  const mobile = document.querySelector('.process-section .stage-grid');
  if (mobile) {
    mobile.classList.add('path-stage-rail');
    mobile.innerHTML = stages.map((stage, i) => card(stage, i, false)).join('');
    const controls = document.createElement('div');
    controls.className = 'path-stage-controls';
    controls.innerHTML = '<button type="button" aria-label="Предыдущий этап">←</button><span>01 / 10</span><button type="button" aria-label="Следующий этап">→</button>';
    mobile.before(controls);
    const buttons = controls.querySelectorAll('button');
    const counter = controls.querySelector('span');
    const sync = () => {
      const width = mobile.querySelector('article').getBoundingClientRect().width + parseFloat(getComputedStyle(mobile).gap);
      const index = Math.min(9, Math.max(0, Math.round(mobile.scrollLeft / width)));
      counter.textContent = `${String(index + 1).padStart(2, '0')} / 10`;
      buttons[0].disabled = index === 0;
      buttons[1].disabled = index === 9;
    };
    buttons.forEach((button, direction) => button.addEventListener('click', () => {
      const width = mobile.querySelector('article').getBoundingClientRect().width + parseFloat(getComputedStyle(mobile).gap);
      mobile.scrollBy({ left: width * (direction ? 1 : -1), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    }));
    mobile.addEventListener('scroll', sync, { passive: true });
    addEventListener('resize', sync);
    sync();
  }

  const canvas = document.getElementById('figma-desktop');
  if (canvas && matchMedia('(min-width:1200px)').matches) {
    const mount = () => {
      const root = canvas.querySelector('[data-node-id="385:479"]');
      if (!root) return false;
      ['378:345', '385:436', '385:450', '385:464', '385:475', '385:430', '385:432'].forEach((id) => { const node = canvas.querySelector(`[data-node-id="${id}"]`); if (node) node.style.setProperty('display', 'none', 'important'); });
      canvas.querySelectorAll('.process-carousel-control,.process-carousel-mask').forEach((node) => node.style.setProperty('display', 'none', 'important'));
      const viewport = document.createElement('div');
      viewport.className = 'path-stage-desktop-viewport';
      const rail = document.createElement('div');
      rail.className = 'path-stage-desktop-rail';
      rail.innerHTML = stages.map((stage, i) => card(stage, i, true)).join('');
      viewport.append(rail);
      canvas.append(viewport);
      const controls = document.createElement('div');
      controls.className = 'path-stage-desktop-controls';
      controls.innerHTML = '<button type="button" aria-label="Предыдущие этапы">←</button><button type="button" aria-label="Следующие этапы">→</button>';
      canvas.append(controls);
      const buttons = controls.querySelectorAll('button');
      const sync = () => {
        buttons[0].disabled = viewport.scrollLeft <= 2;
        buttons[1].disabled = viewport.scrollLeft + viewport.clientWidth >= viewport.scrollWidth - 2;
      };
      buttons.forEach((button, direction) => button.addEventListener('click', () => {
        viewport.scrollBy({left: (direction ? 1 : -1) * 540, behavior: 'smooth'});
      }));
      viewport.addEventListener('scroll', sync, {passive:true});
      sync();
      return true;
    };
    if (!mount()) {
      const observer = new MutationObserver(() => { if (mount()) observer.disconnect(); });
      observer.observe(canvas, { childList: true, subtree: true });
    }
  }
})();
