/* Верхнее меню главной на компьютере: «Бассейны» вместо «Каталог» и рядом «Павильоны». */
(() => {
  if (!matchMedia('(min-width:1200px)').matches) return;
  let tries = 0;
  function run() {
    const canvas = document.querySelector('#figma-desktop') || document.querySelector('[data-node-id="141:270"]')?.closest('[data-figma-canvas], #figma-desktop, body');
    const pill = document.querySelector('[data-node-id="141:266"]');
    const cat = document.querySelector('[data-node-id="141:270"]');
    if (!pill || !cat) { if (tries++ < 80) setTimeout(run, 150); return; }
    if (cat.dataset.frMenu) return;
    cat.dataset.frMenu = '1';
    cat.textContent = 'Бассейны';
    const pav = cat.cloneNode(false);
    pav.setAttribute('data-node-id', 'fr-pavilony');
    pav.classList.remove('is-emphasized');
    pav.textContent = 'Павильоны';
    cat.after(pav);
    const items = [cat, pav, '141:269', '141:271', '141:272'].map(x => typeof x === 'string' ? document.querySelector(`[data-node-id="${x}"]`) : x);
    if (items.some(x => !x)) return;
    const scale = (pill.getBoundingClientRect().width || 462) / 462;
    const widths = items.map(el => el.getBoundingClientRect().width / scale);
    const left = 601, width = 462;
    const gap = (width - widths.reduce((a, b) => a + b, 0)) / (items.length + 1);
    const labels = ['Бассейны', 'Павильоны', 'Выездной шоурум', 'О нас', 'Отзывы и проекты'];
    const hot = {};
    for (const a of document.querySelectorAll('a.figma-hotspot')) hot[a.getAttribute('aria-label')] = a;
    if (hot['Каталог']) { hot['Бассейны'] = hot['Каталог']; hot['Каталог'].setAttribute('aria-label', 'Бассейны'); }
    if (!hot['Павильоны'] && hot['Бассейны']) {
      const a = document.createElement('a');
      a.className = hot['Бассейны'].className;
      a.href = '/pavilony/';
      a.setAttribute('aria-label', 'Павильоны');
      a.style.top = hot['Бассейны'].style.top;
      a.style.height = hot['Бассейны'].style.height;
      hot['Бассейны'].after(a);
      const on = v => pav.classList.toggle('is-emphasized', v);
      pav.classList.add('franmer-link-label', 'franmer-menu-label');
      a.addEventListener('pointerenter', () => on(true));
      a.addEventListener('pointerleave', () => on(false));
      a.addEventListener('focus', () => on(true));
      a.addEventListener('blur', () => on(false));
      hot['Павильоны'] = a;
    }
    let x = left + gap;
    items.forEach((el, i) => {
      el.style.setProperty('left', x.toFixed(1) + 'px', 'important');
      const a = hot[labels[i]];
      if (a) { a.style.left = (x - gap / 2).toFixed(1) + 'px'; a.style.width = (widths[i] + gap).toFixed(1) + 'px'; }
      x += widths[i] + gap;
    });
  }
  const start = () => (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => setTimeout(run, 300));
  if (document.readyState === 'complete') start(); else addEventListener('load', start);
})();
